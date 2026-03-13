import { Space, Tag } from 'antd';

interface Props {
  className?: string;
}

export default function QuickEntry({ className }: Props) {
  return (
    <div className={className}>
      <Space direction="vertical" size={14} style={{ width: '100%' }}>
        <Tag color="blue">账号管理：分页 + 弹窗表单</Tag>
        <Tag className="dash-tag-task" color="processing">任务分发：新增 + 分配</Tag>
        <Tag color="purple">权限管理：角色权限 + 用户覆盖</Tag>
        <Tag color="cyan">操作日志：排序 + 筛选</Tag>
      </Space>
    </div>
  );
}
