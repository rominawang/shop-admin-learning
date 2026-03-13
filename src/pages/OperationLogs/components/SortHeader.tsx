import ActionButton from '@/utils/actionButton';
import type { SortState } from '../props';

interface Props {
  sort: SortState;
  setSort: (v: SortState) => void;
  canSort: boolean;
}

export default function SortHeader({ sort, setSort, canSort }: Props) {
  if (!canSort) return null;

  return (
    <div className="sort-btns">
      <ActionButton onClick={() => setSort({ field: 'username', order: sort.order === 'ascend' ? 'descend' : 'ascend' })}>
        账号排序
      </ActionButton>
      <ActionButton onClick={() => setSort({ field: 'time', order: sort.order === 'ascend' ? 'descend' : 'ascend' })}>
        时间排序
      </ActionButton>
    </div>
  );
}
