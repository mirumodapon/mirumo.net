import { useEffect, useState } from 'react'

export const themeModes = ['system', 'light', 'dark'] as const
export type ThemeMode = (typeof themeModes)[number]

export const nextThemeMode: Record<ThemeMode, ThemeMode> = {
  system: 'light',
  light: 'dark',
  dark: 'system',
}

type ThemeStorage = Pick<Storage, 'getItem' | 'setItem' | 'removeItem'>

function storage(): ThemeStorage | undefined {
  try {
    return typeof localStorage === 'undefined' ? undefined : localStorage
  } catch {
    return undefined
  }
}

export function readThemeMode(key: string, from: ThemeStorage | undefined = storage()): ThemeMode {
  try {
    const stored = from?.getItem(key)
    return stored === 'light' || stored === 'dark' ? stored : 'system'
  } catch {
    return 'system'
  }
}

export function useThemeMode(storageKey: string): [ThemeMode, (mode: ThemeMode) => void] {
  const [mode, setMode] = useState<ThemeMode>(() => readThemeMode(storageKey))

  useEffect(() => {
    const root = document.documentElement
    if (mode === 'system') delete root.dataset.theme
    else root.dataset.theme = mode
    try {
      if (mode === 'system') storage()?.removeItem(storageKey)
      else storage()?.setItem(storageKey, mode)
    } catch {
      return
    }
  }, [mode, storageKey])

  return [mode, setMode]
}
