import { Link } from 'react-router-dom'

export function TopBar() {
  return (
    <header className="topbar">
      <Link to="/dashboard" className="brand-link">
        <div className="brand-mark">DB</div>
        <div>
          <strong>Digital Bank</strong>
          <span>AI Platform</span>
        </div>
      </Link>
      <div className="topbar-actions">
        <span className="env-badge">DEV</span>
        <button type="button" className="icon-button" aria-label="Notifications placeholder">Notifications</button>
        <Link to="/settings" className="icon-button" aria-label="Settings">Settings</Link>
        <button type="button" className="profile-chip" aria-label="User profile placeholder">
          User Profile
        </button>
      </div>
    </header>
  )
}
