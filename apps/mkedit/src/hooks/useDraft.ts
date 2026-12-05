import { useEffect, useState, type Dispatch, type SetStateAction } from 'react'
import { readDraft, writeDraft, type Draft } from '../lib/draft'

export function useDraft(): [Draft, Dispatch<SetStateAction<Draft>>] {
  const [draft, setDraft] = useState(readDraft)
  useEffect(() => writeDraft(draft), [draft])
  return [draft, setDraft]
}
