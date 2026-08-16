type LineChartSeries = { label: string; data: number[]; color: 'series-1' | 'series-2' }

type LineChartProps = {
  series: LineChartSeries[]
  width?: number
  height?: number
  markerRatio?: number
}

const SERIES_VAR: Record<string, string> = {
  'series-1': 'var(--series-1)',
  'series-2': 'var(--series-2)',
}

export function LineChart({ series, width = 320, height = 140, markerRatio }: LineChartProps) {
  const allValues = series.flatMap((item) => item.data)
  const min = Math.min(...allValues, 0)
  const max = Math.max(...allValues, 1)
  const range = max - min || 1
  const padding = 8

  function toPath(data: number[]) {
    return data
      .map((value, index) => {
        const x = padding + (index / (data.length - 1)) * (width - padding * 2)
        const y = height - padding - ((value - min) / range) * (height - padding * 2)
        return `${index === 0 ? 'M' : 'L'}${x.toFixed(2)},${y.toFixed(2)}`
      })
      .join(' ')
  }

  return (
    <div className="line-chart">
      <svg width={width} height={height} viewBox={`0 0 ${width} ${height}`}>
        {markerRatio !== undefined ? (
          <line
            x1={padding + markerRatio * (width - padding * 2)}
            x2={padding + markerRatio * (width - padding * 2)}
            y1={padding}
            y2={height - padding}
            stroke="var(--border)"
            strokeWidth={2}
            strokeDasharray="4 3"
          />
        ) : null}
        {series.map((item) => (
          <path key={item.label} d={toPath(item.data)} fill="none" stroke={SERIES_VAR[item.color]} strokeWidth={2.4} strokeLinecap="round" strokeLinejoin="round" />
        ))}
      </svg>
      <div className="line-chart-legend">
        {series.map((item) => (
          <span key={item.label} className="line-chart-legend-item">
            <i style={{ background: SERIES_VAR[item.color] }} />
            {item.label}
          </span>
        ))}
      </div>
    </div>
  )
}
