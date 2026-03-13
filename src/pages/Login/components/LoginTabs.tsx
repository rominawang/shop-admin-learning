import type { ReactNode } from 'react';
import { Tabs } from 'antd';
import type { LoginTab } from '../props';

interface Props {
  tab: LoginTab;
  onChange: (key: LoginTab) => void;
  pwdNode: ReactNode;
  smsNode: ReactNode;
}

export default function LoginTabs({ tab, onChange, pwdNode, smsNode }: Props) {
  return (
    <Tabs
      activeKey={tab}
      onChange={(key) => onChange(key as LoginTab)}
      items={[
        { key: 'pwd', label: '账号密码登录', children: pwdNode },
        { key: 'sms', label: '手机号登录', children: smsNode },
      ]}
    />
  );
}
