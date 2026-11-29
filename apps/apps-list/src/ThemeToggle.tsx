import { nextThemeMode, type ThemeMode } from '@mirumo/feat-ui'

const labels: Record<ThemeMode, { icon: string; text: string }> = {
  system: { icon: 'device-desktop', text: '跟隨系統' },
  light: { icon: 'sun', text: 'Latte' },
  dark: { icon: 'moon', text: 'Mocha' },
}

export type ThemeToggleProps = { mode: ThemeMode; onChange: (mode: ThemeMode) => void }

export function ThemeToggle({ mode, onChange }: ThemeToggleProps) {
  const { icon, text } = labels[mode]
  return (
    <button
      type="button"
      onClick={() => onChange(nextThemeMode[mode])}
      title={`主題：${text}`}
      className="flex cursor-pointer items-center gap-1.5 rounded-lg border border-ctp-surface1 px-3 py-1.5 text-sm text-ctp-subtext1 transition hover:border-ctp-mauve hover:text-ctp-text"
    >
      <i className={`ti ti-${icon} text-base`} aria-hidden="true" />
      {text}
    </button>
  )
}
