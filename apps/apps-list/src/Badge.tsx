import type { CSSProperties } from 'react'
import type { ResolvedBadge } from './apps'

export function Badge({ label, color }: ResolvedBadge) {
  return (
    <span
      className="rounded-md bg-(--accent)/15 px-1.5 py-0.5 text-[11px] leading-none font-bold tracking-wide text-(--accent) ring-1 ring-(--accent)/30 ring-inset"
      style={{ '--accent': `var(--ctp-${color})` } as CSSProperties}
    >
      {label}
    </span>
  )
}
