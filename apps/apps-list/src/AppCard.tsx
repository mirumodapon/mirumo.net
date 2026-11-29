import type { AppEntry } from './apps'
import { resolveBadge } from './apps'
import { Badge } from './Badge'

export type AppCardProps = {
  app: AppEntry
  selectedTags: readonly string[]
  onToggleTag: (tag: string) => void
}

export function AppCard({ app, selectedTags, onToggleTag }: AppCardProps) {
  const badges = (app.badges ?? []).map(resolveBadge)
  return (
    <li className="group relative flex flex-col gap-3 rounded-xl border border-ctp-surface0 bg-ctp-mantle p-4 transition hover:border-ctp-mauve/60 hover:bg-ctp-surface0/40 focus-within:border-ctp-mauve">
      <div className="flex items-start gap-3">
        <span className="grid size-10 shrink-0 place-items-center rounded-lg bg-ctp-surface0 text-xl text-ctp-mauve">
          <i className={`ti ti-${app.icon || 'app-window'}`} aria-hidden="true" />
        </span>
        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center gap-1.5">
            <a
              href={app.url}
              className="font-bold text-ctp-text outline-none after:absolute after:inset-0 after:rounded-xl"
            >
              {app.name}
            </a>
            {badges.map((badge) => (
              <Badge key={badge.label} {...badge} />
            ))}
          </div>
          {app.description && <p className="mt-1 text-sm text-ctp-subtext0">{app.description}</p>}
        </div>
        <i
          className="ti ti-arrow-up-right text-ctp-overlay1 transition group-hover:text-ctp-mauve"
          aria-hidden="true"
        />
      </div>
      {app.tags && app.tags.length > 0 && (
        <ul className="relative z-10 flex flex-wrap gap-1.5">
          {app.tags.map((tag) => {
            const selected = selectedTags.includes(tag)
            return (
              <li key={tag}>
                <button
                  type="button"
                  aria-pressed={selected}
                  onClick={() => onToggleTag(tag)}
                  className={
                    selected
                      ? 'cursor-pointer rounded-full bg-ctp-lavender px-2 py-0.5 text-xs text-ctp-base'
                      : 'cursor-pointer rounded-full bg-ctp-surface0 px-2 py-0.5 text-xs text-ctp-subtext1 hover:bg-ctp-surface1'
                  }
                >
                  #{tag}
                </button>
              </li>
            )
          })}
        </ul>
      )}
    </li>
  )
}
