import { Switch } from 'antd';

interface Props {
  title: string;
  data: Record<string, boolean>;
  onChange: (key: string, value: boolean) => void;
  disabledKeys?: string[];
}

export default function PermissionMatrix({ title, data, onChange, disabledKeys = [] }: Props) {
  return (
    <div className="perm-card">
      <h3>{title}</h3>
      {Object.entries(data).map(([key, value]) => (
        <div className="perm-line" key={key}>
          <span>{key}</span>
          <Switch
            checked={disabledKeys.includes(key) ? true : value}
            disabled={disabledKeys.includes(key)}
            onChange={(checked) => onChange(key, checked)}
          />
        </div>
      ))}
    </div>
  );
}
