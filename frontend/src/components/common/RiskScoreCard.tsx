export function RiskScoreCard({ score, breakdown }: { score: number; breakdown: Array<{ label: string; value: number }> }) {
  return (
    <section className="panel">
      <h3>Risk Score</h3>
      <div className="score-card">
        <div className="score-circle">
          <strong>{score}</strong>
          <span>Composite</span>
        </div>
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
