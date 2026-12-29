import { create } from 'zustand'
import { queueReadConceptSync, type ReadConcept } from '@/lib/readConceptSync'

// Read marks: a concept's page is marked read when the reader gets its
// Comprehension Check right (lib/comprehensionQuestions.ts). A mark is only
// added. Kept in localStorage, and for a signed-in reader in
// `user_read_concepts` so it follows them across devices
// (lib/readConceptSync.ts, hooks/useReadConceptSync.ts). It moves no level:
// a level is earned in Practice.

const STORAGE_KEY = 'actuarial_read_concepts'

function load(): ReadConcept[] {
  try {
    const parsed = JSON.parse(localStorage.getItem(STORAGE_KEY) ?? '[]') as ReadConcept[]
    return Array.isArray(parsed) ? parsed.filter(m => m && typeof m.name === 'string' && typeof m.readAt === 'number') : []
  } catch {
    return []
  }
}

function persist(marks: ReadConcept[]) {
  try { localStorage.setItem(STORAGE_KEY, JSON.stringify(marks)) } catch { /* quota exceeded */ }
}

interface ReadConceptsState {
  marks: ReadConcept[]
  /** Marks a concept's page read. Marking one already read does nothing. */
  markRead: (name: string) => void
  /** Replaces the set with the one reconciled with the server; queues no write. */
  hydrate: (marks: ReadConcept[]) => void
}

export const useReadConcepts = create<ReadConceptsState>((set, get) => ({
  marks: load(),
  markRead: name => {
    const { marks } = get()
    if (marks.some(m => m.name.toLowerCase() === name.toLowerCase())) return
    const mark = { name, readAt: Date.now() }
    const next = [...marks, mark]
    persist(next)
    set({ marks: next })
    queueReadConceptSync(mark)
  },
  hydrate: marks => {
    persist(marks)
    set({ marks })
  },
}))

/** Whether the reader has marked this concept's page read. */
export function useIsRead(name: string | null | undefined): boolean {
  return useReadConcepts(s => !!name && s.marks.some(m => m.name.toLowerCase() === name.toLowerCase()))
}
