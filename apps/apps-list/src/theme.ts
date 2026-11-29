import { useEffect, useState } from 'react'

export type ThemeMode = 'system' | 'light' | 'dark'

const storageKey = 'apps-list:theme'

export const nextTheme: Record<ThemeMode, ThemeMode> = {
  system: 'light',
  light: 'dark',
  dark: 'system',
}

function readTheme(): ThemeMode {
  try {
    const stored = localStorage.getItem(storageKey)
    return stored === 'light' || stored === 'dark' ? stored : 'system'
  } catch {
    return 'system'
  }
}

export function useTheme(): [ThemeMode, (mode: ThemeMode) => void] {
  const [mode, setMode] = useState<ThemeMode>(readTheme)

  useEffect(() => {
    const root = document.documentElement
    if (mode === 'system') delete root.dataset.theme
    else root.dataset.theme = mode
    try {
      if (mode === 'system') localStorage.removeItem(storageKey)
      else localStorage.setItem(storageKey, mode)
    } catch {}
  }, [mode])

  return [mode, setMode]
}
