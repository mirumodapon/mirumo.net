import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import type { ContentEntry } from './apps'
import type { ExploreConfig } from './config'
import { ExplorePage } from './ExplorePage'
import { readFilter } from './urlState'
import './index.css'

export function mountExplore(
  config: ExploreConfig,
  content: readonly ContentEntry[] = [],
  root = document.getElementById('root')!,
) {
  createRoot(root).render(
    <StrictMode>
      <ExplorePage
        config={config}
        content={content}
        initialFilter={readFilter(window.location.search)}
      />
    </StrictMode>,
  )
}
