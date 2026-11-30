// Today's session, built into one quiz, and the record of how it was built
// that the session intro plays before the first question
// (`components/today/SessionIntro.tsx`).
//
// The draw is the quiz builder's: the misses to fix first, then the fewest
// questions that touch every concept of the session (`selectQuestionsForCoverage`,
// greedy), then more questions on the same concepts until the session's count
// is reached. One rule is added here: **no question brings in a New concept
// that isn't one of today's Learn concepts**, so the session's new concepts are
// the ones its card names. A question held back that way is used only when
// nothing else is left: to cover a concept, or to make the quiz as long as the
// card says.
//
// Nothing here is drawn or timed; the intro reads the plan and animates it, and
// Start hands its `ids` and `steps` to the quiz unchanged, so what the intro
// shows is what is asked.

import type { MasteryState } from './mastery'
import type { Question } from './parser'
import { sittingLabel } from './pastExams'
import { linkedConcept } from './quizBuilder'
import { questionTitle } from './questionSource'
import { sessionQuizSteps, type QuizSteps } from './sessionSteps'
import { selectQuestionsForCoverage, type CoveragePick } from './studyPlan'

export interface SessionStanding {
  name: string
  state: MasteryState
}

export interface SessionQuizInput {
  /** The exam's questions, on its syllabus. */
  questions: readonly Question[]
  /** The misses to fix, in the order they are asked. */
  fix: readonly { id: string; concept: string | null }[]
  /** The session's Learn concepts, by name. */
  learn: readonly string[]
  /** The session's Review concepts, by name. */
  review: readonly string[]
  /** Questions the session wants on its concepts (one per concept it lists). */
  count: number
  /** Answered today: drawn only once nothing fresh is left. */
  seenIds: ReadonlySet<string>
  /** Every syllabus concept and its level today: what decides "New". */
  standings: readonly SessionStanding[]
}

export interface IntroConcept {
  name: string
  kind: 'learn' | 'review'
  state: MasteryState
}

export interface IntroQuestion {
  id: string
  /** "Fall 2015, Question 5". */
  label: string
  /** Indexes into `concepts`. */
  concepts: number[]
  /** Would bring in a New concept that isn't one of today's. */
  held: boolean
}

export interface IntroPick {
  id: string
  label: string
  phase: 'cover' | 'fill'
  /** Indexes into `concepts` this question covered first. */
  covered: number[]
  /** How many of today's concepts it tests. */
  tests: number
  /** Questions that scored as well when it was taken, itself included. */
  ties: number
  /** A held-back question, taken because nothing else was left. */
  overCap: boolean
}

export interface SessionQuizPlan {
  /** The quiz, in step order (Fix mistakes, Learn, Review). */
  ids: string[]
  steps: QuizSteps
  concepts: IntroConcept[]
  fix: { id: string; label: string; concept: string | null }[]
  /** Every question on today's concepts, misses left out. */
  pool: IntroQuestion[]
  /** How many questions the New-concept rule held back, and the concept most of them bring in. */
  held: { count: number; concept: string | null; conceptCount: number }
  /** The draw, in the order it was made. */
  picks: IntroPick[]
}

/** "Fall 2015, Question 5", or the question's own name when it was sat on no paper. */
export function questionShortName(q: Pick<Question, 'id' | 'year' | 'session'>): string {
  const title = questionTitle(q)
  return q.year ? `${sittingLabel(q.year, q.session)}, ${title}` : title
}

/** Today's session as one quiz, with the record the intro plays. */
export function planSessionQuiz(input: SessionQuizInput): SessionQuizPlan {
  const stateOf = new Map(input.standings.map(s => [s.name.toLowerCase(), s]))
  const learnKeys = new Set(input.learn.map(c => c.toLowerCase()))
  const concepts: IntroConcept[] = [
    ...input.learn.map(name => ({ name, kind: 'learn' as const, state: stateOf.get(name.toLowerCase())?.state ?? 'new' })),
    ...input.review
      .filter(name => !learnKeys.has(name.toLowerCase()))
      .map(name => ({ name, kind: 'review' as const, state: stateOf.get(name.toLowerCase())?.state ?? 'level1' })),
  ]
  const index = new Map(concepts.map((c, i) => [c.name.toLowerCase(), i]))
  const names = concepts.map(c => c.name)
  const fixing = new Set(input.fix.map(f => f.id))
  const byId = new Map(input.questions.map(q => [q.id, q]))

  // The pool, in the bank's order: every question on a concept of today's.
  const poolQs: Question[] = []
  const pool: IntroQuestion[] = []
  const heldBy = new Map<string, number>()
  for (const q of input.questions) {
    if (fixing.has(q.id)) continue
    const keys = q.wiki_link.map(linkedConcept)
    const on = [...new Set(keys.map(k => index.get(k)).filter((i): i is number => i !== undefined))]
    if (on.length === 0) continue
    const extraNew = [...new Set(keys)].filter(k => !learnKeys.has(k) && stateOf.get(k)?.state === 'new')
    for (const k of extraNew) heldBy.set(k, (heldBy.get(k) ?? 0) + 1)
    poolQs.push(q)
    pool.push({ id: q.id, label: questionShortName(q), concepts: on.sort((a, b) => a - b), held: extraNew.length > 0 })
  }
  const heldIds = new Set(pool.filter(p => p.held).map(p => p.id))
  const allowed = poolQs.filter(q => !heldIds.has(q.id))
  const heldQs = poolQs.filter(q => heldIds.has(q.id))

  const picks: IntroPick[] = []
  const record = (overCap: boolean) => (p: CoveragePick) => {
    const q = byId.get(p.id)
    if (!q) return
    const tests = new Set(q.wiki_link.map(linkedConcept).filter(k => index.has(k))).size
    picks.push({
      id: p.id,
      label: questionShortName(q),
      phase: p.phase,
      covered: p.covered.map(k => index.get(k)).filter((i): i is number => i !== undefined).sort((a, b) => a - b),
      tests,
      ties: p.ties,
      overCap,
    })
  }

  // Cover every concept the allowed questions can reach, then, only for what
  // is left, the held-back ones.
  const cover = selectQuestionsForCoverage(allowed, names, undefined, { seenIds: input.seenIds, onPick: record(false) })
  const coveredKeys = new Set(picks.flatMap(p => p.covered.map(i => names[i].toLowerCase())))
  const leftover = names.filter(n => !coveredKeys.has(n.toLowerCase()))
  const rescue = leftover.length > 0 && heldQs.length > 0
    ? selectQuestionsForCoverage(heldQs, leftover, undefined, { seenIds: input.seenIds, onPick: record(true) })
    : []
  const chosen = [...cover, ...rescue]

  // Then more questions on the same concepts, the ones testing the most first,
  // fresh before seen: the builder's own top-up.
  const target = Math.max(input.count, chosen.length)
  const taken = new Set(chosen.map(q => q.id))
  const score = (q: Question) => new Set(q.wiki_link.map(linkedConcept).filter(k => index.has(k))).size
  // A held-back question only once nothing else is left: the quiz is as long
  // as the card says.
  const groups: [Question[], boolean][] = [
    [allowed.filter(q => !taken.has(q.id) && !input.seenIds.has(q.id)), false],
    [allowed.filter(q => !taken.has(q.id) && input.seenIds.has(q.id)), false],
    [heldQs.filter(q => !taken.has(q.id) && !input.seenIds.has(q.id)), true],
    [heldQs.filter(q => !taken.has(q.id) && input.seenIds.has(q.id)), true],
  ]
  for (const [group, overCap] of groups) {
    const ranked = [...group].sort((a, b) => score(b) - score(a))
    for (const q of ranked) {
      if (chosen.length >= target) break
      chosen.push(q)
      taken.add(q.id)
      record(overCap)({ id: q.id, phase: 'fill', covered: [], ties: 1 })
    }
  }

  const fixIds = input.fix.map(f => f.id).filter(id => byId.has(id))
  const { ids, steps } = sessionQuizSteps(fixIds, chosen, input.learn)

  let heldConcept: string | null = null
  let heldConceptCount = 0
  for (const [k, n] of heldBy) {
    if (n > heldConceptCount) { heldConcept = stateOf.get(k)?.name ?? k; heldConceptCount = n }
  }

  return {
    ids,
    steps,
    concepts,
    fix: input.fix.filter(f => byId.has(f.id)).map(f => ({ id: f.id, label: questionShortName(byId.get(f.id)!), concept: f.concept })),
    pool,
    held: { count: heldIds.size, concept: heldConcept, conceptCount: heldConceptCount },
    picks,
  }
}

/**
 * Whether the intro has anything to show: a draw over two or more concepts.
 * A session of misses alone, or of one concept, starts at once.
 */
export function hasIntro(plan: SessionQuizPlan): boolean {
  return plan.concepts.length >= 2 && plan.picks.some(p => p.phase === 'cover')
}
