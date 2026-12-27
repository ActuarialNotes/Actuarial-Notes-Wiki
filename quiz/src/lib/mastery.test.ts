import { describe, it, expect, afterEach } from 'vitest'
import {
  applyAnswer,
  decayIfStale,
  aggregateForTopic,
  emptyRecord,
  bestMasteryStates,
  pointsOf,
  FORGET_AFTER_DAYS,
  DECAY_DAYS_LEVEL1,
  DECAY_DAYS_LEVEL2,
  DECAY_DAYS_LEVEL3,
  LEVEL2_CORRECT_THRESHOLD,
  LEVEL3_CORRECT_THRESHOLD,
  FORGET_FAIL_STREAK,
  type ConceptMasteryRecord,
} from './mastery'

const NOW = new Date('2026-05-01T12:00:00Z')
const RECENT = new Date('2026-04-25T12:00:00Z').toISOString()  // 6 days ago — inside all decay windows

// Stale dates scoped to each level's threshold in the decay ladder.
// level1 decays at 7d, level2 at 14d, level3 at 30d.
const STALE_L1 = new Date(NOW.getTime() -  8 * 24 * 60 * 60 * 1000).toISOString()  //  8d — past level1 threshold only
const STALE_L2 = new Date(NOW.getTime() - 15 * 24 * 60 * 60 * 1000).toISOString()  // 15d — past level2 threshold
const STALE_L3 = new Date(NOW.getTime() - 31 * 24 * 60 * 60 * 1000).toISOString()  // 31d — past level3 threshold (→ level2)
// 52 days crosses all cumulative thresholds (30+14+7=51), cascading level3 → forgotten.
const STALE = new Date(NOW.getTime() - 52 * 24 * 60 * 60 * 1000).toISOString()

function rec(overrides: Partial<ConceptMasteryRecord> = {}): ConceptMasteryRecord {
  return { ...emptyRecord('u1', 'P', 'Expected Value'), ...overrides }
}

function correct(prev: ConceptMasteryRecord, hard = false): ConceptMasteryRecord {
  return applyAnswer(prev, { isCorrect: true, isHard: hard, at: NOW })
}

function wrong(prev: ConceptMasteryRecord): ConceptMasteryRecord {
  return applyAnswer(prev, { isCorrect: false, isHard: false, at: NOW })
}

// ── applyAnswer: new state ──────────────────────────────────────────────────

describe('new state', () => {
  it('transitions to level1 on first correct answer', () => {
    expect(correct(rec()).state).toBe('level1')
  })

  it('stays new on incorrect answer', () => {
    expect(wrong(rec()).state).toBe('new')
  })

  it('does not reach forgotten even after 3 consecutive wrong answers', () => {
    let r = rec()
    for (let i = 0; i < FORGET_FAIL_STREAK; i++) r = wrong(r)
    expect(r.state).toBe('new')
  })

  it('stays level1 (not forgotten) when promoted within the same session then failed 3 times', () => {
    // Concept starts new, gets one correct (→ level1, last_correct_at = today),
    // then hits the streak threshold. Because level1 was earned today it cannot
    // immediately be forgotten — that would let a never-learned concept skip to
    // forgotten without ever being genuinely consolidated.
    let r = correct(rec())
    expect(r.state).toBe('level1')
    for (let i = 0; i < FORGET_FAIL_STREAK; i++) r = wrong(r)
    expect(r.state).toBe('level1')
  })

  it('increments correct_count on correct answer', () => {
    expect(correct(rec()).correct_count).toBe(1)
  })

  it('increments incorrect_streak on wrong answer', () => {
    expect(wrong(rec()).incorrect_streak).toBe(1)
  })

  it('resets incorrect_streak on correct answer', () => {
    const afterWrong = wrong(rec())
    expect(correct(afterWrong).incorrect_streak).toBe(0)
  })
})

// ── applyAnswer: new → level1 ───────────────────────────────────────────────

// There is no collection gate any more: the first correct answer is what earns
// level1, and reaching level1 is what collects the card (docs/flashcard-collection.md).
describe('new → level1', () => {
  it('promotes new → level1 on the first correct answer', () => {
    expect(applyAnswer(rec(), { isCorrect: true, isHard: false, at: NOW }).state).toBe('level1')
  })

  it('promotes a concept whose earlier correct answers were held at new', () => {
    // Records written under the old collection gate: correct answers banked
    // while the card was uncollected, state still new.
    const held = rec({ correct_count: 2, last_correct_at: NOW.toISOString() })
    expect(applyAnswer(held, { isCorrect: true, isHard: false, at: NOW }).state).toBe('level1')
  })

  it('re-earns level1 from forgotten', () => {
    const forgotten = rec({ state: 'forgotten', correct_count: 3 })
    expect(applyAnswer(forgotten, { isCorrect: true, isHard: false, at: NOW }).state).toBe('level1')
  })
})

// ── applyAnswer: level1 state ───────────────────────────────────────────────

describe('level1 state', () => {
  function level1Rec(overrides: Partial<ConceptMasteryRecord> = {}): ConceptMasteryRecord {
    return rec({ state: 'level1', correct_count: 1, last_correct_at: RECENT, ...overrides })
  }

  it('stays level1 on half a point', () => {
    const r = level1Rec({ correct_count: 0 })
    const next = applyAnswer(r, { isCorrect: true, isHard: false, at: NOW, credit: 0.5 })
    expect(next.state).toBe('level1')
    expect(next.points).toBe(1.5)
  })

  it('transitions to level2 when correct_count reaches LEVEL2_CORRECT_THRESHOLD', () => {
    const r = level1Rec({ correct_count: LEVEL2_CORRECT_THRESHOLD - 1 })
    expect(correct(r).state).toBe('level2')
  })

  it('transitions to forgotten after 3 consecutive wrong answers', () => {
    let r = level1Rec()
    for (let i = 0; i < FORGET_FAIL_STREAK; i++) r = wrong(r)
    expect(r.state).toBe('forgotten')
  })

  it('resets incorrect_streak on correct answer', () => {
    const afterTwo = wrong(wrong(level1Rec()))
    expect(correct(afterTwo).incorrect_streak).toBe(0)
  })

  it('does not transition to forgotten in fewer than 3 wrong answers', () => {
    let r = level1Rec()
    for (let i = 0; i < FORGET_FAIL_STREAK - 1; i++) r = wrong(r)
    expect(r.state).toBe('level1')
  })
})

// ── applyAnswer: level2 state ───────────────────────────────────────────────

describe('level2 state', () => {
  function level2Rec(overrides: Partial<ConceptMasteryRecord> = {}): ConceptMasteryRecord {
    return rec({
      state: 'level2',
      correct_count: LEVEL2_CORRECT_THRESHOLD,
      last_correct_at: RECENT,
      ...overrides,
    })
  }

  it('stays level2 on half a point', () => {
    const r = level2Rec({ correct_count: 1, hard_correct_count: 1 })
    expect(applyAnswer(r, { isCorrect: true, isHard: true, at: NOW, credit: 0.5 }).state).toBe('level2')
  })

  it('transitions to level3 when count reaches LEVEL3_CORRECT_THRESHOLD', () => {
    const r = level2Rec({ correct_count: LEVEL3_CORRECT_THRESHOLD - 1, hard_correct_count: 1 })
    expect(correct(r, true).state).toBe('level3')
  })

  // Concepts with no hard question in the bank must still be able to reach
  // level3 — difficulty is not a promotion gate.
  it('transitions to level3 with no hard correct answers at all', () => {
    const r = level2Rec({ correct_count: LEVEL3_CORRECT_THRESHOLD - 1, hard_correct_count: 0 })
    const next = correct(r, false)
    expect(next.state).toBe('level3')
    expect(next.hard_correct_count).toBe(0)
  })

  it('still tallies hard_correct_count as a statistic', () => {
    const r = level2Rec({ correct_count: LEVEL3_CORRECT_THRESHOLD - 1, hard_correct_count: 0 })
    expect(correct(r, true).hard_correct_count).toBe(1)
  })

  it('transitions to forgotten after 3 consecutive wrong answers', () => {
    let r = level2Rec()
    for (let i = 0; i < FORGET_FAIL_STREAK; i++) r = wrong(r)
    expect(r.state).toBe('forgotten')
  })
})

// ── applyAnswer: level3 state ───────────────────────────────────────────────

describe('level3 state', () => {
  function level3Rec(): ConceptMasteryRecord {
    return rec({
      state: 'level3',
      correct_count: LEVEL3_CORRECT_THRESHOLD,
      hard_correct_count: 1,
      last_correct_at: RECENT,
    })
  }

  it('stays level3 on correct answer', () => {
    expect(correct(level3Rec()).state).toBe('level3')
  })

  it('transitions to forgotten after 3 consecutive wrong answers', () => {
    let r = level3Rec()
    for (let i = 0; i < FORGET_FAIL_STREAK; i++) r = wrong(r)
    expect(r.state).toBe('forgotten')
  })
})

// ── applyAnswer: forgotten state ────────────────────────────────────────────

describe('forgotten state', () => {
  function forgottenRec(): ConceptMasteryRecord {
    return rec({ state: 'forgotten' })
  }

  it('transitions to level1 on correct answer', () => {
    expect(correct(forgottenRec()).state).toBe('level1')
  })

  it('stays forgotten on wrong answer (streak < 3)', () => {
    expect(wrong(forgottenRec()).state).toBe('forgotten')
  })
})

// ── decayIfStale ─────────────────────────────────────────────────────────────

describe('decayIfStale', () => {
  // ── States that never decay ────────────────────────────────────────────────
  it('does not decay new state', () => {
    expect(decayIfStale(rec({ state: 'new' }), NOW).state).toBe('new')
  })

  it('does not decay forgotten state', () => {
    const r = rec({ state: 'forgotten', last_correct_at: STALE })
    expect(decayIfStale(r, NOW).state).toBe('forgotten')
  })

  // ── Nothing decays within the safe window ─────────────────────────────────
  it('does not decay level1 when last_correct_at is recent (6 days)', () => {
    expect(decayIfStale(rec({ state: 'level1', last_correct_at: RECENT }), NOW).state).toBe('level1')
  })

  it('does not decay level2 when last_correct_at is recent (6 days)', () => {
    expect(decayIfStale(rec({ state: 'level2', last_correct_at: RECENT }), NOW).state).toBe('level2')
  })

  it('does not decay level3 when last_correct_at is recent (6 days)', () => {
    expect(decayIfStale(rec({ state: 'level3', last_correct_at: RECENT }), NOW).state).toBe('level3')
  })

  // ── Level 1 threshold: 7 days ──────────────────────────────────────────────
  it('decays level1 → forgotten at exactly DECAY_DAYS_LEVEL1 boundary', () => {
    const exactly = new Date(NOW.getTime() - DECAY_DAYS_LEVEL1 * 24 * 60 * 60 * 1000).toISOString()
    expect(decayIfStale(rec({ state: 'level1', last_correct_at: exactly }), NOW).state).toBe('forgotten')
  })

  it('does not decay level1 one ms before the 7-day boundary', () => {
    const notYet = new Date(NOW.getTime() - DECAY_DAYS_LEVEL1 * 24 * 60 * 60 * 1000 + 1).toISOString()
    expect(decayIfStale(rec({ state: 'level1', last_correct_at: notYet }), NOW).state).toBe('level1')
  })

  it('decays level1 → forgotten when 8 days stale', () => {
    expect(decayIfStale(rec({ state: 'level1', last_correct_at: STALE_L1 }), NOW).state).toBe('forgotten')
  })

  // ── Level 2 threshold: 14 days ─────────────────────────────────────────────
  it('does not decay level2 when only 8 days stale (below 14-day threshold)', () => {
    expect(decayIfStale(rec({ state: 'level2', last_correct_at: STALE_L1 }), NOW).state).toBe('level2')
  })

  it('decays level2 → level1 at exactly DECAY_DAYS_LEVEL2 boundary', () => {
    const exactly = new Date(NOW.getTime() - DECAY_DAYS_LEVEL2 * 24 * 60 * 60 * 1000).toISOString()
    expect(decayIfStale(rec({ state: 'level2', last_correct_at: exactly }), NOW).state).toBe('level1')
  })

  it('decays level2 → level1 when 15 days stale', () => {
    expect(decayIfStale(rec({ state: 'level2', last_correct_at: STALE_L2 }), NOW).state).toBe('level1')
  })

  it('decays level2 → forgotten when 21+ days stale (14+7 cascade)', () => {
    const twentyTwo = new Date(NOW.getTime() - 22 * 24 * 60 * 60 * 1000).toISOString()
    expect(decayIfStale(rec({ state: 'level2', last_correct_at: twentyTwo }), NOW).state).toBe('forgotten')
  })

  // ── Level 3 threshold: 30 days ─────────────────────────────────────────────
  it('does not decay level3 when only 15 days stale (below 30-day threshold)', () => {
    expect(decayIfStale(rec({ state: 'level3', last_correct_at: STALE_L2 }), NOW).state).toBe('level3')
  })

  it('decays level3 → level2 at exactly DECAY_DAYS_LEVEL3 boundary', () => {
    const exactly = new Date(NOW.getTime() - DECAY_DAYS_LEVEL3 * 24 * 60 * 60 * 1000).toISOString()
    expect(decayIfStale(rec({ state: 'level3', last_correct_at: exactly }), NOW).state).toBe('level2')
  })

  it('decays level3 → level2 when 31 days stale (no further cascade)', () => {
    // 31 days crosses level3 threshold (30d) but not level2 cumulative (44d)
    expect(decayIfStale(rec({ state: 'level3', last_correct_at: STALE_L3 }), NOW).state).toBe('level2')
  })

  it('decays level3 → level1 when 44+ days stale (30+14 cascade)', () => {
    const fortyfive = new Date(NOW.getTime() - 45 * 24 * 60 * 60 * 1000).toISOString()
    expect(decayIfStale(rec({ state: 'level3', last_correct_at: fortyfive }), NOW).state).toBe('level1')
  })

  it('decays level3 → forgotten after 51+ days of total neglect (30+14+7 cascade)', () => {
    // STALE = 52 days — crosses all cumulative thresholds
    expect(decayIfStale(rec({ state: 'level3', last_correct_at: STALE }), NOW).state).toBe('forgotten')
  })

  // ── Side effects ───────────────────────────────────────────────────────────
  it('resets incorrect_streak to 0 on any decay', () => {
    const r = rec({ state: 'level1', last_correct_at: STALE_L1, incorrect_streak: 2 })
    expect(decayIfStale(r, NOW).incorrect_streak).toBe(0)
  })

  // FORGET_AFTER_DAYS is kept as a deprecated alias for DECAY_DAYS_LEVEL1 (= 7)
  it('FORGET_AFTER_DAYS equals DECAY_DAYS_LEVEL1 (backward-compat alias)', () => {
    expect(FORGET_AFTER_DAYS).toBe(DECAY_DAYS_LEVEL1)
  })
})

// ── applyAnswer applies decay before transition ───────────────────────────

describe('applyAnswer applies decay before computing next state', () => {
  it('stale level3 → forgotten first, then correct transitions to level1 (not stays level3)', () => {
    const staleLevel3 = rec({
      state: 'level3',
      correct_count: LEVEL3_CORRECT_THRESHOLD,
      hard_correct_count: 1,
      last_correct_at: STALE,
    })
    // Decay makes it forgotten; then correct → level1 (not level3, which would skip forgotten)
    expect(correct(staleLevel3).state).toBe('level1')
  })
})

// ── aggregateForTopic ─────────────────────────────────────────────────────

describe('aggregateForTopic', () => {
  const slugs = ['Expected Value', 'Variance', 'Covariance', 'Probability', 'Mean']

  it('counts all as new when no records exist', () => {
    const agg = aggregateForTopic([], slugs, NOW)
    expect(agg.total).toBe(5)
    expect(agg.newCount).toBe(5)
    expect(agg.level3).toBe(0)
    expect(agg.level2).toBe(0)
    expect(agg.level1).toBe(0)
    expect(agg.forgotten).toBe(0)
    expect(agg.strongPct).toBe(0)
  })

  it('correctly counts mixed states', () => {
    const records: ConceptMasteryRecord[] = [
      rec({ concept_slug: 'Expected Value', state: 'level3', last_correct_at: RECENT }),
      rec({ concept_slug: 'Variance', state: 'level1', last_correct_at: RECENT }),
      rec({ concept_slug: 'Covariance', state: 'forgotten' }),
    ]
    const agg = aggregateForTopic(records, slugs, NOW)
    expect(agg.level3).toBe(1)
    expect(agg.level1).toBe(1)
    expect(agg.forgotten).toBe(1)
    expect(agg.newCount).toBe(2)   // Probability + Mean have no record
    expect(agg.total).toBe(5)
    // backwards-compat aliases
    expect(agg.strong).toBe(1)
    expect(agg.learning).toBe(1)
  })

  it('applies decay at display time — stale level3 counts as forgotten', () => {
    const records: ConceptMasteryRecord[] = [
      rec({ concept_slug: 'Expected Value', state: 'level3', last_correct_at: STALE }),
    ]
    const agg = aggregateForTopic(records, ['Expected Value'], NOW)
    expect(agg.level3).toBe(0)
    expect(agg.forgotten).toBe(1)
  })

  it('computes strongPct as percentage of total at level3', () => {
    const records: ConceptMasteryRecord[] = [
      rec({ concept_slug: 'Expected Value', state: 'level3', last_correct_at: RECENT }),
      rec({ concept_slug: 'Variance', state: 'level3', last_correct_at: RECENT }),
    ]
    const agg = aggregateForTopic(records, ['Expected Value', 'Variance', 'Covariance'], NOW)
    expect(agg.strongPct).toBe(67)  // Math.round(2/3 * 100)
  })

  it('returns 0 strongPct for empty slug list', () => {
    const agg = aggregateForTopic([], [], NOW)
    expect(agg.strongPct).toBe(0)
    expect(agg.total).toBe(0)
  })

  it('is case-insensitive in slug matching', () => {
    const records: ConceptMasteryRecord[] = [
      rec({ concept_slug: 'Expected Value', state: 'level1', last_correct_at: RECENT }),
    ]
    // Lookup using lowercase slug
    const agg = aggregateForTopic(records, ['expected value'], NOW)
    expect(agg.level1).toBe(1)
    expect(agg.newCount).toBe(0)
  })
})

describe('bestMasteryStates', () => {
  it('reads each concept off its best record across exams, decayed, by lower-cased name', () => {
    const states = bestMasteryStates([
      rec({ exam_id: 'P', state: 'level3', last_attempted_at: RECENT, last_correct_at: RECENT }),
      // The same concept on another exam, attempted longer ago: not the one shown.
      rec({ exam_id: 'FM', state: 'level1', last_attempted_at: STALE_L1, last_correct_at: STALE_L1 }),
      rec({ concept_slug: 'Bayes Theorem', state: 'level1', last_attempted_at: STALE_L1, last_correct_at: STALE_L1 }),
    ], NOW)
    expect(states.get('expected value')).toBe('level3')
    expect(states.get('bayes theorem')).toBe('forgotten')
    expect(states.get('Expected Value')).toBeUndefined()
  })
})


// ── One advance per *local* day ─────────────────────────────────────────────

describe('one level per local calendar day', () => {
  const realTz = process.env.TZ
  afterEach(() => { process.env.TZ = realTz })

  // The study plan schedules each stage on the learner's local day; mastery has to
  // count days the same way or the plan asks for advances it won't grant.
  const level1At = (iso: string) => rec({ state: 'level1', correct_count: 1, last_correct_at: iso })

  it('does not advance twice in one evening west of Greenwich', () => {
    // 10am and 9:30pm on Aug 28 in Chicago — the second is already Aug 29 in UTC.
    process.env.TZ = 'America/Chicago'
    const r = applyAnswer(level1At('2026-08-28T15:00:00Z'), { isCorrect: true, isHard: false, at: new Date('2026-08-29T02:30:00Z') })
    expect(r.state).toBe('level1')
  })

  it('advances the next morning after an evening level-up', () => {
    // 8pm Aug 28, then 9am Aug 29 in Chicago — the same UTC day, different local days.
    process.env.TZ = 'America/Chicago'
    const r = applyAnswer(level1At('2026-08-29T01:00:00Z'), { isCorrect: true, isHard: false, at: new Date('2026-08-29T14:00:00Z') })
    expect(r.state).toBe('level2')
  })
})

describe('points (half credit, carry-over, drops)', () => {
  const daysAgo = (d: number) => new Date(NOW.getTime() - d * 24 * 60 * 60 * 1000).toISOString()
  const half = (prev: ConceptMasteryRecord, isCorrect = true, at = NOW) =>
    applyAnswer(prev, { isCorrect, isHard: false, at, credit: 0.5 })

  it('reaches Level 1 from New on two half points', () => {
    const once = half(rec())
    expect(once.state).toBe('new')
    expect(once.points).toBe(0.5)
    const twice = half(once)
    expect(twice.state).toBe('level1')
    expect(twice.points).toBe(1)
  })

  it('moves up on two half points', () => {
    const start = rec({ state: 'level1', points: 1, last_correct_at: daysAgo(2), level_up_at: daysAgo(2) })
    const once = half(start)
    expect(once.state).toBe('level1')
    expect(once.points).toBe(1.5)
    const twice = half(once)
    expect(twice.state).toBe('level2')
    expect(twice.points).toBe(2)
  })

  it('counts a question answered again (no waiting time)', () => {
    const r = rec({ state: 'level1', points: 1, last_correct_at: daysAgo(1), level_up_at: daysAgo(1) })
    expect(correct(r).state).toBe('level2')
  })

  it('keeps one level a day and carries the points to the next', () => {
    let r = correct(rec())
    expect(r.state).toBe('level1')
    r = correct(r)
    expect(r.state).toBe('level1')
    expect(r.points).toBe(2)
    const tomorrow = new Date(NOW.getTime() + 24 * 60 * 60 * 1000)
    // The next day a half point is enough: the carried point moves it.
    const next = applyAnswer(r, { isCorrect: true, isHard: false, at: tomorrow, credit: 0.5 })
    expect(next.state).toBe('level2')
    expect(next.points).toBe(2.5)
  })

  it('caps points at 3', () => {
    expect(correct(rec({ state: 'level3', points: 3, last_correct_at: daysAgo(2) })).points).toBe(3)
  })

  it('reads a record with no points from its level and right answers', () => {
    expect(pointsOf(rec({ state: 'level2', correct_count: 1, points: undefined }))).toBe(2)
    expect(pointsOf(rec({ state: 'level1', correct_count: 5, points: undefined }))).toBe(3)
    expect(pointsOf(rec({ state: 'forgotten', correct_count: 5, points: undefined }))).toBe(0)
  })

  it('does not count a half-credit miss', () => {
    const prev = rec({ state: 'level3', points: 3, last_correct_at: daysAgo(5), incorrect_streak: 1 })
    const next = half(prev, false)
    expect(next.state).toBe('level3')
    expect(next.incorrect_streak).toBe(1)
  })

  it('does not block a later full point on a legacy record a half point touched today', () => {
    const legacy = rec({ state: 'level1', correct_count: 1, last_correct_at: daysAgo(2) })
    const afterHalf = half(legacy)
    expect(afterHalf.state).toBe('level1')
    expect(correct(afterHalf).state).toBe('level2')
  })

  it('does not drop on one miss', () => {
    expect(wrong(rec({ state: 'level3', correct_count: 3, last_correct_at: daysAgo(5) })).state).toBe('level3')
  })

  it('drops Level 3 to Level 2 on a second miss in a row, and its points to the floor', () => {
    const prev = rec({ state: 'level3', points: 3, last_correct_at: daysAgo(5), incorrect_streak: 1 })
    const next = wrong(prev)
    expect(next.state).toBe('level2')
    expect(next.points).toBe(2)
  })

  it('drops Level 2 to Level 1 on a second miss within a week of the last right answer', () => {
    expect(wrong(rec({ state: 'level2', correct_count: 2, last_correct_at: daysAgo(3), incorrect_streak: 1 })).state).toBe('level1')
  })

  it('never drops Level 1 on a run of two', () => {
    expect(wrong(rec({ state: 'level1', correct_count: 1, last_correct_at: daysAgo(3), incorrect_streak: 1 })).state).toBe('level1')
  })

  it('drops once per run of misses, then forgets on the third', () => {
    let r = rec({ state: 'level3', correct_count: 3, last_correct_at: daysAgo(5) })
    r = wrong(r)
    expect(r.state).toBe('level3')
    r = wrong(r)
    expect(r.state).toBe('level2')
    r = wrong(r)
    expect(r.state).toBe('forgotten')
    expect(r.points).toBe(0)
  })

  it('does not drop a concept learned today, or one decay would drop again', () => {
    expect(wrong(rec({ state: 'level3', correct_count: 3, last_correct_at: NOW.toISOString(), incorrect_streak: 1 })).state).toBe('level3')
    // Level 3 twenty days on: Level 2's window has passed, so a drop would show as Level 1.
    expect(wrong(rec({ state: 'level3', correct_count: 3, last_correct_at: daysAgo(20), incorrect_streak: 1 })).state).toBe('level3')
  })

  it('earns the level back with the next right answer', () => {
    const dropped = wrong(rec({ state: 'level3', correct_count: 3, last_correct_at: daysAgo(5), incorrect_streak: 1 }))
    expect(dropped.state).toBe('level2')
    expect(correct(dropped).state).toBe('level3')
  })
})

describe('a partly right answer', () => {
  const at = new Date('2026-12-24T15:00:00Z')
  const held: ConceptMasteryRecord = {
    ...emptyRecord('u', 'CAS-5', 'x'), state: 'level2', points: 2, correct_count: 2, incorrect_streak: 1,
    last_correct_at: '2026-12-21T15:00:00Z', level_up_at: '2026-12-21T15:00:00Z',
  }

  it('that earns points ends a run of misses and drops nothing', () => {
    expect(applyAnswer(held, { isCorrect: false, isHard: false, at, score: 0.5 }))
      .toMatchObject({ state: 'level2', points: 2.5, incorrect_streak: 0, last_correct_at: at.toISOString() })
  })

  it('that earns none is a miss', () => {
    expect(applyAnswer(held, { isCorrect: false, isHard: false, at, score: 0.2 })).toMatchObject({ state: 'level1', points: 1 })
  })
})
