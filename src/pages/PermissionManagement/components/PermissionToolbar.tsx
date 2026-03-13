import { Select } from 'antd';
import ActionButton from '@/utils/actionButton';
import { roleText } from '@/constants/roles';
import type { UserItem, UserRole } from '@/types/user';

interface Props {
  role: UserRole;
  userId: string;
  users: UserItem[];
  setRole: (v: UserRole) => void;
  setUserId: (v: string) => void;
  saveRole: () => void;
  saveUser: () => void;
  canEdit: boolean;
}

export default function PermissionToolbar(props: Props) {
  return (
    <div className="toolbar">
      <Select
        style={{ width: 180 }}
        value={props.role}
        onChange={props.setRole}
        options={Object.entries(roleText).map(([value, label]) => ({ value, label }))}
      />
      <Select
        style={{ width: 220 }}
        value={props.userId}
        onChange={props.setUserId}
        options={props.users.map((item) => ({ label: item.username, value: item.id }))}
      />
      {props.canEdit && (
        <>
          <ActionButton type="primary" onClick={props.saveRole}>保存角色权限</ActionButton>
          <ActionButton onClick={props.saveUser}>保存用户权限</ActionButton>
        </>
      )}
    </div>
  );
}
