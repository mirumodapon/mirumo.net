import { clsx } from 'clsx'
import type { ComponentProps } from 'react'
import { CtpIcon } from './CtpIcon'

export const ctpButtonVariants = ['outline', 'ghost', 'danger'] as const
export type CtpButtonVariant = (typeof ctpButtonVariants)[number]

export type CtpButtonProps = Omit<ComponentProps<'button'>, 'prefix'> & {
  variant?: CtpButtonVariant
  prefix?: string
}

const variants: Record<CtpButtonVariant, string> = {
  outline:
    'ctp:rounded-lg ctp:border ctp:border-surface1 ctp:px-3 ctp:py-1.5 ctp:text-subtext1 ctp:hover:border-mauve ctp:hover:text-text',
  ghost: 'ctp:rounded-lg ctp:px-2 ctp:py-1 ctp:text-overlay2 ctp:hover:text-text',
  danger: 'ctp:rounded-lg ctp:px-2 ctp:py-1 ctp:text-overlay2 ctp:hover:text-red',
}

export function CtpButton({
  variant = 'outline',
  prefix,
  type = 'button',
  className,
  children,
  ...props
}: CtpButtonProps) {
  return (
    <button
      type={type}
      className={clsx(
        'ctp:inline-flex ctp:cursor-pointer ctp:items-center ctp:gap-1.5 ctp:text-sm ctp:transition',
        variants[variant],
        className,
      )}
      {...props}
    >
      {prefix && <CtpIcon name={prefix} className="ctp:text-[1rem]" />}
      {children}
    </button>
  )
}
