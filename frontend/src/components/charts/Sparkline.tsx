type SparklineProps = {
  data: number[]
  width?: number
  height?: number
  tone?: 'accent' | 'success' | 'warning' | 'error'
  showArea?: boolean
  showLastPoint?: boolean
}

const TONE_STROKE: Record<string, string> = {
  accent: 'var(--accent, var(--blue))',
  success: 'var(--success)',
  warning: 'var(--warning)',
  error: 'var(--error)',
}

export function Sparkline({ data, width = 120, height = 36, tone = 'accent', showArea = true, showLastPoint = true }: SparklineProps) {
  if (data.length < 2) return null

  const min = Math.min(...data)
  const max = Math.max(...data)
  const range = max - min || 1
  const points = data.map((value, index) => ({
    x: (index / (data.length - 1)) * width,
    y: height - ((value - min) / range) * height,
  }))
  const linePath = points.map((point, index) => `${index === 0 ? 'M' : 'L'}${point.x.toFixed(2)},${point.y.toFixed(2)}`).join(' ')
  const areaPath = `${linePath} L${width},${height} L0,${height} Z`
  const stroke = TONE_STROKE[tone]
  const last = points[points.length - 1]

  return (
    <svg width={width} height={height} viewBox={`0 0 ${width} ${height}`} className="sparkline" aria-hidden="true">
      {showArea ? <path d={areaPath} fill={stroke} opacity={0.12} stroke="none" /> : null}
      <path d={linePath} fill="none" stroke={stroke} strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" />
      {showLastPoint ? <circle cx={last.x} cy={last.y} r={3} fill={stroke} stroke="var(--panel)" strokeWidth={2} /> : null}
    </svg>
  )
}
