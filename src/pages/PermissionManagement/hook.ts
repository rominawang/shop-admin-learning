import { useEffect, useRef, useState } from 'react';
import { getRolePerms, getUserPerm, saveRolePerm, saveUserPerm } from '@/api/permission';
import { getAccounts } from '@/api/account';
import { getAuthPack, loadAuthPack } from '@/api/auth';
import { canPage, canPerm, emptyPerm } from '@/utils/permission';
import { message } from 'antd';
import type { FullPerm, PermPatch, RolePermMap } from '@/types/permission';
import type { UserItem, UserRole } from '@/types/user';

export default function usePage() {
  const auth = getAuthPack();
  const [role, setRole] = useState<UserRole>('admin');
  const [userId, setUserId] = useState('');
  const [roleMap, setRoleMap] = useState<RolePermMap | null>(null);
  const [userPatch, setUserPatch] = useState<PermPatch>({});
  const [users, setUsers] = useState<UserItem[]>([]);
  const [loading, setLoading] = useState(false);
  const roleSaveTimer = useRef<number | null>(null);
  const userSaveTimer = useRef<number | null>(null);
  const roleSaveNext = useRef<{ role: UserRole; perm: FullPerm } | null>(null);
  const userSaveNext = useRef<{ userId: string; patch: PermPatch } | null>(null);

  const loadData = async () => {
    setLoading(true);
    try {
      const [roles, userRes] = await Promise.all([
        getRolePerms(),
        getAccounts({ current: 1, pageSize: 999 }),
      ]);
      setRoleMap(roles);
      setUsers(userRes.list);
      if (!userId && userRes.list[0]) {
        setUserId(userRes.list[0].id);
      }
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (canPage(auth.perm, 'permission')) {
      loadData();
    }
  }, []);

  useEffect(() => {
    if (!userId) return;
    getUserPerm(userId).then(setUserPatch).catch((e) => message.error(e instanceof Error ? e.message : '加载用户权限失败'));
  }, [userId]);

  const pickRole = roleMap?.[role] || emptyPerm;

  const queueSaveRole = (nextRole: UserRole, perm: FullPerm) => {
    const forcedPerm = {
      ...perm,
      page: { ...perm.page, dashboard: true, taskList: true, permission: nextRole === 'admin' ? true : perm.page.permission },
    };
    roleSaveNext.current = { role: nextRole, perm: forcedPerm };
    if (roleSaveTimer.current) window.clearTimeout(roleSaveTimer.current);
    roleSaveTimer.current = window.setTimeout(async () => {
      const data = roleSaveNext.current;
      if (!data) return;
      try {
        await saveRolePerm(data.role, data.perm);
        await loadAuthPack();
      } catch (e) {
        message.error(e instanceof Error ? e.message : '保存角色权限失败');
      }
    }, 300);
  };

  const queueSaveUser = (nextUserId: string, patch: PermPatch) => {
    userSaveNext.current = { userId: nextUserId, patch };
    if (userSaveTimer.current) window.clearTimeout(userSaveTimer.current);
    userSaveTimer.current = window.setTimeout(async () => {
      const data = userSaveNext.current;
      if (!data) return;
      try {
        await saveUserPerm(data.userId, data.patch);
        await loadAuthPack();
      } catch (e) {
        message.error(e instanceof Error ? e.message : '保存用户权限失败');
      }
    }, 300);
  };

  const toggleRolePage = (key: string, value: boolean) => {
    if (!roleMap) return;
    const nextMap = {
      ...roleMap,
      [role]: {
        ...roleMap[role],
        page: { ...roleMap[role].page, [key]: value },
      },
    };
    setRoleMap(nextMap);
    queueSaveRole(role, nextMap[role]);
  };

  const toggleRoleAction = (group: 'account' | 'task' | 'permission' | 'log', key: string, value: boolean) => {
    if (!roleMap) return;
    const nextMap = {
      ...roleMap,
      [role]: {
        ...roleMap[role],
        action: {
          ...roleMap[role].action,
          [group]: { ...roleMap[role].action[group], [key]: value },
        },
      },
    };
    setRoleMap(nextMap);
    queueSaveRole(role, nextMap[role]);
  };

  const toggleUserPage = (key: string, value: boolean) => {
    const nextPatch = { ...userPatch, page: { ...(userPatch.page || {}), [key]: value } };
    setUserPatch(nextPatch);
    if (userId) queueSaveUser(userId, nextPatch);
  };

  const toggleUserAction = (group: 'account' | 'task' | 'permission' | 'log', key: string, value: boolean) => {
    const nextPatch = {
      ...userPatch,
      action: {
        ...(userPatch.action || {}),
        [group]: { ...(userPatch.action?.[group] || {}), [key]: value },
      },
    };
    setUserPatch(nextPatch);
    if (userId) queueSaveUser(userId, nextPatch);
  };

  return {
    auth,
    loading,
    role,
    setRole,
    roleMap,
    users,
    userId,
    setUserId,
    userPatch,
    pickRole,
    toggleRolePage,
    toggleRoleAction,
    toggleUserPage,
    toggleUserAction,
    canEdit: canPerm(auth.perm, 'edit'),
  };
}
