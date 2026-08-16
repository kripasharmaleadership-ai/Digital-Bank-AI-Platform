import { useEffect, useState } from 'react'
import { useQuery } from '@tanstack/react-query'
import { PageHeader } from '../../../components/navigation/PageHeader'
import { SectionHeader } from '../../../components/common/SectionHeader'
import { MetricCard } from '../../../components/common/MetricCard'
import { LoadingState } from '../../../components/common/LoadingState'
import { ErrorState } from '../../../components/common/ErrorState'
import { CapabilityGate } from '../../../components/common/CapabilityGate'
import { ThresholdSlider } from '../../../components/charts/ThresholdSlider'
import { bookCapabilities } from '../../../config/bookCapabilities'
import { getFraudMetrics } from '../../../services/api/fraudApi'

export function FraudThresholdsPage() {
  const { data, isPending, isError } = useQuery({ queryKey: ['fraud', 'thresholds'], queryFn: getFraudMetrics })
  const threshold = data?.data
  const [value, setValue] = useState(0.5)

  useEffect(() => {
    if (threshold) setValue(threshold.currentThreshold)
  }, [threshold])

  return (
    <div className="page-stack">
      <PageHeader title="Threshold Optimization" description="Adjust the decision threshold and see the illustrative precision/recall tradeoff." />
      <CapabilityGate capability={bookCapabilities.thresholds}>
        {isPending ? <LoadingState label="Loading threshold metrics" /> : null}
        {isError ? <ErrorState title="Threshold metrics unavailable" message="We could not load fraud threshold metrics. Please try again." /> : null}
        {threshold ? (
          <>
            <section className="metrics-grid">
              <MetricCard label="Current threshold" value={threshold.currentThreshold.toFixed(2)} hint="In production today" />
              <MetricCard label="False positive rate" value={`${(threshold.falsePositiveRate * 100).toFixed(1)}%`} hint="At the current threshold" tone="warning" />
              <MetricCard label="Estimated fraud captured" value={`${(threshold.estimatedFraudCaptured * 100).toFixed(0)}%`} hint="At the current threshold" tone="success" />
            </section>
            <section className="panel">
              <SectionHeader
                title="Threshold Tuning"
                description="Precision/recall curves are illustrative client-side interpolations from the current evaluation point — a real backend would expose a threshold-sweep endpoint."
              />
              <ThresholdSlider
                value={value}
                onChange={setValue}
                precisionAtValue={(v) => Math.min(0.99, Math.max(0.5, threshold.precision + (v - threshold.currentThreshold) * 0.35))}
                recallAtValue={(v) => Math.min(0.99, Math.max(0.05, threshold.recall - (v - threshold.currentThreshold) * 0.55))}
              />
            </section>
          </>
        ) : null}
      </CapabilityGate>
    </div>
  )
}
