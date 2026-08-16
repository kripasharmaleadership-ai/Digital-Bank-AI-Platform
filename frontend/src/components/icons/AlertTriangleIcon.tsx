import type { IconProps } from './types'

export function AlertTriangleIcon({ size = 16, className }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <path d="M12 3.7 21.5 20H2.5z" />
      <path d="M12 9.5v4.4M12 16.8h.01" />
    </svg>
  )
}
