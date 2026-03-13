import { useEffect, useState } from 'react';
import { getTasks } from '@/api/task';
import { completeTask } from '@/api/task';
import { getAuthPack } from '@/api/auth';
import type { TaskItem } from '@/types/task';

export default function usePage() {
  const [loading, setLoading] = useState(false);
  const [todoList, setTodoList] = useState<TaskItem[]>([]);
  const [doneList, setDoneList] = useState<TaskItem[]>([]);
  const auth = getAuthPack();
  const userId = auth.user?.id || '';

  const loadList = async () => {
    setLoading(true);
    try {
      const all = await getTasks();
      const mine = all.filter((t) => t.userIds.includes(userId));
      setTodoList(mine.filter((t) => t.status === 'todo'));
      setDoneList(mine.filter((t) => t.status === 'done'));
    } finally {
      setLoading(false);
    }
  };

  const handleComplete = async (row: TaskItem) => {
    await completeTask(row.id);
    await loadList();
  };

  useEffect(() => {
    loadList();
  }, [userId]);

  return { auth, todoList, doneList, loading, onComplete: handleComplete };
}
