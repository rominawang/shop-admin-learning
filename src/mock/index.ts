import AxiosMockAdapter from 'axios-mock-adapter';
import request from '@/utils/request';
import { readDb, writeDb } from './utils/storage';
import { userSeed } from './data/users';
import { taskSeed } from './data/tasks';
import { rolePermSeed, userPermSeed } from './data/permissions';
import { logSeed } from './data/logs';
import { smsSeed } from './data/sms';
import { delayTime } from './utils/delay';
import { ok, fail } from './utils/response';
import { makeToken } from './utils/auth';
import { mergePerm } from '@/utils/permission';
import type { DbData } from '@/types/common';
import type { UserItem } from '@/types/user';
import dayjs from 'dayjs';

let inited = false;

function makeDb(): DbData {
  return {
    users: userSeed,
    tasks: taskSeed,
    rolePerms: rolePermSeed,
    userPerms: userPermSeed,
    logs: logSeed,
    smsMap: smsSeed,
    currentUserId: '',
  };
}

function getDb() {
  return readDb<DbData>(makeDb());
}

function setDb(data: DbData) {
  writeDb(data);
}

function getUserByToken(token = '') {
  const userId = token.replace('Bearer ', '').replace('mock-token-', '');
  const db = getDb();
  return db.users.find((item) => item.id === userId);
}

function pageData<T>(list: T[], current = 1, pageSize = 5) {
  const start = (current - 1) * pageSize;
  return {
    list: list.slice(start, start + pageSize),
    total: list.length,
    current,
    pageSize,
  };
}

function getNow() {
  return dayjs().format('YYYY-MM-DD HH:mm');
}

export default function setupMock() {
  if (inited || process.env.MOCK === 'off') {
    return;
  }

  if (!localStorage.getItem('shop-admin-mock-db')) {
    setDb(makeDb());
  }

  const mock: any = new AxiosMockAdapter(request, { delayResponse: delayTime });

  mock.onPost('/api/login/password').reply((config: any) => {
    const db = getDb();
    const params = JSON.parse(config.data || '{}');
    const user = db.users.find(
      (item) => item.username === params.username && item.password === params.password,
    );

    if (!user) {
      return fail('账号或密码错误');
    }

    if (user.status === 'disabled') {
      return fail('该账号已停用');
    }

    db.currentUserId = user.id;
    setDb(db);

    return ok({ token: makeToken(user.id) }, '登录成功');
  });

  mock.onPost('/api/login/sms').reply((config: any) => {
    const db = getDb();
    const params = JSON.parse(config.data || '{}');
    const user = db.users.find((item) => item.phone === params.phone);

    if (!user) {
      return fail('手机号不存在');
    }

    if (db.smsMap[params.phone] !== params.code) {
      return fail('验证码错误');
    }

    if (user.status === 'disabled') {
      return fail('该账号已停用');
    }

    db.currentUserId = user.id;
    setDb(db);

    return ok({ token: makeToken(user.id) }, '登录成功');
  });

  mock.onPost('/api/sms/send').reply((config: any) => {
    const db = getDb();
    const params = JSON.parse(config.data || '{}');
    const user = db.users.find((item) => item.phone === params.phone);
    if (!user) {
      return fail('手机号不存在');
    }
    db.smsMap[params.phone] = '123456';
    setDb(db);
    return ok({ code: '123456' }, '验证码已发送，演示码为 123456');
  });

  mock.onGet('/api/current-user').reply((config: any) => {
    const user = getUserByToken(config.headers?.Authorization as string);
    if (!user) {
      return fail('登录失效', 401);
    }
    const { password, ...rest } = user;
    return ok(rest);
  });

  mock.onGet('/api/current-permissions').reply((config: any) => {
    const user = getUserByToken(config.headers?.Authorization as string);
    if (!user) {
      return fail('登录失效', 401);
    }
    const db = getDb();
    const perm = mergePerm(db.rolePerms[user.role], db.userPerms[user.id]);
    perm.page.dashboard = true;
    perm.page.taskList = true;
    return ok(perm);
  });

  mock.onGet('/api/accounts').reply((config: any) => {
    const db = getDb();
    const current = Number(config.params?.current || 1);
    const pageSize = Number(config.params?.pageSize || 5);
    const keyword = String(config.params?.keyword || '').trim();
    let list = [...db.users];
    if (keyword) {
      list = list.filter(
        (item) => item.username.includes(keyword) || item.phone.includes(keyword),
      );
    }
    return ok(pageData(list, current, pageSize));
  });

  mock.onPost('/api/accounts').reply((config: any) => {
    const db = getDb();
    const params = JSON.parse(config.data || '{}');
    const hasUser = db.users.some((item) => item.username === params.username);
    if (hasUser) {
      return fail('账号名已存在');
    }
    const user: UserItem = {
      id: `u${Date.now()}`,
      username: params.username,
      password: params.password || '123456',
      phone: params.phone,
      role: params.role || 'staff',
      status: params.status || 'enabled',
    };
    db.users.unshift(user);
    setDb(db);
    return ok(user, '新增成功');
  });

  mock.onPut(/\/api\/accounts\/.+/).reply((config: any) => {
    const db = getDb();
    const id = config.url?.split('/').pop() || '';
    const params = JSON.parse(config.data || '{}');
    const index = db.users.findIndex((item) => item.id === id);
    if (index === -1) {
      return fail('账号不存在');
    }
    db.users[index] = { ...db.users[index], ...params };
    setDb(db);
    return ok(db.users[index], '编辑成功');
  });

  mock.onDelete(/\/api\/accounts\/.+/).reply((config: any) => {
    const db = getDb();
    const id = config.url?.split('/').pop() || '';
    const user = db.users.find((item) => item.id === id);
    if (!user) {
      return fail('账号不存在');
    }
    const adminCount = db.users.filter((item) => item.role === 'admin').length;
    if (user.role === 'admin' && adminCount <= 1) {
      return fail('至少保留一个管理员');
    }
    db.users = db.users.filter((item) => item.id !== id);
    delete db.userPerms[id];
    setDb(db);
    return ok(true, '删除成功');
  });

  mock.onGet('/api/tasks').reply(() => {
    const db = getDb();
    return ok(db.tasks);
  });

  mock.onPost('/api/tasks').reply((config: any) => {
    const db = getDb();
    const params = JSON.parse(config.data || '{}');
    const task: import('@/types/task').TaskItem = {
      id: `t${Date.now()}`,
      name: params.name,
      content: params.content,
      userIds: params.userIds || [],
      status: 'todo',
      createdAt: getNow(),
    };
    db.tasks.unshift(task);
    setDb(db);
    return ok(task, '新增成功');
  });

  mock.onPut(/\/api\/tasks\/[^/]+\/complete$/).reply((config: any) => {
    const db = getDb();
    const taskId = config.url?.split('/')[3] || '';
    const index = db.tasks.findIndex((item) => item.id === taskId);
    if (index === -1) {
      return fail('任务不存在');
    }
    db.tasks[index].status = 'done';
    db.tasks[index].completedAt = getNow();
    setDb(db);
    return ok(db.tasks[index], '已完成');
  });

  mock.onPut(/\/api\/tasks\/.+\/allocation/).reply((config: any) => {
    const db = getDb();
    const parts = config.url?.split('/') || [];
    const id = parts[3] || '';
    const params = JSON.parse(config.data || '{}');
    const index = db.tasks.findIndex((item) => item.id === id);
    if (index === -1) {
      return fail('任务不存在');
    }
    db.tasks[index].userIds = params.userIds || [];
    setDb(db);
    return ok(db.tasks[index], '分配成功');
  });

  mock.onDelete(/\/api\/tasks\/.+/).reply((config: any) => {
    const db = getDb();
    const id = config.url?.split('/').pop() || '';
    db.tasks = db.tasks.filter((item) => item.id !== id);
    setDb(db);
    return ok(true, '删除成功');
  });

  mock.onGet('/api/permissions/roles').reply(() => {
    const db = getDb();
    return ok(db.rolePerms);
  });

  mock.onPut(/\/api\/permissions\/roles\/.+/).reply((config: any) => {
    const db = getDb();
    const role = (config.url?.split('/').pop() || '') as import('@/types/user').UserRole;
    const params = JSON.parse(config.data || '{}');
    db.rolePerms[role] = params;
    setDb(db);
    return ok(true, '角色权限已保存');
  });

  mock.onGet(/\/api\/permissions\/users\/.+/).reply((config: any) => {
    const db = getDb();
    const id = config.url?.split('/').pop() || '';
    return ok(db.userPerms[id] || {});
  });

  mock.onPut(/\/api\/permissions\/users\/.+/).reply((config: any) => {
    const db = getDb();
    const id = config.url?.split('/').pop() || '';
    const params = JSON.parse(config.data || '{}');
    db.userPerms[id] = params;
    setDb(db);
    return ok(true, '用户权限已保存');
  });

  mock.onGet('/api/logs').reply((config: any) => {
    const db = getDb();
    const page = config.params?.page || '';
    const action = config.params?.action || '';
    const startDate = String(config.params?.startDate || '').trim();
    const endDate = String(config.params?.endDate || '').trim();
    let list = [...db.logs];
    if (page) {
      list = list.filter((item) => item.page === page);
    }
    if (action) {
      list = list.filter((item) => item.action.includes(action));
    }
    if (startDate && endDate) {
      const startMs = dayjs(startDate).startOf('day').valueOf();
      const endMs = dayjs(endDate).endOf('day').valueOf();
      list = list.filter((item) => {
        const t = dayjs(item.time).valueOf();
        return t >= startMs && t <= endMs;
      });
    }
    return ok(list);
  });

  mock.onPost('/api/logs').reply((config: any) => {
    const db = getDb();
    const params = JSON.parse(config.data || '{}');
    db.logs.unshift({ id: `l${Date.now()}`, ...params, time: getNow() });
    setDb(db);
    return ok(true);
  });

  mock.onAny().passThrough();
  inited = true;
}

