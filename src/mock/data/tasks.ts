import type { TaskItem } from '@/types/task';

export const taskSeed: TaskItem[] = [
  { id: 't1', name: '早班客服安排', content: '客服接待', userIds: ['u4'], status: 'todo', createdAt: '2026-03-12 09:00' },
  { id: 't2', name: '爆单打包任务', content: '打包发货', userIds: ['u5'], status: 'todo', createdAt: '2026-03-12 10:10' },
  { id: 't3', name: '昨日订单发货', content: '打包发货', userIds: ['u4'], status: 'done', createdAt: '2026-03-11 14:00', completedAt: '2026-03-12 16:30' },
];
