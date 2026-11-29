import type { CtpThemeLabels } from '@mirumo/catppuccin-ui'
import type { AppEntry } from './apps'

export type ExploreLabels = {
  searchPlaceholder: string
  searchLabel: string
  tags: string
  clearTags: string
  empty: string
  theme: CtpThemeLabels
}

export type ExploreLabelsInput = Partial<Omit<ExploreLabels, 'theme'>> & {
  theme?: Partial<CtpThemeLabels>
}

export type ExploreConfig = {
  title: string
  subtitle?: string
  documentTitle?: string
  apps: AppEntry[]
  labels?: ExploreLabelsInput
}

export const defaultLabels: ExploreLabels = {
  searchPlaceholder: '搜尋名稱、說明、標籤或 badge',
  searchLabel: '搜尋',
  tags: '標籤',
  clearTags: '清除標籤',
  empty: '找不到符合的項目',
  theme: { system: '跟隨系統', light: 'Latte', dark: 'Mocha' },
}

export const themeStorageKey = 'explore:theme'

export function defineExplore(config: ExploreConfig): ExploreConfig {
  return config
}

export function resolveLabels(labels: ExploreLabelsInput = {}): ExploreLabels {
  return { ...defaultLabels, ...labels, theme: { ...defaultLabels.theme, ...labels.theme } }
}
