import ActionButton from '@/utils/actionButton';

interface Props {
  onAdd: () => void;
  canAdd: boolean;
}

export default function TaskToolbar({ onAdd, canAdd }: Props) {
  return (
    <div className="toolbar">
      {canAdd && (
        <ActionButton type="primary" onClick={onAdd}>
          Add Task
        </ActionButton>
      )}
    </div>
  );
}
