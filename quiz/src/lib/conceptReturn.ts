/**
 * Back from a concept's page to an exam's study guide puts the concept back
 * where it is read there: in the reader over the exam page, its objective
 * open and its pill scrolled to and lit. The concept page leaves a note before
 * it goes back (the browser's own Back, so the exam page keeps its scroll and
 * the history stays honest); the exam page takes it once, on arrival.
 */

import { conceptLabel } from './questionFilters'
import type { WikiExamSyllabus } from './wikiParser'
import { wikiRoute } from './wikiRoutes'

const KEY = 'wiki:return-concept'

interface ConceptReturn {
  /** The exam page's path, without query or hash. */
  path: string
  concept: string
}

function pathOnly(path: string): string {
  return path.split(/[?#]/)[0]
}

/** True for an exam's study guide (`/wiki/exam/<slug>`). */
export function isExamPath(path: string): boolean {
  return /^\/wiki\/exam\/[^/]+$/.test(pathOnly(path))
}

/** Leave the note, when the way back is an exam page. */
export function markConceptReturn(storage: Storage | undefined, to: string, concept: string): void {
  if (!storage || !isExamPath(to)) return
  try {
    const note: ConceptReturn = { path: pathOnly(to), concept }
    storage.setItem(KEY, JSON.stringify(note))
  } catch { /* private window */ }
}

/**
 * The concept to put back on the exam page at `pathname`, once: the note is
 * cleared whether or not it was for this page, so a stale one never opens a
 * concept on a later visit.
 */
export function takeConceptReturn(storage: Storage | undefined, pathname: string): string | null {
  if (!storage) return null
  let raw: string | null = null
  try {
    raw = storage.getItem(KEY)
    if (raw !== null) storage.removeItem(KEY)
  } catch { return null }
  if (!raw) return null
  try {
    const note = JSON.parse(raw) as Partial<ConceptReturn>
    if (typeof note.path !== 'string' || typeof note.concept !== 'string' || !note.concept) return null
    return safeDecode(note.path) === safeDecode(pathOnly(pathname)) ? note.concept : null
  } catch { return null }
}

function safeDecode(path: string): string {
  try { return decodeURIComponent(path) } catch { return path }
}

export function sessionStore(): Storage | undefined {
  try { return window.sessionStorage } catch { return undefined }
}

/**
 * The concept a quiz was started on from the reader over the exam page at
 * `to`, so the results lead back to it: the one concept the quiz practises,
 * when that exam's syllabus names it. `practised` is what the quiz's address
 * carries, which writes a name as `conceptLabel` does ("Age To Age Factor"), so
 * the syllabus is read for the page's own name.
 */
export function practisedConceptOn(
  to: string,
  practised: readonly string[],
  syllabi: readonly Pick<WikiExamSyllabus, 'fileName' | 'topics'>[],
): string | null {
  if (practised.length !== 1 || !isExamPath(to)) return null
  const fold = (name: string) => conceptLabel(name).toLowerCase()
  const wanted = fold(practised[0])
  const here = safeDecode(pathOnly(to))
  const syllabus = syllabi.find(s =>
    s.fileName && safeDecode(wikiRoute({ kind: 'exam', name: s.fileName })) === here)
  for (const topic of syllabus?.topics ?? []) {
    for (const concept of topic.concepts) {
      const page = concept.target.split('/').pop()?.replace(/\.md$/i, '') || concept.name
      if (fold(page) === wanted) return page
    }
  }
  return null
}
