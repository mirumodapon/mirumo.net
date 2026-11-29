const pad = (value: number) => String(value).padStart(2, '0')

export function formatDate(now: Date): string {
  return `${now.getFullYear()}/${pad(now.getMonth() + 1)}/${pad(now.getDate())}`
}

export function formatTime(now: Date): string {
  return `${pad(now.getHours())}:${pad(now.getMinutes())}:${pad(now.getSeconds())}`
}

export function hasTokens(text: string): boolean {
  return /%[DT]/.test(text)
}

export function fillTokens(text: string, now: Date): string {
  return text.replace(/%([DT])/g, (_, token: string) =>
    token === 'D' ? formatDate(now) : formatTime(now),
  )
}
