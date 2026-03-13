import { useEffect, useMemo, useState } from 'react';
import { addTask, allotTask, getTasks, removeTask } from '@/api/task';
import { getAccounts } from '@/api/account';
import { getAuthPack } from '@/api/auth';
import { canPage, canTask } from '@/utils/permission';
import { writeLog } from '@/utils/logger';
import type { TaskItem } from '@/types/task';
import type { UserItem } from '@/types/user';
import type { AllotData, TaskFormData } from './props';

export default function usePage() {
  const auth = getAuthPack();
  const [loading, setLoading] = useState(false);
  const [list, setList] = useState<TaskItem[]>([]);
  const [users, setUsers] = useState<UserItem[]>([]);
  const [openAdd, setOpenAdd] = useState(false);
  const [openAllot, setOpenAllot] = useState(false);
  const [item, setItem] = useState<TaskItem | null>(null);

  const loadList = async () => {
    setLoading(true);
    try {
      const [taskList, userRes] = await Promise.all([
        getTasks(),
        getAccounts({ current: 1, pageSize: 999 }),
      ]);
      setList(taskList);
      setUsers(userRes.list);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (canPage(auth.perm, 'task')) {
      loadList();
    }
  }, []);

  const todoList = useMemo(() => list.filter((t) => t.status === 'todo'), [list]);
  const doneList = useMemo(() => list.filter((t) => t.status === 'done'), [list]);

  const userMap = useMemo(() => {
    return users.reduce<Record<string, string>>((map, item) => {
      map[item.id] = item.username;
      return map;
    }, {});
  }, [users]);

  const saveTask = async (values: TaskFormData) => {
    await addTask(values);
    await writeLog('任务分发', `新增任务 ${values.name}`);
    setOpenAdd(false);
    loadList();
  };

  const openDoAllot = (row: TaskItem) => {
    setItem(row);
    setOpenAllot(true);
  };

  const saveAllot = async (values: AllotData) => {
    if (!item) return;
    await allotTask(item.id, values);
    await writeLog('任务分发', `分配任务 ${item.name}`);
    setOpenAllot(false);
    loadList();
  };

  const removeItem = async (row: TaskItem) => {
    await removeTask(row.id);
    await writeLog('任务分发', `删除任务 ${row.name}`);
    loadList();
  };

  return {
    auth,
    loading,
    list,
    todoList,
    doneList,
    users,
    userMap,
    openAdd,
    setOpenAdd,
    openAllot,
    setOpenAllot,
    item,
    loadList,
    saveTask,
    openDoAllot,
    saveAllot,
    removeItem,
    canAdd: canTask(auth.perm, 'add'),
    canAllot: canTask(auth.perm, 'allocation'),
    canDelete: canTask(auth.perm, 'delete'),
  };
}
