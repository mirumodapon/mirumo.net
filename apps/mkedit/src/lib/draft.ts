import { sample } from './sample'

export type Draft = { name: string; content: string }

export const draftKey = 'mkedit:draft'

type DraftStorage = Pick<Storage, 'getItem' | 'setItem'>

function storage(): DraftStorage | undefined {
  try {
    return typeof localStorage === 'undefined' ? undefined : localStorage
  } catch {
    return undefined
  }
}

export const sampleDraft: Draft = { name: 'untitled.md', content: sample }

export function readDraft(from: DraftStorage | undefined = storage()): Draft {
  try {
    const stored: unknown = JSON.parse(from?.getItem(draftKey) ?? 'null')
    if (
      stored &&
      typeof stored === 'object' &&
      typeof (stored as Draft).name === 'string' &&
      typeof (stored as Draft).content === 'string'
    ) {
      return { name: (stored as Draft).name, content: (stored as Draft).content }
    }
  } catch {
    return sampleDraft
  }
  return sampleDraft
}

export function writeDraft(draft: Draft, to: DraftStorage | undefined = storage()): void {
  try {
    to?.setItem(draftKey, JSON.stringify(draft))
  } catch {
    return
  }
}
