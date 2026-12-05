import { useEffect, useState } from 'react'
import type { Preview } from '../lib/preview'

export type PreviewState = { preview?: Preview; failure?: string }

export function usePreview(source: string, delay = 150): PreviewState {
  const [state, setState] = useState<PreviewState>({})
  useEffect(() => {
    let current = true
    const timer = setTimeout(async () => {
      try {
        const { getRenderer, renderPreview } = await import('../lib/preview')
        const preview = await renderPreview(await getRenderer(), source)
        if (current) setState({ preview })
      } catch (error) {
        if (current) {
          setState((last) => ({
            preview: last.preview,
            failure: error instanceof Error ? error.message : String(error),
          }))
        }
      }
    }, delay)
    return () => {
      current = false
      clearTimeout(timer)
    }
  }, [source, delay])
  return state
}
