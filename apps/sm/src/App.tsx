import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { fitText, measuredText, measureSize } from './fit'
import { labels, langStorageKey, type Lang } from './i18n'
import { readMessage, writeMessage } from './query'
import { SettingsDialog } from './SettingsDialog'
import { fillTokens, hasTokens } from './tokens'
import { useNow } from './useNow'

const text = 'sm-text m-0 border-0 font-sans leading-normal'

export function App({ search, lang: initialLang }: { search: string; lang: Lang }) {
  const [message, setMessage] = useState(() => readMessage(search))
  const [lang, setLang] = useState(initialLang)
  const [editing, setEditing] = useState(false)
  const [fit, setFit] = useState({ fontSize: measureSize, padding: 0 })
  const measure = useRef<HTMLSpanElement>(null)
  const settings = useRef<HTMLDialogElement>(null)
  const t = labels[lang]

  const live = Boolean(message.tokens) && !editing && hasTokens(message.text)
  const now = useNow(live)
  const shown = live ? fillTokens(message.text, now) : message.text

  useLayoutEffect(() => {
    const span = measure.current
    if (!span) return
    const adjust = () =>
      setFit(
        fitText(
          { width: span.offsetWidth, height: span.offsetHeight },
          { width: window.innerWidth, height: window.innerHeight },
        ),
      )
    adjust()
    window.addEventListener('resize', adjust)
    void document.fonts?.ready.then(adjust)
    return () => window.removeEventListener('resize', adjust)
  }, [shown, message.style])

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
      <textarea
        aria-label={t.message}
        value={shown}
        onFocus={() => setEditing(true)}
        onBlur={() => setEditing(false)}
        onChange={(event) => setMessage({ ...message, text: event.target.value })}
        className={`${text} size-full resize-none overflow-hidden bg-transparent px-0 text-center text-inherit outline-none`}
        style={{ fontSize: fit.fontSize, paddingTop: fit.padding, paddingBottom: fit.padding }}
      />
      <span
        ref={measure}
        aria-hidden
        className={`${text} invisible absolute top-0 left-0 p-[0.1em] whitespace-pre`}
        style={{ fontSize: measureSize }}
      >
        {measuredText(shown)}
      </span>
      <div className="group fixed right-0 bottom-0 grid size-24 place-items-center">
        <button
          type="button"
          aria-label={t.settings}
          title={t.settings}
          onClick={() => settings.current?.showModal()}
          className="cursor-pointer text-[30px] text-inherit opacity-0 transition-opacity group-hover:opacity-100 focus-visible:opacity-100 [@media(hover:none)]:opacity-100"
        >
          <i className="ti ti-settings" aria-hidden />
        </button>
      </div>
      <SettingsDialog
        ref={settings}
        message={message}
        onChange={setMessage}
        lang={lang}
        labels={t}
        onLangChange={setLang}
      />
    </main>
  )
}
