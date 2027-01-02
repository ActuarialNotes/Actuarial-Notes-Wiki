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
  /** Concept, lower case → a pair for each bank that tags it: the bank, and how many questions a quiz on it in that exam draws from. */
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
  const concepts = new Map<string, Map<number, number>>()
  const papers = new Map<string, Set<number>>()
  banks.forEach(({ questions }, i) => {
    for (const q of questions) {
      const paper = paperOf(q)
      if (q.year) papers.set(paper, (papers.get(paper) ?? new Set()).add(i))
      // `filterQuestions` with the exam and a concept: served, on its syllabus and answered.
      const drawn = !q.off_syllabus && !q.no_solution && !hasCriticalFinding(q.verification)
      for (const key of new Set(q.wiki_link.map(linkKey))) {
        if (!key) continue
        const counts = concepts.get(key) ?? new Map<number, number>()
        counts.set(i, (counts.get(i) ?? 0) + (drawn ? 1 : 0))
        concepts.set(key, counts)
      }
    }
  })
  return {
    banks: banks.map(({ dir, label }) => ({ dir, label })),
    ids: banks.map(b => b.questions.filter(q => !q.shared_from).map(q => q.id).join(' ')),
    concepts: Object.fromEntries([...concepts].map(([key, counts]) => [key, [...counts].flat()])),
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
    for (const [key, pairs] of Object.entries(index.concepts)) {
      if (plain(key) === wanted) pairs.forEach((bank, at) => { if (at % 2 === 0) found.add(bank) })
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

/** One exam's questions on a concept: its bank label (null when no exam has one) and how many a quiz draws from. */
export interface ConceptPractice {
  exam: string | null
  count: number
}

/**
 * The exam a concept's Practice starts on: the first of `exams` (bank labels,
 * best first) with a question on the concept, else the exam with the most.
 * Always one exam, because an answer counts toward the exam its question is
 * filed under: a set drawn across exams levels up ones the reader isn't studying.
 */
export function conceptPractice(index: QuestionIndex, concept: string, exams: readonly string[]): ConceptPractice {
  const pairs = index.concepts[concept.toLowerCase()] ?? []
  const counts = new Map<string, number>()
  for (let i = 0; i < pairs.length; i += 2) {
    if (pairs[i + 1]! > 0) counts.set(index.banks[pairs[i]!]!.label, pairs[i + 1]!)
  }
  const exam = exams.find(label => counts.has(label))
    ?? [...counts].reduce<[string, number] | null>((most, c) => (most && most[1] >= c[1] ? most : c), null)?.[0]
  return exam === undefined ? { exam: null, count: 0 } : { exam, count: counts.get(exam)! }
}
