export function RiskBadge({ level }: { level: 'LOW' | 'MEDIUM' | 'HIGH' }) {
  const tone = level === 'LOW' ? 'success' : level === 'MEDIUM' ? 'warning' : 'error'
  return <span className={`risk-badge ${tone}`}>{level}</span>
}
