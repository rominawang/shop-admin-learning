import request from './client';
import type { PageRes } from '@/types/api';
import type { UserItem } from '@/types/user';

export function getAccounts(params: { current: number; pageSize: number; keyword?: string }) {
  return request.get<any, PageRes<UserItem>>('/api/accounts', { params });
}

export function addAccount(data: Partial<UserItem>) {
  return request.post('/api/accounts', data) as Promise<UserItem>;
}

export function editAccount(id: string, data: Partial<UserItem>) {
  return request.put(`/api/accounts/${id}`, data) as Promise<UserItem>;
}

export function removeAccount(id: string) {
  return request.delete(`/api/accounts/${id}`) as Promise<boolean>;
}
