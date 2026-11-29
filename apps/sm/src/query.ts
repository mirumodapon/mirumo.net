export type Message = {
  text: string
  color?: string
  background?: string
  style?: string
  tokens?: boolean
}

const params = { text: 't', color: 'c', background: 'b', style: 's', tokens: 'd' } as const

export function readMessage(search: string): Message {
  const query = new URLSearchParams(search)
  return {
    text: query.get(params.text) ?? '',
    color: query.get(params.color) || undefined,
    background: query.get(params.background) || undefined,
    style: query.get(params.style) || undefined,
    tokens: query.get(params.tokens) === '1' || undefined,
  }
}

export function writeMessage(search: string, message: Message): string {
  const query = new URLSearchParams(search)
  for (const key of Object.keys(params) as (keyof Message)[]) {
    const value = message[key]
    if (value) query.set(params[key], value === true ? '1' : value)
    else query.delete(params[key])
  }
  const next = query.toString()
  return next ? `?${next}` : ''
}
