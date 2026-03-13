import { Space, Table, Tag } from 'antd';
import type { ColumnsType } from 'antd/es/table';
import type { UserItem } from '@/types/user';
import { roleText } from '@/constants/roles';
import ConfirmAction from '@/utils/confirmAction';
import { statusTag } from '@/utils/tableColumns';
import ActionButton from '@/utils/actionButton';

interface Props {
  list: UserItem[];
  loading: boolean;
  current: number;
  total: number;
  pageSize: number;
  onPage: (page: number, pageSize: number) => void;
  onEdit: (row: UserItem) => void;
  onDelete: (row: UserItem) => void;
  canEdit: boolean;
  canDelete: boolean;
  onPassword: (row: UserItem) => void;
}

export default function AccountTable(props: Props) {
  const opBtnStyle = { paddingInline: 12, paddingBlock: 6 };
  const columns: ColumnsType<UserItem> = [
    { title: '账号名', dataIndex: 'username' },
    { title: '手机号', dataIndex: 'phone' },
    {
      title: '角色',
      dataIndex: 'role',
      render: (value: UserItem['role']) => <Tag color="blue">{roleText[value]}</Tag>,
    },
    { title: '状态', dataIndex: 'status', render: statusTag },
    {
      title: '操作',
      render: (_, row) => (
        <Space>
          {props.canEdit && (
            <ActionButton type="primary" ghost size="small" style={opBtnStyle} onClick={() => props.onEdit(row)}>
              Edit
            </ActionButton>
          )}
          {props.canDelete && (
            <ConfirmAction onOk={() => props.onDelete(row)} title="确认删除该账号？">
              <ActionButton size="small" danger style={opBtnStyle}>
                Delete
              </ActionButton>
            </ConfirmAction>
          )}
          <ActionButton size="small" type="primary" ghost style={opBtnStyle} onClick={() => props.onPassword(row)}>
            Update password
          </ActionButton>
        </Space>
      ),
    },
  ];

  return (
    <Table
      rowKey="id"
      columns={columns}
      dataSource={props.list}
      loading={props.loading}
      pagination={{
        current: props.current,
        total: props.total,
        pageSize: props.pageSize,
        showSizeChanger: true,
        pageSizeOptions: [10, 20, 50, 100],
        onChange: props.onPage,
      }}
    />
  );
}
