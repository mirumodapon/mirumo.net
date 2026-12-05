import { nextThemeMode, type ThemeMode } from '@mirumo/feat-ui'
import { clsx } from 'clsx'
import { CtpButton } from './CtpButton'
import { CtpIcon } from './CtpIcon'

export type CtpThemeLabels = Record<ThemeMode, string>

export const ctpThemeLabels: CtpThemeLabels = {
  system: '跟隨系統',
  light: 'Latte',
  dark: 'Mocha',
}

const icons: Record<ThemeMode, string> = {
  system: 'device-desktop',
  light: 'sun',
  dark: 'moon',
}

export type CtpThemeToggleProps = {
  mode: ThemeMode
  onChange: (mode: ThemeMode) => void
  labels?: CtpThemeLabels
  iconOnly?: boolean
  tooltipSide?: 'top' | 'bottom'
}

const tooltipSides = {
  top: 'ctp:bottom-full ctp:mb-2',
  bottom: 'ctp:top-full ctp:mt-2',
}

export function CtpThemeToggle({
  mode,
  onChange,
  labels = ctpThemeLabels,
  iconOnly = false,
  tooltipSide = 'top',
}: CtpThemeToggleProps) {
  const toggle = () => onChange(nextThemeMode[mode])
  if (!iconOnly) {
    return (
      <CtpButton prefix={icons[mode]} onClick={toggle}>
        {labels[mode]}
      </CtpButton>
    )
  }
  return (
    <span className="ctp:group ctp:relative ctp:inline-flex">
      <button
        type="button"
        aria-label={labels[mode]}
        onClick={toggle}
        className="ctp:grid ctp:size-9 ctp:cursor-pointer ctp:place-items-center ctp:rounded-lg ctp:border ctp:border-surface1 ctp:text-subtext1 ctp:transition ctp:hover:border-mauve ctp:hover:text-text"
      >
        <CtpIcon name={icons[mode]} className="ctp:text-[1.125rem]" />
      </button>
      <span
        aria-hidden
        className={clsx(
          'ctp:pointer-events-none ctp:absolute ctp:right-0 ctp:rounded-md ctp:bg-crust ctp:px-2 ctp:py-1 ctp:text-xs ctp:whitespace-nowrap ctp:text-text ctp:opacity-0 ctp:shadow-lg ctp:transition-opacity ctp:group-hover:opacity-100 ctp:group-has-focus-visible:opacity-100',
          tooltipSides[tooltipSide],
        )}
      >
        {labels[mode]}
      </span>
    </span>
  )
}
