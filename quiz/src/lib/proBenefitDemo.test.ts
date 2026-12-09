import { describe, expect, it } from 'vitest'
import {
  accuracy, analyticsColumns, cellAt, clock, episodeAt, evaluateFormula, marksLost, nextDay, orderSections,
  historyAccuracy, historyDemo, historyOfKind, historyScore, perDay, planBar, reportState, SHEET, startPlanDemo, suggestedFormula, toggleConcept,
} from './proBenefitDemo'

const POOL = ['A', 'B', 'C', 'D', 'E', 'F', 'G']

describe('the plan demo', () => {
  it('starts on four concepts a day, two ticked, 38% of the syllabus learned', () => {
    const plan = startPlanDemo(POOL, 53)
    expect(plan.today).toEqual(['A', 'B', 'C', 'D'])
    expect(plan.done).toEqual(['A', 'B'])
    expect(planBar(plan).pct).toBe(39)
    expect(planBar(plan).tick).toBeGreaterThanOrEqual(planBar(plan).pct)
  })

  it('fills the bar to the tick when every concept is ticked', () => {
    let plan = startPlanDemo(POOL, 53)
    plan = toggleConcept(toggleConcept(plan, 'C'), 'D')
    expect(planBar(plan).pct).toBe(planBar(plan).tick)
    expect(toggleConcept(plan, 'Z')).toBe(plan)
  })

  it('keeps an unticked concept at the top and spreads a missed day over the days left', () => {
    const plan = startPlanDemo(POOL, 10) // 40 left over 10 days
    const skipped = nextDay({ ...plan, done: [] }, POOL)
    expect(skipped.daysLeft).toBe(9)
    expect(skipped.remaining).toBe(40)
    expect(skipped.today.slice(0, 4)).toEqual(['A', 'B', 'C', 'D'])
    expect(skipped.today).toHaveLength(perDay(40, 9))
    expect(skipped.today.length).toBe(5)
  })

  it('moves on to new concepts after a finished day, and stops the day before the exam', () => {
    let plan = startPlanDemo(POOL, 2)
    plan = nextDay({ ...plan, done: plan.today }, POOL)
    expect(plan.today).toEqual(['E', 'F', 'G', 'A'])
    expect(nextDay(plan, POOL)).toBe(plan)
  })
})

describe('the order demo', () => {
  const sections = [{ name: 'Intro', weight: 10 }, { name: 'Big', weight: 50 }, { name: 'Mid', weight: 30 }, { name: 'Also mid', weight: 30 }]
  it('takes the syllabus as printed, or heaviest first with ties in syllabus order', () => {
    expect(orderSections(sections, 'syllabus').map(s => s.name)).toEqual(['Intro', 'Big', 'Mid', 'Also mid'])
    expect(orderSections(sections, 'heaviest').map(s => s.name)).toEqual(['Big', 'Mid', 'Also mid', 'Intro'])
  })
})

describe('the episode demo', () => {
  it('reads each concept in three parts, in order', () => {
    expect(episodeAt(0, 600, ['X', 'Y'])).toEqual({ concept: 'X', part: 'Definition' })
    expect(episodeAt(250, 600, ['X', 'Y'])).toEqual({ concept: 'X', part: 'The trap' })
    expect(episodeAt(320, 600, ['X', 'Y'])).toEqual({ concept: 'Y', part: 'Definition' })
    expect(episodeAt(600, 600, ['X', 'Y'])).toEqual({ concept: 'Y', part: 'The trap' })
  })
  it('prints a clock', () => {
    expect(clock(252)).toBe('4:12')
    expect(clock(663)).toBe('11:03')
  })
})

describe('the analytics demo', () => {
  it('draws the same columns every time, a column per day over 7 days', () => {
    expect(analyticsColumns(7)).toEqual(analyticsColumns(7))
    expect(analyticsColumns(7)).toHaveLength(7)
    expect(analyticsColumns(30)).toHaveLength(10)
    for (const span of [7, 30, 90] as const) {
      const a = accuracy(analyticsColumns(span))
      expect(a).toBeGreaterThan(40)
      expect(a).toBeLessThan(95)
    }
  })
  it('lists the heaviest sections’ marks lost, more over a longer span', () => {
    const lost = marksLost(['S1', 'S2', 'S3'], 7)
    expect(lost[0]).toEqual({ name: 'S1', marks: 4.5 })
    expect(marksLost(['S1'], 90)[0].marks).toBeGreaterThan(lost[0].marks)
  })
})

describe('the spreadsheet demo', () => {
  const values = (r: number, c: number) => (r && c && SHEET[r][c] ? Number(SHEET[r][c]) : null)

  it('suggests the chain-ladder formula for an empty cell', () => {
    expect(suggestedFormula(2, 3)).toBe('=C3*D2/C2')
    expect(cellAt('d3')).toEqual([2, 3])
    expect(cellAt('E9')).toBeNull()
  })

  it('works out arithmetic, references and ranges', () => {
    const r = evaluateFormula('=C3*D2/C2', values)
    expect(r.ok && r.value).toBeCloseTo((505 * 500) / 480)
    expect(evaluateFormula('=SUM(B2:B4)', values)).toEqual({ ok: true, value: 1295 })
    expect(evaluateFormula('=ROUND(AVERAGE(B2:D2), 1)', values)).toEqual({ ok: true, value: 463.3 })
    expect(evaluateFormula('=-(2+3)*4', values)).toEqual({ ok: true, value: -20 })
  })

  it('refuses a blocked function by name, and names one it doesn’t know', () => {
    expect(evaluateFormula('=FORECAST.LINEAR(1, B2:B4, C2:C4)', values, new Set(['FORECAST.LINEAR']))).toEqual({ ok: false, reason: 'blocked', name: 'FORECAST.LINEAR' })
    expect(evaluateFormula('=VLOOKUP(1, B2:B4, 1)', values)).toEqual({ ok: false, reason: 'unknown', name: 'VLOOKUP' })
  })

  it('fails an empty cell, a broken formula or a division by zero', () => {
    expect(evaluateFormula('=D4*2', values)).toEqual({ ok: false, reason: 'invalid' })
    expect(evaluateFormula('=B2*', values)).toEqual({ ok: false, reason: 'invalid' })
    expect(evaluateFormula('=B2/0', values)).toEqual({ ok: false, reason: 'invalid' })
    expect(evaluateFormula('=B2 $ 3', values)).toEqual({ ok: false, reason: 'invalid' })
  })
})

describe('the report demo', () => {
  it('says where the report stands against its limit', () => {
    expect(reportState(912, 1250)).toBe('under')
    expect(reportState(1250, 1250)).toBe('at')
    expect(reportState(1272, 1250)).toBe('over')
  })
})

describe('the quiz history demo', () => {
  const quizzes = historyDemo(['Trend', 'Credibility'])

  it('names each miss with the exam’s own concepts, in turn', () => {
    expect(quizzes[0].missed).toEqual(['Trend'])
    expect(quizzes[1].missed).toEqual(['Credibility', 'Trend'])
    for (const q of quizzes) expect(q.missed.length).toBe(q.answers.filter(a => !a).length)
  })

  it('filters by kind and scores what is shown', () => {
    expect(historyOfKind(quizzes, 'All')).toHaveLength(4)
    expect(historyOfKind(quizzes, 'Practice Exam').map(q => q.day)).toEqual(['Mon'])
    expect(historyScore(quizzes[0])).toEqual({ label: '9 of 10', pct: 90 })
    expect(historyAccuracy(historyOfKind(quizzes, 'Quiz'))).toBe(75)
    expect(historyAccuracy([])).toBe(0)
  })

  it('falls back to default concepts', () => {
    expect(historyDemo([])[0].missed).toEqual(['Loss Development'])
  })
})
