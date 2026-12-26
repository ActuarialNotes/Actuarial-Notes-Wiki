// Which exam's bank holds what, so a surface that wants one exam's questions, a
// few questions by id or one concept's downloads only the banks they are in.
//
// The build writes the index from the parsed bank (`virtual:question-banks`).
// Pure, with relative imports, for the vite config's graph.

import type { Question } from './parser'
import { hasCriticalFinding } from './verification'
import { linkKey } from './masteryCredit'
import { sharedId } from './sharedQuestions'

export interface QuestionIndex {
  /** A bank per folder of `questions/`: the folder, and the exam label its questions carry. */
  banks: { dir: string; label: string }[]
  /** Each bank's own question ids, joined by spaces. */
  ids: string[]
  /** Concept, lower case → [how many questions a quiz on it draws from, then the banks that tag it]. */
  concepts: Record<string, number[]>
  /** The exam a paper was sat for → the banks its questions are filed in today. */
  papers: Record<string, number[]>
}

/** What a surface wants questions for. Every bank any part of it needs is loaded, whole. */
export interface QuestionScope {
  /** An exam's bank label (`q.exam`). */
  exam?: string | null
  ids?: readonly string[]
  concept?: string | null
  /**
   * Also the banks that hold the rest of the papers this scope's questions were
   * sat on: a paper's questions can have moved to another exam.
   */
  papers?: boolean
}

export interface BankFiles {
  dir: string
  label: string
  /** The bank's own questions and the copies it borrows, parsed. */
  questions: readonly Question[]
}

const paperOf = (q: Question) => q.originally_exam?.trim() || q.exam

export function buildQuestionIndex(banks: readonly BankFiles[]): QuestionIndex {
  const concepts = new Map<string, { count: number; banks: Set<number> }>()
  const papers = new Map<string, Set<number>>()
  banks.forEach(({ questions }, i) => {
    for (const q of questions) {
      const paper = paperOf(q)
      if (q.year) papers.set(paper, (papers.get(paper) ?? new Set()).add(i))
      // `filterQuestions` with a concept alone: served, on a syllabus, answered, and not a second copy.
      const drawn = !q.shared_from && !q.off_syllabus && !q.no_solution && !hasCriticalFinding(q.verification)
      for (const key of new Set(q.wiki_link.map(linkKey))) {
        if (!key) continue
        const entry = concepts.get(key) ?? { count: 0, banks: new Set<number>() }
        entry.banks.add(i)
        if (drawn) entry.count += 1
        concepts.set(key, entry)
      }
    }
  })
  return {
    banks: banks.map(({ dir, label }) => ({ dir, label })),
    ids: banks.map(b => b.questions.filter(q => !q.shared_from).map(q => q.id).join(' ')),
    concepts: Object.fromEntries([...concepts].map(([key, e]) => [key, [e.count, ...e.banks]])),
    papers: Object.fromEntries([...papers].map(([exam, set]) => [exam, [...set]])),
  }
}

/** The banks a scope needs, in the index's order. */
export function banksFor(index: QuestionIndex, scope: QuestionScope): number[] {
  const found = new Set<number>()
  if (scope.exam) {
    const exam = scope.exam.toLowerCase()
    index.banks.forEach((b, i) => { if (b.label.toLowerCase() === exam) found.add(i) })
  }
  if (scope.ids?.length) {
    const own = new Set(scope.ids)
    index.ids.forEach((ids, i) => { if (ids.split(' ').some(id => own.has(id))) found.add(i) })
    // A copy's id names the exam that borrows it: `cas5-2019s-q3@exam-6u`.
    const copies = scope.ids.filter(id => id.includes('@'))
    index.banks.forEach((b, i) => { if (copies.some(id => id.endsWith(sharedId('', b.label)))) found.add(i) })
  }
  if (scope.concept) {
    // A link may write a concept as a slug, so hyphens and spaces are the same here.
    const plain = (s: string) => s.toLowerCase().replace(/-/g, ' ')
    const wanted = plain(scope.concept)
    for (const [key, [, ...banks]] of Object.entries(index.concepts)) {
      if (plain(key) === wanted) banks.forEach(i => found.add(i))
    }
  }
  if (scope.papers) {
    const start = [...found]
    for (const banks of Object.values(index.papers)) {
      if (banks.some(i => start.includes(i))) banks.forEach(i => found.add(i))
    }
  }
  return [...found].sort((a, b) => a - b)
}

/** How many questions a quiz on this concept can draw (`filterQuestions` with the concept alone). */
export function conceptQuestionCount(index: QuestionIndex, concept: string): number {
  return index.concepts[concept.toLowerCase()]?.[0] ?? 0
}
