type PagePlaceholderProps = {
  title: string
  eyebrow: string
  description: string
}

function PagePlaceholder({ title, eyebrow, description }: PagePlaceholderProps): React.JSX.Element {
  return (
    <div className="page-placeholder">
      <span className="eyebrow">{eyebrow}</span>
      <h1>{title}</h1>
      <p>{description}</p>
    </div>
  )
}

export default PagePlaceholder
