import { RadialGauge } from '../charts/RadialGauge'
import { toneForGoodness } from '../../utils/tone'

export function RiskScoreCard({ score, breakdown }: { score: number; breakdown: Array<{ label: string; value: number }> }) {
  return (
    <section className="panel">
      <h3>Risk Score</h3>
      <div className="score-card">
        <RadialGauge
          value={score}
          max={100}
          label="Composite"
          tone={toneForGoodness(score / 100)}
          formatValue={(value) => Math.round(value).toString()}
        />
        <div className="score-breakdown">
          {breakdown.map((item) => (
            <div key={item.label} className="score-row">
              <span>{item.label}</span>
              <strong>{item.value}</strong>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
