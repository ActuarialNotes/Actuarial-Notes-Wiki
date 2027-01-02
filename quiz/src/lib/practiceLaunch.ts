// "Practice" at a concept and at an opened objective (docs/redesign-spec.md §7). A
// concept's Practice (a concept page's foot, the reader's foot, a flashcard, a
// tool) opens the one search on the concept's questions, where the reader
// picks the questions or how many to draw. An opened objective's starts one
// short quiz on its concepts.

import { bankLabelFor } from './examIds'
import { conceptLabel } from './questionFilters'
import { quizLaunchUrl, type LaunchSettings } from './quizBuilder'
import { compareExamLabels } from './resourceExams'
import { searchContextOf } from './searchContext'
import { findSyllabiForConcept, type WikiExamSyllabus } from './wikiParser'
import { examDisplayName, examIdFromFile } from './wikiRoutes'

/** How many questions a Practice button starts, when the pool holds more. */
export const PRACTICE_SIZE = 10

/**
 * One concept's questions on the one search's Questions tab
 * (lib/oneSearch.ts). The Concepts filter names a concept the way
 * `conceptLabel` does, so the name is written that way to tick its option.
 * `exam` is the bank label the Exam filter starts on.
 */
export function conceptPracticeUrl(concept: string, exam?: string | null): string {
  const params = new URLSearchParams({ tab: 'questions', concept: conceptLabel(concept) })
  if (exam) params.set('exam', exam)
  return `/search?${params.toString()}`
}

/**
 * The exams a concept's Practice would start on, best first, as bank labels:
 * the exam the page at `path` (with its query) is about, the exam in focus,
 * then every exam whose syllabus names the concept, in ladder order.
 */
export function practiceExams(input: {
  concept: string
  path: string
  focus: WikiExamSyllabus | null
  syllabi: WikiExamSyllabus[]
}): string[] {
  const { concept, path, focus, syllabi } = input
  const { examFile, bank } = searchContextOf(path)
  // A study guide's address names its file; a concept's `from` names its id.
  const named = examFile ? examIdFromFile(examFile) : null
  const page = named ? syllabi.find(s => s.fileName && examIdFromFile(s.fileName) === named) : undefined
  const label = (s: WikiExamSyllabus) => (s.fileName ? examDisplayName(s.fileName) : s.examLabel)
  const naming = findSyllabiForConcept(syllabi, concept).sort((a, b) => compareExamLabels(label(a), label(b)))
  const labels = [bank, ...[page, focus, ...naming].map(s => (s ? bankLabelFor(s) : undefined))]
  return [...new Set(labels.filter((l): l is string => !!l))]
}

/** A quiz on one learning objective's concepts, from the exam's own bank. */
export function objectivePracticeUrl(
  exam: string,
  concepts: readonly string[],
  available: number,
  settings: LaunchSettings,
): string {
  return quizLaunchUrl({
    kind: 'exam',
    exam,
    concepts,
    levels: null,
    count: Math.min(available, PRACTICE_SIZE),
  }, settings)
}

/** "152 questions", "1 question". */
export function questionCountLabel(n: number): string {
  return `${n.toLocaleString('en-US')} ${n === 1 ? 'question' : 'questions'}`
}
