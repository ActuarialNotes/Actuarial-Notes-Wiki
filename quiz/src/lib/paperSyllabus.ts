import type { Question } from './parser'

/**
 * Which of a past paper's questions a Practice Exam sits: only those still on
 * the syllabus (`current`), or the paper whole (`all`). A question no current
 * syllabus covers is `off_syllabus` in its frontmatter; it stays on its paper
 * for the record, and the reader chooses whether to sit it.
 */
export type PaperScope = 'current' | 'all'

export const PAPER_SCOPE_KEY = 'actuarial_paper_scope_v1'

/** How many of a paper's questions are on today's syllabus, and how many in all. */
export function paperScopeCounts(pool: readonly Question[]): Record<PaperScope, number> {
  return { current: pool.filter(q => !q.off_syllabus).length, all: pool.length }
}

/** The questions a scope sits. */
export function paperScopePool<Q extends Pick<Question, 'off_syllabus'>>(pool: readonly Q[], scope: PaperScope): Q[] {
  return scope === 'all' ? [...pool] : pool.filter(q => !q.off_syllabus)
}

/** A stored choice; the syllabus only when nothing (or nothing readable) is stored. */
export function scopeFromStored(raw: string | null): PaperScope {
  return raw === 'all' ? 'all' : 'current'
}

export function loadPaperScope(): PaperScope {
  try {
    return scopeFromStored(localStorage.getItem(PAPER_SCOPE_KEY))
  } catch {
    return 'current'
  }
}

export function savePaperScope(scope: PaperScope): void {
  try {
    localStorage.setItem(PAPER_SCOPE_KEY, scope)
  } catch { /* the choice is simply not remembered */ }
}
