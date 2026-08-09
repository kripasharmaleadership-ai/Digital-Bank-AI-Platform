type Props = {
  stage: 'development' | 'staging' | 'production' | 'placeholder'
}

export function ModelStatusBadge({ stage }: Props) {
  return <span className={`status-badge ${stage}`}>{stage}</span>
}