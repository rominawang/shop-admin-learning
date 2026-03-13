import type { UserItem, UserRole, UserStatus } from '@/types/user';

export interface FormData {
  username: string;
  phone: string;
  password?: string;
  role: UserRole;
  status: UserStatus;
}

export interface PageData {
  list: UserItem[];
  total: number;
  current: number;
  pageSize: number;
}
