import { Popconfirm } from 'antd';
import type { PropsWithChildren } from 'react';

interface Props extends PropsWithChildren {
  title?: string;
  onOk: () => void;
}

export default function ConfirmAction({ title = '确认执行该操作？', onOk, children }: Props) {
  return <Popconfirm title={title} onConfirm={onOk}>{children}</Popconfirm>;
}
