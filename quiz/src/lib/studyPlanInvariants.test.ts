// The daily study plan, held to what it promises rather than to one example at a
// time (studyPlan.test.ts keeps those). Three layers:
//
//   1. **Invariants** — `planViolations` states, independently of the
//      scheduler's own arithmetic, what every generated plan must satisfy: each
//      concept's sessions climb one level at a time with the mastery ladder's
//      gaps, every review lands before the level it builds on decays, nothing is
//      booked in the past or on a vacation day, and a plan that runs past its
//      ready date says "behind". They are checked over a few hundred seeded
//      random syllabi, mastery snapshots, runways and vacations, and over every
//      exam page in the vault.
//   2. **A simulated learner** — the plan regenerated every morning with the
//      clock moved forward, the learner answering what Today asks through the
//      real mastery ladder (`applyAnswer`). A learner who does every day's plan
//      must be at Level 3 on every concept by the ready date, and no session the
//      plan books may be one the ladder refuses. Imperfect learners (missed
//      answers, missed days, a long break) must never get an invalid plan.
//   3. **The cache rule** — `cachedPlanFits`, the one check behind reusing a
//      stored plan instead of building today's.
//
// Every case runs at a pinned clock, so a failure reproduces on any day.

import { afterEach, describe, expect, it, vi } from 'vitest'
import { readdirSync, readFileSync } from 'node:fs'
import { join } from 'node:path'
import {
  addDays,
  cachedPlanFits,
  daysBetween,
  generateStudyPlan,
  PLAN_CACHE_VERSION,
  todayISO,
  type StudyPlan,
  type StudyPlanConfig,
} from './studyPlan'
import {
  applyAnswer,
  decayIfStale,
  DECAY_DAYS_LEVEL1,
  DECAY_DAYS_LEVEL2,
  DECAY_DAYS_LEVEL3,
  emptyRecord,
  type ConceptMasteryRecord,
  type MasteryState,
} from './mastery'
import { buildMasteryLookup, lookupConceptRecord } from './conceptMatch'
import { localDayKey } from './streak'
import { vacationTester } from './studyVacation'
import { isSyllabusPage, parseExamMetadata, parseExamSyllabus, type WikiExamSyllabus } from './wikiParser'

const EXAM = 'FM'
const MAX_NEW_PER_DAY = 5

// ── Seeded randomness ─────────────────────────────────────────────────────────

function mulberry32(seed: number) {
  let a = seed >>> 0
  return () => {
    a = (a + 0x6d2b79f5) >>> 0
    let t = a
    t = Math.imul(t ^ (t >>> 15), t | 1)
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61)
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}
type Rand = ReturnType<typeof mulberry32>
const int = (r: Rand, lo: number, hi: number) => lo + Math.floor(r() * (hi - lo + 1))
const pick = <T,>(r: Rand, xs: readonly T[]) => xs[Math.floor(r() * xs.length)]!

// ── Clock ─────────────────────────────────────────────────────────────────────

/** Pin the clock to a local day at a local hour. */
function setLocalTime(day: string, hour = 9, minute = 0) {
  const [y, m, d] = day.split('-').map(Number)
  vi.setSystemTime(new Date(y!, m! - 1, d!, hour, minute))
}

afterEach(() => {
  vi.useRealTimers()
})

// ── Syllabi ───────────────────────────────────────────────────────────────────

function flatSyllabus(count: number, prefix = 'Concept'): WikiExamSyllabus {
  return {
    examId: 'FM-2', examLabel: 'Exam FM', examTopic: 'Financial Mathematics', resources: [],
    topics: [{
      name: 'Topic', weight: '100%',
      concepts: Array.from({ length: count }, (_, i) => ({ name: `${prefix} ${i + 1}`, target: `${prefix} ${i + 1}` })),
    }],
  } as unknown as WikiExamSyllabus
}

/** A random syllabus: several weighted topics, some aliased links, and some
 *  concepts linked from more than one topic (scheduled once). */
function randomSyllabus(r: Rand): WikiExamSyllabus {
  const topicCount = int(r, 1, 5)
  const total = int(r, 1, 120)
  const topics: Array<{ name: string; weight?: string; concepts: Array<{ name: string; target: string }> }> = []
  for (let t = 0; t < topicCount; t++) {
    const lo = int(r, 1, 30)
    topics.push({ name: `Topic ${t + 1}`, weight: r() < 0.85 ? `${lo}-${lo + int(r, 0, 10)}%` : undefined, concepts: [] })
  }
  for (let i = 0; i < total; i++) {
    const page = `Concept ${i + 1}`
    const name = r() < 0.15 ? `Alias ${i + 1}` : page
    pick(r, topics).concepts.push({ name, target: page })
    if (r() < 0.08) pick(r, topics).concepts.push({ name, target: page })
  }
  return {
    examId: 'FM-2', examLabel: 'Exam FM', examTopic: 'Financial Mathematics', resources: [],
    topics: topics.filter(t => t.concepts.length > 0),
  } as unknown as WikiExamSyllabus
}

/** One entry per concept page, as the plan dedupes them, with the slug its
 *  mastery is stored under. */
function conceptsOf(syllabus: WikiExamSyllabus): Array<{ name: string; target?: string | null; slug: string }> {
  const seen = new Map<string, { name: string; target?: string | null; slug: string }>()
  for (const t of syllabus.topics) {
    for (const c of t.concepts) {
      const slug = (c.target?.split('/').pop()?.replace(/\.md$/i, '').trim() || c.name)
      const key = slug.toLowerCase()
      if (!seen.has(key)) seen.set(key, { name: c.name, target: c.target, slug })
    }
  }
  return [...seen.values()]
}

/** A random mastery snapshot: each concept untouched, or at some level with a
 *  last correct answer some hours or days ago (some already decayed). */
function randomRecords(r: Rand, syllabus: WikiExamSyllabus, now: Date): ConceptMasteryRecord[] {
  const out: ConceptMasteryRecord[] = []
  const profile = r()
  for (const c of conceptsOf(syllabus)) {
    if (r() < profile) continue
    const state = pick(r, ['level1', 'level2', 'level3', 'forgotten', 'new'] as const)
    const hoursAgo = int(r, 0, 24 * 40)
    const at = new Date(now.getTime() - hoursAgo * 3600_000)
    out.push({
      ...emptyRecord('u1', EXAM, c.slug),
      state,
      correct_count: { new: 0, level1: 1, level2: 2, level3: 3, forgotten: 1 }[state],
      last_correct_at: state === 'new' ? null : at.toISOString(),
      last_attempted_at: state === 'new' ? null : at.toISOString(),
    })
  }
  return out
}

// ── The invariants ────────────────────────────────────────────────────────────

interface PlanInput {
  syllabus: WikiExamSyllabus
  masteryRecords: ConceptMasteryRecord[]
  config: StudyPlanConfig
  examDate: string | null
}

const RANK: Record<MasteryState, number> = { new: 0, forgotten: 0, level1: 1, level2: 2, level3: 3 }

/** The local day a timestamp falls on, as an offset from `today`. */
const dayOffset = (today: string, iso: string) => daysBetween(today, localDayKey(new Date(iso)))
/** The local start of a day. */
const startOf = (day: string) => {
  const [y, m, d] = day.split('-').map(Number)
  return new Date(y!, m! - 1, d!, 0, 0, 0)
}
/** The local end of a day. */
const endOf = (day: string) => {
  const [y, m, d] = day.split('-').map(Number)
  return new Date(y!, m! - 1, d!, 23, 59, 59)
}

/**
 * Everything wrong with `plan` as a plan for `input` at the current clock. An
 * empty list is a valid plan. Written from the plan's specification
 * (docs/study-plan-generation.md and the mastery ladder), not from the
 * scheduler's code, so the two can't agree on a mistake.
 */
function planViolations(plan: StudyPlan, input: PlanInput): string[] {
  const v: string[] = []
  const today = todayISO()
  const now = new Date()
  const lookup = buildMasteryLookup(input.masteryRecords.filter(r => r.exam_id === EXAM))
  const concepts = conceptsOf(input.syllabus)
  const isVacation = vacationTester(input.config)
  const ready = plan.effectiveReadyDate
  const reviewMode = plan.status === 'review_mode'
  const runsPast = plan.assignments.some(a => a.scheduledDate >= ready)

  // Whether the vacation left any day to study before the ready date (if not,
  // the plan sets it aside).
  let anyStudyDay = false
  for (let d = today; d < ready; d = addDays(d, 1)) if (!isVacation(d)) { anyStudyDay = true; break }
  const vacationHonoured = reviewMode || anyStudyDay

  // Plan-level facts.
  if (plan.examId !== EXAM) v.push(`examId ${plan.examId}`)
  if (plan.planVersion !== PLAN_CACHE_VERSION) v.push('planVersion not current')
  if (plan.generatedDate !== today) v.push('generatedDate is not today')
  if (!reviewMode && ready <= today) v.push(`effective ready date ${ready} is not after today`)
  if (plan.daysRemaining !== Math.max(0, daysBetween(today, ready)) && !(plan.daysRemaining === 1 && daysBetween(today, ready) <= 1)) {
    v.push(`daysRemaining ${plan.daysRemaining} for ready date ${ready}`)
  }
  if (plan.dayNumber < 1 || plan.dayNumber > Math.max(1, plan.totalDays)) v.push(`dayNumber ${plan.dayNumber} of ${plan.totalDays}`)
  if (!reviewMode && plan.conceptsPerDay < 1) v.push('conceptsPerDay < 1')
  if (new Set(plan.todaysConcepts).size !== plan.todaysConcepts.length) v.push('todaysConcepts has duplicates')
  if (isVacation(today) && vacationHonoured && plan.todaysConcepts.length > 0) v.push('asks for work on a vacation day')
  if (plan.targetPassedFallback !== (plan.status === 'target_passed')) v.push('targetPassedFallback disagrees with status')
  // Honesty: a plan that books past its ready date says so.
  if (runsPast && !reviewMode && plan.status !== 'behind' && plan.status !== 'target_passed') {
    v.push(`books on/after the ready date ${ready} but says ${plan.status}`)
  }

  // Concepts and their states now.
  const stateOf = new Map<string, MasteryState>()
  const recOf = new Map<string, ConceptMasteryRecord | undefined>()
  for (const c of concepts) {
    const r = lookupConceptRecord(lookup, c)
    recOf.set(c.name, r)
    stateOf.set(c.name, r ? decayIfStale(r, now).state : 'new')
  }
  const allMastered = concepts.every(c => stateOf.get(c.name) === 'level3')
  if (allMastered !== reviewMode) v.push(`review_mode is ${reviewMode} with every concept mastered ${allMastered}`)

  const known = new Set(concepts.map(c => c.name))
  const byConcept = new Map<string, Array<{ day: number; date: string; from: MasteryState }>>()
  const introsByDay = new Map<string, number>()
  const perDay = new Set<string>()
  for (const a of plan.assignments) {
    if (!known.has(a.conceptName)) { v.push(`assignment for unknown concept ${a.conceptName}`); continue }
    if (a.scheduledDate < today) v.push(`${a.conceptName} booked in the past (${a.scheduledDate})`)
    if (vacationHonoured && isVacation(a.scheduledDate)) v.push(`${a.conceptName} booked on vacation day ${a.scheduledDate}`)
    const key = `${a.conceptName}|${a.scheduledDate}`
    if (perDay.has(key)) v.push(`${a.conceptName} booked twice on ${a.scheduledDate}`)
    perDay.add(key)
    if (a.initialState === 'new' || a.initialState === 'forgotten') {
      introsByDay.set(a.scheduledDate, (introsByDay.get(a.scheduledDate) ?? 0) + 1)
    }
    const list = byConcept.get(a.conceptName) ?? []
    list.push({ day: daysBetween(today, a.scheduledDate), date: a.scheduledDate, from: a.initialState })
    byConcept.set(a.conceptName, list)
  }
  for (const [day, n] of introsByDay) if (n > MAX_NEW_PER_DAY) v.push(`${n} introductions on ${day}`)

  // An even pace: the k-th of N introductions is on study day ⌊k · slots / N⌋
  // or later (later only when a day is full), where the slots are every study
  // day before the ready date but the last three. A short list on a long
  // runway is spread out, not finished in the first weeks.
  if (!reviewMode) {
    const studyDays: number[] = []
    const runway = Math.max(1, daysBetween(today, ready))
    for (let d = 0; d < runway; d++) if (!vacationHonoured || !isVacation(addDays(today, d))) studyDays.push(d)
    if (studyDays.length === 0) for (let d = 0; d < runway; d++) studyDays.push(d)
    const slots = Math.max(1, studyDays.length - 3)
    const intros = plan.assignments
      .filter(a => a.initialState === 'new' || a.initialState === 'forgotten')
      .map(a => daysBetween(today, a.scheduledDate))
      .sort((x, y) => x - y)
    intros.forEach((day, k) => {
      const due = studyDays[Math.floor((k * slots) / intros.length)]!
      if (day < due) v.push(`introduction ${k + 1} of ${intros.length} on day ${day}, ahead of the even pace (day ${due})`)
    })
  }

  // Today's list is today's bookings (or, in review mode, the urgent and stale).
  if (!reviewMode) {
    const booked = new Set(plan.assignments.filter(a => a.scheduledDate === today).map(a => a.conceptName))
    for (const n of plan.todaysConcepts) if (!booked.has(n)) v.push(`today lists ${n}, which isn't booked today`)
    if (plan.todaysConcepts.length !== booked.size) v.push(`today lists ${plan.todaysConcepts.length} of ${booked.size} booked`)
  }

  for (const c of concepts) {
    const state = stateOf.get(c.name)!
    const rec = recOf.get(c.name)
    const sessions = (byConcept.get(c.name) ?? []).sort((a, b) => a.day - b.day)
    const expected: MasteryState[] =
      state === 'new' || state === 'forgotten' ? [state, 'level1', 'level2']
        : state === 'level1' ? ['level1', 'level2']
          : state === 'level2' ? ['level2']
            : []
    if (state === 'level3') {
      // At most one refresher, and only for a concept that would decay before
      // the ready date; it lands before that decay.
      if (sessions.length > 1) v.push(`${c.name} (Level 3) booked ${sessions.length} times`)
      if (sessions.length === 1) {
        const s = sessions[0]!
        if (s.from !== 'level3') v.push(`${c.name} (Level 3) booked as ${s.from}`)
        const decayDay = dayOffset(today, rec!.last_correct_at!) + DECAY_DAYS_LEVEL3
        if (decayDay >= daysBetween(today, ready)) v.push(`${c.name} refreshed though it holds past the ready date`)
        if (s.day >= decayDay && !(isVacation(s.date) || plan.status === 'behind')) {
          // Only a window entirely off could push it to the decay day.
          let allOff = true
          for (let d = Math.max(0, decayDay - 7); d < decayDay; d++) if (!isVacation(addDays(today, d))) allOff = false
          if (!allOff) v.push(`${c.name}'s refresher on day ${s.day} is not before its decay on day ${decayDay}`)
        }
      }
      continue
    }

    const got = sessions.map(s => s.from)
    if (got.join() !== expected.join()) {
      v.push(`${c.name} (${state}) booked as [${got.join(', ')}], expected [${expected.join(', ')}]`)
      continue
    }
    for (let i = 1; i < sessions.length; i++) {
      if (sessions[i]!.day <= sessions[i - 1]!.day) v.push(`${c.name}'s stages are not on increasing days`)
    }

    // The ladder's gaps: a level is earned no sooner than the day after the
    // last one, and Level 3 needs two days after Level 2.
    const lastCorrect = rec?.last_correct_at ? dayOffset(today, rec.last_correct_at) : null
    const minGap = (from: MasteryState) => (from === 'level2' ? 2 : 1)
    sessions.forEach((s, i) => {
      if (RANK[s.from] === 0) return
      const prevDay = i > 0 ? sessions[i - 1]!.day : lastCorrect
      if (prevDay === null) return
      if (s.day < prevDay + minGap(s.from)) {
        v.push(`${c.name}: ${s.from}→ on day ${s.day}, only ${s.day - prevDay} day(s) after it was earned`)
      }
    })

    // Decay: a review lands while the level it builds on still holds. For a
    // level already earned, that is the record decayed to the day's start;
    // for a level the plan has it earn on day D, the level holds through
    // D + window - 1. Exempt only what the plan admits (behind) or a window
    // that is off entirely.
    const checkHolds = (s: { day: number; date: string; from: MasteryState }, earnedOn: number | null) => {
      if (plan.status === 'behind' || RANK[s.from] === 0) return
      let holds: boolean
      let windowStart: number
      let windowEnd: number
      if (earnedOn === null) {
        // A learner may sit a day's session at any hour, so a level holds on
        // a day only if it lasts to the day's end. Today it holds if it holds
        // now: there is no earlier day to put it on.
        const holdsOn = (d: number) => d === 0 || decayIfStale(rec!, endOf(addDays(today, d))).state === s.from
        holds = holdsOn(s.day)
        windowStart = 0
        windowEnd = -1
        for (let d = 0; d < s.day && holdsOn(d); d++) windowEnd = d
      } else {
        const window = s.from === 'level1' ? DECAY_DAYS_LEVEL1 : DECAY_DAYS_LEVEL2
        holds = s.day <= earnedOn + window - 1
        windowStart = earnedOn + minGap(s.from)
        windowEnd = earnedOn + window - 1
      }
      if (holds) return
      for (let d = windowStart; d <= windowEnd; d++) if (!isVacation(addDays(today, d))) {
        v.push(`${c.name}: ${s.from}→ on day ${s.day}, after the level decays`)
        return
      }
    }
    sessions.forEach((s, i) => {
      // The first session of an already-earned level reads the record; later
      // ones read the day the plan earns the level before.
      if (i === 0) checkHolds(s, null)
      else checkHolds(s, sessions[i - 1]!.day)
    })
  }
  return v
}

/** Generate and check, also asserting the generator is a pure function of its
 *  input and the clock. */
function generateChecked(input: PlanInput, label: string): StudyPlan {
  const plan = generateStudyPlan({ examId: EXAM, ...input })
  const again = generateStudyPlan({ examId: EXAM, ...input })
  expect(again, `${label}: not deterministic`).toEqual(plan)
  const problems = planViolations(plan, input)
  expect(problems, `${label}\n${JSON.stringify({ status: plan.status, ready: plan.effectiveReadyDate })}`).toEqual([])
  return plan
}

// ── 1. Invariants over random inputs ──────────────────────────────────────────

describe('study plan invariants — random syllabi, mastery, runways and vacations', () => {
  const START_DAYS = ['2026-01-15', '2026-03-07', '2026-03-08', '2026-06-30', '2026-11-01', '2026-12-31']
  const CASES = 400

  for (let seed = 1; seed <= CASES; seed++) {
    it(`case ${seed}`, () => {
      const r = mulberry32(seed)
      vi.useFakeTimers()
      setLocalTime(pick(r, START_DAYS), int(r, 0, 23), int(r, 0, 59))
      const today = todayISO()
      const syllabus = randomSyllabus(r)
      const masteryRecords = randomRecords(r, syllabus, new Date())
      const readyKind = r()
      const targetReadyDate = readyKind < 0.1 ? null
        : readyKind < 0.2 ? addDays(today, -int(r, 0, 20))       // passed
          : addDays(today, int(r, 1, 240))
      const examDate = r() < 0.2 ? null : addDays(targetReadyDate ?? today, int(r, -10, 30))
      const restWeekdays = r() < 0.3 ? [...new Set(Array.from({ length: int(r, 1, 3) }, () => int(r, 0, 6)))] : undefined
      const vacationDays = r() < 0.3
        ? (() => { const s = int(r, 0, 20); return Array.from({ length: int(r, 1, 12) }, (_, i) => addDays(today, s + i)) })()
        : undefined
      const config: StudyPlanConfig = {
        targetReadyDate,
        targetStrengthLevel: r() < 0.5 ? 'strong_all' : 'strong_key',
        planStartDate: r() < 0.8 ? addDays(today, -int(r, 0, 60)) : null,
        restWeekdays,
        vacationDays,
      }
      generateChecked({ syllabus, masteryRecords, config, examDate }, `seed ${seed}`)
    })
  }
})

describe('study plan invariants — edges', () => {
  it('a one-day runway still books every concept, and admits it is behind', () => {
    vi.useFakeTimers()
    setLocalTime('2026-05-04')
    const today = todayISO()
    const input = {
      syllabus: flatSyllabus(4), masteryRecords: [], examDate: null,
      config: { targetReadyDate: addDays(today, 1), targetStrengthLevel: 'strong_all' as const, planStartDate: today },
    }
    const plan = generateChecked(input, 'one day')
    expect(plan.status).toBe('behind')
    expect(new Set(plan.assignments.map(a => a.conceptName)).size).toBe(4)
  })

  it('with no ready date and no exam date, plans 30 days out', () => {
    vi.useFakeTimers()
    setLocalTime('2026-05-04')
    const plan = generateChecked({
      syllabus: flatSyllabus(6), masteryRecords: [], examDate: null,
      config: { targetReadyDate: null, targetStrengthLevel: 'strong_all', planStartDate: null },
    }, 'no dates')
    expect(plan.effectiveReadyDate).toBe(addDays(todayISO(), 30))
    expect(plan.status).toBe('on_track')
  })

  it('an empty syllabus is review mode with nothing to do, not a crash', () => {
    vi.useFakeTimers()
    setLocalTime('2026-05-04')
    const plan = generateStudyPlan({
      examId: EXAM, syllabus: flatSyllabus(0), masteryRecords: [], examDate: null,
      config: { targetReadyDate: null, targetStrengthLevel: 'strong_all', planStartDate: null },
    })
    expect(plan.status).toBe('review_mode')
    expect(plan.assignments).toEqual([])
    expect(plan.todaysConcepts).toEqual([])
  })

  it('ignores another exam\'s mastery records', () => {
    vi.useFakeTimers()
    setLocalTime('2026-05-04')
    const today = todayISO()
    const other = conceptsOf(flatSyllabus(5)).map(c => ({
      ...emptyRecord('u1', 'P', c.slug), state: 'level3' as const, correct_count: 3, last_correct_at: new Date().toISOString(),
    }))
    const plan = generateChecked({
      syllabus: flatSyllabus(5), masteryRecords: other, examDate: null,
      config: { targetReadyDate: addDays(today, 40), targetStrengthLevel: 'strong_all', planStartDate: today },
    }, 'other exam')
    expect(plan.status).toBe('on_track')
    expect(plan.assignments).toHaveLength(15)
  })

  for (const tz of ['America/Los_Angeles', 'Pacific/Auckland', 'UTC']) {
    it(`holds across a daylight-saving change in ${tz}`, () => {
      const realTz = process.env.TZ
      process.env.TZ = tz
      try {
        vi.useFakeTimers()
        // The US springs forward on 2026-03-08, New Zealand falls back on 2026-04-05.
        for (const start of ['2026-03-06', '2026-04-03', '2026-10-30']) {
          setLocalTime(start, 23, 30)
          const today = todayISO()
          const r = mulberry32(7)
          const syllabus = flatSyllabus(25)
          generateChecked({
            syllabus, masteryRecords: randomRecords(r, syllabus, new Date()), examDate: null,
            config: { targetReadyDate: addDays(today, 21), targetStrengthLevel: 'strong_all', planStartDate: today },
          }, `${tz} ${start}`)
        }
      } finally {
        process.env.TZ = realTz
      }
    })
  }
})

// ── 2. A simulated learner ────────────────────────────────────────────────────

interface Learner {
  /** Chance of answering a session's question correctly. */
  accuracy: number
  /** Miss the first question on every concept, whatever the accuracy. */
  missFirst?: boolean
  /** Chance of skipping a study day altogether. */
  skipDay: number
  /** Days (offsets from the start) the learner does nothing at all. */
  away?: (day: number) => boolean
  /** Whether a vacation day is studied anyway. */
  studyOnVacation?: boolean
}

interface Simulation {
  records: Map<string, ConceptMasteryRecord>
  plans: StudyPlan[]
  /** Sessions the plan asked for that the mastery ladder refused to advance. */
  refused: string[]
  readyDate: string
}

/**
 * Run the plan as Today would: each morning the plan is generated from the
 * learner's records at that moment, and the learner answers one question for
 * each concept on today's list, through `applyAnswer`. Every plan is checked
 * against the invariants on the way.
 */
function simulate(opts: {
  syllabus: WikiExamSyllabus
  start: string
  readyInDays: number
  examInDays?: number
  strategy?: StudyPlanConfig['targetStrengthLevel']
  vacation?: Pick<StudyPlanConfig, 'restWeekdays' | 'vacationDays'>
  learner: Learner
  seed?: number
  hour?: number
  /** Mastery the learner starts with. */
  initial?: ConceptMasteryRecord[]
}): Simulation {
  const r = mulberry32(opts.seed ?? 1)
  vi.useFakeTimers()
  const readyDate = addDays(opts.start, opts.readyInDays)
  const config: StudyPlanConfig = {
    targetReadyDate: readyDate,
    targetStrengthLevel: opts.strategy ?? 'strong_all',
    planStartDate: opts.start,
    ...opts.vacation,
  }
  const examDate = addDays(opts.start, opts.examInDays ?? opts.readyInDays + 7)
  const slugOf = new Map(conceptsOf(opts.syllabus).map(c => [c.name, c.slug]))
  const records = new Map<string, ConceptMasteryRecord>(
    (opts.initial ?? []).map(rec => [rec.concept_slug.toLowerCase(), rec]),
  )
  const plans: StudyPlan[] = []
  const refused: string[] = []
  const isVacation = vacationTester(config)

  for (let day = 0; day < opts.readyInDays; day++) {
    const date = addDays(opts.start, day)
    setLocalTime(date, opts.hour ?? 9)
    if (opts.learner.away?.(day)) continue
    const input = { syllabus: opts.syllabus, masteryRecords: [...records.values()], config, examDate }
    const plan = generateChecked(input, `day ${day} (${date})`)
    plans.push(plan)
    if (isVacation(date) && !opts.learner.studyOnVacation) continue
    if (r() < opts.learner.skipDay) continue
    // Answer each of today's concepts, a minute apart.
    plan.todaysConcepts.forEach((name, i) => {
      const slug = slugOf.get(name)!
      const before = records.get(slug.toLowerCase()) ?? emptyRecord('u1', EXAM, slug)
      const at = new Date(Date.now() + i * 60_000)
      const decayedBefore = decayIfStale(before, at).state
      const correct = !(opts.learner.missFirst && before.last_attempted_at === null) && r() < opts.learner.accuracy
      const after = applyAnswer(before, { isCorrect: correct, isHard: false, at })
      records.set(slug.toLowerCase(), after)
      if (correct && decayedBefore !== 'level3' && RANK[after.state] <= RANK[decayedBefore]) {
        refused.push(`${date}: ${name} stayed ${decayedBefore}`)
      }
    })
  }
  return { records, plans, refused, readyDate }
}

/** Each concept's level on the morning of the ready date. */
function levelsOnReadyDate(sim: Simulation, syllabus: WikiExamSyllabus): Map<string, MasteryState> {
  const at = startOf(sim.readyDate)
  return new Map(conceptsOf(syllabus).map(c => {
    const rec = sim.records.get(c.slug.toLowerCase())
    return [c.name, rec ? decayIfStale(rec, at).state : 'new']
  }))
}

function expectAllMastered(sim: Simulation, syllabus: WikiExamSyllabus) {
  const short = [...levelsOnReadyDate(sim, syllabus)].filter(([, s]) => s !== 'level3')
  expect(short, `not at Level 3 on ${sim.readyDate}`).toEqual([])
}

const PERFECT: Learner = { accuracy: 1, skipDay: 0 }

describe('study plan — a learner who does every day\'s plan is ready on the ready date', () => {
  const runways: Array<[concepts: number, days: number]> = [
    [1, 5], [3, 10], [10, 14], [10, 93], [25, 30], [40, 30], [60, 45], [72, 81], [100, 60], [150, 90],
  ]
  for (const [concepts, days] of runways) {
    it(`${concepts} concepts in ${days} days`, () => {
      const syllabus = flatSyllabus(concepts)
      const sim = simulate({ syllabus, start: '2026-02-02', readyInDays: days, learner: PERFECT })
      expect(sim.plans[0]!.status).toBe('on_track')
      expect(sim.refused).toEqual([])
      expectAllMastered(sim, syllabus)
      // The plan never asked for more introductions in a day than its cap.
      for (const p of sim.plans) {
        const intros = p.assignments.filter(a => a.scheduledDate === p.generatedDate && (a.initialState === 'new' || a.initialState === 'forgotten'))
        expect(intros.length).toBeLessThanOrEqual(MAX_NEW_PER_DAY)
      }
      // A long runway simulates every day's plan: seconds on a slow runner, past the 5 s default.
    }, 60_000)
  }

  it('by the heaviest topics first, the heaviest topic is introduced first', () => {
    const syllabus = {
      examId: 'FM-2', examLabel: 'Exam FM', examTopic: 'x', resources: [],
      topics: [
        { name: 'Light', weight: '5-10%', concepts: Array.from({ length: 10 }, (_, i) => ({ name: `L${i}`, target: `L${i}` })) },
        { name: 'Heavy', weight: '40-50%', concepts: Array.from({ length: 10 }, (_, i) => ({ name: `H${i}`, target: `H${i}` })) },
      ],
    } as unknown as WikiExamSyllabus
    const sim = simulate({ syllabus, start: '2026-02-02', readyInDays: 40, strategy: 'strong_key', learner: PERFECT })
    expect(sim.refused).toEqual([])
    expectAllMastered(sim, syllabus)
    const firstDay = (prefix: string) => Math.min(...sim.plans.flatMap(p =>
      p.todaysConcepts.filter(n => n.startsWith(prefix)).map(() => daysBetween('2026-02-02', p.generatedDate))))
    expect(firstDay('H')).toBeLessThan(firstDay('L'))
  })

  it('with a weekday off every week and a week of vacation, still ready, and nothing asked on a day off', () => {
    const start = '2026-02-02'
    const vacationDays = Array.from({ length: 7 }, (_, i) => addDays(start, 20 + i))
    const syllabus = flatSyllabus(40)
    const sim = simulate({ syllabus, start, readyInDays: 70, vacation: { restWeekdays: [0, 6], vacationDays }, learner: PERFECT })
    expect(sim.refused).toEqual([])
    expectAllMastered(sim, syllabus)
    const isOff = vacationTester({ restWeekdays: [0, 6], vacationDays })
    for (const p of sim.plans) if (isOff(p.generatedDate)) expect(p.todaysConcepts).toEqual([])
  })

  it('studying late in the evening west of Greenwich keeps the same days', () => {
    const realTz = process.env.TZ
    process.env.TZ = 'America/Los_Angeles'
    try {
      const syllabus = flatSyllabus(30)
      const sim = simulate({ syllabus, start: '2026-03-01', readyInDays: 35, learner: PERFECT, hour: 22 })
      expect(sim.refused).toEqual([])
      expectAllMastered(sim, syllabus)
    } finally {
      process.env.TZ = realTz
    }
  })

  it('starting with concepts part learned and some mastered, still ready and the mastered ones kept', () => {
    const start = '2026-02-02'
    const syllabus = flatSyllabus(30)
    // The first ten mastered 20 days ago (they decay before the ready date and
    // need a refresher), the next ten at Level 1 since yesterday.
    const initial = conceptsOf(syllabus).slice(0, 20).map((c, i) => {
      const at = new Date(startOf(addDays(start, i < 10 ? -20 : -1)).getTime() + 10 * 3600_000).toISOString()
      return {
        ...emptyRecord('u1', EXAM, c.slug), state: (i < 10 ? 'level3' : 'level1') as MasteryState,
        correct_count: i < 10 ? 3 : 1, last_correct_at: at, last_attempted_at: at,
      }
    })
    const sim = simulate({ syllabus, start, readyInDays: 45, learner: PERFECT, initial })
    expect(sim.plans[0]!.assignments.filter(a => a.initialState === 'level3')).toHaveLength(10)
    expect(sim.refused).toEqual([])
    expectAllMastered(sim, syllabus)
  })
})

describe('study plan — imperfect learners always get a valid plan', () => {
  const learners: Array<[string, Learner]> = [
    ['misses a third of the answers', { accuracy: 0.67, skipDay: 0 }],
    ['skips a quarter of the days', { accuracy: 0.9, skipDay: 0.25 }],
    ['gets almost nothing right', { accuracy: 0.1, skipDay: 0.1 }],
    ['takes a two-week break mid-plan', { accuracy: 0.95, skipDay: 0, away: d => d >= 20 && d < 34 }],
    ['studies through every vacation day', { accuracy: 1, skipDay: 0, studyOnVacation: true }],
  ]
  for (const [label, learner] of learners) {
    for (const seed of [1, 2, 3]) {
      it(`a learner who ${label} (seed ${seed})`, () => {
        const syllabus = randomSyllabus(mulberry32(100 + seed))
        // simulate() checks every day's plan against the invariants.
        const sim = simulate({
          syllabus, start: '2026-04-06', readyInDays: 60, learner, seed,
          vacation: { restWeekdays: [0], vacationDays: [addDays('2026-04-06', 10), addDays('2026-04-06', 11)] },
        })
        expect(sim.plans.length).toBeGreaterThan(0)
        // Mistakes or missed days never make the plan book an advance the
        // ladder refuses: what isn't learned is booked again, not skipped ahead.
        if (learner.accuracy === 1) expect(sim.refused).toEqual([])
        // A 60-day simulation checked day by day: about a second alone, past
        // vitest's 5 s default on a CI runner busy with the rest of the suite.
      }, 20_000)
    }
  }

  it('a learner who skips some days still finishes when the runway has slack', () => {
    const syllabus = flatSyllabus(20)
    const sim = simulate({ syllabus, start: '2026-04-06', readyInDays: 80, learner: { accuracy: 1, skipDay: 0.2 }, seed: 9 })
    expectAllMastered(sim, syllabus)
  })

  it('a learner who misses each concept the first time is booked it again, and is still ready', () => {
    const syllabus = flatSyllabus(15)
    const sim = simulate({ syllabus, start: '2026-04-06', readyInDays: 60, learner: { accuracy: 1, skipDay: 0, missFirst: true } })
    expect(sim.refused).toEqual([])
    expectAllMastered(sim, syllabus)
  })

  it('a concept missed today is on the plan again on the next study day', () => {
    const syllabus = flatSyllabus(8)
    const sim = simulate({ syllabus, start: '2026-04-06', readyInDays: 40, learner: { accuracy: 1, skipDay: 0, missFirst: true } })
    // Each concept's first appearance is a miss; it must come back the next day.
    const firstSeen = new Map<string, number>()
    sim.plans.forEach((p, day) => p.todaysConcepts.forEach(n => { if (!firstSeen.has(n)) firstSeen.set(n, day) }))
    for (const [name, day] of firstSeen) expect(sim.plans[day + 1]!.todaysConcepts, name).toContain(name)
  })
})

// ── The vault's own syllabi ───────────────────────────────────────────────────

describe('study plan — every exam page in the vault', () => {
  const root = join(__dirname, '../../..')
  const files = readdirSync(root).filter(f => isSyllabusPage(f))

  function syllabusOf(file: string): WikiExamSyllabus {
    const md = readFileSync(join(root, file), 'utf8')
    const meta = parseExamMetadata(md)
    return parseExamSyllabus(md, meta?.examId ?? '', meta?.examLabel ?? '', meta?.examTopic ?? '', file)
  }

  it('has exam pages to plan', () => {
    expect(files.length).toBeGreaterThan(50)
  })

  it.each(files)('%s plans validly from scratch and part way through', file => {
    const syllabus = syllabusOf(file)
    vi.useFakeTimers()
    setLocalTime('2026-06-01', 8)
    const today = todayISO()
    for (const days of [7, 45, 120]) {
      for (const strategy of ['strong_all', 'strong_key', 'strong_path'] as const) {
        const config: StudyPlanConfig = { targetReadyDate: addDays(today, days), targetStrengthLevel: strategy, planStartDate: today, restWeekdays: [0] }
        generateChecked({ syllabus, masteryRecords: [], config, examDate: addDays(today, days + 5) }, `${file} ${days}d ${strategy}`)
        const r = mulberry32(days)
        generateChecked({ syllabus, masteryRecords: randomRecords(r, syllabus, new Date()), config, examDate: null }, `${file} ${days}d ${strategy} part way`)
      }
    }
  })

  for (const [file, days] of [['Exam P-1 (SOA).md', 90], ['Exam FM-2 (SOA).md', 90], ['Exam 5 (CAS).md', 120], ['Exam MAS-I (CAS).md', 120]] as const) {
    it(`a learner doing every day of ${file}'s ${days}-day plan is ready`, () => {
      const syllabus = syllabusOf(file)
      expect(syllabus.topics.length).toBeGreaterThan(0)
      const sim = simulate({ syllabus, start: '2026-06-01', readyInDays: days, strategy: 'strong_key', learner: PERFECT })
      expect(sim.plans[0]!.status).toBe('on_track')
      expect(sim.refused).toEqual([])
      expectAllMastered(sim, syllabus)
    }, 60_000)
  }
})

// ── 3. The cache rule ─────────────────────────────────────────────────────────

describe('cachedPlanFits', () => {
  const today = todayISO()
  const config: StudyPlanConfig = {
    targetReadyDate: addDays(today, 30), targetStrengthLevel: 'strong_all', planStartDate: today,
    restWeekdays: [0], vacationDays: [addDays(today, 5)],
  }
  const plan = generateStudyPlan({ examId: EXAM, syllabus: flatSyllabus(5), masteryRecords: [], config, examDate: addDays(today, 40) })
  const want = { today, config, examDate: addDays(today, 40) }

  it('takes a plan built today from the same settings', () => {
    expect(cachedPlanFits(plan, want)).toBe(true)
    // The same vacation in another order is the same vacation.
    expect(cachedPlanFits(plan, { ...want, config: { ...config, restWeekdays: [0], vacationDays: [...config.vacationDays!] } })).toBe(true)
  })

  it('refuses nothing, and a plan with no config', () => {
    expect(cachedPlanFits(null, want)).toBe(false)
    expect(cachedPlanFits(undefined, want)).toBe(false)
    expect(cachedPlanFits({ ...plan, config: undefined } as unknown as StudyPlan, want)).toBe(false)
  })

  it('refuses a plan built by older logic', () => {
    expect(cachedPlanFits({ ...plan, planVersion: PLAN_CACHE_VERSION - 1 }, want)).toBe(false)
    expect(cachedPlanFits({ ...plan, planVersion: undefined }, want)).toBe(false)
  })

  it('refuses yesterday\'s plan', () => {
    expect(cachedPlanFits({ ...plan, generatedDate: addDays(today, -1) }, want)).toBe(false)
  })

  it('refuses a plan for another ready date, strategy or vacation', () => {
    expect(cachedPlanFits(plan, { ...want, config: { ...config, targetReadyDate: addDays(today, 31) } })).toBe(false)
    expect(cachedPlanFits(plan, { ...want, config: { ...config, targetStrengthLevel: 'strong_key' } })).toBe(false)
    expect(cachedPlanFits(plan, { ...want, config: { ...config, restWeekdays: [0, 6] } })).toBe(false)
    expect(cachedPlanFits(plan, { ...want, config: { ...config, vacationDays: [] } })).toBe(false)
  })

  it('refuses a plan for another exam date, but takes one cached before the date was recorded', () => {
    expect(cachedPlanFits(plan, { ...want, examDate: addDays(today, 41) })).toBe(false)
    expect(cachedPlanFits(plan, { ...want, examDate: null })).toBe(false)
    expect(cachedPlanFits({ ...plan, examDate: undefined }, { ...want, examDate: addDays(today, 41) })).toBe(true)
  })
})
