import { clsx } from 'clsx'
import type { ComponentProps, CSSProperties } from 'react'
import type { CtpAccent } from '../lib/accents'

export type CtpBadgeProps = ComponentProps<'span'> & {
  color?: CtpAccent
}

export function CtpBadge({ color = 'mauve', className, style, ...props }: CtpBadgeProps) {
  return (
    <span
      className={clsx(
        'ctp:rounded-md ctp:bg-(--accent)/15 ctp:px-1.5 ctp:py-0.5 ctp:text-[11px] ctp:leading-none ctp:font-bold ctp:tracking-wide ctp:text-(--accent) ctp:ring-1 ctp:ring-(--accent)/30 ctp:ring-inset',
        className,
      )}
      style={{ '--accent': `var(--ctp-color-${color})`, ...style } as CSSProperties}
      {...props}
    />
  )
}
