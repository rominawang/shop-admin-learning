import request from './client';
import type { TaskItem } from '@/types/task';

export function getTasks() {
  return request.get<any, TaskItem[]>('/api/tasks');
}

export function addTask(data: Partial<TaskItem>) {
  return request.post('/api/tasks', data) as Promise<TaskItem>;
}

export function allotTask(id: string, data: { userIds: string[] }) {
  return request.put(`/api/tasks/${id}/allocation`, data) as Promise<TaskItem>;
}

export function removeTask(id: string) {
  return request.delete(`/api/tasks/${id}`) as Promise<boolean>;
}

export function completeTask(id: string) {
  return request.put(`/api/tasks/${id}/complete`) as Promise<TaskItem>;
}
