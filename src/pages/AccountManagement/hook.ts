import { useEffect, useState } from 'react';
import { getAccounts, addAccount, editAccount, removeAccount } from '@/api/account';
import { getAuthPack, loadAuthPack } from '@/api/auth';
import { canAccount, canPage } from '@/utils/permission';
import { writeLog } from '@/utils/logger';
import { message } from 'antd';
import type { FormData } from './props';
import type { UserItem } from '@/types/user';

export default function usePage() {
  const auth = getAuthPack();
  const [loading, setLoading] = useState(false);
  const [list, setList] = useState<UserItem[]>([]);
  const [total, setTotal] = useState(0);
  const [current, setCurrent] = useState(1);
  const [pageSize, setPageSize] = useState(10);
  const [keyword, setKeyword] = useState('');
  const [open, setOpen] = useState(false);
  const [item, setItem] = useState<UserItem | null>(null);
  const [openPassword, setOpenPassword] = useState(false);

  const loadList = async (page = current, size = pageSize, key = keyword) => {
    setLoading(true);
    try {
      const res = await getAccounts({ current: page, pageSize: size, keyword: key });
      setList(res.list);
      setTotal(res.total);
      setCurrent(page);
      setPageSize(size);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (canPage(auth.perm, 'account')) {
      loadList(1);
    }
  }, []);

  const openAdd = () => {
    setItem(null);
    setOpen(true);
  };

  const openEdit = (row: UserItem) => {
    setItem(row);
    setOpen(true);
  };

  const openPasswordBox = (row: UserItem) => {
    setItem(row);
    setOpenPassword(true);
  };

  const closeBox = () => {
    setItem(null);
    setOpen(false);
  };

  const closePasswordBox = () => setOpenPassword(false);

  const saveItem = async (values: FormData) => {
    if (item) {
      if (item.id === auth.user?.id && item.role === 'admin' && values.role !== 'admin') {
        message.warning('当前管理员不能把自己降级');
        return;
      }
      await editAccount(item.id, values);
      await writeLog('账号管理', `编辑账号 ${values.username}`);
    } else {
      await addAccount(values);
      await writeLog('账号管理', `新增账号 ${values.username}`);
    }
    setItem(null);
    setOpen(false);
    await loadList(current, pageSize, keyword);
    await loadAuthPack();
  };

  const removeItem = async (row: UserItem) => {
    if (row.id === auth.user?.id) {
      message.warning('不能删除当前登录账号');
      return;
    }
    await removeAccount(row.id);
    await writeLog('账号管理', `删除账号 ${row.username}`);
    await loadList(current, pageSize, keyword);
  };

  return {
    auth,
    loading,
    list,
    total,
    current,
    pageSize,
    keyword,
    setKeyword,
    open,
    item,
    openPassword,
    openAdd,
    openEdit,
    openPasswordBox,
    closeBox,
    closePasswordBox,
    saveItem,
    removeItem,
    loadList,
    setCurrent,
    canAdd: canAccount(auth.perm, 'add'),
    canEdit: canAccount(auth.perm, 'edit'),
    canDelete: canAccount(auth.perm, 'delete'),
  };
}
