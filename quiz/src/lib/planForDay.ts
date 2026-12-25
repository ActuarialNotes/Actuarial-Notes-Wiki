// Today's study plan, built away from the app.
//
// The daily email is sent before the reader opens the app, so the function that
// sends it builds the day's plan itself, with the app's own planner, and caches
// it on the account. Today then finds a plan that fits (`cachedPlanFits`) and
// opens on it, so the email and the app list the same concepts.
//
// `npm run plan:bundle` bundles this file for the edge function
// (supabase/functions/daily-plan-email/planEngine.js), and planForDay.test.ts
// fails when that copy is stale. What the planner reads of the vault is written
// by the build, one file per exam: `study-plan/<exam key>.json`
// (`studyPlanDataPlugin` in vite.config.ts). See docs/daily-plan-email.md.

import { readerExams } from './examFocus'
import { sanitizeMasteryState, type ConceptMasteryRecord } from './mastery'
import { restoreLevels, type CompletionRow } from './masteryRestore'
import { PLAN_CACHE_VERSION, type PlanData } from './planData'
import { localDayKey } from './streak'
import {
  cachedPlanFits,
  generateStudyPlan,
  restartPlanLine,
  type StudyPlan,
  type StudyPlanConfig,
} from './studyPlan'

/**
 * A moment as the reader's wall clock shows it, held in this machine's zone.
 * The planner reads days off dates in the machine's zone, so with every date
 * moved this way it plans the reader's days wherever it runs.
 */
export function wallClock(at: Date, timeZone: string): Date {
  let fmt: Intl.DateTimeFormat
  const options: Intl.DateTimeFormatOptions = {
    year: 'numeric', month: 'numeric', day: 'numeric', hour: 'numeric', minute: 'numeric', second: 'numeric', hourCycle: 'h23',
  }
  try {
    fmt = new Intl.DateTimeFormat('en-US', { ...options, timeZone })
  } catch {
    fmt = new Intl.DateTimeFormat('en-US', { ...options, timeZone: 'UTC' })
  }
  const n = Object.fromEntries(fmt.formatToParts(at).map(p => [p.type, Number(p.value)]))
  return new Date(n.year, n.month - 1, n.day, n.hour % 24, n.minute, n.second)
}

export interface PlanForDayInput {
  examId: string
  data: PlanData
  config: StudyPlanConfig
  examDate: string | null
  masteryRecords: ConceptMasteryRecord[]
  /** Completions of the concepts still New, which may hold a level their row lost. */
  completions?: CompletionRow[]
  /** Concepts already levelled up today on this exam. */
  todaysLevelUps: string[]
  timeZone: string
  now: Date
  /** The plan cached on the account. */
  cached: StudyPlan | null
}

/**
 * The plan Today would open on: the cached one where it still fits, else a new
 * one. Null when the data can't build a plan this app version would keep.
 */
export function planForDay(input: PlanForDayInput): { plan: StudyPlan; fresh: boolean } | null {
  const { examId, data, examDate, timeZone, cached } = input
  if (data.version !== PLAN_CACHE_VERSION) return null
  const now = wallClock(input.now, timeZone)
  const today = localDayKey(now)
  const config = restartPlanLine(input.config, examDate, today)
  if (cachedPlanFits(cached, { today, config, examDate })) return { plan: cached, fresh: false }

  const syllabus = readerExams(data.syllabi, { [examId]: 'in_progress' }, { [examId]: config.examVariant ?? null })[0]
  if (!syllabus) return null
  const local = (iso: string | null) => (iso ? wallClock(new Date(iso), timeZone).toISOString() : iso)
  const records = restoreLevels(
    input.masteryRecords.map(r => ({ ...r, state: sanitizeMasteryState(r.state) })), input.completions ?? [], input.now)
  const plan = generateStudyPlan({
    examId,
    syllabus,
    masteryRecords: records.map(r => ({ ...r, last_correct_at: local(r.last_correct_at) })),
    config,
    examDate,
    todaysLevelUps: input.todaysLevelUps,
    path: config.targetStrengthLevel === 'strong_path' ? data.paths[syllabus.examId] ?? null : null,
    now,
  })
  return { plan, fresh: true }
}
