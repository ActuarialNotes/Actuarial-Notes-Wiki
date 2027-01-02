// The placement test (roadmap L17): two or three easy questions that find which
// learning objective a new reader should start on. Called the placement quiz on
// screen: a card on Practice (pages/PracticeHome.tsx) opens it in a popup
// (components/practice/PlacementPopup.tsx).
//
// The objectives of a placed exam build on one another, so the test is a binary
// search over them: it opens in the middle, a right answer moves later and a
// miss (or "I don't know") moves earlier. What it finds is a **starting point,
// never a level**: one easy question can be guessed, and knowing a definition
// isn't solving a problem. Nothing here touches mastery. The start orders what a
// free session learns next (`fromStart`, hooks/useTodaySession.ts).
//
// Kept in the browser as the answers given, in order; the rest is replayed from
// them. Pure but for the storage wrappers. Relative imports only: vite.config.ts
// reads the ids here to build `virtual:placement-questions`.

import type { KeyValueStore } from './funnel'

export interface PlacementStep {
  /** The learning objective, as the syllabus page and both questions name it. */
  objective: string
  /** The easy question that checks it (`comprehension-questions/<folder>/<id>.md`). */
  check: string
  /** The exam question that starts a reader there (`questions/<folder>/<id>.md`). */
  first: string
}

export interface PlacementExam {
  /** The exam's syllabus page id. */
  examId: string
  /** The folder both banks keep this exam in. */
  folder: string
  /** In syllabus order. */
  steps: readonly PlacementStep[]
  /** The first question for a reader who got the last objective right: a mix. */
  mix: string
}

/** The exams with a placement test, by progress key. */
export const PLACEMENT_EXAMS: Readonly<Record<string, PlacementExam>> = {
  FM: {
    examId: 'FM-2',
    folder: 'exam-fm',
    steps: [
      { objective: 'Time Value of Money', check: 'fm-cq-010', first: 'fm-an-001' },
      { objective: 'Annuities/Cash Flows with Non-Contingent Payments', check: 'fm-cq-082', first: 'fm-173' },
      { objective: 'Loans', check: 'fm-cq-135', first: 'fm-212' },
      { objective: 'Bonds', check: 'fm-cq-175', first: 'fm-281' },
      { objective: 'General Cash Flows, Portfolios, and Asset Liability Management', check: 'fm-cq-238', first: 'fm-028' },
    ],
    mix: 'fm-153',
  },
}

export function hasPlacement(examKey: string): boolean {
  return Object.prototype.hasOwnProperty.call(PLACEMENT_EXAMS, examKey)
}

/** On the `/quiz` address of the question a placement leads to: no concept list before it, and the exam date asked after it. */
export const PLACEMENT_PARAM = 'placement'

export interface PlacementView {
  /** The objective to ask about next, or null once the start is known. */
  ask: number | null
  /** Where to start: an objective's index, or the number of objectives for a mix. Null while asking. */
  start: number | null
  /** Each objective asked so far, and whether it was answered right. */
  seen: ReadonlyMap<number, boolean>
}

/** Where a test over `count` objectives stands after these answers, in the order given. */
export function readPlacement(count: number, answers: readonly boolean[]): PlacementView {
  let lo = 0
  let hi = count
  const seen = new Map<number, boolean>()
  for (const right of answers) {
    if (lo >= hi) break
    const mid = (lo + hi) >> 1
    seen.set(mid, right)
    if (right) lo = mid + 1
    else hi = mid
  }
  return lo < hi ? { ask: (lo + hi) >> 1, start: null, seen } : { ask: null, start: lo, seen }
}

/** The fewest and most questions a test can still come to, counting those answered. */
export function placementLength(count: number, answers: readonly boolean[]): { min: number; max: number } {
  if (readPlacement(count, answers).ask === null) return { min: answers.length, max: answers.length }
  const right = placementLength(count, [...answers, true])
  const wrong = placementLength(count, [...answers, false])
  return { min: Math.min(right.min, wrong.min), max: Math.max(right.max, wrong.max) }
}

/** The address of the exam question a start leads to. Answers show as it goes, whatever the reader's saved choice. */
export function placementQuizUrl(exam: PlacementExam, start: number): string {
  const params = new URLSearchParams({
    ids: exam.steps[start]?.first ?? exam.mix, mode: 'quiz', reveal: 'during', [PLACEMENT_PARAM]: '1',
  })
  return `/quiz?${params.toString()}`
}

/**
 * Concepts in syllabus order, turned to begin at an objective: its concepts and
 * those after it, then the ones before. A start past the last objective (a mix),
 * or none, leaves the order alone.
 */
export function fromStart(
  concepts: readonly string[],
  topics: readonly { name: string; concepts: readonly { name: string }[] }[],
  objective: string | null,
): string[] {
  const at = objective === null ? -1 : topics.findIndex(t => t.name === objective)
  if (at <= 0) return [...concepts]
  // A concept two objectives name belongs to the first, as in syllabus order.
  const before = new Set(topics.slice(0, at).flatMap(t => t.concepts.map(c => c.name.toLowerCase())))
  return [
    ...concepts.filter(c => !before.has(c.toLowerCase())),
    ...concepts.filter(c => before.has(c.toLowerCase())),
  ]
}

// ── Kept in the browser ──────────────────────────────────────────────────────

export const PLACEMENT_KEY = 'actuarial_placement_v1'

export interface StoredPlacement {
  answers: boolean[]
  /** The reader chose to start from the beginning instead. */
  fromBeginning?: boolean
}

export function parsePlacements(raw: string | null): Record<string, StoredPlacement> {
  if (!raw) return {}
  try {
    const value: unknown = JSON.parse(raw)
    if (!value || typeof value !== 'object' || Array.isArray(value)) return {}
    const out: Record<string, StoredPlacement> = {}
    for (const [key, item] of Object.entries(value as Record<string, unknown>)) {
      const stored = item as { answers?: unknown; fromBeginning?: unknown } | null
      if (!Array.isArray(stored?.answers) || !stored.answers.every(a => typeof a === 'boolean')) continue
      out[key] = { answers: stored.answers, ...(stored.fromBeginning === true && { fromBeginning: true }) }
    }
    return out
  } catch {
    return {}
  }
}

function defaultStore(): KeyValueStore | null {
  try {
    return typeof localStorage === 'undefined' ? null : localStorage
  } catch {
    return null
  }
}

export function loadPlacement(examKey: string, store: KeyValueStore | null = defaultStore()): StoredPlacement {
  try {
    return parsePlacements(store?.getItem(PLACEMENT_KEY) ?? null)[examKey] ?? { answers: [] }
  } catch {
    return { answers: [] }
  }
}

export function savePlacement(examKey: string, value: StoredPlacement, store: KeyValueStore | null = defaultStore()): void {
  try {
    const all = parsePlacements(store?.getItem(PLACEMENT_KEY) ?? null)
    store?.setItem(PLACEMENT_KEY, JSON.stringify({ ...all, [examKey]: value }))
  } catch {
    /* storage full or blocked: the test is asked again next time */
  }
}

/**
 * The exam question a finished test led to, or null. It was part of finding the
 * start, so Today's session isn't built with it already counted: one question
 * covers enough concepts to finish a day's Learn before the reader has begun.
 */
export function placementFirstQuestion(examKey: string | null, store: KeyValueStore | null = defaultStore()): string | null {
  const exam = examKey ? PLACEMENT_EXAMS[examKey] : undefined
  if (!examKey || !exam) return null
  const { answers, fromBeginning } = loadPlacement(examKey, store)
  const { start } = readPlacement(exam.steps.length, answers)
  if (start === null) return null
  return exam.steps[fromBeginning ? 0 : start]?.first ?? exam.mix
}

/** The objective a finished test starts this exam on; null for none, a mix, or the beginning. */
export function placedObjective(examKey: string | null, store: KeyValueStore | null = defaultStore()): string | null {
  const exam = examKey ? PLACEMENT_EXAMS[examKey] : undefined
  if (!examKey || !exam) return null
  const { answers, fromBeginning } = loadPlacement(examKey, store)
  const { start } = readPlacement(exam.steps.length, answers)
  return start === null || fromBeginning ? null : exam.steps[start]?.objective ?? null
}
