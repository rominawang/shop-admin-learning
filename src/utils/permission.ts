import type { FullPerm, PermPatch, PageKey, AccountAction, TaskAction, PermissionAction, LogAction } from '@/types/permission';

export const emptyPerm: FullPerm = {
  page: { dashboard: false, account: false, task: false, taskList: false, permission: false, log: false },
  action: {
    account: { add: false, edit: false, delete: false, password: false },
    task: { add: false, allocation: false, delete: false },
    permission: { edit: false },
    log: { sort: false },
  },
};

export function mergePerm(base?: FullPerm, patch?: PermPatch): FullPerm {
  const hasPagePatch = Boolean(patch?.page && Object.keys(patch.page).length > 0);
  const hasActionPatch = Boolean(
    patch?.action &&
      Object.values(patch.action).some((group) => group && Object.keys(group).length > 0),
  );
  const shouldIgnoreBase = patch && (hasPagePatch || hasActionPatch);
  const raw = shouldIgnoreBase ? emptyPerm : base || emptyPerm;
  return {
    page: { ...raw.page, ...(patch?.page || {}) },
    action: {
      account: { ...raw.action.account, ...(patch?.action?.account || {}) },
      task: { ...raw.action.task, ...(patch?.action?.task || {}) },
      permission: { ...raw.action.permission, ...(patch?.action?.permission || {}) },
      log: { ...raw.action.log, ...(patch?.action?.log || {}) },
    },
  };
}

export function canPage(perm: FullPerm | null | undefined, key: PageKey) {
  return Boolean(perm?.page[key]);
}

export function canAccount(perm: FullPerm | null | undefined, key: AccountAction) {
  return Boolean(perm?.action.account[key]);
}

export function canTask(perm: FullPerm | null | undefined, key: TaskAction) {
  return Boolean(perm?.action.task[key]);
}

export function canPerm(perm: FullPerm | null | undefined, key: PermissionAction) {
  return Boolean(perm?.action.permission[key]);
}

export function canLog(perm: FullPerm | null | undefined, key: LogAction) {
  return Boolean(perm?.action.log[key]);
}
