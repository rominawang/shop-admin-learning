import { Input } from 'antd';
import ActionButton from '@/utils/actionButton';

interface Props {
  keyword: string;
  setKeyword: (v: string) => void;
  onLoad: () => void;
  onAdd: () => void;
  canAdd: boolean;
}

export default function AccountToolbar({ keyword, setKeyword, onLoad, onAdd, canAdd }: Props) {
  return (
    <div className="toolbar">
      <Input
        style={{ width: 240 }}
        value={keyword}
        onChange={(e) => setKeyword(e.target.value)}
        onPressEnter={onLoad}
        placeholder="搜账号或手机号"
      />
      <ActionButton onClick={onLoad}>Load</ActionButton>
      {canAdd && (
        <ActionButton type="primary" onClick={onAdd}>
          Add
        </ActionButton>
      )}
    </div>
  );
}
