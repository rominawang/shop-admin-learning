import type { RolePermMap, UserPermMap } from '@/types/permission';

export const rolePermSeed: RolePermMap = {
  admin: {
    page: { dashboard: true, account: true, task: true, taskList: true, permission: true, log: true },
    action: {
      account: { add: true, edit: true, delete: true, password: true },
      task: { add: true, allocation: true, delete: true },
      permission: { edit: true },
      log: { sort: true },
    },
  },
  accountAdmin: {
    page: { dashboard: true, account: true, task: true, taskList: true, permission: false, log: true },
    action: {
      account: { add: true, edit: true, delete: false, password: true },
      task: { add: true, allocation: true, delete: false },
      permission: { edit: false },
      log: { sort: true },
    },
  },
  staff: {
    page: { dashboard: true, account: false, task: true, taskList: true, permission: false, log: false },
    action: {
      account: { add: false, edit: false, delete: false, password: false },
      task: { add: false, allocation: false, delete: false },
      permission: { edit: false },
      log: { sort: false },
    },
  },
};

export const userPermSeed: UserPermMap = {
  u4: {
    page: { account: true },
    action: { account: { add: false, edit: false, delete: false, password: false } },
  },
};
