import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import type { ExploreConfig } from './config'
import { ExplorePage } from './ExplorePage'
import { readFilter } from './urlState'
import './index.css'

export function mountExplore(config: ExploreConfig, root = document.getElementById('root')!) {
  document.title = config.documentTitle ?? config.title
  createRoot(root).render(
    <StrictMode>
      <ExplorePage config={config} initialFilter={readFilter(window.location.search)} />
    </StrictMode>,
  )
}
