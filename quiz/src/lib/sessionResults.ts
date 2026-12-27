/**
 * What the results screen says (docs/redesign-spec.md §5.3), as data: the
 * questions to fix, where each concept answered stands (Your concepts), which
 * of the concepts that levelled up the
 * full-screen ceremony plays for, and the mastery records as they stood before the quiz
 * (for the syllabus bar's gain). Pure; `pages/Review.tsx` draws it.
 */

import type { AnswerState } from './answerState'
import { DECAY_DAYS_LEVEL3, levelNumber, MAX_POINTS, type ConceptMasteryRecord, type MasteryState } from './mastery'
import { MASTERY_LABEL } from './masteryBadge'
import { levelSquareFill, pointsWord } from './levelSquare'
import { questionPreview } from './questionPreview'
import { conceptKey } from './similarQuestion'

const RANK: Record<MasteryState, number> = { new: 0, forgotten: 0, level1: 1, level2: 2, level3: 3 }

export interface LevelMove {
  conceptSlug: string
  examId?: string
  from: MasteryState
  to: MasteryState
  /** This move is what collected the concept's card. */
  collected?: boolean
}

/** A move up the ladder: to Level 1, 2 or 3 from somewhere lower. */
export function isLevelUp(move: Pick<LevelMove, 'from' | 'to'>): boolean {
  return RANK[move.to] > RANK[move.from]
}

/** The results' "Levelled up" rows: every move up, in the order the quiz produced them. */
export function levelledUp<T extends LevelMove>(transitions: readonly T[] | undefined): T[] {
  return (transitions ?? []).filter(isLevelUp)
}

/**
 * The moves the full-screen ceremony plays for: every concept that levelled
 * up, a card collected for the first time or any other move up the ladder.
 */
export function ceremonyMoves<T extends LevelMove>(transitions: readonly T[] | undefined): T[] {
  return levelledUp(transitions)
}

// ── Your concepts ────────────────────────────────────────────────────────────

/** Where a concept stood before a quiz and after it, on one exam's ladder (the store's `ConceptOutcome`). */
export interface ConceptStanding {
  conceptSlug: string
  examId?: string
  from: MasteryState
  to: MasteryState
  pointsBefore: number
  pointsAfter: number
  /** An answer that could have given it a full point gave it none. */
  missed: boolean
}

/** One row of Your concepts. */
export interface ConceptRow {
  conceptSlug: string
  from: MasteryState
  to: MasteryState
  /** Points the quiz added, "+½"; empty when it added none. */
  gain: string
  /** How far toward the next level, 0 to 1, for the square's fill. */
  toward: number
  /** The same before the quiz, on the `from` level: where the fill starts. */
  fromToward: number
  /** Why it didn't level up, behind the row's info button; null when it did. */
  why: LevelWhy | null
}

/** "+½", "+1", "+1½". */
export function pointsGain(points: number): string {
  if (points <= 0) return ''
  return `+${pointsWord(points).split(' ')[0]}`
}

/** What a row's info button says: why the concept didn't move up. */
export interface LevelWhy {
  title: string
  body: string
}

/**
 * Why a concept didn't level up, for the info button at the end of its row
 * (`components/session/LevelWhyButton.tsx`); null for one that did. `ahead` is
 * the list before the quiz, where the standing is what a perfect score gives.
 */
export function levelWhy(s: ConceptStanding, { ahead = false }: { ahead?: boolean } = {}): LevelWhy | null {
  if (isLevelUp(s)) return null
  const name = conceptName(s.conceptSlug)
  if (RANK[s.to] < RANK[s.from]) {
    return s.to === 'forgotten'
      ? { title: `${name} is now Forgotten`, body: 'That happens after three misses in a row.' }
      : { title: `${name} dropped to ${MASTERY_LABEL[s.to]}`, body: 'That happens after two misses in a row.' }
  }
  if (s.to === 'level3') {
    return {
      title: `${name} is at Level 3`,
      body: s.missed
        ? 'That’s the highest level, but you missed a question on it this time. Two misses in a row can drop it to Level 2.'
        : `That’s the highest level. To stay there, get a question on it right at least every ${DECAY_DAYS_LEVEL3} days.`,
    }
  }
  const level = levelNumber(s.to)
  const next = MASTERY_LABEL[(['level1', 'level2', 'level3'] as const)[level]]
  // Points enough for the next level, held back by one level a day.
  if (Math.floor(s.pointsAfter) > level) {
    return {
      title: `${name} can reach ${next} tomorrow`,
      body: `You can only go up one level a day. Get a question on ${name} right tomorrow and you’ll reach ${next}.`,
    }
  }
  const short = `${pointsWord(Math.max(0, Math.min(MAX_POINTS, level + 1) - s.pointsAfter))} short of ${next}`
  return {
    title: `${name} ${ahead ? 'will be' : 'is'} ${short}`,
    body: s.missed && s.pointsAfter <= s.pointsBefore
      ? 'You missed a question on it and didn’t earn any points this time.'
      : `A question about ${name} is worth 1 point. A question that only uses it is usually worth ½. A partly right answer earns part of that.`,
  }
}

/**
 * The results' Your concepts: every concept the quiz's answers touched, once
 * (a concept on two exams' ladders shows its better one), the moves up first
 * in the order the quiz made them, then the most points gained, then the rest.
 * A concept whose only answer was a missed side tag changed nothing and is
 * left out, unless `all` asks for every one.
 */
export function conceptRows(
  standings: readonly ConceptStanding[] | undefined,
  /** Keep every concept, one that changed nothing included (the pre-quiz list). */
  { all = false }: { all?: boolean } = {},
): ConceptRow[] {
  const best = new Map<string, ConceptStanding>()
  for (const s of standings ?? []) {
    const key = s.conceptSlug.toLowerCase()
    const had = best.get(key)
    if (!had || RANK[s.to] > RANK[had.to] || (RANK[s.to] === RANK[had.to] && s.pointsAfter > had.pointsAfter)) best.set(key, s)
  }
  const shown = [...best.values()].filter(s => all ||
    s.to !== s.from || s.pointsAfter !== s.pointsBefore || s.missed)
  const order = (s: ConceptStanding) => (isLevelUp(s) ? 0 : s.pointsAfter > s.pointsBefore ? 1 : 2)
  return shown
    .map((s, i) => ({ s, i }))
    .sort((a, b) => order(a.s) - order(b.s)
      || (order(a.s) === 1 ? (b.s.pointsAfter - b.s.pointsBefore) - (a.s.pointsAfter - a.s.pointsBefore) : 0)
      || a.i - b.i)
    .map(({ s }) => ({
      conceptSlug: s.conceptSlug,
      from: s.from,
      to: s.to,
      gain: pointsGain(s.pointsAfter - s.pointsBefore),
      toward: s.to === 'level3' ? 0 : Math.max(0, Math.min(1, s.pointsAfter - levelNumber(s.to))),
      fromToward: s.from === 'level3' ? 0 : Math.max(0, Math.min(1, s.pointsBefore - levelNumber(s.from))),
      why: levelWhy(s, { ahead: all }),
    }))
}

/** Rows the results show before "Show N more", unless more than this gained. */
const CONCEPT_ROWS_SHOWN = 5

/**
 * How many of Your concepts are always on screen: every one that gained points
 * or a level, half a point included, and at least five rows. Only concepts that
 * gained nothing (missed, or down a level) are ever behind "Show N more".
 */
export function conceptRowsShown(rows: readonly ConceptRow[]): number {
  // `conceptRows` lists every gain before the rest.
  const gained = rows.filter(row => row.gain || isLevelUp(row)).length
  return Math.min(rows.length, Math.max(CONCEPT_ROWS_SHOWN, gained))
}

/** A pause after the list comes into view, so the eye lands before the first square fills. */
export const CONCEPT_FILL_LEAD_IN_MS = 300
/** How long one square takes to fill. */
export const CONCEPT_FILL_MS = 520
/** The gap after a row that only gained points, before the next fills. */
const CONCEPT_FILL_GAP_MS = 120
/** After a level up: the new square and its tick pop in, then the next row. */
const CONCEPT_LEVEL_UP_MS = 420
/** The longest the rows take to start, all together: five level ups. A longer list closes up, each row starting before the last has settled. */
const CONCEPT_FILL_SPAN_MS = 5 * (CONCEPT_FILL_MS + CONCEPT_LEVEL_UP_MS)
/** The check pops in this long after a level up's new square. */
export const CONCEPT_TICK_AFTER_MS = 140
/**
 * The fill's curve, as CSS's cubic-bezier: a crank turned, quick to get going
 * and slowing to the top. The CSS reads it from here (`CONCEPT_FILL_EASE`), so
 * the crank's teeth, placed on the same curve, land where the fill is.
 */
export const CONCEPT_FILL_CURVE = [0.3, 0.1, 0.4, 1] as const
export const CONCEPT_FILL_EASE = `cubic-bezier(${CONCEPT_FILL_CURVE.join(', ')})`
/** Crank teeth in a whole square: a tooth clicks each time the fill climbs this much of it. */
export const CRANK_TEETH = 12

/**
 * When a cubic-bezier easing reaches `progress` (0 to 1), as a fraction of its
 * duration: the curve solved for y, read off at x.
 */
export function easeTimeAt(curve: readonly [number, number, number, number], progress: number): number {
  const [x1, y1, x2, y2] = curve
  const at = (a: number, b: number, s: number) => 3 * a * s * (1 - s) ** 2 + 3 * b * s * s * (1 - s) + s ** 3
  if (progress <= 0) return 0
  if (progress >= 1) return 1
  let lo = 0, hi = 1
  for (let i = 0; i < 40; i++) {
    const mid = (lo + hi) / 2
    if (at(y1, y2, mid) < progress) lo = mid; else hi = mid
  }
  return at(x1, x2, (lo + hi) / 2)
}

/** A sound in the fill: when, from the list coming into view, and which cue. */
export interface ConceptFillSound {
  atMs: number
  /** A crank's tooth as the square rises, a hard click and the level-up chime (`levelUpStep`, a rung higher each time) as a new level lands, the pencil as its check appears. */
  cue: 'crank' | 'levelClick' | 'levelUpStep' | 'tick'
}

/** One row's part in the fill. */
export interface ConceptFillStep {
  /** Row index in the list. */
  row: number
  /** When the square starts filling, from the list coming into view. */
  startMs: number
  /** When the fill reaches the top: a level up's new square pops in. */
  landMs: number
  /** How full the square is drawn before and after, 0 to 1 of its height. */
  from: number
  to: number
  levelUp: boolean
  sounds: ConceptFillSound[]
}

/**
 * Your concepts, played in turn (the rows shown before Show more): each row
 * whose points went up fills its square from where it stood to where it
 * stands, one after another, a level up's square filling to the top before
 * the new level pops in over it and then its check. A row that missed or went
 * down doesn't play. A long list closes up to take no longer than five level
 * ups (`CONCEPT_FILL_SPAN_MS`). Every sound is placed on the animation it goes with:
 * a crank's tooth each time the fill climbs a twelfth of the square (on the
 * fill's own curve), a hard click as a new level lands, the pencil as the check
 * appears. `totalMs` is when the last one has settled, for what plays next.
 */
export function conceptFillPlan(rows: readonly ConceptRow[], shown = rows.length): { steps: ConceptFillStep[]; totalMs: number } {
  const steps: ConceptFillStep[] = []
  const playing = rows.slice(0, shown)
  const settle = (row: ConceptRow) => (isLevelUp(row) ? CONCEPT_LEVEL_UP_MS : CONCEPT_FILL_GAP_MS)
  const span = playing.reduce((ms, row) => ms + (isLevelUp(row) || row.gain ? CONCEPT_FILL_MS + settle(row) : 0), 0)
  const pace = Math.min(1, CONCEPT_FILL_SPAN_MS / span)
  let at = CONCEPT_FILL_LEAD_IN_MS
  let settled = 0
  playing.forEach((row, i) => {
    const up = isLevelUp(row)
    if (!up && !row.gain) return
    const from = up ? row.fromToward : levelSquareFill(row.fromToward)
    const to = up ? 1 : levelSquareFill(row.toward)
    const startMs = Math.round(at)
    const landMs = startMs + CONCEPT_FILL_MS
    const sounds: ConceptFillSound[] = []
    const teeth = Math.max(1, Math.round((to - from) * CRANK_TEETH))
    for (let k = 1; k <= teeth; k++) {
      sounds.push({ atMs: Math.round(startMs + CONCEPT_FILL_MS * easeTimeAt(CONCEPT_FILL_CURVE, k / teeth)), cue: 'crank' })
    }
    if (up) {
      sounds.push({ atMs: landMs, cue: 'levelClick' })
      sounds.push({ atMs: landMs, cue: 'levelUpStep' })
      sounds.push({ atMs: landMs + CONCEPT_TICK_AFTER_MS, cue: 'tick' })
    }
    steps.push({ row: i, startMs, landMs, from, to, levelUp: up, sounds })
    at += (CONCEPT_FILL_MS + settle(row)) * pace
    settled = Math.max(settled, landMs + settle(row))
  })
  return { steps, totalMs: settled }
}

/** A concept's name as a page shows it, from a `wiki_link` entry or a slug. */
export function conceptName(link: string): string {
  const clean = link.replace(/\+/g, ' ').replace(/\.md$/i, '')
  return clean.split('/').filter(Boolean).pop()?.trim() ?? ''
}

// ── To fix ───────────────────────────────────────────────────────────────────

interface Askable {
  id: string
  stem: string
  wiki_link: readonly string[]
  topic?: string
  parts?: { label: string; stem: string }[]
}

export interface FixRow<Q> {
  question: Q
  /** Its place in the quiz, from 0. */
  index: number
  state: AnswerState
  /** The concept the row is named for: the question's first tag, else its topic. */
  concept: string
  /** One line of the question. */
  line: string
}

/**
 * What a question asks, in one line: its last sentence, where a stem puts the
 * instruction ("Calculate the probability…"), cut to fit a row.
 */
export function askLine(question: Pick<Askable, 'stem' | 'parts'>, maxChars = 110): string {
  const flat = questionPreview({ stem: question.stem, parts: question.parts }, '', 2000)
  const sentences = flat.split(/(?<=[.?!:])\s+(?=[A-Z(])/).map(s => s.trim()).filter(Boolean)
  // A closing fragment ("…") or a bare label isn't the ask; step back to a real sentence.
  let ask = flat
  for (let i = sentences.length - 1; i >= 0; i--) {
    if (sentences[i].replace(/[^A-Za-z]/g, '').length >= 12) { ask = sentences[i]; break }
  }
  if (ask.length <= maxChars) return ask
  const cut = ask.slice(0, maxChars)
  const space = cut.lastIndexOf(' ')
  return `${(space > maxChars * 0.6 ? cut.slice(0, space) : cut).replace(/[\s,;:.]+$/, '')}…`
}

/** The row's concept: the first tag, or the topic for a question with none. */
export function rowConcept(question: Pick<Askable, 'wiki_link' | 'topic'>): string {
  for (const link of question.wiki_link) {
    const name = conceptName(link)
    if (name) return name
  }
  return question.topic ?? ''
}

/** Rows for the questions with the given states, in the order asked. */
export function resultRows<Q extends Askable>(
  questions: readonly Q[],
  states: readonly AnswerState[],
  keep: (state: AnswerState) => boolean,
): FixRow<Q>[] {
  const rows: FixRow<Q>[] = []
  questions.forEach((question, index) => {
    const state = states[index]
    if (state === undefined || !keep(state)) return
    rows.push({ question, index, state, concept: rowConcept(question), line: askLine(question) })
  })
  return rows
}

/** Everything short of full credit: missed, partial or unanswered. A question with no answer yet has nothing to fix. */
export function toFix(state: AnswerState): boolean {
  return state !== 'correct' && state !== 'ungraded'
}

// ── Questions: every question of the quiz, reviewed ─────────────────────────

/** Which of the quiz's questions the Questions list shows. */
export type QuestionsFilter = 'all' | 'fix' | 'correct'

export interface QuestionsChip {
  filter: QuestionsFilter
  label: string
  count: number
}

/**
 * The chips over the list: only when the quiz has both questions to fix and
 * questions answered right, since otherwise every chip shows the same list.
 */
export function questionsChips(states: readonly AnswerState[]): QuestionsChip[] {
  const fix = states.filter(toFix).length
  const right = states.filter(s => s === 'correct').length
  if (fix === 0 || right === 0) return []
  return [
    { filter: 'all', label: 'All', count: states.length },
    { filter: 'fix', label: 'To fix', count: fix },
    { filter: 'correct', label: 'Correct', count: right },
  ]
}

/** The list opens on what to fix when there is something to fix, else on every question. */
export function defaultQuestionsFilter(states: readonly AnswerState[]): QuestionsFilter {
  return states.some(toFix) && states.some(s => s === 'correct') ? 'fix' : 'all'
}

/** The rows a filter keeps, in the order asked. */
export function questionsShown<Q>(rows: readonly FixRow<Q>[], filter: QuestionsFilter): FixRow<Q>[] {
  if (filter === 'all') return [...rows]
  return rows.filter(row => (filter === 'fix' ? toFix(row.state) : row.state === 'correct'))
}

/**
 * The review popup's walk: the indexes of the questions it steps through, and
 * where it is. Previous and Next move within the list it was opened from.
 */
export interface ReviewWalk {
  /** Indexes into the quiz's questions, in order. */
  list: number[]
  /** The question on screen, an index into the quiz's questions. */
  current: number
}

/** The walk moved by `delta` (−1 or +1); null when that steps off either end. */
export function stepReview(walk: ReviewWalk, delta: number): ReviewWalk | null {
  const at = walk.list.indexOf(walk.current)
  const next = at + delta
  if (at < 0 || next < 0 || next >= walk.list.length) return null
  return { list: walk.list, current: walk.list[next] }
}

/** Earned out of possible on one question, for its row: "0/8", "2.5/5". */
export function pointsLabel(earned: number, possible: number): string {
  const tidy = (n: number) => String(Math.round(n * 100) / 100)
  return `${tidy(earned)}/${tidy(possible)}`
}

// ── The syllabus gain ────────────────────────────────────────────────────────

/**
 * The mastery records as they stood before the quiz: each concept the quiz
 * moved put back where it started. A concept that started New has no record.
 * The restored records are stamped `nowIso` so reading them doesn't decay them
 * a second time (`from` is already the level as it read when the quiz began).
 */
export function recordsBefore(
  records: readonly ConceptMasteryRecord[],
  transitions: readonly LevelMove[] | undefined,
  nowIso: string,
): ConceptMasteryRecord[] {
  const moved = new Map<string, LevelMove>()
  for (const t of transitions ?? []) moved.set(conceptKey(t.conceptSlug), t)
  if (moved.size === 0) return [...records]
  const out: ConceptMasteryRecord[] = []
  for (const record of records) {
    const move = moved.get(conceptKey(record.concept_slug))
    if (!move || (move.examId && move.examId !== record.exam_id)) {
      out.push(record)
      continue
    }
    if (move.from === 'new') continue
    out.push({ ...record, state: move.from, last_correct_at: nowIso })
  }
  return out
}

/**
 * The mastery records as they stand after the quiz, read off its own moves: the
 * results open before the levels are saved (`completeQuiz`), so `records` may
 * still be the ones from before it. A record answered since the quiz ended is
 * kept as it is.
 */
export function recordsAfter(
  records: readonly ConceptMasteryRecord[],
  transitions: readonly LevelMove[] | undefined,
  examId: string,
  completedAt: string,
): ConceptMasteryRecord[] {
  const moved = new Map<string, LevelMove>()
  for (const t of transitions ?? []) {
    if (!t.examId || t.examId === examId) moved.set(conceptKey(t.conceptSlug), t)
  }
  const ended = Date.parse(completedAt)
  const out = records.map(record => {
    if (record.exam_id !== examId) return record
    const key = conceptKey(record.concept_slug)
    const move = moved.get(key)
    if (!move) return record
    moved.delete(key)
    if (Date.parse(record.last_attempted_at ?? '') >= ended) return record
    return { ...record, state: move.to, last_correct_at: completedAt, last_attempted_at: completedAt }
  })
  for (const move of moved.values()) {
    out.push({
      user_id: '', exam_id: examId, concept_slug: move.conceptSlug, state: move.to,
      correct_count: 0, incorrect_streak: 0, hard_correct_count: 0,
      last_correct_at: completedAt, last_attempted_at: completedAt,
    })
  }
  return out
}

/** The bar's figures: where the syllabus stands, and how far this quiz moved it up. */
export function syllabusGain(beforePct: number, afterPct: number): { pct: number; gain: number } {
  const pct = Math.round(afterPct)
  return { pct, gain: Math.max(0, pct - Math.round(beforePct)) }
}

/**
 * How long (ms) each point of a syllabus gain holds on the results screen as
 * the figure ticks up from where it was to where it ends. A point or two ticks
 * slowly enough to hear each click; a big gain speeds up so the whole count
 * stays under about a second and a half.
 */
/** How long the syllabus gain waits before its first point, in ms. */
export const SYLLABUS_LEAD_IN_MS = 300

/**
 * When the syllabus gain's count-up has played its last point, in ms from its
 * start (0 for no gain): what a cue after it waits for so the two don't overlap.
 */
export function syllabusCountMs(gain: number): number {
  if (!(gain > 0)) return 0
  return SYLLABUS_LEAD_IN_MS + Math.ceil(gain) * syllabusTickMs(gain)
}

export function syllabusTickMs(gain: number): number {
  if (!(gain > 0)) return 0
  return Math.floor(Math.min(260, Math.max(60, 1400 / gain)))
}

/** "23 min", "45 sec", "1 hr 5 min": the time a quiz took. */
export function timeTaken(seconds: number | null | undefined): string | null {
  if (seconds == null || !Number.isFinite(seconds) || seconds < 0) return null
  if (seconds < 60) return `${Math.round(seconds)} sec`
  const minutes = Math.round(seconds / 60)
  if (minutes < 60) return `${minutes} min`
  const hours = Math.floor(minutes / 60)
  const rest = minutes % 60
  return rest === 0 ? `${hours} hr` : `${hours} hr ${rest} min`
}
