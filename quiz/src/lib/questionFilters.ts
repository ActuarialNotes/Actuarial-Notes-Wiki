import { isFromAnotherExamsPaper, type Question, type QuestionFilter, type QuestionType } from './parser'
import { questionSittingLabel, sittingLabel, sittingLabels } from './pastExams'
import { EXAM_LABEL_TO_ID } from './examIds'
import { PUBLISHER_ORDER, questionPublisher } from './questionPublisher'

// The filters every list of questions offers — Difficulty, Type, Concepts,
// Source, Exam and Sitting — as one definition. The quiz builder's search panel, the
// concept question browser and the concept detail modal each used to own a
// copy, and the copies drifted: one hid Exam whenever the pool held a single
// exam, another never offered Exam or Sitting at all.
// `components/QuestionFilterBar` draws these; this module decides what they
// mean.
//
// Each facet is OR within itself (nothing chosen matches everything) and the
// facets are AND'd together. Values are the strings a question is matched
// back against: a difficulty, a question type, a concept label, a publisher (`"SOA"`, `"CAS"`,
// `"Actuarial Notes"` — `lib/questionPublisher.ts`), the bank's `exam:` label
// and a sitting's display label (`"Spring 2019"`).

export type QuestionFacet = 'difficulty' | 'type' | 'concept' | 'source' | 'exam' | 'sitting' | 'attempt'

/** Source before Exam before Sitting: each narrows the one after it. Attempts is the reader's own record, last. */
export const QUESTION_FACETS: readonly QuestionFacet[] = ['difficulty', 'type', 'concept', 'source', 'exam', 'sitting', 'attempt']

/**
 * The reader's attempt history, as the Attempts filter reads it: whether a
 * question has been answered at all. It lives server-side
 * (`hooks/useQuestionAttempts`), so a surface without it (a signed-out reader)
 * passes none and the Attempts filter narrows nothing.
 */
export interface AttemptLookup { has(id: string): boolean }

/** The Attempts filter's two values, in the order offered. */
export const ATTEMPT_VALUES = ['untried', 'tried'] as const

/** Named as the question's dot names it (the app-copy glossary). */
export const ATTEMPT_LABELS: Readonly<Record<(typeof ATTEMPT_VALUES)[number], string>> = {
  untried: 'Not attempted',
  tried: 'Attempted',
}

export type FacetSelection = Readonly<Record<QuestionFacet, ReadonlySet<string>>>

export interface FacetOption {
  value: string
  label: string
  /** Questions choosing this option would leave, the other facets applied. */
  count: number
}

const DIFFICULTY_ORDER = ['easy', 'medium', 'hard']

/**
 * A question type as the reader meets it. `free-entry` is a typed answer the
 * bank keys ("0.57"); `multi-part` is the CAS and SOA written question — most
 * of them one or more parts marked against the examiners' sample answer, and
 * a fifth of them no lettered parts at all — so it is named for the writing,
 * not the parts. The quiz's Info panel names a question's type with these too.
 */
export const QUESTION_TYPE_LABELS: Readonly<Record<QuestionType, string>> = {
  'multiple-choice': 'Multiple choice',
  'multiple-select': 'Multiple selection',
  'fill-in': 'Fill in the blank',
  matching: 'Matching',
  'free-entry': 'Short answer',
  'multi-part': 'Written answer',
}

const TYPE_ORDER = Object.keys(QUESTION_TYPE_LABELS)

/** The bank's exams in ladder order — Exam P first, Exam 9 last. */
const EXAM_ORDER = Object.keys(EXAM_LABEL_TO_ID)

export function emptyFacets(): FacetSelection {
  return { difficulty: new Set(), type: new Set(), concept: new Set(), source: new Set(), exam: new Set(), sitting: new Set(), attempt: new Set() }
}

/** The selection with `value` flipped in or out of `facet`. */
export function toggleFacet(selection: FacetSelection, facet: QuestionFacet, value: string): FacetSelection {
  const next = new Set(selection[facet])
  if (next.has(value)) next.delete(value)
  else next.add(value)
  return { ...selection, [facet]: next }
}

/** Every level ticked narrows nothing, so it is the same as none chosen. */
function narrowsDifficulty(chosen: ReadonlySet<string>): boolean {
  return chosen.size > 0 && !DIFFICULTY_ORDER.every(level => chosen.has(level))
}

export function hasFacetFilters(selection: FacetSelection): boolean {
  return QUESTION_FACETS.some(facet =>
    facet === 'difficulty' ? narrowsDifficulty(selection.difficulty) : selection[facet].size > 0,
  )
}

/**
 * The difficulty dropdown opens with every level ticked, and that resting state
 * is the empty selection (nothing chosen matches everything) — so the ticks the
 * reader sees and the set stored differ. This is the set the control shows.
 */
export function ticksFor(chosen: ReadonlySet<string>, levels: readonly string[]): ReadonlySet<string> {
  return chosen.size === 0 ? new Set(levels) : chosen
}

/**
 * The stored difficulty selection after the reader flips `value` in a control
 * showing `ticksFor`: one level always stays ticked (the last can't be
 * unticked), and every level ticked is stored as none chosen.
 */
export function toggleLevel(
  chosen: ReadonlySet<string>,
  value: string,
  levels: readonly string[],
): ReadonlySet<string> {
  const next = new Set(ticksFor(chosen, levels))
  if (next.has(value)) next.delete(value)
  else next.add(value)
  if (next.size === 0) return chosen
  return levels.every(level => next.has(level)) ? new Set() : next
}

/**
 * A raw `wiki_link` ("Concepts/Geometric+Distribution", "/probability/set-theory")
 * as the label a question row's concept chip shows. Words are capitalised on
 * Unicode letters — a `\b\w` rule reads the `ü` in "Bühlmann" as a word break
 * and prints "BüHlmann".
 */
export function conceptLabel(link: string): string {
  const clean = link.replace(/\.md$/i, '').replace(/\+/g, ' ')
  const segment = clean.split('/').filter(Boolean).pop() ?? link
  return segment
    .replace(/-/g, ' ')
    .replace(/(^|[^\p{L}\p{N}'’])(\p{L})/gu, (_match, before: string, letter: string) => before + letter.toUpperCase())
}

/**
 * How an exam is named in the Exam filter. The bank files the two SOA exams
 * by subject ("Probability", "Financial Mathematics"), which reads as a topic
 * rather than an exam in a list of them, so those are named by their key.
 */
export function examFilterLabel(exam: string): string {
  if (/^exam\b/i.test(exam.trim())) return exam
  const id = EXAM_LABEL_TO_ID[exam]
  return id ? `Exam ${id}` : exam
}

/**
 * The sitting a question counts under. Narrowed to an exam, a sitting means
 * *that exam's* paper, so a question carried over from another exam's paper
 * (`originally_exam`) is on none of its sittings — the rule `filterQuestions`
 * keeps for a year/session filter. Across every exam it is simply the date
 * the question was sat.
 */
function sittingOf(q: Question, examNarrowed: boolean): string | null {
  if (examNarrowed && isFromAnotherExamsPaper(q, q.exam)) return null
  return questionSittingLabel(q)
}

/** The values a question has for a facet — several concepts, at most one of the rest. */
export function questionFacetValues(q: Question, facet: QuestionFacet, examNarrowed = false, attempts?: AttemptLookup): string[] {
  switch (facet) {
    case 'difficulty': return [q.difficulty]
    case 'type': return [q.type]
    case 'concept': return [...new Set(q.wiki_link.map(conceptLabel))]
    case 'source': {
      const publisher = questionPublisher(q)
      return publisher ? [publisher] : []
    }
    case 'exam': return [q.exam]
    case 'sitting': {
      const sitting = sittingOf(q, examNarrowed)
      return sitting ? [sitting] : []
    }
    case 'attempt':
      if (!attempts) return []
      return [attempts.has(q.id) ? 'tried' : 'untried']
  }
}

/**
 * Whether a question passes every facet but `except`. Leaving a facet out is
 * how an option's count is taken — and leaving out Exam means counting as if
 * an exam were about to be chosen, so the sitting rule above applies.
 */
export function matchesFacets(
  q: Question,
  selection: FacetSelection,
  except?: QuestionFacet,
  attempts?: AttemptLookup,
): boolean {
  const examNarrowed = selection.exam.size > 0 || except === 'exam'
  // A question shared with a second exam is listed for that exam alone, and
  // not beside the question it is a copy of.
  if (q.shared_from && (!examNarrowed || selection.exam.has(q.shared_from))) return false
  return QUESTION_FACETS.every(facet => {
    if (facet === except) return true
    const chosen = selection[facet]
    if (chosen.size === 0) return true
    // With no history to read, a stored Attempts choice narrows nothing.
    if (facet === 'attempt' && !attempts) return true
    return questionFacetValues(q, facet, examNarrowed, attempts).some(value => chosen.has(value))
  })
}

/**
 * The options a facet's control offers over `pool`: every value the pool
 * holds once the *other* facets are applied, each with the count choosing it
 * would leave, plus whatever is already chosen (so it can be un-chosen even
 * when nothing is left under it). Difficulty always offers all three levels.
 *
 * Ordered for reading: difficulty easy → hard, types multiple choice →
 * written, concepts A → Z, publishers and
 * exams up the ladder, sittings newest first.
 */
export function facetOptions(
  pool: Question[],
  facet: QuestionFacet,
  selection: FacetSelection,
  attempts?: AttemptLookup,
): FacetOption[] {
  if (facet === 'attempt' && !attempts) return []
  const examNarrowed = selection.exam.size > 0
  const counted = pool.filter(q => matchesFacets(q, selection, facet, attempts))
  const counts = new Map<string, number>()
  for (const q of counted) {
    for (const value of questionFacetValues(q, facet, examNarrowed, attempts)) {
      counts.set(value, (counts.get(value) ?? 0) + 1)
    }
  }

  let values: string[]
  switch (facet) {
    case 'difficulty':
      values = [...DIFFICULTY_ORDER, ...[...counts.keys()].filter(v => !DIFFICULTY_ORDER.includes(v))]
      break
    case 'type':
      values = TYPE_ORDER.filter(type => counts.has(type))
      break
    case 'concept':
      values = [...counts.keys()].sort((a, b) => a.localeCompare(b))
      break
    case 'source':
      values = PUBLISHER_ORDER.filter(publisher => counts.has(publisher))
      break
    case 'exam': {
      const rank = (exam: string) => {
        const i = EXAM_ORDER.indexOf(exam)
        return i === -1 ? EXAM_ORDER.length : i
      }
      values = [...counts.keys()].sort((a, b) => rank(a) - rank(b) || a.localeCompare(b))
      break
    }
    case 'sitting':
      values = sittingLabels(counted.filter(q => sittingOf(q, examNarrowed) !== null))
      break
    case 'attempt':
      values = [...ATTEMPT_VALUES]
      break
  }
  for (const value of selection[facet]) {
    if (!values.includes(value)) values.push(value)
  }

  return values.map(value => ({
    value,
    label: facet === 'exam' ? examFilterLabel(value)
      : facet === 'difficulty' ? value.charAt(0).toUpperCase() + value.slice(1)
      : facet === 'type' ? QUESTION_TYPE_LABELS[value as QuestionType] ?? value
      : facet === 'attempt' ? ATTEMPT_LABELS[value as keyof typeof ATTEMPT_LABELS] ?? value
      : value,
    count: counts.get(value) ?? 0,
  }))
}

/**
 * Splits a surface's incoming filter into the pool it scopes and the facet
 * choices it starts on. The quiz builder hands its search panel the exam (and,
 * on the past-paper shelf, the sitting) it has picked, and the concepts; those
 * used to narrow the pool itself, which left the panel's Exam and Sitting
 * filters with one option and hid them — the panel filtered by an exam it no
 * longer showed — and drew the concepts as chips of their own beside a
 * Concepts filter that didn't have them. As starting choices they are on
 * screen, ticked, and can be widened from the panel. A concept is named the
 * way the Concepts filter names it (`conceptLabel`), so it ticks its option.
 */
export function splitSearchFilter(filter: QuestionFilter): { scope: QuestionFilter; initial: FacetSelection } {
  const { exam, year, session, concept, concepts, ...scope } = filter
  const chosenConcepts = [...(concept ? [concept] : []), ...(concepts ?? [])].map(conceptLabel)
  return {
    scope,
    initial: {
      ...emptyFacets(),
      concept: new Set(chosenConcepts),
      exam: new Set(exam ? [exam] : []),
      sitting: new Set(year ? [sittingLabel(year, session)] : []),
    },
  }
}
