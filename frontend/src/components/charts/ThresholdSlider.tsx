import { useMemo } from 'react'
import { LineChart } from './LineChart'

type ThresholdSliderProps = {
  value: number
  onChange: (value: number) => void
  min?: number
  max?: number
  step?: number
  // Client-side illustrative curves derived from the single mock data point this
  // app has today (currentThreshold/precision/recall). A real backend would
  // expose a threshold-sweep endpoint to replace these interpolators.
  precisionAtValue: (value: number) => number
  recallAtValue: (value: number) => number
}

const SAMPLE_COUNT = 21

export function ThresholdSlider({ value, onChange, min = 0, max = 1, step = 0.01, precisionAtValue, recallAtValue }: ThresholdSliderProps) {
  const { precisionSeries, recallSeries } = useMemo(() => {
    const precisionSeries: number[] = []
    const recallSeries: number[] = []
    for (let i = 0; i < SAMPLE_COUNT; i += 1) {
      const v = min + ((max - min) * i) / (SAMPLE_COUNT - 1)
      precisionSeries.push(precisionAtValue(v))
      recallSeries.push(recallAtValue(v))
    }
    return { precisionSeries, recallSeries }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [min, max])

  const markerRatio = (value - min) / (max - min || 1)

  return (
    <div className="threshold-slider">
      <LineChart
        series={[
          { label: 'Precision', data: precisionSeries, color: 'series-1' },
          { label: 'Recall', data: recallSeries, color: 'series-2' },
        ]}
        markerRatio={markerRatio}
      />
      <input
        type="range"
        className="range-input"
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={(event) => onChange(Number(event.target.value))}
        aria-label="Fraud decision threshold"
      />
      <div className="threshold-slider-readout">
        <span>
          Threshold: <strong>{value.toFixed(2)}</strong>
        </span>
        <span>
          Precision: <strong>{precisionAtValue(value).toFixed(2)}</strong>
        </span>
        <span>
          Recall: <strong>{recallAtValue(value).toFixed(2)}</strong>
        </span>
      </div>
    </div>
  )
}
