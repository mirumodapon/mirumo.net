import { CtpEmptyState, CtpSearchField, CtpThemeToggle } from '@mirumo/catppuccin-ui'
import { useThemeMode } from '@mirumo/feat-ui'
import { useEffect, useMemo, useState } from 'react'
import { AppCard } from './AppCard'
import { countTags, filterApps, type AppEntry, type AppFilter } from './apps'
import { TagFilter } from './TagFilter'
import { writeFilter } from './urlState'

export type AppProps = { apps: readonly AppEntry[]; initialFilter?: AppFilter }

export function App({ apps, initialFilter = { query: '', tags: [] } }: AppProps) {
  const [query, setQuery] = useState(initialFilter.query)
  const [tags, setTags] = useState<readonly string[]>(initialFilter.tags)
  const [theme, setTheme] = useThemeMode('apps-list:theme')

  const visible = useMemo(() => filterApps(apps, { query, tags }), [apps, query, tags])
  const tagCounts = useMemo(() => countTags(apps, visible), [apps, visible])

  useEffect(() => {
    const url = `${window.location.pathname}${writeFilter({ query, tags })}${window.location.hash}`
    window.history.replaceState(null, '', url)
  }, [query, tags])

  const toggleTag = (tag: string) =>
    setTags((current) =>
      current.includes(tag) ? current.filter((t) => t !== tag) : [...current, tag],
    )

  return (
    <main className="ctp:mx-auto ctp:flex ctp:max-w-5xl ctp:flex-col ctp:gap-6 ctp:px-4 ctp:py-10 ctp:sm:px-6">
      <header className="ctp:flex ctp:items-center ctp:justify-between ctp:gap-4">
        <div>
          <h1 className="ctp:text-2xl ctp:font-bold ctp:text-text">Apps</h1>
          <p className="ctp:text-sm ctp:text-subtext0">Mirumo 的應用</p>
        </div>
        <CtpThemeToggle mode={theme} onChange={setTheme} />
      </header>

      <CtpSearchField
        value={query}
        onChange={setQuery}
        placeholder="搜尋名稱、說明、標籤或 badge"
        aria-label="搜尋 apps"
        suffix={`${visible.length} / ${apps.length}`}
      />

      <TagFilter
        tags={tagCounts}
        selected={tags}
        onToggle={toggleTag}
        onClear={() => setTags([])}
      />

      {visible.length > 0 ? (
        <ul className="ctp:grid ctp:gap-4 ctp:sm:grid-cols-2 ctp:lg:grid-cols-3">
          {visible.map((app) => (
            <AppCard
              key={`${app.name}-${app.url}`}
              app={app}
              selectedTags={tags}
              onToggleTag={toggleTag}
            />
          ))}
        </ul>
      ) : (
        <CtpEmptyState>找不到符合的 app</CtpEmptyState>
      )}
    </main>
  )
}
