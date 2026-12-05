import { CtpThemeToggle } from '@mirumo/catppuccin-ui'
import { useThemeMode } from '@mirumo/feat-ui'
import { themeStorageKey, type PageConfig } from '../config'
import type { PageDocument } from '../lib/document'
import { layout } from '../lib/layout'
import { resolvePage } from '../lib/resolve'
import { PageContent } from './PageContent'
import { PageHeader } from './PageHeader'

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
        <PageHeader title={document.title} description={document.description} back={back} />
        <PageContent html={document.html} components={config.components} />
      </main>
      <div className={layout.theme}>
        <CtpThemeToggle mode={theme} onChange={setTheme} labels={themeLabels} iconOnly />
      </div>
    </div>
  )
}
