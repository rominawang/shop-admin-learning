import type { UserItem } from '@/types/user';

export const userSeed: UserItem[] = [
  { id: 'u1', username: 'admin', password: '123456', phone: '13800000001', role: 'admin', status: 'enabled' },
  { id: 'u2', username: 'manager1', password: '123456', phone: '13800000002', role: 'accountAdmin', status: 'enabled' },
  { id: 'u3', username: 'manager2', password: '123456', phone: '13800000003', role: 'accountAdmin', status: 'enabled' },
  { id: 'u4', username: 'staff1', password: '123456', phone: '13800000004', role: 'staff', status: 'enabled' },
  { id: 'u5', username: 'staff2', password: '123456', phone: '13800000005', role: 'staff', status: 'enabled' },
  { id: 'u6', username: 'staff3', password: '123456', phone: '13800000006', role: 'staff', status: 'disabled' },
];
