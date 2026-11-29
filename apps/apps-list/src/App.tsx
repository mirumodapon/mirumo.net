import { useThemeMode } from '@mirumo/feat-ui'
import { useEffect, useMemo, useState } from 'react'
import { AppCard } from './AppCard'
import { countTags, filterApps, type AppEntry, type AppFilter } from './apps'
import { TagFilter } from './TagFilter'
import { ThemeToggle } from './ThemeToggle'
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
    <main className="mx-auto flex max-w-5xl flex-col gap-6 px-4 py-10 sm:px-6">
      <header className="flex items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-ctp-text">Apps</h1>
          <p className="text-sm text-ctp-subtext0">Mirumo 的應用</p>
        </div>
        <ThemeToggle mode={theme} onChange={setTheme} />
      </header>

      <label className="flex items-center gap-2 rounded-xl border border-ctp-surface1 bg-ctp-mantle px-3 py-2 transition focus-within:border-ctp-mauve">
        <i className="ti ti-search text-lg text-ctp-overlay1" aria-hidden="true" />
        <input
          type="search"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder="搜尋名稱、說明、標籤或 badge"
          aria-label="搜尋 apps"
          className="min-w-0 flex-1 bg-transparent text-ctp-text outline-none placeholder:text-ctp-overlay0"
        />
        <span className="text-xs text-ctp-overlay1">
          {visible.length} / {apps.length}
        </span>
      </label>

      <TagFilter
        tags={tagCounts}
        selected={tags}
        onToggle={toggleTag}
        onClear={() => setTags([])}
      />

      {visible.length > 0 ? (
        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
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
        <p className="flex flex-col items-center gap-2 rounded-xl border border-dashed border-ctp-surface1 py-16 text-ctp-overlay1">
          <i className="ti ti-mood-empty text-3xl" aria-hidden="true" />
          找不到符合的 app
        </p>
      )}
    </main>
  )
}
