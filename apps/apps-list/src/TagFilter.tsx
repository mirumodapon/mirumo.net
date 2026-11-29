import clsx from 'clsx'
import type { TagCount } from './apps'

export type TagFilterProps = {
  tags: TagCount[]
  selected: readonly string[]
  onToggle: (tag: string) => void
  onClear: () => void
}

export function TagFilter({ tags, selected, onToggle, onClear }: TagFilterProps) {
  if (tags.length === 0) return null
  return (
    <div className="flex flex-wrap items-center gap-2" role="group" aria-label="標籤">
      {tags.map(({ tag, count }) => {
        const active = selected.includes(tag)
        return (
          <button
            key={tag}
            type="button"
            aria-pressed={active}
            disabled={!active && count === 0}
            onClick={() => onToggle(tag)}
            className={clsx(
              'flex cursor-pointer items-center gap-1.5 rounded-full border px-3 py-1 text-sm transition disabled:cursor-default disabled:opacity-40',
              active
                ? 'border-ctp-lavender bg-ctp-lavender text-ctp-base'
                : 'border-ctp-surface1 text-ctp-subtext1 hover:border-ctp-lavender hover:text-ctp-text',
            )}
          >
            #{tag}
            <span className={clsx('text-xs', active ? 'text-ctp-base/70' : 'text-ctp-overlay1')}>
              {count}
            </span>
          </button>
        )
      })}
      {selected.length > 0 && (
        <button
          type="button"
          onClick={onClear}
          className="flex cursor-pointer items-center gap-1 px-2 py-1 text-sm text-ctp-overlay2 hover:text-ctp-red"
        >
          <i className="ti ti-x" aria-hidden="true" />
          清除標籤
        </button>
      )}
    </div>
  )
}
