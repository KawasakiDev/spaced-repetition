export function StageBadge({
  label,
  variant = 'default',
}: {
  label: string;
  variant?: 'default' | 'overdue' | 'done' | 'great' | 'struggled';
}) {
  return <span className={`stage-badge stage-badge--${variant}`}>{label}</span>;
}
