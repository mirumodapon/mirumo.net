export type SyncPoint = [editor: number, preview: number]

export function monotonic(points: SyncPoint[]): SyncPoint[] {
  const sorted = [...points].sort((a, b) => a[0] - b[0] || a[1] - b[1])
  const kept: SyncPoint[] = []
  for (const point of sorted) {
    const last = kept.at(-1)
    if (!last || (point[0] > last[0] && point[1] > last[1])) kept.push(point)
  }
  return kept
}

export function interpolate(points: SyncPoint[], value: number, from: 0 | 1 = 0): number {
  const to = from === 0 ? 1 : 0
  if (points.length === 0) return 0
  const first = points[0]!
  if (value <= first[from]) return first[to]
  for (let index = 1; index < points.length; index++) {
    const next = points[index]!
    if (value <= next[from]) {
      const last = points[index - 1]!
      const ratio = (value - last[from]) / (next[from] - last[from])
      return last[to] + ratio * (next[to] - last[to])
    }
  }
  return points.at(-1)![to]
}
