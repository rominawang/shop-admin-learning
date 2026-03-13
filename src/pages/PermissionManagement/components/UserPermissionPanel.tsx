import PermissionMatrix from './PermissionMatrix';
import type { PermPatch } from '@/types/permission';

const pageData = { dashboard: false, account: false, task: false, taskList: false, permission: false, log: false };
const accountData = { add: false, edit: false, delete: false, password: false };
const taskData = { add: false, allocation: false, delete: false };
const permData = { edit: false };

interface Props {
  perm: PermPatch;
  onPage: (key: string, value: boolean) => void;
  onAction: (group: 'account' | 'task' | 'permission', key: string, value: boolean) => void;
}

export default function UserPermissionPanel({ perm, onPage, onAction }: Props) {
  return (
    <div style={{ marginTop: 24 }}>
      <h3>用户单独权限覆盖</h3>
      <div className="perm-grid">
        <PermissionMatrix
          title="页面覆盖"
          data={{ ...pageData, ...(perm.page || {}) }}
          onChange={onPage}
          disabledKeys={['dashboard', 'taskList']}
        />
        <PermissionMatrix title="账号页覆盖" data={{ ...accountData, ...(perm.action?.account || {}) }} onChange={(k, v) => onAction('account', k, v)} />
        <PermissionMatrix title="任务页覆盖" data={{ ...taskData, ...(perm.action?.task || {}) }} onChange={(k, v) => onAction('task', k, v)} />
        <PermissionMatrix title="权限页覆盖" data={{ ...permData, ...(perm.action?.permission || {}) }} onChange={(k, v) => onAction('permission', k, v)} />
      </div>
    </div>
  );
}
