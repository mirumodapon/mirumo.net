import { BilingualLabel } from './BilingualLabel'
import type { Label } from './labels'

export function pickerValue(value: string | undefined, fallback: string): string {
  if (!value) return fallback
  if (/^#[0-9a-f]{6}$/i.test(value)) return value.toLowerCase()
  const short = /^#([0-9a-f])([0-9a-f])([0-9a-f])$/i.exec(value)
  if (short)
    return `#${short
      .slice(1)
      .map((digit) => digit + digit)
      .join('')}`.toLowerCase()
  return fallback
}

export function ColorField({
  label,
  value,
  fallback,
  onChange,
}: {
  label: Label
  value: string | undefined
  fallback: string
  onChange: (value: string) => void
}) {
  return (
    <label className="flex items-center justify-between gap-6">
      <BilingualLabel label={label} />
      <input
        type="color"
        value={pickerValue(value, fallback)}
        onChange={(event) => onChange(event.target.value)}
        className="h-9 w-14 cursor-pointer rounded border border-neutral-300 bg-transparent"
      />
    </label>
  )
}
