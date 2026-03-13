import { useEffect, useState } from 'react';
import { getAuthPack } from '@/api/auth';
import { canPage } from '@/utils/permission';
import { getAccounts } from '@/api/account';
import { getTasks } from '@/api/task';
import { getLogs } from '@/api/log';
import type { StatItem } from './props';

export default function usePage() {
  const [stats, setStats] = useState<StatItem[]>([]);
  const [loading, setLoading] = useState(true);
  const auth = getAuthPack();
  const perm = auth.perm;

  const loadData = async () => {
    const items: StatItem[] = [];
    if (canPage(perm, 'account')) {
      const userRes = await getAccounts({ current: 1, pageSize: 999 });
      items.push({ label: '账号数', value: userRes.total });
    }
    const taskRes = await getTasks();
    const userId = auth.user?.id || '';
    const myTodoCount = taskRes.filter((t) => t.userIds.includes(userId) && t.status === 'todo').length;
    items.push({ label: '任务数', value: myTodoCount });
    if (canPage(perm, 'log')) {
      const logRes = await getLogs();
      items.push({ label: '日志数', value: logRes.length });
    }
    setStats(items);
    setLoading(false);
  };

  useEffect(() => {
    loadData();
  }, []);

  return { auth, stats, loading };
}
