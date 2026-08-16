import { useEffect, useRef, useState, type ReactNode } from 'react'
import { useLocation } from 'react-router-dom'

type DropdownProps = {
  trigger: (props: { onClick: () => void; 'aria-expanded': boolean }) => ReactNode
  align?: 'left' | 'right'
  children: ReactNode
}

export function Dropdown({ trigger, align = 'right', children }: DropdownProps) {
  const [open, setOpen] = useState(false)
  const containerRef = useRef<HTMLDivElement>(null)
  const location = useLocation()

  useEffect(() => {
    setOpen(false)
  }, [location.pathname])

  useEffect(() => {
    if (!open) return

    function handlePointerDown(event: MouseEvent) {
      if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
        setOpen(false)
      }
    }
    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === 'Escape') setOpen(false)
    }

    document.addEventListener('mousedown', handlePointerDown)
    document.addEventListener('keydown', handleKeyDown)
    return () => {
      document.removeEventListener('mousedown', handlePointerDown)
      document.removeEventListener('keydown', handleKeyDown)
    }
  }, [open])

  return (
    <div className="dropdown" ref={containerRef}>
      {trigger({ onClick: () => setOpen((current) => !current), 'aria-expanded': open })}
      {open ? (
        <div className={`dropdown-menu dropdown-menu-${align}`} role="menu">
          {children}
        </div>
      ) : null}
    </div>
  )
}
