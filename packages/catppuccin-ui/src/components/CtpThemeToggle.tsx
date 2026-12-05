import { nextThemeMode, type ThemeMode } from '@mirumo/feat-ui'
import { CtpButton } from './CtpButton'
import { CtpIconButton, type CtpTooltipSide } from './CtpIconButton'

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
  tooltipSide?: CtpTooltipSide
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
    <CtpIconButton
      icon={icons[mode]}
      label={labels[mode]}
      tooltipSide={tooltipSide}
      onClick={toggle}
    />
  )
}
