import { describe, expect, it } from 'vitest'
import { planPreview, previewNames, previewPace, showsPlanPreview, PLAN_PREVIEW_DAYS } from './planPreview'
import type { StudyPlan } from './studyPlan'

function plan(over: Partial<StudyPlan> = {}): StudyPlan {
  return {
    examId: 'P',
    generatedDate: '2026-12-14',
    config: { targetReadyDate: null, targetStrengthLevel: 'strong_all', planStartDate: null },
    todaysConcepts: [],
    assignments: [
      { conceptName: 'Variance', topicName: 'T', scheduledDate: '2026-12-14', initialState: 'level_1' },
      { conceptName: 'Bayes Theorem', topicName: 'T', scheduledDate: '2026-12-14', initialState: 'new' },
      { conceptName: 'bayes theorem', topicName: 'T', scheduledDate: '2026-12-14', initialState: 'new' },
      { conceptName: 'Covariance', topicName: 'T', scheduledDate: '2026-12-15', initialState: 'new' },
      { conceptName: 'Mode', topicName: 'T', scheduledDate: '2026-12-15', initialState: 'new' },
      { conceptName: 'Median', topicName: 'T', scheduledDate: '2026-12-30', initialState: 'new' },
    ],
    dayNumber: 1,
    totalDays: 30,
    daysRemaining: 30,
    conceptsPerDay: 2.4,
    status: 'on_track',
    reviewConcepts: [],
    effectiveReadyDate: '2027-01-12',
    targetPassedFallback: false,
    ...over,
  }
}

describe('showsPlanPreview', () => {
  it('shows to a reader without Pro whose exam is 0 to 60 days away', () => {
    expect(showsPlanPreview(false, 0)).toBe(true)
    expect(showsPlanPreview(false, PLAN_PREVIEW_DAYS)).toBe(true)
    expect(showsPlanPreview(false, 61)).toBe(false)
    expect(showsPlanPreview(false, -1)).toBe(false)
    expect(showsPlanPreview(false, null)).toBe(false)
  })
  it('never shows with Pro', () => {
    expect(showsPlanPreview(true, 10)).toBe(false)
  })
})

describe('planPreview', () => {
  it("lists today's concepts once each, new first, and the week's counts", () => {
    const p = planPreview(plan(), '2026-12-14')!
    expect(p.today).toEqual(['Bayes Theorem', 'Variance'])
    expect(p.learn).toBe(1)
    expect(p.days.map(d => d.count)).toEqual([2, 2, 0, 0, 0, 0, 0])
    expect(p.days[0].isToday).toBe(true)
    expect(p.perDay).toBe(2)
    expect(p.readyBy).toBe('2027-01-12')
  })
  it('is null with no plan, or nothing in the week', () => {
    expect(planPreview(null, '2026-12-14')).toBeNull()
    expect(planPreview(plan(), '2026-12-31')).toBeNull()
  })
  it("reads a review-mode plan's review concepts as today's", () => {
    const p = planPreview(plan({ status: 'review_mode', assignments: [], reviewConcepts: ['Mode', 'Median'] }), '2026-12-14')!
    expect(p.today).toEqual(['Mode', 'Median'])
    expect(p.learn).toBe(0)
    expect(p.days[0].count).toBe(2)
    expect(p.perDay).toBe(0)
  })
})

describe('the words', () => {
  it('names a few and counts the rest', () => {
    expect(previewNames(['A', 'B'])).toBe('A, B')
    expect(previewNames(['A', 'B', 'C', 'D', 'E', 'F'])).toBe('A, B, C, D and 2 more')
  })
  it('says the pace', () => {
    const p = planPreview(plan(), '2026-12-14')!
    expect(previewPace(p, 'Jan 12')).toBe('2 new concepts a day, ready by Jan 12.')
    expect(previewPace({ ...p, perDay: 1 }, 'Jan 12')).toBe('1 new concept a day, ready by Jan 12.')
    expect(previewPace({ ...p, perDay: 0 }, 'Jan 12')).toBe('Every concept is in: review until your exam.')
  })
})
