// Today's session drawn as one quiz: which questions, in which order, and the
// record of how each was chosen. `lib/sessionIntro.ts` names the questions for
// the session intro; this module is the draw alone, small enough for Today's
// card to size a session by it (`hooks/useTodaySession.ts`) without the
// intro's labels.
//
// The draw:
//
// A question covers a concept only if an answer on it would move that
// concept's level: the concepts it credits (`creditedLinks`, its main concept
// and the tagged concepts few questions mainly test), not every one it is
// tagged with — and only those it is fresh for: never answered, or last
// answered long enough ago for the concept's level (`isFreshFor`,
// lib/masteryCredit.ts).
//
// And a concept is covered by a question that mainly tests it
// (`mainConceptLink`) whenever one would move it today. A side credit covers
// it only when no such question is left: Present Value is tagged on a hundred
// FM questions but the topic of one, and a session that asked a duration
// question "for" Present Value gave a reader learning it nothing to answer.
//
// 1. **The misses come first, and an old one counts.** A missed question that
//    is fresh again covers the concepts it is fresh for (by the rule above),
//    so no second question is drawn for them. A miss answered too recently is asked to fix it, and
//    covers nothing: answering it again moves no level.
// 2. **Then the fewest questions that touch every concept left**
//    (`selectQuestionsForCoverage`, greedy), reaching for a question in this
//    order: one never answered (winning a tie) or fresh again for a concept of
//    today's; one answered too recently, the longest ago first (asked again
//    only when nothing else covers the concept); one answered today.
// 3. **No question brings in a New concept that isn't one of today's Learn
//    concepts**, so the session's new concepts are the ones its card names. A
//    question held back that way is used only when nothing else covers a
//    concept.
// 4. **A top-up only when the session asks for one** (`fill`): a length in
//    minutes wants that many questions, so more questions on the same concepts
//    follow, in the same order of preference. Today's plan stops at step 3.

import type { MasteryState } from './mastery'
import type { Question } from './parser'
import { creditedLinks, isFreshFor, mainConceptLink } from './masteryCredit'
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
  /** When the draw is made: what decides which answers are inside the window. Defaults to now. */
  now?: Date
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
  /** Answered inside the window: asked again because nothing else covered a concept, or to fill. */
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
 * The order a question is reached for: never answered, then fresh again for a
 * concept of today's, then answered too recently (the longest ago first), then
 * answered today. Only the first two can move a level, and in them a question
 * covers only the concepts it is fresh for (`freshLinks`).
 */
function preferenceTiers(
  qs: readonly Question[],
  seenIds: ReadonlySet<string>,
  history: ReadonlyMap<string, QuestionHistory>,
  coverLinks: (q: Question) => string[],
): { tier: Question[]; repeat: boolean }[] {
  const never: Question[] = []
  const old: Question[] = []
  const recent: Question[] = []
  const today: Question[] = []
  for (const q of qs) {
    if (seenIds.has(q.id)) { today.push(q); continue }
    const links = coverLinks(q)
    if (!history.get(q.id)) { never.push({ ...q, credited: links }); continue }
    if (links.length > 0) old.push({ ...q, credited: links })
    else recent.push(q)
  }
  // Stable: questions answered at the same moment keep the bank's order.
  recent.sort((a, b) => history.get(a.id)!.lastAnsweredAt.localeCompare(history.get(b.id)!.lastAnsweredAt))
  // Never answered and fresh again are one tier, so the cover still takes the
  // fewest questions; the never-answered come first and win a tie.
  return [
    { tier: [...never, ...old], repeat: false },
    { tier: recent, repeat: true },
    { tier: today, repeat: false },
  ]
}

/** Today's session as one quiz, with the record of how it was drawn. */
export function drawSessionQuiz(input: SessionDrawInput): SessionDraw {
  const history = input.history ?? new Map<string, QuestionHistory>()
  const now = input.now ?? new Date()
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
    [...new Set(creditedLinks(q).map(linkedConcept).map(k => index.get(k)).filter((i): i is number => i !== undefined))]
      .sort((a, b) => a - b)

  // The credited links of today's concepts an answer on `q` would move: those
  // it is fresh for at the concept's level today.
  const freshLinks = (q: Question): string[] => {
    if (input.seenIds.has(q.id)) return []
    const last = history.get(q.id)?.lastAnsweredAt
    return creditedLinks(q).filter(link => {
      const i = index.get(linkedConcept(link))
      return i !== undefined && isFreshFor(concepts[i].state, last, now)
    })
  }

  // The concept `q` mainly tests, as an index into `concepts`, if it is one of today's.
  const mainOf = (q: Question): number | undefined => {
    const main = mainConceptLink(q)
    return main ? index.get(linkedConcept(main)) : undefined
  }
  // Today's concepts some question that mainly tests them would move: misses
  // and the pool alike, held-back questions included.
  const hasMain = new Set<number>()
  for (const q of input.questions) {
    const i = mainOf(q)
    if (i === undefined || hasMain.has(i)) continue
    if (freshLinks(q).some(link => index.get(linkedConcept(link)) === i)) hasMain.add(i)
  }
  // What `q` covers: the fresh credited links of the concept it mainly tests,
  // and of any concept no question mainly testing it would move today.
  const coverLinks = (q: Question): string[] => {
    const main = mainOf(q)
    return freshLinks(q).filter(link => {
      const i = index.get(linkedConcept(link))!
      return i === main || !hasMain.has(i)
    })
  }

  // A miss fresh again covers what it is fresh for, by the same rule; one
  // answered too recently moves no level, so covers nothing.
  const covered = new Set<number>()
  const fix = input.fix.filter(f => byId.has(f.id)).map(f => {
    const fresh = new Set(coverLinks(byId.get(f.id)!).map(linkedConcept).map(k => index.get(k)))
    const on = onToday(byId.get(f.id)!).filter(i => fresh.has(i) && !covered.has(i))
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
    for (const { tier, repeat } of preferenceTiers(group, input.seenIds, history, coverLinks)) {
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
      for (const { tier, repeat } of preferenceTiers(group.filter(q => !taken.has(q.id)), input.seenIds, history, coverLinks)) {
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

/**
 * The concepts, lower-cased, that some question would move today: one that
 * credits the concept and is fresh for it at its level (`isFreshFor`), not
 * answered today. Today offers only these as Learn and Review: a concept whose
 * every question was answered too recently would hold its place in Learn and
 * move nothing, and every concept after it would wait.
 */
export function movableConcepts(
  questions: readonly Question[],
  standings: readonly SessionStanding[],
  history: ReadonlyMap<string, QuestionHistory>,
  seenIds: ReadonlySet<string>,
  now: Date,
): Set<string> {
  const stateOf = new Map(standings.map(s => [s.name.toLowerCase(), s.state]))
  const out = new Set<string>()
  for (const q of questions) {
    if (seenIds.has(q.id)) continue
    const last = history.get(q.id)?.lastAnsweredAt
    for (const link of creditedLinks(q)) {
      const key = linkedConcept(link)
      if (out.has(key)) continue
      const state = stateOf.get(key)
      if (state && isFreshFor(state, last, now)) out.add(key)
    }
  }
  return out
}

/**
 * Lower-cased names of the concepts today's session should count as done
 * though no answer moved their level: each was answered today on a question
 * crediting it, no question answered today and still missed (`missedToday`)
 * credits it, and no question left could move it today (`movable`). Without
 * this, a concept whose only questions were answered too recently stays open
 * however often it is got right, and Start asks the same questions forever.
 */
export function settledConcepts(
  questions: readonly Question[],
  todayAnsweredIds: ReadonlySet<string>,
  missedToday: ReadonlySet<string>,
  movable: ReadonlySet<string>,
): Set<string> {
  const answered = new Set<string>()
  const missed = new Set<string>()
  for (const q of questions) {
    if (!todayAnsweredIds.has(q.id)) continue
    for (const link of creditedLinks(q)) {
      const key = linkedConcept(link)
      answered.add(key)
      if (missedToday.has(q.id)) missed.add(key)
    }
  }
  const out = new Set<string>()
  for (const key of answered) if (!missed.has(key) && !movable.has(key)) out.add(key)
  return out
}

/**
 * Lower-cased names of the concepts whose latest answer today, on a question
 * crediting them, was right: done for today's session whether or not the
 * answer moved their level. `results` are today's answers in the order they
 * were given (lib/dailyProgressStore.ts).
 *
 * A level moves only on a fresh answer (`isFreshFor`), so a question missed and
 * then answered right later the same day — Fix these N, Today's Fix mistakes,
 * the same question drawn again — moves nothing. Without this the reader gets
 * every question right and the concept stays open on Today. A right answer
 * followed by a wrong one on the same concept leaves it open.
 */
export function rightToday(
  questions: readonly Question[],
  results: readonly (readonly [string, boolean])[],
): Set<string> {
  if (results.length === 0) return new Set()
  const byId = new Map(questions.map(q => [q.id, q]))
  const latest = new Map<string, boolean>()
  for (const [id, correct] of results) {
    const q = byId.get(id)
    if (!q) continue
    for (const link of creditedLinks(q)) latest.set(linkedConcept(link), correct)
  }
  return new Set([...latest].filter(([, correct]) => correct).map(([key]) => key))
}
