import { CtpIcon } from '@mirumo/catppuccin-ui'
import type { PageLink } from '../config'
import { layout } from '../lib/layout'

export type PageHeaderProps = {
  title: string
  description?: string
  back?: PageLink
}

export function PageHeader({ title, description, back }: PageHeaderProps) {
  return (
    <header className={layout.header}>
      <div className={layout.heading}>
        <h1 className={layout.title}>{title}</h1>
        {description && <p className={layout.description}>{description}</p>}
      </div>
      {back && (
        <a href={back.href} className={layout.back}>
          <CtpIcon name="arrow-left" className={layout.backIcon} />
          {back.label}
        </a>
      )}
    </header>
  )
}
