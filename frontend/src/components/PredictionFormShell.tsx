import type { FormEvent, ReactNode } from 'react'

type Props = {
  title: string
  description: string
  onSubmit: (event: FormEvent<HTMLFormElement>) => void
  children: ReactNode
  actions?: ReactNode
}

export function PredictionFormShell({ title, description, onSubmit, children, actions }: Props) {
  return (
    <section className="panel">
      <div className="panel-head">
        <div>
          <h3>{title}</h3>
          <p>{description}</p>
        </div>
        {actions}
      </div>
      <form className="prediction-form" onSubmit={onSubmit}>
        {children}
      </form>
    </section>
  )
}