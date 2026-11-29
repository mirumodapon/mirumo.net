import { clsx } from 'clsx'
import type { ComponentProps, ReactNode } from 'react'
import { CtpIcon } from './CtpIcon'

export type CtpSearchFieldProps = Omit<ComponentProps<'input'>, 'type' | 'onChange' | 'value'> & {
  value: string
  onChange: (value: string) => void
  suffix?: ReactNode
}

export function CtpSearchField({
  value,
  onChange,
  suffix,
  className,
  ...props
}: CtpSearchFieldProps) {
  return (
    <label
      className={clsx(
        'ctp:flex ctp:items-center ctp:gap-2 ctp:rounded-xl ctp:border ctp:border-surface1 ctp:bg-mantle ctp:px-3 ctp:py-2 ctp:transition ctp:focus-within:border-mauve',
        className,
      )}
    >
      <CtpIcon name="search" className="ctp:text-lg ctp:text-overlay1" />
      <input
        type="search"
        value={value}
        onChange={(event) => onChange(event.target.value)}
        className="ctp:min-w-0 ctp:flex-1 ctp:bg-transparent ctp:text-text ctp:outline-none ctp:placeholder:text-overlay0"
        {...props}
      />
      {suffix !== undefined && <span className="ctp:text-xs ctp:text-overlay1">{suffix}</span>}
    </label>
  )
}
