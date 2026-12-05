import { useEffect, useState } from 'react'
import { renderedExamples } from '../lib/help'

export type HelpExamples = Record<string, string>

let cache: Promise<HelpExamples> | undefined

async function renderExamples(): Promise<HelpExamples> {
  const { getRenderer } = await import('../lib/preview')
  const renderer = await getRenderer()
  const entries = await Promise.all(
    renderedExamples.map(async ({ id, syntax }) => [id, (await renderer.render(syntax)).html]),
  )
  return Object.fromEntries(entries)
}

export function useHelpExamples(active: boolean): HelpExamples | undefined {
  const [examples, setExamples] = useState<HelpExamples>()
  useEffect(() => {
    if (!active || examples) return
    let current = true
    cache ??= renderExamples()
    cache.then(
      (result) => current && setExamples(result),
      () => {
        cache = undefined
      },
    )
    return () => {
      current = false
    }
  }, [active, examples])
  return examples
}
