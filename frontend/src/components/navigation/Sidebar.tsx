import { NavLink } from 'react-router-dom'
import { navigationGroups } from './navigationConfig'

export function Sidebar() {
  return (
    <aside className="sidebar" aria-label="Primary navigation">
      <div className="sidebar-brand">
        <div className="brand-mark">DB</div>
        <div>
          <strong>Digital Bank</strong>
          <span>AI Platform</span>
        </div>
      </div>
      <div className="sidebar-scroll">
        {navigationGroups.map((group) => (
          <details key={group.label} className="nav-group" open>
            <summary>{group.label}</summary>
            <nav>
              {group.items.map((item) => (
                <NavLink key={item.to} to={item.to} className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}>
                  {item.label}
                </NavLink>
              ))}
            </nav>
          </details>
        ))}
      </div>
    </aside>
  )
}
