import { afterEach, describe, expect, it, vi } from 'vitest'
import { readFile } from 'fs/promises'
import syllabi from 'virtual:exam-syllabi'
import paths from 'virtual:learning-paths'
import unaskable from 'virtual:unaskable-concepts'
import { PLAN_BUNDLE, buildPlanEngine } from '../../scripts/plan-bundle.mjs'
import { planForDay as bundled } from '../../../supabase/functions/daily-plan-email/planEngine.js'
import { askableSyllabus } from './bankConcepts'
import { emailConceptLists } from './dailyEmail'
import type { ConceptMasteryRecord, MasteryState } from './mastery'
import { planForDay, wallClock, type PlanForDayInput } from './planForDay'
import { buildPlanData } from './planData'
import { cachedPlanFits, generateStudyPlan, restartPlanLine, type StudyPlanConfig } from './studyPlan'

const DATA = buildPlanData(syllabi.map(s => askableSyllabus(s, unaskable)), paths)

const rec = (concept_slug: string, state: MasteryState, last_correct_at: string): ConceptMasteryRecord => ({
  exam_id: 'CAS-5', concept_slug, state, correct_count: 1, incorrect_streak: 0, hard_correct_count: 0,
  last_correct_at, last_attempted_at: last_correct_at,
} as ConceptMasteryRecord)

const config: StudyPlanConfig = { targetReadyDate: '2027-03-30', targetStrengthLevel: 'strong_all', planStartDate: null }
const input = (over: Partial<PlanForDayInput> = {}): PlanForDayInput => ({
  examId: 'CAS-5', data: DATA['CAS-5'], config, examDate: '2027-04-13', masteryRecords: [], todaysLevelUps: [],
  timeZone: 'America/Toronto', now: new Date('2026-12-25T13:00:00Z'), cached: null, ...over,
})

afterEach(() => { vi.useRealTimers() })

describe('the plan the daily email mails', () => {
  it('is bundled up to date for the edge function: run `npm run plan:bundle` if this fails', async () => {
    expect(await readFile(PLAN_BUNDLE, 'utf8')).toBe(await buildPlanEngine())
  })

  it('is the plan the app opens on, for every exam and strategy', () => {
    const now = new Date('2026-12-25T13:00:00Z')
    vi.useFakeTimers({ now })
    const timeZone = Intl.DateTimeFormat().resolvedOptions().timeZone
    for (const syllabus of syllabi) {
      const key = Object.keys(DATA).find(k => DATA[k].syllabi.some(s => s.examId === syllabus.examId))!
      if (DATA[key].syllabi.length > 1) continue
      const askable = askableSyllabus(syllabus, unaskable)
      const masteryRecords = askable.topics.flatMap(t => t.concepts).slice(0, 12)
        .map((c, i) => ({ ...rec(c.name, (['level1', 'level2', 'level3'] as const)[i % 3], `2026-12-${20 + (i % 5)}T17:00:00Z`), exam_id: key }))
      for (const targetStrengthLevel of ['strong_all', 'strong_key', 'strong_path'] as const) {
        const cfg = restartPlanLine({ ...config, targetStrengthLevel }, '2027-04-13', '2026-12-25')
        const app = generateStudyPlan({
          examId: key, syllabus: askable, masteryRecords, config: cfg, examDate: '2027-04-13', todaysLevelUps: [],
          path: targetStrengthLevel === 'strong_path' ? paths[syllabus.examId] ?? null : null,
        })
        // As the function gets it: over JSON, into the bundled copy.
        const mailed = bundled(JSON.parse(JSON.stringify(input({ examId: key, data: DATA[key], config: cfg, masteryRecords, timeZone })), (k, v) => (k === 'now' ? now : v)))!
        expect(mailed.fresh).toBe(true)
        expect(mailed.plan).toEqual(app)
        expect(cachedPlanFits(mailed.plan, { today: '2026-12-25', config: cfg, examDate: '2027-04-13' })).toBe(true)
      }
    }
    // Every exam three times over: past the default 5 s on a busy machine.
  }, 30_000)

  it('counts what was studied after the cached plan was made', () => {
    const before = [rec('Loss Ratio', 'level1', '2026-12-23T17:00:00Z')]
    const yesterday = planForDay(input({ masteryRecords: before, now: new Date('2026-12-24T14:00:00Z') }))!.plan
    // An afternoon quiz moved it to Level 2, so it isn't due the next morning.
    const after = [rec('Loss Ratio', 'level2', '2026-12-24T20:53:00Z')]
    const today = planForDay(input({ masteryRecords: after, cached: yesterday }))!
    expect(today.fresh).toBe(true)
    const lists = emailConceptLists(today.plan, '2026-12-25')
    expect([...lists.learn, ...lists.review]).toEqual(today.plan.todaysConcepts)
    expect(today.plan.todaysConcepts).not.toContain('Loss Ratio')
  })

  it('reads back a level only the completions kept, as the app does', () => {
    const plan = planForDay(input({
      masteryRecords: [{ ...rec('Severity', 'new', ''), last_correct_at: null }],
      completions: [
        { concept_slug: 'Severity', to_state: 'level1', at: '2026-12-20T17:00:00Z' },
        { concept_slug: 'severity', to_state: 'level2', at: '2026-12-22T17:00:00Z' },
      ],
    }))!.plan
    expect(plan.assignments.filter(a => a.conceptName === 'Severity').map(a => a.initialState)).toEqual(['level2'])
  })

  it("keeps today's plan when the app has already built it", () => {
    const plan = planForDay(input())!.plan
    expect(planForDay(input({ cached: plan }))).toEqual({ plan, fresh: false })
  })

  it("plans the reader's day, not the server's", () => {
    // 02:30 UTC on the 26th is still the 25th in Toronto and already the 26th in Tokyo.
    const now = new Date('2026-12-26T02:30:00Z')
    expect(planForDay(input({ now }))!.plan.generatedDate).toBe('2026-12-25')
    expect(planForDay(input({ now, timeZone: 'Asia/Tokyo' }))!.plan.generatedDate).toBe('2026-12-26')
    expect(wallClock(now, 'Not/AZone').getHours()).toBe(2)
  })

  it("plans the reader's region of Exam 6", () => {
    const names = (examVariant: string) =>
      planForDay(input({ examId: 'CAS-6', data: DATA['CAS-6'], config: { ...config, examVariant } }))!.plan.assignments.map(a => a.conceptName)
    expect(names('US')).not.toEqual(names('CA'))
  })

  it('builds nothing from another version of the planner', () => {
    expect(planForDay(input({ data: { ...DATA['CAS-5'], version: 0 } }))).toBeNull()
  })
})
