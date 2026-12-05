export type KeySpec = { key: string; mac?: string }

export function isApple(platform: string | undefined): boolean {
  return /Mac|iPhone|iPad|iPod/i.test(platform ?? '')
}

export function currentPlatform(): string | undefined {
  if (typeof navigator === 'undefined') return undefined
  const data = (navigator as Navigator & { userAgentData?: { platform?: string } }).userAgentData
  return data?.platform || navigator.platform || navigator.userAgent
}

const appleNames: Record<string, string> = {
  Mod: '⌘',
  Shift: '⇧',
  Alt: '⌥',
  Ctrl: '⌃',
}

const otherNames: Record<string, string> = { Mod: 'Ctrl' }

const keyNames: Record<string, string> = {
  ArrowUp: '↑',
  ArrowDown: '↓',
  ArrowLeft: '←',
  ArrowRight: '→',
  Enter: 'Enter',
}

export function keyParts({ key, mac }: KeySpec, apple: boolean): string[] {
  const parts = (apple && mac ? mac : key).split('-')
  const names = apple ? appleNames : otherNames
  return parts.map((part, index) =>
    index === parts.length - 1
      ? (keyNames[part] ?? (part.length === 1 ? part.toUpperCase() : part))
      : (names[part] ?? part),
  )
}

export function keyLabel(spec: KeySpec, apple: boolean): string {
  return keyParts(spec, apple).join(apple ? '' : '+')
}
