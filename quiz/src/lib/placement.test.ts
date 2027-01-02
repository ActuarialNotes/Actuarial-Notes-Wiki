import { describe, expect, it } from 'vitest'
import rawQuestions from 'virtual:placement-questions'
import syllabi from 'virtual:exam-syllabi'
import { loadQuestions } from './parsedQuestions'
import { filterQuestions } from './parser'
import { parseQuestion } from './questionParser'
import { wikiExamIdToProgressKey } from './wikiParser'
import {
  PLACEMENT_EXAMS, fromStart, hasPlacement, loadPlacement, parsePlacements, placedObjective, placementFirstQuestion, placementLength,
  placementQuizUrl, readPlacement, savePlacement,
} from './placement'

const R = true
const W = false

describe('the search', () => {
  it('opens in the middle, and every path ends on the first objective not known', () => {
    expect(readPlacement(5, []).ask).toBe(2)
    const ends: [boolean[], number][] = [
      [[R, R], 5], [[R, W, R], 4], [[R, W, W], 3], [[W, R], 2], [[W, W, R], 1], [[W, W, W], 0],
    ]
    for (const [answers, start] of ends) {
      const view = readPlacement(5, answers)
      expect(view.ask, String(answers)).toBeNull()
      expect(view.start, String(answers)).toBe(start)
      expect(view.seen.size).toBe(answers.length)
    }
  })

  it('a reader who knows the first n objectives starts on the next', () => {
    for (let count = 1; count <= 9; count++) {
      for (let known = 0; known <= count; known++) {
        const answers: boolean[] = []
        for (let v = readPlacement(count, answers); v.ask !== null; v = readPlacement(count, answers)) answers.push(v.ask < known)
        expect(readPlacement(count, answers).start).toBe(known)
      }
    }
  })

  it('says how many questions are left to come', () => {
    expect(placementLength(5, [])).toEqual({ min: 2, max: 3 })
    expect(placementLength(5, [W, W])).toEqual({ min: 3, max: 3 })
    expect(placementLength(5, [R, R])).toEqual({ min: 2, max: 2 })
  })

  it('ignores answers past the end', () => {
    expect(readPlacement(5, [R, R, W, W]).start).toBe(5)
  })
})

describe('the exams', () => {
  it('has a test for the exam Practice opens on', () => {
    expect(hasPlacement('FM')).toBe(true)
    expect(hasPlacement('P')).toBe(false)
  })

  for (const [key, exam] of Object.entries(PLACEMENT_EXAMS)) {
    it(`${key}: a step for each learning objective of its syllabus, in order`, () => {
      const syllabus = syllabi.find(s => s.examId === exam.examId)!
      expect(wikiExamIdToProgressKey(syllabus.examId)).toBe(key)
      expect(exam.steps.map(s => s.objective)).toEqual(syllabus.topics.map(t => t.name))
    })

    it(`${key}: each check is an easy question on its objective`, () => {
      const questions = rawQuestions[key].map(raw => parseQuestion(raw)!)
      expect(questions.map(q => q.id)).toEqual(exam.steps.map(s => s.check))
      questions.forEach((q, i) => {
        expect(q.learning_objective).toBe(exam.steps[i].objective)
        expect(q.difficulty).toBe('easy')
        expect(q.options.map(o => o.key)).toContain(q.answer)
      })
    })

    it(`${key}: each first question is a fact-checked one on its objective that a quiz can serve`, async () => {
      const all = await loadQuestions({ ids: [...exam.steps.map(s => s.first), exam.mix] })
      for (const step of exam.steps) {
        const [q] = filterQuestions(all, { ids: [step.first] })
        expect(q, step.first).toBeDefined()
        expect(q.type).toBe('multiple-choice')
        expect(q.learning_objective).toBe(step.objective)
        expect(q.verification?.status).toBe('verified')
      }
      expect(filterQuestions(all, { ids: [exam.mix] })).toHaveLength(1)
    }, 60_000)
  }

  it('opens the question itself, with the answer shown as it goes', () => {
    const fm = PLACEMENT_EXAMS.FM
    expect(placementQuizUrl(fm, 2)).toBe('/quiz?ids=fm-212&mode=quiz&reveal=during&placement=1')
    expect(placementQuizUrl(fm, 5)).toContain(`ids=${fm.mix}`)
  })
})

describe('what Today learns next', () => {
  const topics = [
    { name: 'One', concepts: [{ name: 'A' }, { name: 'B' }] },
    { name: 'Two', concepts: [{ name: 'b' }, { name: 'C' }] },
    { name: 'Three', concepts: [{ name: 'D' }] },
  ]
  it('begins at the start, and keeps what came before for after', () => {
    expect(fromStart(['A', 'B', 'C', 'D'], topics, 'Two')).toEqual(['C', 'D', 'A', 'B'])
    expect(fromStart(['A', 'C', 'D'], topics, 'Three')).toEqual(['D', 'A', 'C'])
  })
  it('is syllabus order with no start, the first objective, or one it doesn’t know', () => {
    for (const start of [null, 'One', 'Nine']) expect(fromStart(['A', 'B', 'C', 'D'], topics, start)).toEqual(['A', 'B', 'C', 'D'])
  })
})

describe('what the browser keeps', () => {
  const store = () => {
    const map = new Map<string, string>()
    return { getItem: (k: string) => map.get(k) ?? null, setItem: (k: string, v: string) => { map.set(k, v) } }
  }
  it('is the answers, by exam', () => {
    const s = store()
    expect(loadPlacement('FM', s)).toEqual({ answers: [] })
    savePlacement('FM', { answers: [R, W] }, s)
    expect(loadPlacement('FM', s)).toEqual({ answers: [R, W] })
    expect(placedObjective('FM', s)).toBeNull()
    savePlacement('FM', { answers: [R, W, W] }, s)
    expect(placedObjective('FM', s)).toBe('Bonds')
    savePlacement('FM', { answers: [R, W, W], fromBeginning: true }, s)
    expect(placedObjective('FM', s)).toBeNull()
    savePlacement('FM', { answers: [R, R] }, s)
    expect(placedObjective('FM', s)).toBeNull()
    expect(placedObjective('P', s)).toBeNull()
  })
  it('knows the question it led to', () => {
    const s = store()
    expect(placementFirstQuestion('FM', s)).toBeNull()
    savePlacement('FM', { answers: [R, W, W] }, s)
    expect(placementFirstQuestion('FM', s)).toBe('fm-281')
    savePlacement('FM', { answers: [R, W, W], fromBeginning: true }, s)
    expect(placementFirstQuestion('FM', s)).toBe('fm-an-001')
    savePlacement('FM', { answers: [R, R] }, s)
    expect(placementFirstQuestion('FM', s)).toBe('fm-153')
  })
  it('reads anything else as nothing', () => {
    for (const raw of [null, 'x', '[]', '{"FM":{"answers":[1]}}', '{"FM":null}']) expect(parsePlacements(raw)).toEqual({})
  })
})
