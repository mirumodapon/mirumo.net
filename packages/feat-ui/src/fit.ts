export const measureSize = 30

export type Size = { width: number; height: number }

export type Fit = { fontSize: number; padding: number }

export function measuredText(text: string): string {
  return text.endsWith('\n') ? `${text}.` : text
}

export function fitText(measured: Size, box: Size): Fit {
  if (measured.width <= 0 || measured.height <= 0) return { fontSize: measureSize, padding: 0 }
  const ratio = Math.min(box.width / measured.width, box.height / measured.height)
  return {
    fontSize: Math.floor(measureSize * ratio),
    padding: Math.max(0, Math.floor((box.height - measured.height * ratio) / 2)),
  }
}
