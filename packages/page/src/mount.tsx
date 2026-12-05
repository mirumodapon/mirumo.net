import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { MarkdownPage } from './components/MarkdownPage'
import type { PageConfig } from './config'
import type { PageDocument } from './lib/document'
import './index.css'

export function mountPage(
  config: PageConfig,
  document: PageDocument,
  root = window.document.getElementById('root')!,
) {
  createRoot(root).render(
    <StrictMode>
      <MarkdownPage config={config} document={document} />
    </StrictMode>,
  )
}
