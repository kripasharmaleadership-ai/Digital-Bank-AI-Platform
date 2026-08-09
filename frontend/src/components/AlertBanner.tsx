type Props = {
  title: string
  message: string
}

export function AlertBanner({ title, message }: Props) {
  return (
    <div className="alert-banner">
      <strong>{title}</strong>
      <p>{message}</p>
    </div>
  )
}