import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { App } from './App'
import { langStorageKey, pickLang } from './i18n'
import './index.css'

const lang = pickLang(localStorage.getItem(langStorageKey), navigator.language)

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App search={window.location.search} lang={lang} />
  </StrictMode>,
)
