// Concept mastery state machine (docs/concept-learning-progression.md).
//
// A level is a number of points (2026-12-19): 1 point reaches Level 1, 2 reach
// Level 2 and 3 reach Level 3. A right answer adds a point to the concept its
// question mainly tests and to the concept the reader chose to practise, and
// half a point to every other concept the question is tagged with
// (lib/masteryCredit.ts); a partly right answer adds its share, to the nearest
// half. A concept still moves at most one level a day; points
// past the day's level are kept and move it on the next day. Difficulty does not
// gate promotion: `hard_correct_count` is a statistic. A miss counts only for a
// concept the answer would have given a full point. Stale concepts and runs of
// three failures both flip back toward `forgotten`, which re-enters the ladder
// at no points: Level 3 must be re-earned.
//
// Decay ladder (Ebbinghaus expanding-interval principle — SM-2):
//   Each successful recall strengthens the memory trace, so the interval before
//   the next review can safely grow. Decay therefore steps down one level at a
//   time with widening gaps:
//
//   Level 3 → Level 2  if no correct answer in 30 days
//   Level 2 → Level 1  if no correct answer in 14 days  (44 cumulative from L3)
//   Level 1 → Forgotten if no correct answer in  7 days  (51 cumulative from L3)
//
//   A fully mastered topic thus takes 51 days of total neglect to reach
//   Forgotten, reflecting that well-recalled material is genuinely more durable.
//   A level that fades takes its points down to the lower level's (Level 2
//   fading to Level 1 leaves 1 point). Adjust DECAY_DAYS_* below to tune the
//   intervals.

import { pointsEarned } from '@/lib/masteryCredit'
import { localDayKey } from '@/lib/streak'

export type MasteryState = 'new' | 'level1' | 'level2' | 'level3' | 'forgotten'

const VALID_MASTERY_STATES = new Set<string>(['new', 'level1', 'level2', 'level3', 'forgotten'])

/** Coerce legacy or unknown state values from storage/DB to a valid MasteryState. */
export function sanitizeMasteryState(state: string): MasteryState {
  if (state === 'learning') return 'level1'
  if (state === 'strong') return 'level3'
  if (VALID_MASTERY_STATES.has(state)) return state as MasteryState
  return 'new'
}

export interface ConceptMasteryRecord {
  user_id: string
  exam_id: string
  concept_slug: string
  state: MasteryState
  correct_count: number
  incorrect_streak: number
  hard_correct_count: number
  last_correct_at: string | null
  last_attempted_at: string | null
  /**
   * Points toward the next level: 1 for Level 1, 2 for Level 2, 3 for Level 3,
   * in halves. Absent on a record written before points existed (and on a
   * database without the column), when `pointsOf` works it out.
   */
  points?: number
  /** When the concept last moved up a level, ISO. Absent or null: never, or before this was kept. */
  level_up_at?: string | null
}

// Days without a correct answer before each level steps down one rung.
export const DECAY_DAYS_LEVEL3 = 30  // level3 → level2
export const DECAY_DAYS_LEVEL2 = 14  // level2 → level1
export const DECAY_DAYS_LEVEL1 = 7   // level1 → forgotten

/** @deprecated Use DECAY_DAYS_LEVEL1. Kept for any existing imports. */
export const FORGET_AFTER_DAYS = DECAY_DAYS_LEVEL1

/** Points that reach each level. */
export const LEVEL2_CORRECT_THRESHOLD = 2
export const LEVEL3_CORRECT_THRESHOLD = 3
/** The most points a concept holds: Level 3's. */
export const MAX_POINTS = 3
export const FORGET_FAIL_STREAK = 3

const MS_PER_DAY = 24 * 60 * 60 * 1000

export function emptyRecord(
  user_id: string,
  exam_id: string,
  concept_slug: string,
): ConceptMasteryRecord {
  return {
    user_id,
    exam_id,
    concept_slug,
    state: 'new',
    correct_count: 0,
    incorrect_streak: 0,
    hard_correct_count: 0,
    last_correct_at: null,
    last_attempted_at: null,
    points: 0,
    level_up_at: null,
  }
}

/** A level as a number: New and Forgotten 0, then 1 to 3. */
export function levelNumber(state: MasteryState): number {
  return state === 'level1' ? 1 : state === 'level2' ? 2 : state === 'level3' ? 3 : 0
}

const STATE_AT: readonly MasteryState[] = ['new', 'level1', 'level2', 'level3']

/**
 * A record's points. A record written before points existed has none, and
 * holds what its count of right answers earned, inside its level: at least
 * the level's own points, at most Level 3's. New and Forgotten hold none.
 */
export function pointsOf(record: Pick<ConceptMasteryRecord, 'state' | 'correct_count' | 'points'>): number {
  const level = levelNumber(record.state)
  if (level === 0) return typeof record.points === 'number' ? Math.max(0, Math.min(record.points, 1)) : 0
  const raw = typeof record.points === 'number' ? record.points : record.correct_count
  return Math.max(level, Math.min(MAX_POINTS, raw))
}

/**
 * How far a concept is toward its next level, 0 to 1: the points past its own
 * level's. Level 3 is the top, so 0. Drawn as the fill of a level square.
 */
export function towardNextLevel(record: Pick<ConceptMasteryRecord, 'state' | 'correct_count' | 'points'>): number {
  const level = levelNumber(record.state)
  if (level >= 3) return 0
  return Math.max(0, Math.min(1, pointsOf(record) - level))
}

interface AnswerInput {
  isCorrect: boolean
  isHard: boolean
  at: Date
  /**
   * What the answer is worth to this concept: 1 for the concept the question
   * mainly tests or the one being practised, 0.5 for another it is tagged with
   * (lib/masteryCredit.ts). A miss counts only at full credit. Default 1.
   */
  credit?: number
  /**
   * How much of its marks a partly right answer earned, 0 to 1. With one, the
   * answer adds `pointsEarned(credit, score)`, and is a miss only when that is
   * nothing. Default: 1 when `isCorrect`, else 0.
   */
  score?: number
}

/**
 * Whether a wrong answer drops `state` one level: the second miss in a row
 * (one miss is often a slip; the run is dropped once, and the three-in-a-row
 * rule takes it from there), on a concept at Level 2 or 3 learned on an earlier
 * day, and only while the lower level's decay window since the last right
 * answer is still open — past it, decay would take the concept down a second
 * level at once. Level 1 never drops this way: that is the three-in-a-row rule's.
 */
function dropsOnMiss(record: ConceptMasteryRecord, at: Date, learnedToday: boolean): MasteryState | null {
  if (learnedToday || record.incorrect_streak !== 1 || !record.last_correct_at) return null
  const ageDays = (at.getTime() - new Date(record.last_correct_at).getTime()) / MS_PER_DAY
  if (record.state === 'level3' && ageDays < DECAY_DAYS_LEVEL2) return 'level2'
  if (record.state === 'level2' && ageDays < DECAY_DAYS_LEVEL1) return 'level1'
  return null
}

/** Whether the concept already moved up a level on `todayDate`, the reader's local day. */
function movedUpOn(record: ConceptMasteryRecord, todayDate: string): boolean {
  // A record from before `level_up_at` was kept: its last right answer stands in,
  // as it did when the first right answer of a day was the only one that could move it.
  const when = record.level_up_at ?? record.last_correct_at
  return !!when && localDayKey(new Date(when)) === todayDate
}

export function applyAnswer(
  prev: ConceptMasteryRecord,
  { isCorrect, isHard, at, credit = 1, score = isCorrect ? 1 : 0 }: AnswerInput,
): ConceptMasteryRecord {
  // Decay first so a stale Strong record doesn't skip the Forgotten checkpoint
  // when the user finally gets back to it.
  const decayed = decayIfStale(prev, at)
  const full = credit >= 1
  const earned = pointsEarned(credit, score)

  const atIso = at.toISOString()
  // "Today" is the learner's local calendar day, the day every other day key in
  // the app (the study plan, daily_completions, the Today card) is written in.
  const todayDate = localDayKey(at)
  const localDayOf = (iso: string | null) => (iso ? localDayKey(new Date(iso)) : undefined)
  const next: ConceptMasteryRecord = {
    ...decayed,
    points: pointsOf(decayed),
    // A record from before `level_up_at` was kept reads its last right answer as
    // its last move; written down here so a right answer that moves nothing
    // doesn't later read as a move made today.
    level_up_at: decayed.level_up_at ?? decayed.last_correct_at,
    last_attempted_at: atIso,
  }

  if (earned > 0) {
    next.correct_count = decayed.correct_count + 1
    next.incorrect_streak = 0
    // Tracked as a statistic only — it no longer gates any promotion.
    next.hard_correct_count = decayed.hard_correct_count + (isHard && isCorrect ? 1 : 0)
    next.last_correct_at = atIso
    next.points = Math.min(MAX_POINTS, pointsOf(decayed) + earned)
    const level = levelNumber(decayed.state)
    // One level a day: New and Forgotten always reach Level 1 on their first
    // point; any other move waits for a day the concept hasn't moved on.
    const canMove = level === 0 || !movedUpOn(decayed, todayDate)
    if (canMove && Math.floor(next.points) > level) {
      next.state = STATE_AT[level + 1]
      next.level_up_at = atIso
    }
  } else if (full) {
    next.incorrect_streak = decayed.incorrect_streak + 1
    // Only forget a concept that was learned on a previous day. If last_correct_at
    // is today the level came from the current session — a concept that was 'new'
    // before this quiz cannot skip straight to 'forgotten' just because the user
    // answered correctly once and then failed the streak threshold.
    const lastCorrectDate = localDayOf(decayed.last_correct_at)
    const dropped = dropsOnMiss(decayed, at, lastCorrectDate === todayDate)
    if (dropped) {
      next.state = dropped
      next.points = levelNumber(dropped)
    }
    if (
      next.incorrect_streak >= FORGET_FAIL_STREAK &&
      decayed.state !== 'new' &&
      lastCorrectDate !== todayDate
    ) {
      next.state = 'forgotten'
      next.points = 0
    }
  }
  // A side-tag miss (half credit) changes nothing but when it was last tried.

  return next
}

export function decayIfStale(
  record: ConceptMasteryRecord,
  now: Date,
): ConceptMasteryRecord {
  if (record.state === 'new' || record.state === 'forgotten') return record
  if (!record.last_correct_at) return record

  // Age in fractional days since the last correct answer.
  const ageDays = (now.getTime() - new Date(record.last_correct_at).getTime()) / MS_PER_DAY

  // Step down one level at a time. If enough time has passed to cross
  // multiple thresholds (e.g. 44 days at level3 crosses both the 30-day
  // and 14-day boundaries), cascade through intermediate levels so a
  // returning user lands at the correct state immediately.
  let state: MasteryState = record.state

  if (state === 'level3') {
    if (ageDays < DECAY_DAYS_LEVEL3) return record
    state = 'level2'
    const remaining = ageDays - DECAY_DAYS_LEVEL3
    if (remaining >= DECAY_DAYS_LEVEL2) {
      state = 'level1'
      if (remaining - DECAY_DAYS_LEVEL2 >= DECAY_DAYS_LEVEL1) state = 'forgotten'
    }
  } else if (state === 'level2') {
    if (ageDays < DECAY_DAYS_LEVEL2) return record
    state = 'level1'
    if (ageDays - DECAY_DAYS_LEVEL2 >= DECAY_DAYS_LEVEL1) state = 'forgotten'
  } else {
    // level1
    if (ageDays < DECAY_DAYS_LEVEL1) return record
    state = 'forgotten'
  }

  return { ...record, state, incorrect_streak: 0, points: Math.min(pointsOf(record), levelNumber(state)) }
}

/** Levels in order, Forgotten just above New: it was learned once. */
const RANK: Record<MasteryState, number> = { new: 0, forgotten: 0.5, level1: 1, level2: 2, level3: 3 }

/**
 * A concept's record as every screen shows it: of its records across exams
 * (a concept on two syllabi has a ladder on each), the one at the highest
 * level once decayed to `now`, the more points breaking a tie. The concept
 * page's level button, a card's foil, the knowledge graph and Learning
 * Progress's line all read this, so one concept is one level wherever it is
 * drawn. Null with no record.
 */
export function bestMasteryRecord(
  records: readonly ConceptMasteryRecord[],
  concept: string,
  now: Date,
): ConceptMasteryRecord | null {
  const lower = concept.toLowerCase()
  let best: ConceptMasteryRecord | null = null
  for (const r of records) {
    if (r.concept_slug.toLowerCase() !== lower) continue
    const d = decayIfStale(r, now)
    if (!best || RANK[d.state] > RANK[best.state] || (RANK[d.state] === RANK[best.state] && pointsOf(d) > pointsOf(best))) best = d
  }
  return best
}

/** Each concept's level by `bestMasteryRecord`'s rule, keyed by the lower-cased concept name. */
export function bestMasteryStates(records: readonly ConceptMasteryRecord[], now: Date): Map<string, MasteryState> {
  const states = new Map<string, MasteryState>()
  for (const r of records) {
    const slug = r.concept_slug.toLowerCase()
    const state = decayIfStale(r, now).state
    const had = states.get(slug)
    if (had === undefined || RANK[state] > RANK[had]) states.set(slug, state)
  }
  return states
}

export interface TopicAggregate {
  total: number
  strong: number    // level3 count (alias for backwards compat)
  learning: number  // level1+level2 count (alias for backwards compat)
  level1: number
  level2: number
  level3: number
  newCount: number
  forgotten: number
  /** Percentage of concepts in the topic that are at level3 (0-100). */
  strongPct: number
}

export function aggregateForTopic(
  records: ConceptMasteryRecord[],
  conceptSlugs: string[],
  now: Date,
): TopicAggregate {
  const byConcept = new Map(records.map(r => [r.concept_slug.toLowerCase(), r]))
  let level1 = 0, level2 = 0, level3 = 0, forgotten = 0, newCount = 0

  for (const slug of conceptSlugs) {
    const rec = byConcept.get(slug.toLowerCase())
    const state: MasteryState = rec ? decayIfStale(rec, now).state : 'new'
    if (state === 'level3') level3++
    else if (state === 'level2') level2++
    else if (state === 'level1') level1++
    else if (state === 'forgotten') forgotten++
    else newCount++
  }

  const total = conceptSlugs.length
  const strongPct = total > 0 ? Math.round((level3 / total) * 100) : 0
  return { total, strong: level3, learning: level1 + level2, level1, level2, level3, newCount, forgotten, strongPct }
}
