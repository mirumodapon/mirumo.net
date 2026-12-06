import { layout } from '../lib/layout'

export type PageHeaderProps = {
  title: string
  description?: string
}

export function PageHeader({ title, description }: PageHeaderProps) {
  return (
    <header className={layout.header}>
      <div className={layout.heading}>
        <h1 className={layout.title}>{title}</h1>
        {description && <p className={layout.description}>{description}</p>}
      </div>
    </header>
  )
}
