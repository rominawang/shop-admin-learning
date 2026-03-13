import type { FullPerm, PageKey, PermPatch } from '@/types/permission';
import type { UserRole } from '@/types/user';

export interface CellItem {
  page: PageKey;
  label: string;
}

export interface UserPick {
  id: string;
  username: string;
}

export interface SaveRoleData {
  role: UserRole;
  perm: FullPerm;
}

export interface SaveUserData {
  userId: string;
  perm: PermPatch;
}
