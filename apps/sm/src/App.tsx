import { FitText } from '@mirumo/feat-ui'
import { useLayoutEffect, useState } from 'react'
import { labels, plain } from './labels'
import { readMessage, writeMessage } from './query'
import { SettingsDialog } from './SettingsDialog'

export function App({ search }: { search: string }) {
  const [message, setMessage] = useState(() => readMessage(search))
  const [settingsOpen, setSettingsOpen] = useState(false)

  useLayoutEffect(() => {
    const next = writeMessage(window.location.search, message)
    window.history.replaceState(null, '', `${window.location.pathname}${next}`)
  }, [message])

  return (
    <main
      className="fixed inset-0 overflow-hidden bg-white text-black"
      style={{ color: message.color, backgroundColor: message.background }}
    >
      <FitText
        aria-label={plain(labels.message)}
        value={message.text}
        onChange={(text) => setMessage({ ...message, text })}
        className="size-full font-sans leading-normal"
      />
      <div className="group fixed right-0 bottom-0 grid size-24 place-items-center">
        <button
          type="button"
          aria-label={plain(labels.settings)}
          title={plain(labels.settings)}
          onClick={() => setSettingsOpen(true)}
          className="cursor-pointer text-[30px] text-inherit opacity-0 transition-opacity group-hover:opacity-100 focus-visible:opacity-100 [@media(hover:none)]:opacity-100"
        >
          <i className="ti ti-settings" aria-hidden />
        </button>
      </div>
      <SettingsDialog
        open={settingsOpen}
        onClose={() => setSettingsOpen(false)}
        message={message}
        onChange={setMessage}
      />
    </main>
  )
}
