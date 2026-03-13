import { Tag } from 'antd';

export function statusTag(value: string) {
  if (value === 'enabled') return <Tag color="blue">启用</Tag>;
  return (
    <Tag style={{ color: '#cf1322', borderColor: '#ff4d4f', background: 'transparent' }} bordered>
      停用
    </Tag>
  );
}
