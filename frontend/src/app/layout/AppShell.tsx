import { Outlet } from 'react-router-dom'
import { Sidebar } from '../../components/navigation/Sidebar'
import { TopBar } from '../../components/navigation/TopBar'
import { Breadcrumbs } from '../../components/navigation/Breadcrumbs'

export function AppShell() {
  return (
    <div className="app-shell">
      <Sidebar />
      <div className="app-main-column">
        <TopBar />
        <main className="app-main">
          <Breadcrumbs />
          <Outlet />
        </main>
      </div>
    </div>
  )
}
