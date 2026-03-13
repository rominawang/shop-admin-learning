import type { UserRole } from './user';

export type PageKey = 'dashboard' | 'account' | 'task' | 'taskList' | 'permission' | 'log';
export type AccountAction = 'add' | 'edit' | 'delete' | 'password';
export type TaskAction = 'add' | 'allocation' | 'delete';
export type PermissionAction = 'edit';
export type LogAction = 'sort';

export interface FullPerm {
  page: Record<PageKey, boolean>;
  action: {
    account: Record<AccountAction, boolean>;
    task: Record<TaskAction, boolean>;
    permission: Record<PermissionAction, boolean>;
    log: Record<LogAction, boolean>;
  };
}

export type PermPatch = {
  page?: Partial<Record<PageKey, boolean>>;
  action?: {
    account?: Partial<Record<AccountAction, boolean>>;
    task?: Partial<Record<TaskAction, boolean>>;
    permission?: Partial<Record<PermissionAction, boolean>>;
    log?: Partial<Record<LogAction, boolean>>;
  };
};

export type RolePermMap = Record<UserRole, FullPerm>;
export type UserPermMap = Record<string, PermPatch>;
