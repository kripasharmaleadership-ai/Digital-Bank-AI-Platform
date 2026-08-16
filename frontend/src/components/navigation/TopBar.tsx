import { Link } from 'react-router-dom'
import { useQuery } from '@tanstack/react-query'
import { Dropdown } from './Dropdown'
import { BellIcon } from '../icons/BellIcon'
import { UserIcon } from '../icons/UserIcon'
import { CheckCircleIcon } from '../icons/CheckCircleIcon'
import { AlertTriangleIcon } from '../icons/AlertTriangleIcon'
import { XCircleIcon } from '../icons/XCircleIcon'
import { getNotifications } from '../../services/api/notificationsApi'
import type { NotificationItem } from '../../mocks/notifications'

const TONE_ICON: Record<NotificationItem['tone'], typeof CheckCircleIcon> = {
  success: CheckCircleIcon,
  warning: AlertTriangleIcon,
  error: XCircleIcon,
}

export function TopBar() {
  const notifications = useQuery({ queryKey: ['notifications'], queryFn: getNotifications })
  const items = notifications.data?.data ?? []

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

        <Dropdown
          trigger={(props) => (
            <button type="button" className="icon-button" aria-label={`Notifications (${items.length})`} {...props}>
              <BellIcon />
              {items.length > 0 ? <span className="notification-count">{items.length}</span> : null}
            </button>
          )}
        >
          <div className="dropdown-heading">Notifications</div>
          {items.length === 0 ? (
            <div className="dropdown-empty">You're all caught up.</div>
          ) : (
            items.map((item) => {
              const Icon = TONE_ICON[item.tone]
              return (
                <div key={item.id} className={`notification-item tone-${item.tone}`}>
                  <Icon size={15} />
                  <div>
                    <p>{item.message}</p>
                    <small>{item.timestamp}</small>
                  </div>
                </div>
              )
            })
          )}
        </Dropdown>

        <Link to="/settings" className="icon-button" aria-label="Settings">
          Settings
        </Link>

        <Dropdown
          trigger={(props) => (
            <button type="button" className="profile-chip" aria-label="Account menu" {...props}>
              <UserIcon size={16} />
              Reader
            </button>
          )}
        >
          <div className="dropdown-heading">Signed in as Reader</div>
          <Link to="/settings" className="dropdown-item">
            Settings
          </Link>
          <button type="button" className="dropdown-item" disabled title="Not available in the book scaffold">
            Sign out
          </button>
        </Dropdown>
      </div>
    </header>
  )
}
