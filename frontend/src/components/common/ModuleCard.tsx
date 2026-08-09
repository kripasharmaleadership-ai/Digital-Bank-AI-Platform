import { Link } from 'react-router-dom'
import type { ModuleDef } from '../navigation/moduleConfig'

export function ModuleCard({ module, statValue, statLabel }: { module: ModuleDef; statValue: string; statLabel: string }) {
  return (
    <Link to={module.pages[0].to} className={`module-card accent-${module.accent}`}>
      <div className="module-card-icon">{module.shortCode}</div>
      <h3>{module.label}</h3>
      <p>{module.description}</p>
      <div className="module-card-stat">
        <strong>{statValue}</strong>
        <span>{statLabel}</span>
      </div>
    </Link>
  )
}
