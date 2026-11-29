import { useNow } from '@mirumo/react-hooks'
import { greetingFor } from './greeting'

export function PlayerText({ text }: { text: string }) {
  const now = useNow()
  return <>{text || greetingFor(now.getHours())}</>
}
