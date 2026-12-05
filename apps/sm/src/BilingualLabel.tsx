import type { Label } from './labels'

export function BilingualLabel({ label }: { label: Label }) {
  return (
    <span className="flex flex-col leading-tight">
      <span>{label.zh}</span>
      <span className="text-xs text-neutral-500">{label.en}</span>
    </span>
  )
}
