type Props = {
  title: string
  description: string
}

export function PageHeader({ title, description }: Props) {
  return (
    <header className="page-header">
      <div>
        <p className="eyebrow">Enterprise ML engineering</p>
        <h2>{title}</h2>
        <p className="page-description">{description}</p>
      </div>
    </header>
  )
}
