import type { UserInfo } from './user';
import type { FullPerm } from './permission';

export interface LoginRes {
  token: string;
}

export interface AuthPack {
  user: UserInfo | null;
  perm: FullPerm | null;
}
