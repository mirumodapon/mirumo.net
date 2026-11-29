import { useEffect, useState } from 'react'

export function useNow(enabled: boolean): Date {
  const [now, setNow] = useState(() => new Date())
  useEffect(() => {
    if (!enabled) return
    let timer: ReturnType<typeof setTimeout>
    const tick = () => {
      const next = new Date()
      setNow(next)
      timer = setTimeout(tick, 1000 - next.getMilliseconds())
    }
    tick()
    return () => clearTimeout(timer)
  }, [enabled])
  return now
}
