import { clsx } from 'clsx'
import type { ComponentProps } from 'react'
import { CtpIcon } from './CtpIcon'

export const ctpTooltipSides = ['top', 'bottom'] as const
export type CtpTooltipSide = (typeof ctpTooltipSides)[number]

export type CtpIconButtonProps = Omit<ComponentProps<'button'>, 'children' | 'aria-label'> & {
  icon: string
  label: string
  tooltipSide?: CtpTooltipSide
}

const tooltipSides: Record<CtpTooltipSide, string> = {
  top: 'ctp:bottom-full ctp:mb-2',
  bottom: 'ctp:top-full ctp:mt-2',
}

export function CtpIconButton({
  icon,
  label,
  tooltipSide = 'top',
  type = 'button',
  className,
  ...props
}: CtpIconButtonProps) {
  return (
    <span className="ctp:group ctp:relative ctp:inline-flex">
      <button
        type={type}
        aria-label={label}
        className={clsx(
          'ctp:grid ctp:size-9 ctp:cursor-pointer ctp:place-items-center ctp:rounded-lg ctp:border ctp:border-surface1 ctp:text-subtext1 ctp:transition ctp:hover:border-mauve ctp:hover:text-text',
          className,
        )}
        {...props}
      >
        <CtpIcon name={icon} className="ctp:text-[1.125rem]" />
      </button>
      <span
        aria-hidden
        className={clsx(
          'ctp:pointer-events-none ctp:absolute ctp:right-0 ctp:z-10 ctp:rounded-md ctp:bg-crust ctp:px-2 ctp:py-1 ctp:text-xs ctp:whitespace-nowrap ctp:text-text ctp:opacity-0 ctp:shadow-lg ctp:transition-opacity ctp:group-hover:opacity-100 ctp:group-has-focus-visible:opacity-100',
          tooltipSides[tooltipSide],
        )}
      >
        {label}
      </span>
    </span>
  )
}
