export type NotificationItem = {
  id: string
  tone: 'success' | 'warning' | 'error'
  message: string
  timestamp: string
}

export const notificationsMock: NotificationItem[] = [
  { id: 'n1', tone: 'warning', message: 'Fraud model recall dropped from 0.91 to 0.74', timestamp: '12 min ago' },
  { id: 'n2', tone: 'success', message: 'Churn model retraining completed successfully', timestamp: '1 hr ago' },
  { id: 'n3', tone: 'error', message: 'Credit risk API latency exceeded p95 target', timestamp: '3 hr ago' },
]
