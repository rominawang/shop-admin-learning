import { Select } from 'antd';
import { roleText } from '@/constants/roles';

interface Props {
  value?: string;
  onChange?: (v: string) => void;
}

export default function RoleSelect({ value, onChange }: Props) {
  return (
    <Select
      value={value}
      onChange={onChange}
      options={Object.entries(roleText).map(([value, label]) => ({ value, label }))}
      placeholder="请选择角色"
    />
  );
}
