export type Label = { zh: string; en: string }

export const labels = {
  message: { zh: '訊息', en: 'Message' },
  settings: { zh: '設定', en: 'Settings' },
  color: { zh: '文字顏色', en: 'Text color' },
  background: { zh: '背景顏色', en: 'Background' },
  resetColors: { zh: '重設顏色', en: 'Reset colors' },
  done: { zh: '完成', en: 'Done' },
} satisfies Record<string, Label>

export const plain = (label: Label) => `${label.zh} ${label.en}`
