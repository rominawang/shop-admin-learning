import PermissionMatrix from './PermissionMatrix';
import { emptyPerm } from '@/utils/permission';
import type { FullPerm } from '@/types/permission';

interface Props {
  perm: FullPerm;
  onPage: (key: keyof FullPerm['page'], value: boolean) => void;
  onAction: (group: 'account' | 'task' | 'permission', key: string, value: boolean) => void;
  disabledPageKeys?: string[];
}

export default function RolePermissionPanel({ perm, onPage, onAction, disabledPageKeys = [] }: Props) {
  return (
    <div>
      <h3>角色权限</h3>
      <div className="perm-grid">
        <PermissionMatrix
          title="页面可见"
          data={{ ...emptyPerm.page, ...perm.page }}
          onChange={(key, value) => onPage(key as keyof FullPerm['page'], value)}
          disabledKeys={['dashboard', 'taskList', ...disabledPageKeys]}
        />
        <PermissionMatrix title="账号页按钮" data={perm.action.account} onChange={(k, v) => onAction('account', k, v)} />
        <PermissionMatrix title="任务页按钮" data={perm.action.task} onChange={(k, v) => onAction('task', k, v)} />
        <PermissionMatrix title="权限页按钮" data={perm.action.permission} onChange={(k, v) => onAction('permission', k, v)} />
      </div>
    </div>
  );
}
