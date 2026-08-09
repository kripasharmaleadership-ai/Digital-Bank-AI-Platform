import type { ReactNode } from 'react'
import type { BookCapability } from '../../config/bookCapabilities'
import { EmptyState } from './EmptyState'

export function CapabilityGate({ capability, children }: { capability: BookCapability; children: ReactNode }) {
  if (!capability.implemented) {
    return (
      <EmptyState
        title={capability.title}
        message={`Introduced in ${capability.chapter} — ${capability.title}`}
      />
    )
  }
  return <>{children}</>
}
