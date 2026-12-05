import { Dialog } from '@mirumo/feat-ui'
import { BilingualLabel } from './BilingualLabel'
import { ColorField } from './ColorField'
import { labels } from './labels'
import type { Message } from './query'

export function SettingsDialog({
  open,
  onClose,
  message,
  onChange,
}: {
  open: boolean
  onClose: () => void
  message: Message
  onChange: (message: Message) => void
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
          <BilingualLabel label={labels.settings} />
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
        <div className="flex items-center justify-between">
          <button
            type="button"
            onClick={() => onChange({ ...message, color: undefined, background: undefined })}
            className="cursor-pointer rounded-lg px-3 py-2 text-sm text-neutral-600 hover:bg-neutral-100"
          >
            <BilingualLabel label={labels.resetColors} />
          </button>
          <button className="cursor-pointer rounded-lg bg-neutral-900 px-4 py-2 text-sm text-white hover:bg-neutral-700 [&_.text-neutral-500]:text-neutral-300">
            <BilingualLabel label={labels.done} />
          </button>
        </div>
      </form>
    </Dialog>
  )
}
