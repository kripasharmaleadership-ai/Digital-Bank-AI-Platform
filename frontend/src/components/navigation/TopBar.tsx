export function TopBar() {
  return (
    <header className="topbar">
      <div>
        <span className="eyebrow">Enterprise banking AI</span>
        <h1>Digital Bank AI Platform</h1>
      </div>
      <div className="topbar-actions">
        <span className="env-badge">DEV</span>
        <button type="button" className="icon-button" aria-label="Notifications placeholder">Notifications</button>
        <button type="button" className="profile-chip" aria-label="User profile placeholder">
          User Profile
        </button>
      </div>
    </header>
  )
}
