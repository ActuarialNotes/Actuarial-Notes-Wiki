// Concept mastery state machine.
//
// States advance as a learner answers questions, driven purely by correct-answer
// counts and the one-advance-per-day rule. Difficulty does not gate promotion:
// many concepts have no hard questions in the bank at all, so requiring one made
// level3 unreachable for them. `hard_correct_count` is still tracked as a
// statistic. Stale concepts and runs of three failures both flip back toward
// `forgotten`, which then re-enters the Learning track on the next correct
// answer — level3 must be re-earned.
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
//   Adjust DECAY_DAYS_* below to tune the intervals.

import { localDayKey } from '@/lib/streak'
import { isFreshFor } from '@/lib/masteryCredit'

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
}

// Days without a correct answer before each level steps down one rung.
export const DECAY_DAYS_LEVEL3 = 30  // level3 → level2
export const DECAY_DAYS_LEVEL2 = 14  // level2 → level1
export const DECAY_DAYS_LEVEL1 = 7   // level1 → forgotten

/** @deprecated Use DECAY_DAYS_LEVEL1. Kept for any existing imports. */
export const FORGET_AFTER_DAYS = DECAY_DAYS_LEVEL1

export const LEVEL2_CORRECT_THRESHOLD = 2
export const LEVEL3_CORRECT_THRESHOLD = 3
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
  }
}

interface AnswerInput {
  isCorrect: boolean
  isHard: boolean
  at: Date
  /**
   * When this question was last answered before now, ISO; null or absent if
   * never. Whether the answer is fresh for the concept depends on its level
   * (`isFreshFor`, lib/masteryCredit.ts). Only a fresh answer moves the level up
   * or drops it; three misses in a row forget a concept either way.
   */
  lastAnsweredAt?: string | null
}

/**
 * Whether a wrong answer drops `state` one level: a fresh question that is the
 * second miss in a row (one miss is often a slip; the run is dropped once, and
 * the three-in-a-row rule takes it from there), on a concept at Level 2 or 3
 * learned on an earlier day, and only while the lower level's decay window since
 * the last right answer is still open — past it, decay would take the concept
 * down a second level at once. Level 1 never drops this way: that is the
 * three-in-a-row rule's.
 */
function dropsOnMiss(record: ConceptMasteryRecord, at: Date, learnedToday: boolean): MasteryState | null {
  if (learnedToday || record.incorrect_streak !== 1 || !record.last_correct_at) return null
  const ageDays = (at.getTime() - new Date(record.last_correct_at).getTime()) / MS_PER_DAY
  if (record.state === 'level3' && ageDays < DECAY_DAYS_LEVEL2) return 'level2'
  if (record.state === 'level2' && ageDays < DECAY_DAYS_LEVEL1) return 'level1'
  return null
}

export function applyAnswer(
  prev: ConceptMasteryRecord,
  { isCorrect, isHard, at, lastAnsweredAt = null }: AnswerInput,
): ConceptMasteryRecord {
  // Decay first so a stale Strong record doesn't skip the Forgotten checkpoint
  // when the user finally gets back to it.
  const decayed = decayIfStale(prev, at)
  const fresh = isFreshFor(decayed.state, lastAnsweredAt, at)

  const atIso = at.toISOString()
  // "Today" is the learner's local calendar day, the day every other day key in
  // the app (the study plan, daily_completions, the Today card) is written in.
  // A UTC day would roll over in the early evening west of Greenwich, letting a
  // concept advance twice in one evening and refusing an advance the next morning
  // that the study plan has scheduled.
  const todayDate = localDayKey(at)
  const localDayOf = (iso: string | null) => (iso ? localDayKey(new Date(iso)) : undefined)
  const next: ConceptMasteryRecord = {
    ...decayed,
    last_attempted_at: atIso,
  }

  if (isCorrect && !fresh) {
    // A question answered again too soon for the concept's level: remembered,
    // not worked out. It ends a run of misses and moves nothing else — not the count, not
    // the level, and not the decay clock, which only a fresh right answer resets.
    next.incorrect_streak = 0
  } else if (isCorrect) {
    // A concept may only advance one level per calendar day. If the concept
    // was already answered correctly today (last_correct_at is today's date),
    // it already used its daily advance — lock the state until tomorrow.
    // new/forgotten→level1 is always allowed because last_correct_at is null
    // or stale, never today.
    const prevCorrectDate = localDayOf(decayed.last_correct_at)
    const alreadyAdvancedToday = prevCorrectDate === todayDate

    next.correct_count = decayed.correct_count + 1
    next.incorrect_streak = 0
    // Tracked as a statistic only — it no longer gates any promotion.
    next.hard_correct_count = decayed.hard_correct_count + (isHard ? 1 : 0)
    next.last_correct_at = atIso
    next.state = nextStateOnCorrect(decayed.state, next.correct_count, alreadyAdvancedToday)
  } else {
    next.incorrect_streak = decayed.incorrect_streak + 1
    // Only forget a concept that was learned on a previous day. If last_correct_at
    // is today the level came from the current session — a concept that was 'new'
    // before this quiz cannot skip straight to 'forgotten' just because the user
    // answered correctly once and then failed the streak threshold.
    const lastCorrectDate = localDayOf(decayed.last_correct_at)
    const dropped = fresh ? dropsOnMiss(decayed, at, lastCorrectDate === todayDate) : null
    if (dropped) next.state = dropped
    if (
      next.incorrect_streak >= FORGET_FAIL_STREAK &&
      decayed.state !== 'new' &&
      lastCorrectDate !== todayDate
    ) {
      next.state = 'forgotten'
    }
  }

  return next
}

function nextStateOnCorrect(
  state: MasteryState,
  correctCount: number,
  alreadyAdvancedToday: boolean,
): MasteryState {
  // A correct answer always earns level1 from new or forgotten. Reaching level1
  // is also what collects a concept's flashcard (see
  // docs/flashcard-collection.md) — the quiz store does that, not this module.
  if (state === 'forgotten' || state === 'new') return 'level1'
  // Enforce one-level-per-day: if the concept was already answered correctly
  // today it already used its single daily advance.
  if (alreadyAdvancedToday) return state
  if (state === 'level1') {
    if (correctCount >= LEVEL2_CORRECT_THRESHOLD) return 'level2'
    return 'level1'
  }
  if (state === 'level2') {
    // Correct count alone — difficulty is deliberately not a factor, because
    // plenty of concepts have no hard question in the bank.
    if (correctCount >= LEVEL3_CORRECT_THRESHOLD) return 'level3'
    return 'level2'
  }
  return state // level3 stays level3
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

  return { ...record, state, incorrect_streak: 0 }
}

/**
 * Each concept's level as a card shows it: the most recently attempted record
 * across exams, decayed to `now`, keyed by the lower-cased concept name. The
 * flashcard picker, the deck and Quiz Battle's topic picker all read a card's
 * foil off this, so one concept wears the same edge wherever it is drawn.
 */
export function latestMasteryStates(records: readonly ConceptMasteryRecord[], now: Date): Map<string, MasteryState> {
  const best = new Map<string, ConceptMasteryRecord>()
  for (const r of records) {
    const slug = r.concept_slug.toLowerCase()
    const existing = best.get(slug)
    if (!existing || (r.last_attempted_at ?? '') > (existing.last_attempted_at ?? '')) best.set(slug, r)
  }
  const states = new Map<string, MasteryState>()
  for (const [slug, r] of best) states.set(slug, decayIfStale(r, now).state)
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
