import request from './client';
import type { LogItem } from '@/types/log';

export function getLogs(params?: { page?: string; action?: string; startDate?: string; endDate?: string }) {
  return request.get<any, LogItem[]>('/api/logs', { params });
}

export function addLog(data: { username: string; page: string; action: string }) {
  return request.post('/api/logs', data) as Promise<boolean>;
}
