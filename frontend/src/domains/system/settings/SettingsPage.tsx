import { PageHeader } from '../../../components/navigation/PageHeader'
import { SectionHeader } from '../../../components/common/SectionHeader'

export function SettingsPage() {
  return (
    <div className="page-stack">
      <PageHeader title="Settings" description="Basic platform settings placeholder for future configuration screens." />
      <section className="panel">
        <SectionHeader title="Environment" />
        <p>DEV</p>
        <SectionHeader title="Notifications" />
        <p>Notification preferences and profile settings will be added in future chapters.</p>
      </section>
    </div>
  )
}
