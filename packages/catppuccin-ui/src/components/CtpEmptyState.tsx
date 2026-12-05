import { clsx } from 'clsx'
import type { ComponentProps } from 'react'
import { CtpIcon } from './CtpIcon'

export type CtpEmptyStateProps = ComponentProps<'p'> & {
  icon?: string
}

export function CtpEmptyState({
  icon = 'mood-empty',
  className,
  children,
  ...props
}: CtpEmptyStateProps) {
  return (
    <p
      className={clsx(
        'ctp:flex ctp:flex-col ctp:items-center ctp:gap-2 ctp:rounded-xl ctp:border ctp:border-dashed ctp:border-surface1 ctp:py-16 ctp:text-overlay1',
        className,
      )}
      {...props}
    >
      <CtpIcon name={icon} className="ctp:text-3xl" />
      {children}
    </p>
  )
}
