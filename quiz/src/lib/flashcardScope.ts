/**
 * Which exams a flashcard belongs to, and how the deck is drawn for the exam in
 * focus or for all of the reader's exams (docs/redesign-spec.md §7a.3).
 *
 * A card belongs to every exam whose syllabus names its concept, and to the
 * exam it was added from (`FlashCard.exam`). What the reader is shown is that
 * set cut down to the exams they have added: Expected Value is "FAM, P" to a
 * reader studying both, and a card on none of their exams is filed under
 * **Not on your exams**, naming the exam it is from in plain text.
 *
 * Pure: the syllabi and the reader's exams are passed in.
 */

import { requirementDisplayName } from './wikiRoutes'

/** The syllabus shape this module reads: an exam's objectives and their concepts. */
export interface ScopeSyllabus {
  examId: string
  examLabel: string
  topics: readonly { name: string; concepts: readonly { name: string }[] }[]
}

/** One exam's place for a concept: the objective it sits under, and where. */
export interface ConceptPlace {
  examId: string
  examLabel: string
  objective: string
  topicIndex: number
  conceptIndex: number
}

/** Lower-cased concept name → every syllabus place it has, one per exam (its first). */
export type ConceptExamIndex = ReadonlyMap<string, readonly ConceptPlace[]>

export function conceptExamIndex(syllabi: readonly ScopeSyllabus[]): ConceptExamIndex {
  const index = new Map<string, ConceptPlace[]>()
  for (const s of syllabi) {
    s.topics.forEach((topic, topicIndex) => {
      topic.concepts.forEach((c, conceptIndex) => {
        const key = c.name.toLowerCase()
        const places = index.get(key) ?? []
        if (places.some(p => p.examId === s.examId)) return
        places.push({ examId: s.examId, examLabel: s.examLabel, objective: topic.name, topicIndex, conceptIndex })
        index.set(key, places)
      })
    })
  }
  return index
}

interface CardLike {
  name: string
  exam?: string
}

/** The exam ids a card belongs to: every syllabus naming it, and the exam it was added from. */
export function cardExamIds(card: CardLike, index: ConceptExamIndex): string[] {
  const ids = (index.get(card.name.toLowerCase()) ?? []).map(p => p.examId)
  if (card.exam && !ids.includes(card.exam)) ids.push(card.exam)
  return ids
}

/** Does the card belong to this exam? */
export function onExam(card: CardLike, examId: string, index: ConceptExamIndex): boolean {
  return cardExamIds(card, index).includes(examId)
}

/** The reader's exams a card is on, in the order the reader's exams are listed. */
export function yourExamsFor<E extends { examId: string }>(
  card: CardLike,
  yourExams: readonly E[],
  index: ConceptExamIndex,
): E[] {
  const ids = new Set(cardExamIds(card, index))
  return yourExams.filter(e => ids.has(e.examId))
}

/**
 * The exams a card is from when none of them is the reader's, named as Study
 * Guides names them: "Exam 6C", "Exam 5, Exam 7", "ACIA Capstone Exam".
 */
export function otherExamsLabel(card: CardLike, index: ConceptExamIndex, max = 2): string {
  const labels: string[] = []
  for (const p of index.get(card.name.toLowerCase()) ?? []) {
    const label = requirementDisplayName(p.examLabel)
    if (!labels.includes(label)) labels.push(label)
  }
  if (labels.length <= max) return labels.join(', ')
  return `${labels.slice(0, max).join(', ')} +${labels.length - max}`
}

/** What the deck shows: the exam in focus, or every card. */
export type DeckScope = 'exam' | 'all'

/** The cards a scope shows, in the order given. */
export function scopeCards<C extends CardLike>(
  cards: readonly C[],
  scope: DeckScope,
  examId: string | null,
  index: ConceptExamIndex,
): C[] {
  if (scope === 'all' || !examId) return [...cards]
  return cards.filter(c => onExam(c, examId, index))
}

/** Order cards by an exam's syllabus: objective by objective, then the rest by name. */
export function bySyllabus<C extends CardLike>(cards: readonly C[], examId: string, index: ConceptExamIndex): C[] {
  const place = (c: C) => (index.get(c.name.toLowerCase()) ?? []).find(p => p.examId === examId)
  return [...cards].sort((a, b) => {
    const pa = place(a)
    const pb = place(b)
    if (pa && pb) return pa.topicIndex - pb.topicIndex || pa.conceptIndex - pb.conceptIndex
    if (pa) return -1
    if (pb) return 1
    return a.name.localeCompare(b.name)
  })
}

/** One heading of the deck and the cards under it. */
export interface DeckSection<C> {
  /** Unique within the deck. */
  id: string
  title: string
  /** Set on a section that is one of the reader's exams. */
  examId?: string
  cards: C[]
  /** A section of cards on none of the reader's exams: each names its exam in plain text. */
  elsewhere?: boolean
}

export const NOT_ON_YOUR_EXAMS = 'Not on your exams'
export const OTHER_CARDS = 'Other cards'

/**
 * The deck's headings, keeping the order the cards are given in within each.
 *
 * One exam: its learning objectives, in syllabus order, then **Other cards**
 * for a card filed under the exam that its syllabus doesn't name.
 *
 * All exams: one section per exam of the reader's, in their order (a card on
 * two of them is under both), then **Not on your exams**.
 */
export function deckSections<C extends CardLike>(
  cards: readonly C[],
  input: {
    scope: DeckScope
    examId: string | null
    yourExams: readonly { examId: string; examLabel: string }[]
    index: ConceptExamIndex
  },
): DeckSection<C>[] {
  const { scope, examId, yourExams, index } = input
  if (scope === 'exam' && examId) {
    const byObjective = new Map<number, DeckSection<C>>()
    const other: C[] = []
    for (const card of cards) {
      const place = (index.get(card.name.toLowerCase()) ?? []).find(p => p.examId === examId)
      if (!place) {
        if (onExam(card, examId, index)) other.push(card)
        continue
      }
      const section = byObjective.get(place.topicIndex)
        ?? { id: `objective-${place.topicIndex}`, title: place.objective, cards: [] }
      section.cards.push(card)
      byObjective.set(place.topicIndex, section)
    }
    const sections = [...byObjective.entries()].sort((a, b) => a[0] - b[0]).map(([, s]) => s)
    if (other.length > 0) sections.push({ id: 'other', title: OTHER_CARDS, cards: other })
    return sections
  }

  const sections: DeckSection<C>[] = yourExams
    .map(e => ({
      id: `exam-${e.examId}`,
      title: e.examLabel,
      examId: e.examId,
      cards: cards.filter(c => onExam(c, e.examId, index)),
    }))
    .filter(s => s.cards.length > 0)
  const yours = new Set(yourExams.map(e => e.examId))
  const elsewhere = cards.filter(c => !cardExamIds(c, index).some(id => yours.has(id)))
  if (elsewhere.length > 0) {
    sections.push({ id: 'elsewhere', title: NOT_ON_YOUR_EXAMS, cards: elsewhere, elsewhere: true })
  }
  return sections
}

/** The Add cards search's results: the reader's exams first, then the rest under their own heading. */
export interface AddResults {
  yours: string[]
  elsewhere: string[]
}

/**
 * Split ranked concept names for the Add cards search. With one exam, only its
 * concepts; with all exams, the exam in focus's first, then the reader's other
 * exams', then the concepts on none of them. The rank given is kept within each.
 */
export function splitAddResults(
  ranked: readonly string[],
  input: {
    scope: DeckScope
    examId: string | null
    yourExams: readonly { examId: string }[]
    index: ConceptExamIndex
  },
): AddResults {
  const { scope, examId, yourExams, index } = input
  const ids = (name: string) => (index.get(name.toLowerCase()) ?? []).map(p => p.examId)
  if (scope === 'exam' && examId) {
    return { yours: ranked.filter(n => ids(n).includes(examId)), elsewhere: [] }
  }
  const yourIds = new Set(yourExams.map(e => e.examId))
  const focus: string[] = []
  const rest: string[] = []
  const elsewhere: string[] = []
  for (const name of ranked) {
    const on = ids(name)
    if (examId && on.includes(examId)) focus.push(name)
    else if (on.some(id => yourIds.has(id))) rest.push(name)
    else elsewhere.push(name)
  }
  return { yours: [...focus, ...rest], elsewhere }
}

/**
 * The deck's order after a card in view is dragged onto another's place. The
 * cards out of view keep their places; those in view take the new order in
 * the slots they held.
 */
export function reorderDeck(full: readonly string[], inView: readonly string[], name: string, onto: string): string[] {
  const view = inView.filter((n, i) => inView.indexOf(n) === i)
  const from = view.indexOf(name)
  const to = view.indexOf(onto)
  if (from < 0 || to < 0 || from === to) return [...full]
  const moved = [...view]
  moved.splice(to, 0, moved.splice(from, 1)[0])
  const inViewSet = new Set(view.map(n => n.toLowerCase()))
  let k = 0
  const out = full.map(n => (inViewSet.has(n.toLowerCase()) ? moved[k++] : n))
  // A card in view the full order didn't hold yet goes at the end.
  return k < moved.length ? [...out, ...moved.slice(k)] : out
}
