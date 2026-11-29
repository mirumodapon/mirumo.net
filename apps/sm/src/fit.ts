export const measureSize = 30

export type Size = { width: number; height: number }

export function measuredText(text: string): string {
  return text.endsWith('\n') ? `${text}.` : text
}

export function fitText(measured: Size, viewport: Size) {
  const ratio = Math.min(viewport.width / measured.width, viewport.height / measured.height)
  return {
    fontSize: Math.floor(measureSize * ratio),
    padding: Math.max(0, Math.floor((viewport.height - measured.height * ratio) / 2)),
  }
}
