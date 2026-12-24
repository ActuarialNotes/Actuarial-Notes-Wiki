import { describe, expect, it } from 'vitest'
import { readFileSync } from 'node:fs'
import { join } from 'node:path'
import type { AnswerRow } from './accuracyTrend'
import type { Question } from './parser'
import { parseExamPage } from './examPage'
import { parseExamMetadata, parseExamSyllabus } from './wikiParser'
import {
  WIN_QUESTIONS,
  biggestWin,
  conceptCosts,
  focusFirst,
  focusQuestion,
  focusReason,
  objectiveGroups,
  objectiveStandings,
  practiceFor,
  repeatMisses,
  servable,
  slowestAnswers,
  winConcept,
} from './analyticsInsights'
import { sectionLeaks } from './performanceAnalytics'

let clock = 0
const row = (question_id: string, is_correct: boolean, time_spent_seconds: number | null = null): AnswerRow => {
  clock++
  const at = new Date(Date.UTC(2026, 10, 20, 12, 0, clock)).toISOString()
  return { question_id, is_correct, answered_at: at, time_spent_seconds }
}

const q = (id: string, links: string[], extra: Partial<Question> = {}): Question =>
  ({ id, wiki_link: links.map(l => `Concepts/${l.replace(/ /g, '+')}`), topic: links[0] ?? '', points: 0, difficulty: 'medium', ...extra }) as Question

const syllabus = {
  topics: [
    { name: 'A. Ratemaking', weight: '50%', concepts: [{ name: 'Loss Trend', target: 'Loss Trend' }, { name: 'Credibility', target: 'Credibility' }] },
    { name: 'B. Reserving', weight: '50%', concepts: [{ name: 'Chain Ladder', target: 'Chain Ladder' }] },
  ],
}

const bank = [
  q('t1', ['Loss Trend']), q('t2', ['Loss Trend']), q('t3', ['Loss Trend']), q('t4', ['Loss Trend']),
  q('t5', ['Loss Trend'], { off_syllabus: true }),
  q('c1', ['Credibility']), q('c2', ['Credibility']),
  q('r1', ['Chain Ladder']),
]
const byId = new Map(bank.map(x => [x.id, x]))

describe('conceptCosts', () => {
  it("shares a section's marks lost among the concepts its misses were on", () => {
    const rows = [row('t1', false), row('t2', false), row('c1', true), row('c2', false)]
    const costs = conceptCosts(rows, byId, syllabus)
    // Section A: 50% of the paper, 3 misses in 4 answers → 37.5 marks lost.
    expect(costs.map(c => [c.name, c.marks])).toEqual([['Loss Trend', 25], ['Credibility', 12.5]])
    const leak = sectionLeaks(rows, byId, syllabus).find(l => l.name === 'A. Ratemaking')!
    expect(costs.reduce((s, c) => s + (c.marks ?? 0), 0)).toBeCloseTo(leak.marksLost!)
  })

  it('judges nothing while a section has too few answers', () => {
    expect(conceptCosts([row('t1', false), row('t2', false)], byId, syllabus)[0].marks).toBeNull()
  })
})

describe('biggestWin', () => {
  it('names the costliest concept, with its last misses first and only servable questions', () => {
    const rows = [row('t1', false), row('t2', true), row('t3', false), row('c1', true)]
    const win = biggestWin(rows, bank, syllabus)!
    expect(win.name).toBe('Loss Trend')
    expect(win.practice).toEqual(['t3', 't1', 't4', 't2'])
    expect(win.inBank).toBe(4)
  })

  it('wants two misses before naming one', () => {
    expect(biggestWin([row('t1', false), row('t2', true), row('c1', true)], bank, syllabus)).toBeNull()
  })

  it('caps the practice at WIN_QUESTIONS', () => {
    const many = Array.from({ length: 10 }, (_, i) => q(`m${i}`, ['Loss Trend']))
    expect(practiceFor('Loss Trend', many, []).ids).toHaveLength(WIN_QUESTIONS)
  })
})

describe('focusQuestion', () => {
  it('picks the still-missed question on the costliest concept that covers the most marks', () => {
    const more = [...bank, q('t9', ['Loss Trend', 'Credibility'])]
    // t3 is the later miss, but t9 also covers Credibility, which is losing marks too.
    const rows = [row('t9', false), row('t1', false), row('t3', false), row('c1', true)]
    expect(focusQuestion(rows, more, syllabus)).toEqual({
      questionId: 't9', concept: 'Loss Trend', why: 'cost',
      standing: { answered: 3, correct: 0, questions: 3, marks: 37.5, costliest: true },
    })
  })

  it('takes the latest miss on a tie, and one not tried once every miss is fixed', () => {
    expect(focusQuestion([row('t1', false), row('t3', false), row('c1', true)], bank, syllabus)?.questionId).toBe('t3')
    const fixed = [row('t1', false), row('t3', false), row('t1', true), row('t3', true)]
    expect(focusQuestion(fixed, bank, syllabus)).toMatchObject({ questionId: 't2', concept: 'Loss Trend', standing: { answered: 4, correct: 2, questions: 2 } })
  })

  it('falls back to the latest question still missed, never one the quiz cannot serve', () => {
    expect(focusQuestion([row('c1', false), row('t5', false)], bank, syllabus))
      .toMatchObject({ questionId: 'c1', concept: 'Credibility', why: 'miss', standing: { answered: 1, correct: 0, marks: null } })
    expect(focusQuestion([row('c1', true)], bank, syllabus)).toBeNull()
  })

  it('answers for one section when given only that section', () => {
    const rows = [row('t1', false), row('t3', false), row('r1', false)]
    expect(focusQuestion(rows, bank, { topics: [syllabus.topics[1]] })?.questionId).toBe('r1')
  })
})

describe('focusReason', () => {
  const reason = (rows: AnswerRow[], from = bank) => focusReason(focusQuestion(rows, from, syllabus)!, 30)

  it("gives the reader's answers on the concept and what they cost", () => {
    expect(reason([row('t1', false), row('t2', false), row('t3', true), row('c1', true)]))
      .toBe('1 of 3 answers right in the past 30 days. At this rate it costs you 25 marks in 100, more than any other concept.')
  })

  it('says when every answer was on one question', () => {
    expect(reason([row('t1', false), row('t1', false), row('t1', true), row('c1', true)]))
      .toMatch(/^1 of 3 answers right in the past 30 days, all on one question\./)
  })

  it('claims no lead over a concept costing the same', () => {
    const both = [q('b1', ['Loss Trend', 'Credibility']), q('b2', ['Loss Trend', 'Credibility'])]
    expect(reason([row('b1', false), row('b2', false), row('b2', false)], both)).toMatch(/50 marks in 100\.$/)
  })

  it('says the question was missed when no concept can be weighed yet', () => {
    expect(reason([row('c1', false)])).toBe('0 of 1 answer right in the past 30 days. You missed this question last time.')
  })
})

describe('winConcept', () => {
  it("reads the Biggest win over the span's answers in the exam's bank", () => {
    const rows = [row('t1', false), row('t3', false), row('c1', true), row('zz', false)]
    expect(winConcept(rows, bank, syllabus, '2026-11-20', 7, iso => iso.slice(0, 10))).toBe('Loss Trend')
    expect(winConcept(rows, bank, syllabus, '2026-12-20', 7, iso => iso.slice(0, 10))).toBeNull()
  })
})

describe('servable', () => {
  it('keeps out off-syllabus questions and open critical findings', () => {
    expect(servable({})).toBe(true)
    expect(servable({ off_syllabus: true })).toBe(false)
    expect(servable({ verification: { openCritical: 1 } as Question['verification'] })).toBe(false)
  })
})

describe('focusFirst', () => {
  it("puts the concept's misses first, keeping each half's order", () => {
    expect(focusFirst(['c1', 't1', 'r1', 't2'], byId, 'loss trend')).toEqual(['t1', 't2', 'c1', 'r1'])
    expect(focusFirst(['c1', 't1'], byId, null)).toEqual(['c1', 't1'])
  })
})

describe('repeatMisses', () => {
  it('lists questions missed twice and still missed last', () => {
    const rows = [
      row('t1', false), row('t1', false), row('t1', false),
      row('t2', false), row('t2', true), row('t2', false),
      row('t3', false), row('t3', false), row('t3', true),
      row('c1', false),
    ]
    expect(repeatMisses(rows, byId)).toEqual([
      { questionId: 't1', tries: [false, false, false] },
      { questionId: 't2', tries: [false, true, false] },
    ])
  })
})

describe('slowestAnswers', () => {
  it('ranks by time per unit, each question at its slowest, skipping a reader who left', () => {
    const rows = [row('t1', true, 100), row('t1', false, 200), row('t2', true, 150), row('t3', true, 99999), row('c1', true, null)]
    expect(slowestAnswers(rows, byId, null).map(s => [s.questionId, s.seconds])).toEqual([['t1', 200], ['t2', 150]])
  })

  it('divides by points on a paper paced by the point', () => {
    const pointed = new Map([['a', q('a', [], { points: 4 })], ['b', q('b', [], { points: 1 })]])
    const pace = { per: 'point' as const, units: 50, questions: 20, minutes: 240 }
    const out = slowestAnswers([row('a', true, 400), row('b', true, 200)], pointed, pace as never)
    expect(out.map(s => s.questionId)).toEqual(['b', 'a'])
  })
})

describe('objectiveStandings', () => {
  const groups = [
    { code: 'A1', text: 'Trend', concepts: ['Loss Trend'] },
    { code: 'A2', text: 'Credibility', concepts: ['Credibility'] },
    { code: 'A3', text: 'Untried', concepts: ['Credibility', 'Loss Trend'] },
  ]
  it('tallies each objective, costliest first (the page order on a tie); one question counts once per objective', () => {
    const both = q('tc', ['Loss Trend', 'Credibility'])
    const map = new Map([...byId, ['tc', both]])
    const rows = [row('t1', false), row('t2', false), row('c1', true), row('tc', false)]
    const leak = sectionLeaks(rows, map, syllabus).find(l => l.name === 'A. Ratemaking')!
    const out = objectiveStandings(groups, rows, map, leak)
    expect(out.map(o => [o.code, o.answered, o.correct])).toEqual([['A1', 3, 0], ['A3', 4, 1], ['A2', 2, 1]])
    expect(out[0].concepts).toEqual([{ name: 'Loss Trend', answered: 3, correct: 0 }])
    expect(out[0].marks).toBeCloseTo(50 * 3 / 4)
  })
})

// Exam 5's page numbers its objectives A1–A18 and B1–…: each is a group, with
// the concepts its line and its Key concepts line name.
describe('objectiveGroups on the vault', () => {
  const md = readFileSync(join(__dirname, '../../../Exam 5 (CAS).md'), 'utf8')
  const meta = parseExamMetadata(md)!
  const syl = parseExamSyllabus(md, meta.examId, meta.examLabel, meta.examTopic, 'Exam 5 (CAS)')
  const page = parseExamPage(md)

  it('reads the numbered objectives of each section', () => {
    const a = objectiveGroups(page.objectives[0], syl.topics[0])
    expect(a.filter(g => g.code).length).toBe(18)
    // Every concept of the section is in some group.
    const all = new Set(a.flatMap(g => g.concepts))
    for (const c of syl.topics[0].concepts) expect(all).toContain(c.name)
    expect(a[0].code).toBe('A1')
    const trends = a.find(g => g.code === 'A7')!
    expect(trends.concepts).toEqual(expect.arrayContaining(['Loss Trend', 'Pure Premium']))
    // A concept named again by a later objective belongs to it too.
    expect(a.find(g => g.code === 'A2')!.concepts).toContain('Exposure Base')
    const b = objectiveGroups(page.objectives[1], syl.topics[1])
    expect(b[0].code).toBe('B1')
  })

  it('falls back to one group for a section with no numbered lines', () => {
    const one = objectiveGroups(null, syl.topics[0])
    expect(one).toHaveLength(1)
    expect(one[0].concepts.length).toBe(syl.topics[0].concepts.length)
  })
})

// Exam FM's page indents an objective's sub-list with a tab: those lines still
// belong to the numbered objective above them.
describe('objectiveGroups on a tab-indented page', () => {
  const md = readFileSync(join(__dirname, '../../../Exam FM-2 (SOA).md'), 'utf8')
  const meta = parseExamMetadata(md)!
  const syl = parseExamSyllabus(md, meta.examId, meta.examLabel, meta.examTopic, 'Exam FM-2 (SOA)')
  const page = parseExamPage(md)
  it('keeps a sub-list with its objective', () => {
    const i = syl.topics.findIndex(t => t.name === 'Bonds')
    const groups = objectiveGroups(page.objectives[i], syl.topics[i])
    expect(groups[1].concepts).toEqual(expect.arrayContaining(['Coupon', 'Term of Bond', 'Bonds']))
  })
})
