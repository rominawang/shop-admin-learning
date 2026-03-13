import type { UserRole } from '@/types/user';

export const roleText: Record<UserRole, string> = {
  admin: '管理员',
  accountAdmin: '账号管理员',
  staff: '员工',
};
