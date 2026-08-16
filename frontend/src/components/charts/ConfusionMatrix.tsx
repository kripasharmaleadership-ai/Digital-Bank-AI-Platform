import type { CSSProperties } from 'react'

type ConfusionMatrixProps = {
  truePositive: number
  falsePositive: number
  falseNegative: number
  trueNegative: number
  labels?: { positive: string; negative: string }
}

type Cell = { key: string; title: string; count: number; correct: boolean; opacity: number }

function intensity(count: number, rowTotal: number): number {
  if (rowTotal === 0) return 0
  return count / rowTotal
}

function Cell({ cell }: { cell: Cell }) {
  const tone = cell.correct ? 'success' : 'error'
  const style = { '--cell-opacity': Math.max(0.14, cell.opacity) } as CSSProperties
  return (
    <div className={`confusion-cell tone-${tone}`} style={style}>
      <strong>{cell.count.toLocaleString()}</strong>
      <span>{cell.title}</span>
    </div>
  )
}

export function ConfusionMatrix({ truePositive, falsePositive, falseNegative, trueNegative, labels }: ConfusionMatrixProps) {
  const positiveLabel = labels?.positive ?? 'Fraud'
  const negativeLabel = labels?.negative ?? 'Legitimate'
  const actualPositiveTotal = truePositive + falseNegative
  const actualNegativeTotal = falsePositive + trueNegative

  const tp: Cell = { key: 'tp', title: 'True Positive', count: truePositive, correct: true, opacity: intensity(truePositive, actualPositiveTotal) }
  const fn: Cell = { key: 'fn', title: 'False Negative', count: falseNegative, correct: false, opacity: intensity(falseNegative, actualPositiveTotal) }
  const fp: Cell = { key: 'fp', title: 'False Positive', count: falsePositive, correct: false, opacity: intensity(falsePositive, actualNegativeTotal) }
  const tn: Cell = { key: 'tn', title: 'True Negative', count: trueNegative, correct: true, opacity: intensity(trueNegative, actualNegativeTotal) }

  return (
    <div className="confusion-matrix">
      <div className="confusion-matrix-corner" />
      <div className="confusion-matrix-col-label">Predicted {positiveLabel}</div>
      <div className="confusion-matrix-col-label">Predicted {negativeLabel}</div>

      <div className="confusion-matrix-row-label">Actual {positiveLabel}</div>
      <Cell cell={tp} />
      <Cell cell={fn} />

      <div className="confusion-matrix-row-label">Actual {negativeLabel}</div>
      <Cell cell={fp} />
      <Cell cell={tn} />
    </div>
  )
}
