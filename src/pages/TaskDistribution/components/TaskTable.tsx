import { Space, Table, Tag } from 'antd';
import type { ColumnsType } from 'antd/es/table';
import type { TaskItem } from '@/types/task';
import ConfirmAction from '@/utils/confirmAction';
import ActionButton from '@/utils/actionButton';

interface Props {
  list: TaskItem[];
  loading: boolean;
  userMap: Record<string, string>;
  onAllot?: (row: TaskItem) => void;
  onDelete?: (row: TaskItem) => void;
  canAllot?: boolean;
  canDelete?: boolean;
  showOperation?: boolean;
  showCompletedAt?: boolean;
}

export default function TaskTable(props: Props) {
  const opBtnStyle = { paddingInline: 12, paddingBlock: 6 };
  const columns: ColumnsType<TaskItem> = [
    { title: '任务名', dataIndex: 'name', width: '20%' },
    { title: '任务内容', dataIndex: 'content', width: '20%' },
    {
      title: '执行账号',
      dataIndex: 'userIds',
      width: '20%',
      render: (userIds: string[]) => (
        <div className="task-user-list">
          {userIds.length ? userIds.map((id) => <Tag key={id}>{props.userMap[id] || id}</Tag>) : '-'}
        </div>
      ),
    },
    { title: '创建时间', dataIndex: 'createdAt', width: '20%' },
  ];
  if (props.showCompletedAt) {
    columns.push({
      title: '完成时间',
      dataIndex: 'completedAt',
      width: '20%',
      render: (v: string) => v || '-',
    });
  }
  if (props.showOperation && props.onAllot && props.onDelete) {
    columns.push({
      title: '操作',
      width: '20%',
      render: (_, row) => (
        <Space>
          {props.canAllot && (
            <ActionButton type="primary" ghost size="small" style={opBtnStyle} onClick={() => props.onAllot(row)}>
              Allocation
            </ActionButton>
          )}
          {props.canDelete && (
            <ConfirmAction title="确认删除该任务？" onOk={() => props.onDelete(row)}>
              <ActionButton size="small" danger style={opBtnStyle}>
                Delete
              </ActionButton>
            </ConfirmAction>
          )}
        </Space>
      ),
    });
  }

  return <Table rowKey="id" columns={columns} dataSource={props.list} loading={props.loading} pagination={false} />;
}
