import { Dialog } from '@mirumo/feat-ui'
import { ColorField } from './ColorField'
import { langNames, langs, type Lang, type Labels } from './i18n'
import type { Message } from './query'

const field = 'rounded-lg border border-neutral-300 px-3 py-2 text-sm'

export function SettingsDialog({
  open,
  onClose,
  message,
  onChange,
  lang,
  labels,
  onLangChange,
}: {
  open: boolean
  onClose: () => void
  message: Message
  onChange: (message: Message) => void
  lang: Lang
  labels: Labels
  onLangChange: (lang: Lang) => void
}) {
  return (
    <Dialog
      open={open}
      onClose={onClose}
      closeOnBackdrop
      aria-labelledby="settings-title"
      className="m-auto w-80 max-w-[calc(100vw-2rem)] rounded-xl bg-white p-6 text-neutral-900 shadow-xl backdrop:bg-black/40"
    >
      <form method="dialog" className="flex flex-col gap-4">
        <h2 id="settings-title" className="text-lg font-semibold">
          {labels.settings}
        </h2>
        <ColorField
          label={labels.color}
          value={message.color}
          fallback="#000000"
          onChange={(color) => onChange({ ...message, color })}
        />
        <ColorField
          label={labels.background}
          value={message.background}
          fallback="#ffffff"
          onChange={(background) => onChange({ ...message, background })}
        />
        <button
          type="button"
          onClick={() => onChange({ ...message, color: undefined, background: undefined })}
          className="cursor-pointer self-start rounded-lg px-3 py-2 text-sm text-neutral-600 hover:bg-neutral-100"
        >
          {labels.resetColors}
        </button>
        <label className="flex gap-3">
          <input
            type="checkbox"
            checked={message.tokens ?? false}
            onChange={(event) => onChange({ ...message, tokens: event.target.checked })}
            className="mt-1 size-4 cursor-pointer"
          />
          <span className="flex flex-col gap-1">
            <span>{labels.tokens}</span>
            <span className="text-xs text-neutral-500">{labels.tokensHint}</span>
          </span>
        </label>
        <label className="flex flex-col gap-1">
          <span>{labels.style}</span>
          <textarea
            value={message.style ?? ''}
            onChange={(event) => onChange({ ...message, style: event.target.value })}
            rows={4}
            spellCheck={false}
            placeholder="font-weight: bold;"
            className={`${field} resize-y font-mono`}
          />
          <span className="text-xs text-neutral-500">{labels.styleHint}</span>
        </label>
        <label className="flex items-center justify-between gap-6">
          <span>{labels.language}</span>
          <select
            value={lang}
            onChange={(event) => onLangChange(event.target.value as Lang)}
            className={`${field} cursor-pointer`}
          >
            {langs.map((option) => (
              <option key={option} value={option}>
                {langNames[option]}
              </option>
            ))}
          </select>
        </label>
        <button className="cursor-pointer self-end rounded-lg bg-neutral-900 px-4 py-2 text-sm text-white hover:bg-neutral-700">
          {labels.done}
        </button>
      </form>
    </Dialog>
  )
}
