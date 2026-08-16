import { useState } from 'react'
import { PageHeader } from '../../../components/navigation/PageHeader'
import { SectionHeader } from '../../../components/common/SectionHeader'
import { useToast } from '../../../app/providers/ToastProvider'

const environments = ['DEV', 'STAGING', 'PRODUCTION']

const notificationToggles = [
  { key: 'modelAlerts', label: 'Model performance alerts', description: 'Notify when precision, recall, or drift crosses a threshold.' },
  { key: 'deployments', label: 'Deployment notifications', description: 'Notify when a model is promoted between environments.' },
  { key: 'incidents', label: 'Production incidents', description: 'Notify on API errors and latency-target breaches.' },
]

export function SettingsPage() {
  const { showToast } = useToast()
  const [environment, setEnvironment] = useState('DEV')
  const [toggles, setToggles] = useState<Record<string, boolean>>({
    modelAlerts: true,
    deployments: true,
    incidents: false,
  })

  return (
    <div className="page-stack">
      <PageHeader title="Settings" description="Basic platform settings placeholder for future configuration screens." />
      <section className="panel">
        <SectionHeader title="Environment" description="Which environment this console is currently pointed at." />
        <label className="environment-select">
          <span>Active environment</span>
          <select
            value={environment}
            onChange={(event) => {
              setEnvironment(event.target.value)
              showToast('info', `Environment switched to ${event.target.value} (visual only in this scaffold)`)
            }}
          >
            {environments.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>
        </label>
      </section>
      <section className="panel">
        <SectionHeader title="Notifications" description="Notification preferences and profile settings will be added in future chapters." />
        <div className="toggle-list">
          {notificationToggles.map((toggle) => (
            <label key={toggle.key} className="toggle-row">
              <div>
                <strong>{toggle.label}</strong>
                <p>{toggle.description}</p>
              </div>
              <span className={`toggle-switch ${toggles[toggle.key] ? 'on' : ''}`}>
                <input
                  type="checkbox"
                  checked={toggles[toggle.key]}
                  onChange={() => setToggles((current) => ({ ...current, [toggle.key]: !current[toggle.key] }))}
                  aria-label={toggle.label}
                />
                <span className="toggle-switch-thumb" />
              </span>
            </label>
          ))}
        </div>
      </section>
    </div>
  )
}
