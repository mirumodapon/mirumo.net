import { FitText } from '@mirumo/feat-ui'
import { useNow } from '@mirumo/react-hooks'
import { useEffect, useLayoutEffect, useState } from 'react'
import { labels, langStorageKey, type Lang } from './i18n'
import { readMessage, writeMessage } from './query'
import { SettingsDialog } from './SettingsDialog'
import { fillTokens, hasTokens } from './tokens'

export function App({ search, lang: initialLang }: { search: string; lang: Lang }) {
  const [message, setMessage] = useState(() => readMessage(search))
  const [lang, setLang] = useState(initialLang)
  const [editing, setEditing] = useState(false)
  const [settingsOpen, setSettingsOpen] = useState(false)
  const t = labels[lang]

  const live = Boolean(message.tokens) && !editing && hasTokens(message.text)
  const now = useNow({ enabled: live })
  const shown = live ? fillTokens(message.text, now) : message.text

  useLayoutEffect(() => {
    const next = writeMessage(window.location.search, message)
    window.history.replaceState(null, '', `${window.location.pathname}${next}`)
  }, [message])

  useEffect(() => {
    document.documentElement.lang = lang
    localStorage.setItem(langStorageKey, lang)
  }, [lang])

  return (
    <main
      className="fixed inset-0 overflow-hidden bg-white text-black"
      style={{ color: message.color, backgroundColor: message.background }}
    >
      {message.style && <style>{`.sm-text { ${message.style} }`}</style>}
      <FitText
        aria-label={t.message}
        value={shown}
        onChange={(text) => setMessage({ ...message, text })}
        onFocus={() => setEditing(true)}
        onBlur={() => setEditing(false)}
        refitKey={message.style}
        className="sm-text size-full font-sans leading-normal"
      />
      <div className="group fixed right-0 bottom-0 grid size-24 place-items-center">
        <button
          type="button"
          aria-label={t.settings}
          title={t.settings}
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
        lang={lang}
        labels={t}
        onLangChange={setLang}
      />
    </main>
  )
}
