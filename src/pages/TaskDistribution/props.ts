import type { TaskItem } from '@/types/task';

export interface TaskFormData {
  name: string;
  content: TaskItem['content'];
  userIds?: string[];
}

export interface AllotData {
  userIds: string[];
}
