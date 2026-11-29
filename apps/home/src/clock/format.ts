export type ClockParts = { time: string; seconds: string; date: string }

const weekdays = ['SUN', 'MON', 'TUE', 'WED', 'THU', 'FRI', 'SAT']

const pad = (n: number) => String(n).padStart(2, '0')

export function formatClock(now: Date): ClockParts {
  return {
    time: `${pad(now.getHours())}:${pad(now.getMinutes())}`,
    seconds: pad(now.getSeconds()),
    date: `${now.getFullYear()}.${pad(now.getMonth() + 1)}.${pad(now.getDate())}  ${weekdays[now.getDay()]}`,
  }
}
