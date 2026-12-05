import { nextThemeMode, type ThemeMode } from '@mirumo/feat-ui'
import { CtpButton } from './CtpButton'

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
}

export function CtpThemeToggle({ mode, onChange, labels = ctpThemeLabels }: CtpThemeToggleProps) {
  return (
    <CtpButton prefix={icons[mode]} onClick={() => onChange(nextThemeMode[mode])}>
      {labels[mode]}
    </CtpButton>
  )
}
