import { useState } from 'react'
import { EmptyState } from '../../components/EmptyState'

const tabs = ['Customer 360', 'Churn Prediction', 'Segmentation'] as const

type Tab = (typeof tabs)[number]

export function CustomerIntelligencePage() {
  const [tab, setTab] = useState<Tab>('Customer 360')

  return (
    <div className="page-stack">
      <div className="tab-row">
        {tabs.map((item) => (
          <button key={item} type="button" className={item === tab ? 'tab active' : 'tab'} onClick={() => setTab(item)}>
            {item}
          </button>
        ))}
      </div>
      <EmptyState
        title={tab}
        message={`This capability will be implemented in Chapter X. The current scaffold preserves the route, layout, and service boundary for ${tab.toLowerCase()}.`}
      />
    </div>
  )
}