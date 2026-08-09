export function StatusBadge({ label, tone = 'neutral' }: { label: string; tone?: 'neutral' | 'success' | 'warning' | 'error' | 'info' }) {
  return <span className={`status-badge ${tone}`}>{label}</span>
}
