import { clsx } from 'clsx'
import type { ComponentProps } from 'react'

export const ctpTagSizes = ['sm', 'md'] as const
export type CtpTagSize = (typeof ctpTagSizes)[number]

export type CtpTagProps = Omit<ComponentProps<'button'>, 'children'> & {
  label: string
  selected?: boolean
  count?: number
  size?: CtpTagSize
}

const sizes: Record<CtpTagSize, { base: string; on: string; off: string }> = {
  sm: {
    base: 'ctp:px-2 ctp:py-0.5 ctp:text-xs',
    on: 'ctp:bg-lavender ctp:text-base',
    off: 'ctp:bg-surface0 ctp:text-subtext1 ctp:hover:bg-surface1',
  },
  md: {
    base: 'ctp:gap-1.5 ctp:border ctp:px-3 ctp:py-1 ctp:text-sm',
    on: 'ctp:border-lavender ctp:bg-lavender ctp:text-base',
    off: 'ctp:border-surface1 ctp:text-subtext1 ctp:hover:border-lavender ctp:hover:text-text',
  },
}

export function CtpTag({
  label,
  selected = false,
  count,
  size = 'md',
  type = 'button',
  className,
  ...props
}: CtpTagProps) {
  const style = sizes[size]
  return (
    <button
      type={type}
      aria-pressed={selected}
      className={clsx(
        'ctp:inline-flex ctp:cursor-pointer ctp:items-center ctp:rounded-full ctp:transition ctp:disabled:cursor-default ctp:disabled:opacity-40',
        style.base,
        selected ? style.on : style.off,
        className,
      )}
      {...props}
    >
      #{label}
      {count !== undefined && (
        <span className={clsx('ctp:text-xs', selected ? 'ctp:text-base/70' : 'ctp:text-overlay1')}>
          {count}
        </span>
      )}
    </button>
  )
}
