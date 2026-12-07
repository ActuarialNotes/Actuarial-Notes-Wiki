// Today's session drawn as one quiz: which questions, in which order, and the
// record of how each was chosen. `lib/sessionIntro.ts` names the questions for
// the session intro; this module is the draw alone, small enough for Today's
// card to size a session by it (`hooks/useTodaySession.ts`) without the
// intro's labels.
//
// The draw:
//
// 1. **The misses come first, and they count.** A missed question tagged with
//    one of today's concepts covers it, so no second question is drawn for it.
// 2. **Then the fewest questions that touch every concept left**
//    (`selectQuestionsForCoverage`, greedy), reaching for a question in this
//    order: one never answered or missed last time (the never-answered winning
//    a tie); one answered right before, the longest ago first (asked again
//    only when nothing else covers the concept, which is when going over it
//    again is worth it); one answered today.
// 3. **No question brings in a New concept that isn't one of today's Learn
//    concepts**, so the session's new concepts are the ones its card names. A
//    question held back that way is used only when nothing else covers a
//    concept.
// 4. **A top-up only when the session asks for one** (`fill`): a length in
//    minutes wants that many questions, so more questions on the same concepts
//    follow, in the same order of preference. Today's plan stops at step 3.

import type { MasteryState } from './mastery'
import type { Question } from './parser'
import { linkedConcept } from './quizBuilder'
import { sessionQuizSteps, type QuizSteps } from './sessionSteps'
import { selectQuestionsForCoverage, type CoveragePick } from './studyPlan'

export interface SessionStanding {
  name: string
  state: MasteryState
}

/** What the reader did on a question before today. */
export interface QuestionHistory {
  /** The latest answer was right. */
  lastCorrect: boolean
  /** When it was last answered, ISO. */
  lastAnsweredAt: string
}

export interface SessionDrawInput {
  /** The exam's questions, on its syllabus. */
  questions: readonly Question[]
  /** The misses to fix, in the order they are asked. */
  fix: readonly { id: string; concept: string | null }[]
  /** The session's Learn concepts, by name. */
  learn: readonly string[]
  /** The session's Review concepts, by name. */
  review: readonly string[]
  /**
   * Questions the session wants on its concepts, misses aside. Reached by a
   * top-up only with `fill`; without it the quiz stops once every concept is
   * covered.
   */
  count: number
  /** Top up to `count` once every concept is covered. */
  fill: boolean
  /** Answered today: drawn only once nothing else is left. */
  seenIds: ReadonlySet<string>
  /** Each question's last answer, by id. Empty for a reader with no history. */
  history?: ReadonlyMap<string, QuestionHistory>
  /** Every syllabus concept and its level today: what decides "New". */
  standings: readonly SessionStanding[]
}

export interface DrawConcept {
  name: string
  kind: 'learn' | 'review'
  state: MasteryState
}

export interface DrawPoolQuestion {
  id: string
  /** Indexes into `concepts`. */
  concepts: number[]
  /** Would bring in a New concept that isn't one of today's. */
  held: boolean
}

export interface DrawPick {
  id: string
  phase: 'cover' | 'fill'
  /** Indexes into `concepts` this question covered first. */
  covered: number[]
  /** How many of today's concepts it tests. */
  tests: number
  /** Questions that scored as well when it was taken, itself included. */
  ties: number
  /** A held-back question, taken because nothing else was left. */
  overCap: boolean
  /** Answered right before: asked again because nothing else covered a concept, or to fill. */
  repeat: boolean
}

export interface SessionDraw {
  /** The quiz, in step order (Fix mistakes, Learn, Review). */
  ids: string[]
  steps: QuizSteps
  concepts: DrawConcept[]
  /** The misses, each with the concepts of today's it covers (indexes into `concepts`). */
  fix: { id: string; concept: string | null; covered: number[] }[]
  /** Every question on today's concepts, misses left out. */
  pool: DrawPoolQuestion[]
  /** How many questions the New-concept rule held back, and the concept most of them bring in. */
  held: { count: number; concept: string | null; conceptCount: number }
  /** The draw, in the order it was made. */
  picks: DrawPick[]
}

/**
 * The order a question is reached for: never answered or missed last time,
 * answered right (the longest ago first), answered today.
 */
function preferenceTiers<T extends { id: string }>(
  qs: readonly T[],
  seenIds: ReadonlySet<string>,
  history: ReadonlyMap<string, QuestionHistory>,
): { tier: T[]; repeat: boolean }[] {
  const fresh: T[] = []
  const missed: T[] = []
  const right: T[] = []
  const today: T[] = []
  for (const q of qs) {
    if (seenIds.has(q.id)) { today.push(q); continue }
    const h = history.get(q.id)
    if (!h) fresh.push(q)
    else if (h.lastCorrect) right.push(q)
    else missed.push(q)
  }
  // Stable: questions answered right at the same moment keep the bank's order.
  right.sort((a, b) => history.get(a.id)!.lastAnsweredAt.localeCompare(history.get(b.id)!.lastAnsweredAt))
  // Never answered and missed last time are one tier, so the cover still takes
  // the fewest questions; the never-answered come first and win a tie.
  return [
    { tier: [...fresh, ...missed], repeat: false },
    { tier: right, repeat: true },
    { tier: today, repeat: false },
  ]
}

/** Today's session as one quiz, with the record of how it was drawn. */
export function drawSessionQuiz(input: SessionDrawInput): SessionDraw {
  const history = input.history ?? new Map<string, QuestionHistory>()
  const stateOf = new Map(input.standings.map(s => [s.name.toLowerCase(), s]))
  const learnKeys = new Set(input.learn.map(c => c.toLowerCase()))
  const concepts: DrawConcept[] = [
    ...input.learn.map(name => ({ name, kind: 'learn' as const, state: stateOf.get(name.toLowerCase())?.state ?? 'new' })),
    ...input.review
      .filter(name => !learnKeys.has(name.toLowerCase()))
      .map(name => ({ name, kind: 'review' as const, state: stateOf.get(name.toLowerCase())?.state ?? 'level1' })),
  ]
  const index = new Map(concepts.map((c, i) => [c.name.toLowerCase(), i]))
  const names = concepts.map(c => c.name)
  const fixing = new Set(input.fix.map(f => f.id))
  const byId = new Map(input.questions.map(q => [q.id, q]))
  const onToday = (q: Question) =>
    [...new Set(q.wiki_link.map(linkedConcept).map(k => index.get(k)).filter((i): i is number => i !== undefined))]
      .sort((a, b) => a - b)

  // The misses cover the concepts they are tagged with.
  const covered = new Set<number>()
  const fix = input.fix.filter(f => byId.has(f.id)).map(f => {
    const on = onToday(byId.get(f.id)!).filter(i => !covered.has(i))
    for (const i of on) covered.add(i)
    return { id: f.id, concept: f.concept, covered: on }
  })

  // The pool, in the bank's order: every question on a concept of today's.
  const poolQs: Question[] = []
  const pool: DrawPoolQuestion[] = []
  const heldBy = new Map<string, number>()
  for (const q of input.questions) {
    if (fixing.has(q.id)) continue
    const on = onToday(q)
    if (on.length === 0) continue
    const extraNew = [...new Set(q.wiki_link.map(linkedConcept))]
      .filter(k => !learnKeys.has(k) && stateOf.get(k)?.state === 'new')
    for (const k of extraNew) heldBy.set(k, (heldBy.get(k) ?? 0) + 1)
    poolQs.push(q)
    pool.push({ id: q.id, concepts: on, held: extraNew.length > 0 })
  }
  const heldIds = new Set(pool.filter(p => p.held).map(p => p.id))
  const allowed = poolQs.filter(q => !heldIds.has(q.id))
  const heldQs = poolQs.filter(q => heldIds.has(q.id))

  const picks: DrawPick[] = []
  const chosen: Question[] = []
  const taken = new Set<string>()
  const take = (q: Question, pick: Omit<DrawPick, 'id' | 'tests'>) => {
    chosen.push(q)
    taken.add(q.id)
    picks.push({ id: q.id, tests: onToday(q).length, ...pick })
  }

  // Cover what the misses left, one tier at a time: the allowed questions
  // first, then, only for what is still left, the held-back ones.
  for (const [group, overCap] of [[allowed, false], [heldQs, true]] as const) {
    for (const { tier, repeat } of preferenceTiers(group, input.seenIds, history)) {
      const left = names.filter((_, i) => !covered.has(i))
      if (left.length === 0) break
      const record = (p: CoveragePick) => {
        const q = byId.get(p.id)
        if (!q) return
        const on = p.covered.map(k => index.get(k)).filter((i): i is number => i !== undefined).sort((a, b) => a - b)
        for (const i of on) covered.add(i)
        take(q, { phase: 'cover', covered: on, ties: p.ties, overCap, repeat })
      }
      selectQuestionsForCoverage(tier, left, undefined, { onPick: record })
    }
  }

  // Then, for a session sized in minutes, more questions on the same
  // concepts: the ones testing the most first, in the same order of
  // preference, a held-back question only once nothing else is left.
  if (input.fill) {
    const target = Math.max(input.count, chosen.length)
    const score = (q: Question) => onToday(q).length
    outer: for (const [group, overCap] of [[allowed, false], [heldQs, true]] as const) {
      for (const { tier, repeat } of preferenceTiers(group.filter(q => !taken.has(q.id)), input.seenIds, history)) {
        // Stable: equal scores keep the tier's order (the oldest right answer first).
        for (const q of [...tier].sort((a, b) => score(b) - score(a))) {
          if (chosen.length >= target) break outer
          take(q, { phase: 'fill', covered: [], ties: 1, overCap, repeat })
        }
      }
    }
  }

  const { ids, steps } = sessionQuizSteps(fix.map(f => f.id), chosen, input.learn)

  let heldConcept: string | null = null
  let heldConceptCount = 0
  for (const [k, n] of heldBy) {
    if (n > heldConceptCount) { heldConcept = stateOf.get(k)?.name ?? k; heldConceptCount = n }
  }

  return {
    ids,
    steps,
    concepts,
    fix,
    pool,
    held: { count: heldIds.size, concept: heldConcept, conceptCount: heldConceptCount },
    picks,
  }
}
