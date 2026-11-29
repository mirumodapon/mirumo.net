export const langs = ['zh-Hant', 'en'] as const
export type Lang = (typeof langs)[number]

export const langStorageKey = 'sm.lang'

export function pickLang(stored: string | null, browser: string | undefined): Lang {
  if (stored && (langs as readonly string[]).includes(stored)) return stored as Lang
  return browser?.toLowerCase().startsWith('zh') ? 'zh-Hant' : 'en'
}

export const labels = {
  'zh-Hant': {
    message: '訊息',
    settings: '設定',
    color: '文字顏色',
    background: '背景顏色',
    resetColors: '重設顏色',
    tokens: '將 %D、%T 取代為日期與時間',
    tokensHint: '編輯時顯示原文，例如 %D %T → 2026/11/30 14:05:09',
    style: '自訂 CSS',
    styleHint: '套用在訊息文字上，例如 font-weight: bold;',
    language: '介面語言',
    done: '完成',
  },
  en: {
    message: 'Message',
    settings: 'Settings',
    color: 'Text color',
    background: 'Background',
    resetColors: 'Reset colors',
    tokens: 'Replace %D and %T with date and time',
    tokensHint: 'Shown as typed while editing, e.g. %D %T → 2026/11/30 14:05:09',
    style: 'Custom CSS',
    styleHint: 'Applied to the message text, e.g. font-weight: bold;',
    language: 'Language',
    done: 'Done',
  },
} satisfies Record<Lang, Record<string, string>>

export type Labels = (typeof labels)[Lang]

export const langNames: Record<Lang, string> = { 'zh-Hant': '繁體中文', en: 'English' }
