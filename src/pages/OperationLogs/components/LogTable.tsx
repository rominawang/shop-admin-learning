import { Table } from 'antd';
import type { LogItem } from '@/types/log';
import type { SortState } from '../props';

interface Props {
  list: LogItem[];
  loading: boolean;
  sort: SortState;
  setSort: (v: SortState) => void;
  canSort: boolean;
}

export default function LogTable({ list, loading, sort, setSort, canSort }: Props) {
  return (
    <div className="log-table-wrap">
      <Table
      rowKey="id"
      loading={loading}
      dataSource={list}
      pagination={false}
      columns={[
        {
          title: '账号名',
          dataIndex: 'username',
          width: '25%',
          sorter: canSort ? true : false,
          sortDirections: canSort ? ['ascend', 'descend'] : undefined,
          sortOrder: sort.field === 'username' ? sort.order : null,
        },
        {
          title: '时间',
          dataIndex: 'time',
          width: '25%',
            onCell: () => ({ style: { backgroundColor: '#fff' } }),
          sorter: canSort ? true : false,
          sortDirections: canSort ? ['ascend', 'descend'] : undefined,
          sortOrder: sort.field === 'time' ? sort.order : null,
        },
        { title: '页面', dataIndex: 'page', width: '25%' },
        { title: '操作', dataIndex: 'action', width: '25%' },
      ]}
      onChange={(_, __, sorter) => {
        if (!canSort) return;
        const field = (Array.isArray(sorter) ? sorter[0] : sorter)?.field;
        const order = (Array.isArray(sorter) ? sorter[0] : sorter)?.order;
        if (!field || !order) return;
        if (field !== 'username' && field !== 'time') return;
        setSort({ field, order });
      }}
    />
    </div>
  );
}
