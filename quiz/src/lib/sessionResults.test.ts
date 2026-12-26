import { describe, expect, it } from 'vitest'
import type { ConceptMasteryRecord } from './mastery'
import {
  askLine,
  ceremonyMoves,
  conceptName,
  conceptFillPlan,
  easeTimeAt,
  conceptRows,
  conceptRowsShown,
  type ConceptStanding,
  levelledUp,
  recordsAfter,
  recordsBefore,
  resultRows,
  rowConcept,
  syllabusGain,
  syllabusCountMs,
  syllabusTickMs,
  levelWhy,
  timeTaken,
  toFix,
  questionsChips,
  defaultQuestionsFilter,
  questionsShown,
  stepReview,
  pointsLabel,
} from './sessionResults'
import { askedPhrase, gradePoints } from './gradeWords'
import { mc } from './sessionFixtures.testutil'

const moves = [
  { conceptSlug: 'Bayes Theorem', from: 'new', to: 'level1', collected: true },
  { conceptSlug: 'Variance', from: 'level1', to: 'level2' },
  { conceptSlug: 'Moment', from: 'level2', to: 'level3' },
  { conceptSlug: 'Median', from: 'forgotten', to: 'level1' },
  { conceptSlug: 'Mode', from: 'level2', to: 'level1' },
  { conceptSlug: 'Mean', from: 'level1', to: 'forgotten' },
] as const

describe('level moves', () => {
  it('lists every move up, and no move down', () => {
    expect(levelledUp(moves).map(m => m.conceptSlug)).toEqual(['Bayes Theorem', 'Variance', 'Moment', 'Median'])
    expect(levelledUp(undefined)).toEqual([])
  })

  it('plays the ceremony for every concept that levelled up', () => {
    expect(ceremonyMoves(moves).map(m => m.conceptSlug)).toEqual(['Bayes Theorem', 'Variance', 'Moment', 'Median'])
    expect(ceremonyMoves([{ conceptSlug: 'Variance', from: 'level1', to: 'level2' }]).map(m => m.conceptSlug)).toEqual(['Variance'])
    // A move down plays nothing.
    expect(ceremonyMoves([{ conceptSlug: 'Mode', from: 'level2', to: 'level1' }])).toEqual([])
    expect(ceremonyMoves(undefined)).toEqual([])
  })
})

describe('result rows', () => {
  const questions = [
    mc('q1', { wiki_link: ['Concepts/Poisson+Distribution'], stem: 'Errors are Poisson with mean 0.10. Calculate the probability of more than four errors in a 100-page document.' }),
    mc('q2', { wiki_link: [], topic: 'Statistics' }),
    mc('q3'),
  ]

  it('names a row for its first concept, or its topic', () => {
    expect(rowConcept(questions[0])).toBe('Poisson Distribution')
    expect(rowConcept(questions[1])).toBe('Statistics')
    expect(conceptName('Concepts/Bayes+Theorem')).toBe('Bayes Theorem')
  })

  it('keeps the questions short of full credit, in the order asked', () => {
    const rows = resultRows(questions, ['incorrect', 'correct', 'unanswered'], toFix)
    expect(rows.map(r => [r.question.id, r.index, r.state])).toEqual([['q1', 0, 'incorrect'], ['q3', 2, 'unanswered']])
    expect(toFix('partial')).toBe(true)
    expect(toFix('correct')).toBe(false)
  })

  it('gives one line of the question: what it asks', () => {
    expect(askLine(questions[0])).toBe('Calculate the probability of more than four errors in a 100-page document.')
    const long = askLine({ stem: `Calculate ${'the very long quantity '.repeat(12)}now.` }, 60)
    expect(long.length).toBeLessThanOrEqual(61)
    expect(long.endsWith('…')).toBe(true)
    expect(askLine({ stem: '', parts: [{ label: 'a', stem: 'Describe the trend selection.' }] })).toContain('Describe the trend selection.')
  })
})

describe('the Questions list', () => {
  const questions = [mc('q1'), mc('q2'), mc('q3'), mc('q4')]
  const mixed = ['correct', 'incorrect', 'correct', 'partial'] as const

  it('offers All, To fix and Correct only when the quiz has both', () => {
    expect(questionsChips(mixed).map(c => [c.filter, c.count])).toEqual([['all', 4], ['fix', 2], ['correct', 2]])
    expect(questionsChips(['correct', 'correct'])).toEqual([])
    expect(questionsChips(['incorrect', 'unanswered'])).toEqual([])
  })

  it('opens on To fix when there is something to fix, else on every question', () => {
    expect(defaultQuestionsFilter(mixed)).toBe('fix')
    expect(defaultQuestionsFilter(['correct', 'correct'])).toBe('all')
    expect(defaultQuestionsFilter(['incorrect'])).toBe('all')
  })

  it('keeps every question, in the order asked, under each filter', () => {
    const rows = resultRows(questions, [...mixed], () => true)
    expect(questionsShown(rows, 'all').map(r => r.index)).toEqual([0, 1, 2, 3])
    expect(questionsShown(rows, 'fix').map(r => r.index)).toEqual([1, 3])
    expect(questionsShown(rows, 'correct').map(r => r.index)).toEqual([0, 2])
  })

  it('steps through the list the popup was opened from, and stops at its ends', () => {
    const walk = { list: [1, 3], current: 1 }
    expect(stepReview(walk, 1)).toEqual({ list: [1, 3], current: 3 })
    expect(stepReview(walk, -1)).toBeNull()
    expect(stepReview({ list: [1, 3], current: 3 }, 1)).toBeNull()
    expect(stepReview({ list: [1, 3], current: 0 }, 1)).toBeNull()
  })

  it('prints a question\'s points as earned over possible', () => {
    expect(pointsLabel(0, 8)).toBe('0/8')
    expect(pointsLabel(2.5, 5)).toBe('2.5/5')
    expect(pointsLabel(1 / 3, 1)).toBe('0.33/1')
  })
})

describe('the syllabus gain', () => {
  const rec = (slug: string, state: ConceptMasteryRecord['state']): ConceptMasteryRecord => ({
    user_id: 'u', exam_id: 'P', concept_slug: slug, state,
    correct_count: 1, incorrect_streak: 0, hard_correct_count: 0,
    last_correct_at: '2026-01-01T00:00:00Z', last_attempted_at: '2026-01-01T00:00:00Z',
  })

  it('puts each moved concept back where it started', () => {
    const now = '2026-11-23T00:00:00Z'
    const before = recordsBefore(
      [rec('Bayes Theorem', 'level1'), rec('Variance', 'level2'), rec('Mean', 'level3')],
      [
        { conceptSlug: 'bayes theorem', from: 'new', to: 'level1' },
        { conceptSlug: 'Variance', from: 'level1', to: 'level2' },
      ],
      now,
    )
    expect(before.map(r => [r.concept_slug, r.state])).toEqual([['Variance', 'level1'], ['Mean', 'level3']])
    expect(before[0].last_correct_at).toBe(now)
    expect(before[1].last_correct_at).toBe('2026-01-01T00:00:00Z')
  })

  it('leaves another exam\'s record alone', () => {
    const before = recordsBefore([rec('Variance', 'level2')], [{ conceptSlug: 'Variance', examId: 'FM', from: 'new', to: 'level1' }], 'now')
    expect(before).toHaveLength(1)
    expect(before[0].state).toBe('level2')
  })

  it('counts the quiz\'s own moves when its levels are not saved yet', () => {
    const at = '2026-12-22T18:00:00.000Z'
    const moves = [
      { conceptSlug: 'Trend', examId: 'P', from: 'new' as const, to: 'level1' as const },
      { conceptSlug: 'Variance', examId: 'P', from: 'level1' as const, to: 'level2' as const },
      { conceptSlug: 'Mean', examId: 'FM', from: 'new' as const, to: 'level1' as const },
    ]
    const unsaved = [rec('Variance', 'level1')]
    const after = recordsAfter(unsaved, moves, 'P', at)
    expect(after.map(r => [r.concept_slug, r.state])).toEqual([['Variance', 'level2'], ['Trend', 'level1']])
    // Once saved, the same answer; and the state before is the same either way.
    expect(recordsAfter(after, moves, 'P', at)).toEqual(after)
    expect(recordsBefore(after, moves, at).map(r => [r.concept_slug, r.state])).toEqual([['Variance', 'level1']])
  })

  it('keeps a level answered since the quiz ended', () => {
    const later = { ...rec('Variance', 'level3'), last_attempted_at: '2026-12-23T00:00:00+00:00' }
    const moves = [{ conceptSlug: 'Variance', examId: 'P', from: 'level1' as const, to: 'level2' as const }]
    expect(recordsAfter([later], moves, 'P', '2026-12-22T18:00:00.000Z')).toEqual([later])
  })

  it('reports the rounded figures the bar draws, never a fall', () => {
    expect(syllabusGain(26.6, 29.2)).toEqual({ pct: 29, gain: 2 })
    expect(syllabusGain(30, 28)).toEqual({ pct: 28, gain: 0 })
  })
})

describe('words', () => {
  it('prints the time a quiz took', () => {
    expect(timeTaken(45)).toBe('45 sec')
    expect(timeTaken(23 * 60)).toBe('23 min')
    expect(timeTaken(3900)).toBe('1 hr 5 min')
    expect(timeTaken(7200)).toBe('2 hr')
    expect(timeTaken(null)).toBeNull()
  })

  it('prints the points a grade gives', () => {
    expect(gradePoints(1, 1)).toBe('1 point')
    expect(gradePoints(1, 0.5)).toBe('½ point')
    expect(gradePoints(0.5, 0.5)).toBe('¼ point')
    expect(gradePoints(1.25, 0.5)).toBe('0.63 points')
    expect(gradePoints(2, 1)).toBe('2 points')
    expect(gradePoints(2, 0)).toBe('0')
  })

  it('says how many points a part asks for', () => {
    expect(askedPhrase(2)).toBe('any two')
    expect(askedPhrase(12)).toBe('any 12')
    expect(askedPhrase(null)).toBeNull()
  })
})

describe('syllabusTickMs', () => {
  it('ticks a small gain slowly and a big one fast, never past the bounds', () => {
    expect(syllabusTickMs(0)).toBe(0)
    expect(syllabusTickMs(1)).toBe(260)
    expect(syllabusTickMs(3)).toBe(260)
    expect(syllabusTickMs(10)).toBe(140)
    expect(syllabusTickMs(60)).toBe(60)
  })

  it('keeps a whole count under about a second and a half until the floor', () => {
    for (const gain of [6, 10, 15, 23]) expect(gain * syllabusTickMs(gain)).toBeLessThanOrEqual(1400)
  })
})

describe('syllabusCountMs', () => {
  it('is nothing without a gain, and ends a tick after the last point', () => {
    expect(syllabusCountMs(0)).toBe(0)
    expect(syllabusCountMs(1)).toBe(300 + 260)
    // The last point lands at 300 + 9 × 140; the count is over a tick later.
    expect(syllabusCountMs(10)).toBe(300 + 10 * 140)
  })
})

describe('Your concepts (conceptRows)', () => {
  const st = (over: Partial<ConceptStanding>): ConceptStanding => ({
    conceptSlug: 'Alpha', from: 'level1', to: 'level1', pointsBefore: 1, pointsAfter: 1, missed: false, ...over,
  })

  it('says why a concept did not level up, and nothing for one that did', () => {
    expect(levelWhy(st({ from: 'new', to: 'level1', pointsBefore: 0, pointsAfter: 1 }))).toBeNull()
    expect(levelWhy(st({ pointsAfter: 2 }))).toEqual({
      title: 'Alpha can reach Level 2 tomorrow',
      body: 'You can only go up one level a day. Get a question on Alpha right tomorrow and you’ll reach Level 2.',
    })
    expect(levelWhy(st({ pointsAfter: 1.5 }))?.title).toBe('Alpha is ½ point short of Level 2')
    expect(levelWhy(st({ pointsAfter: 1.5 }), { ahead: true })?.title).toBe('Alpha will be ½ point short of Level 2')
    expect(levelWhy(st({ missed: true }))).toEqual({
      title: 'Alpha is 1 point short of Level 2',
      body: 'You missed a question on it and didn’t earn any points this time.',
    })
    expect(levelWhy(st({ from: 'level3', to: 'level3', pointsBefore: 3, pointsAfter: 3 }))?.title).toBe('Alpha is at Level 3')
    expect(levelWhy(st({ from: 'level3', to: 'level2', pointsBefore: 3, pointsAfter: 2, missed: true }))?.title).toBe('Alpha dropped to Level 2')
    expect(levelWhy(st({ from: 'level2', to: 'forgotten', pointsBefore: 2, pointsAfter: 0, missed: true }))?.title).toBe('Alpha is now Forgotten')
  })

  it('lists moves up first, then the most points gained, and leaves out what nothing changed', () => {
    const rows = conceptRows([
      st({ conceptSlug: 'Half', pointsAfter: 1.5 }),
      st({ conceptSlug: 'Same' }),
      st({ conceptSlug: 'Up', from: 'new', to: 'level1', pointsBefore: 0, pointsAfter: 1 }),
      st({ conceptSlug: 'Full', pointsAfter: 2 }),
    ])
    expect(rows.map(r => [r.conceptSlug, r.gain])).toEqual([['Up', '+1'], ['Full', '+1'], ['Half', '+½']])
    expect(rows.find(r => r.conceptSlug === 'Half')?.toward).toBe(0.5)
  })

  it('keeps every concept with all, as the pre-quiz list does', () => {
    const rows = conceptRows([
      st({ conceptSlug: 'Half', pointsAfter: 1.5 }),
      st({ conceptSlug: 'Same', from: 'level3', to: 'level3', pointsBefore: 3, pointsAfter: 3 }),
      st({ conceptSlug: 'Up', from: 'new', to: 'level1', pointsBefore: 0, pointsAfter: 1 }),
    ], { all: true })
    expect(rows.map(r => [r.conceptSlug, r.gain])).toEqual([['Up', '+1'], ['Half', '+½'], ['Same', '']])
  })

  it('shows a concept on two exams once, at its better standing', () => {
    const rows = conceptRows([
      st({ examId: 'P', pointsAfter: 1.5 }),
      st({ examId: 'FM', from: 'level2', to: 'level3', pointsBefore: 2, pointsAfter: 3 }),
    ])
    expect(rows).toHaveLength(1)
    expect(rows[0].to).toBe('level3')
  })
})

describe('Your concepts always shown (conceptRowsShown)', () => {
  const rows = (gained: number, missed: number) => conceptRows([
    ...Array.from({ length: missed }, (_, i): ConceptStanding => (
      { conceptSlug: `M${i}`, from: 'level1', to: 'level1', pointsBefore: 1, pointsAfter: 1, missed: true })),
    ...Array.from({ length: gained }, (_, i): ConceptStanding => (
      { conceptSlug: `G${i}`, from: 'new', to: 'new', pointsBefore: 0, pointsAfter: 0.5, missed: false })),
  ])

  it('shows every concept that gained, half a point included, and folds only the rest', () => {
    expect(conceptRowsShown(rows(11, 0))).toBe(11)
    expect(conceptRowsShown(rows(8, 3))).toBe(8)
    expect(rows(8, 3).slice(0, 8).every(r => r.gain === '+½')).toBe(true)
    expect(conceptRowsShown(rows(2, 6))).toBe(5)
    expect(conceptRowsShown(rows(2, 1))).toBe(3)
  })
})

describe('Your concepts, played in turn (conceptFillPlan)', () => {
  const st = (over: Partial<ConceptStanding>): ConceptStanding => ({
    conceptSlug: 'Alpha', from: 'level1', to: 'level1', pointsBefore: 1, pointsAfter: 1, missed: false, ...over,
  })

  it('fills each row that gained, in order, a level up filling to the top', () => {
    const rows = conceptRows([
      st({ conceptSlug: 'Up', from: 'level1', to: 'level2', pointsBefore: 1.5, pointsAfter: 2 }),
      st({ conceptSlug: 'Half', pointsAfter: 1.5 }),
      st({ conceptSlug: 'Miss', missed: true }),
    ])
    expect(rows[0].fromToward).toBe(0.5)
    const { steps, totalMs } = conceptFillPlan(rows)
    expect(steps.map(s => [rows[s.row].conceptSlug, s.from, s.to, s.levelUp])).toEqual([['Up', 0.5, 1, true], ['Half', 0, 0.5, false]])
    expect(steps[0].startMs).toBe(300)
    expect(steps[0].landMs).toBe(300 + 520)
    // The level up's new square and its check pop in before the next row fills.
    expect(steps[1].startMs).toBe(300 + 520 + 420)
    expect(totalMs).toBe(steps[1].landMs + 120)
  })

  it('cranks a tooth per twelfth climbed, on the fill, then the click and the pencil for a level up', () => {
    const [up, half] = conceptFillPlan(conceptRows([
      st({ conceptSlug: 'Up', from: 'level1', to: 'level2', pointsBefore: 1.5, pointsAfter: 2 }),
      st({ conceptSlug: 'Half', pointsAfter: 1.5 }),
    ])).steps
    const cranks = (s: typeof up) => s.sounds.filter(x => x.cue === 'crank').map(x => x.atMs)
    expect(cranks(up)).toHaveLength(6)
    expect(cranks(half)).toHaveLength(6)
    // Inside the fill, in order, the last on its last frame.
    for (const s of [up, half]) {
      const at = cranks(s)
      expect(at[0]).toBeGreaterThan(s.startMs)
      expect(at.at(-1)).toBe(s.landMs)
      expect([...at].sort((a, b) => a - b)).toEqual(at)
    }
    // Quick to get going and slowing to the top: the gaps grow.
    const gaps = cranks(half).slice(1).map((t, i) => t - cranks(half)[i])
    expect(gaps.at(-1)!).toBeGreaterThan(gaps[0])
    expect(up.sounds.slice(-3)).toEqual([{ atMs: up.landMs, cue: 'levelClick' }, { atMs: up.landMs, cue: 'levelUpStep' }, { atMs: up.landMs + 140, cue: 'tick' }])
    expect(half.sounds.some(x => x.cue !== 'crank')).toBe(false)
  })

  it('closes a long list up to the time five level ups take, every sound still on its row', () => {
    const { steps, totalMs } = conceptFillPlan(conceptRows(Array.from({ length: 20 }, (_, i) =>
      st({ conceptSlug: `C${i}`, from: 'new', to: 'level1', pointsBefore: 0, pointsAfter: 1 }))))
    expect(steps).toHaveLength(20)
    expect(totalMs).toBeLessThanOrEqual(300 + 5 * 940 + 940)
    expect(totalMs).toBe(steps[19].landMs + 420)
    for (const s of steps) expect(s.sounds.filter(x => x.cue === 'crank').at(-1)!.atMs).toBe(s.landMs)
  })

  it('solves the curve for when it reaches a height', () => {
    expect(easeTimeAt([0, 0, 1, 1], 0.5)).toBeCloseTo(0.5, 5)
    expect(easeTimeAt([0.3, 0.1, 0.4, 1], 0)).toBe(0)
    expect(easeTimeAt([0.3, 0.1, 0.4, 1], 1)).toBe(1)
  })

  it('plays only the rows shown, and nothing when nothing gained', () => {
    const rows = conceptRows([st({ conceptSlug: 'A', pointsAfter: 1.5 }), st({ conceptSlug: 'B', pointsAfter: 1.5 })])
    expect(conceptFillPlan(rows, 1).steps).toHaveLength(1)
    expect(conceptFillPlan(conceptRows([st({ missed: true })]))).toEqual({ steps: [], totalMs: 0 })
  })
})
