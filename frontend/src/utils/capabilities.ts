import { bookCapabilities } from '../config/bookCapabilities'

export function capabilityCopy(key: keyof typeof bookCapabilities): string {
  const capability = bookCapabilities[key]
  if (capability.implemented) {
    return capability.summary
  }
  return `Introduced in ${capability.chapter} — ${capability.title}`
}
