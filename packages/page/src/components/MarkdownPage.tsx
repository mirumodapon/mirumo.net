import { CtpIcon, CtpThemeToggle } from '@mirumo/catppuccin-ui'
import { useThemeMode } from '@mirumo/feat-ui'
import { themeStorageKey, type PageConfig } from '../config'
import type { PageDocument } from '../lib/document'
import { layout } from '../lib/layout'
import { resolvePage } from '../lib/resolve'
import { PageContent } from './PageContent'

export type MarkdownPageProps = {
  config?: PageConfig
  document: PageDocument
}

export function MarkdownPage({ config = {}, document }: MarkdownPageProps) {
  const [theme, setTheme] = useThemeMode(themeStorageKey)
  const { back, themeLabels } = resolvePage(config, document)
  return (
    <div className={layout.shell}>
      <main className={layout.main}>
        <header className={layout.header}>
          <div className={layout.heading}>
            <h1 className={layout.title}>{document.title}</h1>
            {document.description && <p className={layout.description}>{document.description}</p>}
          </div>
          {back && (
            <a href={back.href} className={layout.back}>
              <CtpIcon name="arrow-left" className={layout.backIcon} />
              {back.label}
            </a>
          )}
        </header>
        <PageContent html={document.html} components={config.components} />
      </main>
      <div className={layout.theme}>
        <CtpThemeToggle mode={theme} onChange={setTheme} labels={themeLabels} iconOnly />
      </div>
    </div>
  )
}
