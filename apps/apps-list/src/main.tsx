import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import apps from '../apps.config'
import { App } from './App'
import { readFilter } from './urlState'
import './index.css'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App apps={apps} initialFilter={readFilter(window.location.search)} />
  </StrictMode>,
)
