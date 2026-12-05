import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { ExplorePage } from './components/ExplorePage'
import type { ExploreConfig } from './config'
import type { ContentEntry } from './lib/apps'
import { readFilter } from './lib/urlState'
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
