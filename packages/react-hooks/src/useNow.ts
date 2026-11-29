import { useEffect, useState } from 'react'

export function msUntilNextSecond(nowMs: number): number {
  return 1000 - (nowMs % 1000)
}

export function useNow({ enabled = true }: { enabled?: boolean } = {}): Date {
  const [now, setNow] = useState(() => new Date())
  useEffect(() => {
    if (!enabled) return
    let timer: ReturnType<typeof setTimeout>
    const schedule = () => {
      timer = setTimeout(() => {
        setNow(new Date())
        schedule()
      }, msUntilNextSecond(Date.now()))
    }
    schedule()
    return () => clearTimeout(timer)
  }, [enabled])
  return now
}
