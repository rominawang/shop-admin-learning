import type { UserItem } from './user';
import type { TaskItem } from './task';
import type { RolePermMap, UserPermMap } from './permission';
import type { LogItem } from './log';

export interface OptionItem {
  label: string;
  value: string;
}

export interface DbData {
  users: UserItem[];
  tasks: TaskItem[];
  rolePerms: RolePermMap;
  userPerms: UserPermMap;
  logs: LogItem[];
  smsMap: Record<string, string>;
  currentUserId: string;
}
