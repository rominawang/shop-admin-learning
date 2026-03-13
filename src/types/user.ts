export type UserRole = 'admin' | 'accountAdmin' | 'staff';
export type UserStatus = 'enabled' | 'disabled';

export interface UserItem {
  id: string;
  username: string;
  password: string;
  phone: string;
  role: UserRole;
  status: UserStatus;
}

export interface UserInfo extends Omit<UserItem, 'password'> {}
