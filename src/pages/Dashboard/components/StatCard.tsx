import type { StatItem } from '../props';

interface Props {
  item: StatItem;
}

export default function StatCard({ item }: Props) {
  return (
    <div className="stat-card">
      <div style={{ color: '#6b7280', marginBottom: 12 }}>{item.label}</div>
      <div className="stat-num">{item.value}</div>
    </div>
  );
}
