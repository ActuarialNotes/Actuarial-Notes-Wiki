import { describe, expect, it } from 'vitest'
import { computeExamReadiness } from './readiness'
import { planShare } from './syllabusObjectives'
import type { ConceptMasteryRecord, MasteryState } from './mastery'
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
