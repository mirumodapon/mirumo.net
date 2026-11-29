import { useNow } from '@mirumo/feat-ui'
import { greetingFor } from './greeting'

export function PlayerText({ text }: { text: string }) {
  const now = useNow()
  return <>{text || greetingFor(now.getHours())}</>
}
