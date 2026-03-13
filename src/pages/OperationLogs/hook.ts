import { useEffect, useMemo, useState } from 'react';
import { getLogs } from '@/api/log';
import { getAuthPack } from '@/api/auth';
import { canPage } from '@/utils/permission';
import type { LogItem } from '@/types/log';
import type { SortState } from './props';

export default function usePage() {
  const auth = getAuthPack();
  const [list, setList] = useState<LogItem[]>([]);
  const [page, setPage] = useState('');
  const [action, setAction] = useState('');
  const [dateRange, setDateRange] = useState<[string, string] | null>(null);
  const [sort, setSort] = useState<SortState>({ field: 'time', order: 'descend' });
  const [loading, setLoading] = useState(false);

  const loadList = async () => {
    setLoading(true);
    try {
      const res = await getLogs({
        page,
        action,
        startDate: dateRange?.[0] || '',
        endDate: dateRange?.[1] || '',
      });
      setList(res);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (canPage(auth.perm, 'log')) {
      loadList();
    }
  }, []);

  const showList = useMemo(() => {
    return [...list].sort((a, b) => {
      const left = String(a[sort.field]);
      const right = String(b[sort.field]);
      return sort.order === 'ascend' ? left.localeCompare(right) : right.localeCompare(left);
    });
  }, [list, sort]);

  return {
    auth,
    list: showList,
    loading,
    page,
    setPage,
    action,
    setAction,
    dateRange,
    setDateRange,
    sort,
    setSort,
    loadList,
    canSort: canPage(auth.perm, 'log'),
  };
}
