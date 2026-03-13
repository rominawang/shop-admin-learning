import { Table, Space } from 'antd';
import type { ColumnsType } from 'antd/es/table';
import type { TaskItem } from '@/types/task';
import ActionButton from '@/utils/actionButton';
import ConfirmAction from '@/utils/confirmAction';

interface Props {
  list: TaskItem[];
  loading: boolean;
  withComplete?: boolean;
  showCompletedAt?: boolean;
  equalWidth?: boolean;
  onComplete?: (row: TaskItem) => void;
}

const statusText = { todo: '未开始', done: '已完成' };

export default function TaskListTable({ list, loading, withComplete, showCompletedAt, equalWidth, onComplete }: Props) {
  const opBtnStyle = { paddingInline: 12, paddingBlock: 6 };
  const columns: ColumnsType<TaskItem> = [
    { title: '任务名', dataIndex: 'name' },
    { title: '任务内容', dataIndex: 'content' },
    {
      title: '任务状态',
      dataIndex: 'status',
      render: (v: TaskItem['status']) => statusText[v],
    },
  ];
  if (showCompletedAt) {
    columns.push({
      title: '完成时间',
      dataIndex: 'completedAt',
      render: (v: string) => v || '-',
    });
  }
  if (withComplete && onComplete) {
    columns.push({
      title: '操作',
      render: (_, row) => (
        <Space>
          <ConfirmAction title="确认已完成该任务？" onOk={() => onComplete(row)}>
            <ActionButton size="small" type="primary" ghost style={opBtnStyle}>
              Complete
            </ActionButton>
          </ConfirmAction>
        </Space>
      ),
    });
  }
  const colWidth = `${(100 / Math.max(columns.length, 1)).toFixed(2)}%`;
  const normalizedColumns = equalWidth ? columns.map((c) => ({ ...c, width: (c as any).width ?? colWidth })) : columns;

  return (
    <Table
      rowKey="id"
      columns={normalizedColumns}
      tableLayout={equalWidth ? 'fixed' : undefined}
      dataSource={list}
      loading={loading}
      pagination={false}
    />
  );
}
