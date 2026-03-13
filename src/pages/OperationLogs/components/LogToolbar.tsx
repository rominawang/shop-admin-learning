import { DatePicker, Input, Select } from 'antd';
import ActionButton from '@/utils/actionButton';
import dayjs from 'dayjs';

interface Props {
  page: string;
  setPage: (v: string) => void;
  action: string;
  setAction: (v: string) => void;
  dateRange: [string, string] | null;
  setDateRange: (v: [string, string] | null) => void;
  onLoad: () => void;
}

export default function LogToolbar({ page, setPage, action, setAction, dateRange, setDateRange, onLoad }: Props) {
  const pickerValue = dateRange ? [dayjs(dateRange[0]), dayjs(dateRange[1])] : null;

  return (
    <div className="toolbar">
      <Select
        allowClear
        value={page || undefined}
        onChange={(v) => setPage(v || '')}
        style={{ width: 180 }}
        placeholder="按页面筛选"
        options={[
          { label: '账号管理', value: '账号管理' },
          { label: '任务分发', value: '任务分发' },
          { label: '权限管理', value: '权限管理' },
        ]}
      />
      <Input style={{ width: 220 }} value={action} onChange={(e) => setAction(e.target.value)} placeholder="按动作筛选" />
      <DatePicker.RangePicker
        value={pickerValue as any}
        onChange={(v) => {
          if (!v || !v[0] || !v[1]) {
            setDateRange(null);
            return;
          }
          setDateRange([v[0].format('YYYY-MM-DD'), v[1].format('YYYY-MM-DD')]);
        }}
        allowClear
        style={{ width: 260 }}
        placeholder={['开始日期', '结束日期']}
      />
      <ActionButton type="primary" onClick={onLoad}>
        Load
      </ActionButton>
    </div>
  );
}
