import { CtpEmptyState, CtpSearchField, CtpThemeToggle } from '@mirumo/catppuccin-ui'
import { useThemeMode } from '@mirumo/feat-ui'
import { useEffect, useMemo, useState } from 'react'
import { AppCard } from './AppCard'
import { countTags, filterApps, sortApps, type AppFilter } from './apps'
import { resolveLabels, themeStorageKey, type ExploreConfig } from './config'
import { TagFilter } from './TagFilter'
import { writeFilter } from './urlState'

export type ExplorePageProps = { config: ExploreConfig; initialFilter?: AppFilter }

export function ExplorePage({ config, initialFilter = { query: '', tags: [] } }: ExplorePageProps) {
  const { title, subtitle } = config
  const apps = useMemo(() => sortApps(config.apps), [config.apps])
  const labels = resolveLabels(config.labels)
  const [query, setQuery] = useState(initialFilter.query)
  const [tags, setTags] = useState<readonly string[]>(initialFilter.tags)
  const [theme, setTheme] = useThemeMode(themeStorageKey)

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
    <div className="ctp:min-h-dvh ctp:bg-base ctp:font-sans ctp:text-text ctp:antialiased ctp:selection:bg-mauve/30">
      <main className="ctp:mx-auto ctp:flex ctp:max-w-5xl ctp:flex-col ctp:gap-6 ctp:px-4 ctp:py-10 ctp:sm:px-6">
        <header className="ctp:flex ctp:items-center ctp:justify-between ctp:gap-4">
          <div>
            <h1 className="ctp:text-2xl ctp:font-bold ctp:text-text">{title}</h1>
            {subtitle && <p className="ctp:text-sm ctp:text-subtext0">{subtitle}</p>}
          </div>
          <CtpThemeToggle mode={theme} onChange={setTheme} labels={labels.theme} />
        </header>

        <CtpSearchField
          value={query}
          onChange={setQuery}
          placeholder={labels.searchPlaceholder}
          aria-label={labels.searchLabel}
          suffix={`${visible.length} / ${apps.length}`}
        />

        <TagFilter
          tags={tagCounts}
          selected={tags}
          onToggle={toggleTag}
          onClear={() => setTags([])}
          label={labels.tags}
          clearLabel={labels.clearTags}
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
          <CtpEmptyState>{labels.empty}</CtpEmptyState>
        )}
      </main>
    </div>
  )
}
