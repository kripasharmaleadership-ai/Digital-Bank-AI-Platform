import { NavLink } from 'react-router-dom'

const items = [
  { to: '/', label: 'Overview' },
  { to: '/customer-intelligence', label: 'Customer Intelligence' },
  { to: '/credit-intelligence', label: 'Credit Intelligence' },
  { to: '/fraud-intelligence', label: 'Fraud Intelligence' },
  { to: '/ml-operations', label: 'ML Operations' },
]

export function Navigation() {
  return (
    <aside className="navigation">
      <div className="brand-block">
        <div className="brand-mark">DB</div>
        <div>
          <p className="eyebrow">Digital Bank</p>
          <h1>AI Platform</h1>
        </div>
      </div>
      <nav>
        {items.map((item) => (
          <NavLink
            key={item.to}
            to={item.to}
            className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}
          >
            {item.label}
          </NavLink>
        ))}
      </nav>
      <div className="navigation-footnote">Educational enterprise scaffold</div>
    </aside>
  )
}
