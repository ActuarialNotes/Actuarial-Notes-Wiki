import { describe, expect, it } from 'vitest'
import { computeExamReadiness } from './readiness'
import { conceptsMovedToday, planShare, syllabusSummary } from './syllabusObjectives'
import type { ConceptMasteryRecord, MasteryState } from './mastery'
import { localDayKey } from './streak'
import type { WikiExamSyllabus } from './wikiParser'

const NOW = new Date('2026-08-04T12:00:00Z')

function record(slug: string, state: MasteryState): ConceptMasteryRecord {
  const at = NOW.toISOString()
  return {
    user_id: 'u', exam_id: 'P', concept_slug: slug, state,
    correct_count: 1, incorrect_streak: 0, hard_correct_count: 0,
    last_correct_at: at, last_attempted_at: at,
  }
}

const SYLLABUS: WikiExamSyllabus = {
  examId: 'P-1', examLabel: 'Exam P', examTopic: 'Probability', resources: [],
  topics: [
    { name: 'General', weight: '20%', concepts: [{ name: 'Bayes Theorem', target: 'Bayes Theorem' }, { name: 'Sample Space', target: 'Sample Space' }] },
    { name: 'Univariate', weight: '60%', concepts: [{ name: 'Expected Value', target: 'Expected Value' }, { name: 'Variance', target: 'Variance' }] },
  ],
}

describe('planShare', () => {
  it('is null with no plan', () => {
    const r = computeExamReadiness(SYLLABUS, [], NOW)
    expect(planShare(SYLLABUS, r, [], [], NOW)).toBeNull()
  })

  it('counts a done concept by the step it took and the rest by the step each would add', () => {
    const records = [record('Bayes Theorem', 'level1')]
    const r = computeExamReadiness(SYLLABUS, records, NOW)
    const share = planShare(SYLLABUS, r, records, [
      { key: 'Bayes Theorem', achieved: true },
      { key: 'Expected Value', achieved: false },
    ], NOW)!
    // Bayes's step is what the syllabus already shows.
    expect(share.done).toBeCloseTo(r.overallPct)
    // Expected Value's step is what the syllabus would move by.
    const after = computeExamReadiness(SYLLABUS, [...records, record('Expected Value', 'level1')], NOW)
    expect(share.left).toBeCloseTo(after.overallPct - r.overallPct)
  })

  it('leaves out a concept already at Level 3', () => {
    const records = [record('Variance', 'level3')]
    const r = computeExamReadiness(SYLLABUS, records, NOW)
    expect(planShare(SYLLABUS, r, records, [{ key: 'variance', achieved: false }], NOW)).toBeNull()
  })
})

describe('syllabusSummary', () => {
  const o = (name: string, today: number[]) => ({ name, today: new Set(today) })
  it('counts the objectives when nothing is in today\'s session', () => {
    expect(syllabusSummary([o('A', []), o('B', [])])).toBe('2 learning objectives')
    expect(syllabusSummary([o('A', [])])).toBe('1 learning objective')
  })
  it("names where today's concepts are", () => {
    expect(syllabusSummary([o('Basics', [0, 1, 2]), o('Trees', [])])).toBe('Today: 3 concepts in Basics')
    expect(syllabusSummary([o('A', [0]), o('B', [])])).toBe('Today: 1 concept in A')
    expect(syllabusSummary([o('A', [0]), o('B', [1])])).toBe('Today: 2 concepts in A and B')
    expect(syllabusSummary([o('A', [0]), o('B', [1]), o('C', [2])])).toBe('Today: 3 concepts in A and 2 more')
  })
})

describe('conceptsMovedToday', () => {
  const today = localDayKey(NOW)
  const hoursAgo = (h: number) => new Date(NOW.getTime() - h * 3_600_000).toISOString()

  it('lists what levelled up and what earned points, in the order answered', () => {
    const records: ConceptMasteryRecord[] = [
      { ...record('Bayes Theorem', 'level2'), points: 2, level_up_at: NOW.toISOString() },
      { ...record('Variance', 'new'), points: 0.5, level_up_at: null, last_correct_at: hoursAgo(1) },
      { ...record('Expected Value', 'level1'), points: 1.5, level_up_at: hoursAgo(72), last_correct_at: hoursAgo(2) },
    ]
    expect(conceptsMovedToday(SYLLABUS, records, today)).toEqual([
      { name: 'Expected Value', state: 'level1', toward: 0.5 },
      { name: 'Variance', state: 'new', toward: 0.5 },
      { name: 'Bayes Theorem', state: 'level2', toward: 0 },
    ])
  })

  it('includes a concept the syllabus page does not name, once, and one under an alias by its page name', () => {
    const aliased: WikiExamSyllabus = {
      ...SYLLABUS,
      topics: [{ name: 'Bonds', weight: '100%', concepts: [{ name: 'Price', target: 'Bond Price' }, { name: 'Valuation', target: 'Bond Price' }] }],
    }
    const records: ConceptMasteryRecord[] = [
      { ...record('Loan Amortization', 'level1'), points: 1, level_up_at: NOW.toISOString() },
      { ...record('Bond Price', 'level2'), points: 2, level_up_at: NOW.toISOString() },
    ]
    expect(conceptsMovedToday(aliased, records, today)).toEqual([
      { name: 'Price', state: 'level2', toward: 0 },
      { name: 'Loan Amortization', state: 'level1', toward: 0 },
    ])
  })

  it('leaves out a miss, an earlier day, and a Level 3 concept with nothing left to earn', () => {
    const records: ConceptMasteryRecord[] = [
      { ...record('Bayes Theorem', 'level1'), points: 1.5, level_up_at: hoursAgo(72), last_correct_at: hoursAgo(72) },
      { ...record('Variance', 'new'), points: 0, level_up_at: null, last_correct_at: null },
      { ...record('Expected Value', 'level3'), points: 3, level_up_at: hoursAgo(72) },
    ]
    expect(conceptsMovedToday(SYLLABUS, records, today)).toEqual([])
  })
})
