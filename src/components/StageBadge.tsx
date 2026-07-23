export function StageBadge({
  label,
  variant = 'default',
}: {
  label: string;
  variant?: 'default' | 'overdue' | 'done';
}) {
  return <span className={`stage-badge stage-badge--${variant}`}>{label}</span>;
}
