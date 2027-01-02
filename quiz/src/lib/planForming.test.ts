import { describe, it, expect } from 'vitest'
import {
  buildFormingTimeline,
  buildPlanFormingDays,
  calendarKeyMove,
  formingIndexAt,
  peakDailyLoad,
  planDayKinds,
  planFormingStepMs,
  summarizeFormingDays,
  MAX_FORMING_DAYS,
  MAX_STEP_MS,
  MIN_STEP_MS,
  TOTAL_REVEAL_MS,
} from './planForming'
import { addDays, type ConceptAssignment, type StudyPlan } from './studyPlan'

const TODAY = '2026-03-01'

function assignment(conceptName: string, scheduledDate: string): ConceptAssignment {
  return { conceptName, topicName: 'Ratemaking', scheduledDate, initialState: 'new' }
}

function plan(overrides: Partial<StudyPlan> = {}): StudyPlan {
  return {
    examId: '5',
    generatedDate: TODAY,
    config: { targetReadyDate: addDays(TODAY, 10), targetStrengthLevel: 'strong_all', planStartDate: TODAY },
    todaysConcepts: [],
    assignments: [],
    dayNumber: 1,
    totalDays: 10,
    daysRemaining: 10,
    conceptsPerDay: 2,
    status: 'on_track',
    reviewConcepts: [],
    effectiveReadyDate: addDays(TODAY, 10),
    targetPassedFallback: false,
    ...overrides,
  }
}

describe('buildPlanFormingDays', () => {
  it('runs from today through exam day, one entry per calendar day', () => {
    const days = buildPlanFormingDays({
      plan: plan(),
      examDate: addDays(TODAY, 14),
      today: TODAY,
    })

    expect(days).toHaveLength(15)
    expect(days[0].date).toBe(TODAY)
    expect(days[0].isToday).toBe(true)
    expect(days[14].date).toBe(addDays(TODAY, 14))
    expect(days[14].isExamDay).toBe(true)
    expect(days.filter(d => d.isReadyDay).map(d => d.date)).toEqual([addDays(TODAY, 10)])
  })

  it('marks the date the plan was built to when the configured ready date has passed', () => {
    // A ready date in the past, no exam date: the plan is built a month out.
    const days = buildPlanFormingDays({
      plan: plan({
        config: { targetReadyDate: addDays(TODAY, -40), targetStrengthLevel: 'strong_all', planStartDate: TODAY },
        effectiveReadyDate: addDays(TODAY, 30),
      }),
      examDate: null,
      today: TODAY,
    })

    expect(days).toHaveLength(31)
    expect(days.filter(d => d.isReadyDay).map(d => d.date)).toEqual([addDays(TODAY, 30)])
  })

  it('groups each day\'s concepts and deduplicates repeats on the same day', () => {
    const days = buildPlanFormingDays({
      plan: plan({
        assignments: [
          assignment('Trend Selection', addDays(TODAY, 1)),
          assignment('Loss Development', addDays(TODAY, 1)),
          assignment('Trend Selection', addDays(TODAY, 1)),
          assignment('Credibility', addDays(TODAY, 3)),
        ],
      }),
      examDate: addDays(TODAY, 5),
      today: TODAY,
    })

    expect(days[1].concepts).toEqual(['Trend Selection', 'Loss Development'])
    expect(days[2].concepts).toEqual([])
    expect(days[3].concepts).toEqual(['Credibility'])
  })

  it('prefers the plan\'s own todaysConcepts over raw assignments for today', () => {
    const days = buildPlanFormingDays({
      plan: plan({
        todaysConcepts: ['Already Worked On'],
        assignments: [assignment('Scheduled Elsewhere', TODAY)],
      }),
      examDate: addDays(TODAY, 3),
      today: TODAY,
    })

    expect(days[0].concepts).toEqual(['Already Worked On'])
  })

  it('marks days past the last scheduled concept as buffer', () => {
    const days = buildPlanFormingDays({
      plan: plan({
        assignments: [assignment('Credibility', addDays(TODAY, 2))],
        effectiveReadyDate: addDays(TODAY, 4),
      }),
      examDate: addDays(TODAY, 5),
      today: TODAY,
    })

    expect(days.map(d => d.isBuffer)).toEqual([false, false, false, true, true, true])
  })

  it('ignores assignments left in the past', () => {
    const days = buildPlanFormingDays({
      plan: plan({
        assignments: [assignment('Stale', addDays(TODAY, -3))],
        effectiveReadyDate: addDays(TODAY, 2),
      }),
      examDate: addDays(TODAY, 2),
      today: TODAY,
    })

    expect(days).toHaveLength(3)
    expect(days.every(d => d.concepts.length === 0)).toBe(true)
  })

  it('falls back to the ready date when there is no exam date', () => {
    const days = buildPlanFormingDays({
      plan: plan({ effectiveReadyDate: addDays(TODAY, 6) }),
      examDate: null,
      today: TODAY,
    })

    expect(days).toHaveLength(7)
    expect(days.some(d => d.isExamDay)).toBe(false)
  })

  it('extends past the ready date when assignments run longer', () => {
    const days = buildPlanFormingDays({
      plan: plan({ assignments: [assignment('Late', addDays(TODAY, 20))] }),
      examDate: null,
      today: TODAY,
    })

    expect(days).toHaveLength(21)
  })

  it('caps the strip so a distant exam can\'t build an enormous grid', () => {
    const days = buildPlanFormingDays({
      plan: plan(),
      examDate: addDays(TODAY, 900),
      today: TODAY,
    })

    expect(days).toHaveLength(MAX_FORMING_DAYS)
  })

  it('always returns at least today', () => {
    const days = buildPlanFormingDays({
      plan: plan({ effectiveReadyDate: TODAY }),
      examDate: null,
      today: TODAY,
    })

    expect(days).toHaveLength(1)
    expect(days[0].isToday).toBe(true)
  })
})

describe('planFormingStepMs', () => {
  it('keeps the whole reveal inside its budget for a typical plan', () => {
    expect(planFormingStepMs(90) * 90).toBeLessThanOrEqual(TOTAL_REVEAL_MS + 90)
  })

  it('never flickers on a long plan or crawls on a short one', () => {
    expect(planFormingStepMs(400)).toBe(MIN_STEP_MS)
    expect(planFormingStepMs(5)).toBe(MAX_STEP_MS)
    expect(planFormingStepMs(0)).toBe(0)
  })

  // The sweep shows every day, so the floor is what keeps the shortest beat
  // longer than a frame — a day should register, not flicker past.
  it('holds every day for more than one frame', () => {
    expect(MIN_STEP_MS).toBeGreaterThan(1000 / 60)
  })
})

describe('buildFormingTimeline', () => {
  function daysWithConceptsOn(offsets: number[], span: number) {
    return buildPlanFormingDays({
      plan: plan({
        assignments: offsets.map(o => assignment('Credibility', addDays(TODAY, o))),
        effectiveReadyDate: addDays(TODAY, span),
      }),
      examDate: addDays(TODAY, span),
      today: TODAY,
    })
  }

  it('reveals the last day first and today last', () => {
    const days = daysWithConceptsOn([1, 2, 3], 5)
    const { delays, durationMs } = buildFormingTimeline(days)

    expect(delays[days.length - 1]).toBe(0)
    expect(delays[0]).toBe(durationMs)
    // Strictly decreasing: every cell lands before the one before it.
    for (let i = 1; i < delays.length; i++) expect(delays[i]).toBeLessThan(delays[i - 1])
  })

  it('spends less time on days with nothing scheduled', () => {
    const days = daysWithConceptsOn([1, 3], 4)
    const { delays } = buildFormingTimeline(days)

    const gapForDay = (i: number) => delays[i] - delays[i + 1]
    // Day 1 and 3 carry concepts; day 2 does not.
    expect(gapForDay(2)).toBeLessThan(gapForDay(1))
    expect(gapForDay(2)).toBeLessThan(gapForDay(3))
  })

  it('gives every day its own beat, never a zero-length one', () => {
    const days = daysWithConceptsOn([1, 3], 6)
    const { delays, stepMs } = buildFormingTimeline(days)

    expect(stepMs).toBeGreaterThanOrEqual(MIN_STEP_MS)
    for (let i = 0; i < delays.length - 1; i++) {
      expect(delays[i] - delays[i + 1]).toBeGreaterThanOrEqual(MIN_STEP_MS / 2)
    }
  })

  // The step floor wins over the budget on a very long plan: no day is skipped,
  // so a 200-day plan simply takes a little longer than a 20-day one.
  it('stays close to the reveal budget even for a long plan', () => {
    const days = buildPlanFormingDays({
      plan: plan({
        assignments: Array.from({ length: 200 }, (_, i) => assignment(`C${i}`, addDays(TODAY, i))),
        effectiveReadyDate: addDays(TODAY, 240),
      }),
      examDate: addDays(TODAY, 240),
      today: TODAY,
    })

    expect(buildFormingTimeline(days).durationMs).toBeLessThanOrEqual(TOTAL_REVEAL_MS * 1.25)
  })

  it('handles a one-day and an empty strip', () => {
    expect(buildFormingTimeline([])).toEqual({ delays: [], durationMs: 0, stepMs: 0 })
    const oneDay = buildFormingTimeline(daysWithConceptsOn([], 0))
    expect(oneDay).toEqual({ delays: [0], durationMs: 0, stepMs: 0 })
  })

  describe('formingIndexAt', () => {
    const days = daysWithConceptsOn([1, 2, 3, 4], 6)
    const timeline = buildFormingTimeline(days)

    it('starts at the end of the strip and lands on today', () => {
      expect(formingIndexAt(timeline, 0)).toBe(days.length - 1)
      expect(formingIndexAt(timeline, -100)).toBe(days.length - 1)
      expect(formingIndexAt(timeline, timeline.durationMs)).toBe(0)
      expect(formingIndexAt(timeline, timeline.durationMs + 5000)).toBe(0)
    })

    it('walks backwards without skipping or reversing', () => {
      let previous = days.length - 1
      for (let t = 0; t <= timeline.durationMs + 5; t += 5) {
        const i = formingIndexAt(timeline, t)
        expect(i).toBeLessThanOrEqual(previous)
        previous = i
      }
      expect(previous).toBe(0)
    })

    it('reaches each day at its own delay', () => {
      for (let i = 0; i < days.length; i++) {
        expect(formingIndexAt(timeline, timeline.delays[i])).toBe(i)
      }
    })

    it('is safe on an empty timeline', () => {
      expect(formingIndexAt({ delays: [], durationMs: 0 }, 100)).toBe(0)
    })
  })
})

describe('summarizeFormingDays / peakDailyLoad', () => {
  it('counts study days and distinct concepts', () => {
    const days = buildPlanFormingDays({
      plan: plan({
        assignments: [
          assignment('Trend Selection', addDays(TODAY, 1)),
          assignment('Loss Development', addDays(TODAY, 1)),
          assignment('Trend Selection', addDays(TODAY, 4)),
        ],
      }),
      examDate: addDays(TODAY, 6),
      today: TODAY,
    })

    expect(summarizeFormingDays(days)).toEqual({ studyDays: 2, concepts: 2 })
    expect(peakDailyLoad(days)).toBe(2)
  })

  it('handles an empty plan', () => {
    const days = buildPlanFormingDays({ plan: plan(), examDate: null, today: TODAY })
    expect(summarizeFormingDays(days)).toEqual({ studyDays: 0, concepts: 0 })
    expect(peakDailyLoad(days)).toBe(0)
  })
})

describe('planDayKinds', () => {
  const day = addDays(TODAY, 2)

  it('calls an introduction Learn and anything else Review, for that day alone', () => {
    const kinds = planDayKinds(plan({
      assignments: [
        assignment('Trend', day),
        { ...assignment('Exposure', day), initialState: 'level1' },
        assignment('Credibility', addDays(TODAY, 3)),
      ],
    }), day)
    expect([...kinds]).toEqual([['trend', 'learn'], ['exposure', 'review']])
  })

  it('calls everything Review once the plan is only reviewing', () => {
    expect(planDayKinds(plan({ status: 'review_mode', assignments: [assignment('Trend', day)] }), day).get('trend')).toBe('review')
  })
})

describe('calendarKeyMove', () => {
  it('moves a day up and down, a week across, and stops at the ends', () => {
    expect(calendarKeyMove('ArrowDown', 3, 20)).toBe(4)
    expect(calendarKeyMove('ArrowRight', 3, 20)).toBe(10)
    expect(calendarKeyMove('ArrowLeft', 3, 20)).toBe(3)
    expect(calendarKeyMove('ArrowRight', 18, 20)).toBe(18)
    expect(calendarKeyMove('End', 3, 20)).toBe(19)
    expect(calendarKeyMove('a', 3, 20)).toBeNull()
  })
})
