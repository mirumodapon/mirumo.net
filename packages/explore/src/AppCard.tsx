import { CtpBadge, CtpCard, CtpTag } from '@mirumo/catppuccin-ui'
import type { AppEntry } from './apps'
import { resolveBadge } from './apps'

export type AppCardProps = {
  app: AppEntry
  selectedTags: readonly string[]
  onToggleTag: (tag: string) => void
}

export function AppCard({ app, selectedTags, onToggleTag }: AppCardProps) {
  const badges = (app.badges ?? []).map(resolveBadge)
  return (
    <li>
      <CtpCard
        title={app.name}
        href={app.url}
        icon={app.icon || 'app-window'}
        description={app.description}
        className="ctp:h-full"
        badges={badges.map((badge) => (
          <CtpBadge key={badge.label} color={badge.color}>
            {badge.label}
          </CtpBadge>
        ))}
      >
        {app.tags && app.tags.length > 0 && (
          <ul className="ctp:flex ctp:flex-wrap ctp:gap-1.5">
            {app.tags.map((tag) => (
              <li key={tag}>
                <CtpTag
                  size="sm"
                  label={tag}
                  selected={selectedTags.includes(tag)}
                  onClick={() => onToggleTag(tag)}
                />
              </li>
            ))}
          </ul>
        )}
      </CtpCard>
    </li>
  )
}
