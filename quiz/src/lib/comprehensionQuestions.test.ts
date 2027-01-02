import { describe, it, expect } from 'vitest'
import { index, loaders } from 'virtual:comprehension-questions'
import { parseQuestion } from './questionParser'
import {
  advanceCheck, answerCheck, checkDone, isLastAnswer, loadComprehensionQuestions, startCheck,
} from './comprehensionQuestions'

const QS = [{ id: 'a', answer: 'A' }, { id: 'b', answer: 'B' }, { id: 'c', answer: 'C' }]

describe('a check', () => {
  it('ends once every question is answered right', () => {
    let s = startCheck(QS)
    for (const q of QS) {
      s = answerCheck(s, q, q.answer)
      expect(isLastAnswer(s)).toBe(q.id === 'c')
      s = advanceCheck(s)
    }
    expect(checkDone(s)).toBe(true)
    expect(s.missed).toEqual([])
  })

  it('asks a missed question again after the others', () => {
    let s = answerCheck(startCheck(QS), QS[0], 'D')
    expect(s.missed).toEqual(['a'])
    s = advanceCheck(s)
    expect(s.queue).toEqual(['b', 'c', 'a'])
    s = advanceCheck(answerCheck(s, QS[1], 'B'))
    s = advanceCheck(answerCheck(s, QS[2], 'C'))
    expect(checkDone(s)).toBe(false)
    s = answerCheck(s, QS[0], 'A')
    expect(isLastAnswer(s)).toBe(true)
    expect(checkDone(advanceCheck(s))).toBe(true)
  })

  it('takes one answer a question', () => {
    const s = answerCheck(startCheck(QS), QS[0], 'D')
    expect(answerCheck(s, QS[0], 'A')).toBe(s)
    expect(answerCheck(s, QS[1], 'B')).toBe(s)
  })
})

describe('the comprehension questions', () => {
  it('loads a concept’s three in id order, whatever its case', async () => {
    const qs = await loadComprehensionQuestions('discount factor')
    expect(qs.map(q => q.id)).toEqual(['fm-cq-001', 'fm-cq-002', 'fm-cq-003'])
    expect(qs[0].path).toBe('comprehension-questions/exam-fm/fm-cq-001.md')
    expect(qs[0].verification).toBeDefined()
    expect(await loadComprehensionQuestions('No Such Concept')).toEqual([])
  })

  it('every file is a four-option question on its own concept, with its key among the options', async () => {
    const seen = new Set<string>()
    for (const [folder, load] of Object.entries(loaders)) {
      const { default: byConcept } = await load()
      for (const [concept, files] of Object.entries(byConcept)) {
        expect(index[concept], concept).toBe(folder)
        expect(files.length, concept).toBeLessThanOrEqual(3)
        for (const raw of files) {
          const q = parseQuestion(raw)
          expect(q, raw.slice(0, 80)).not.toBeNull()
          if (!q) continue
          expect(seen.has(q.id), q.id).toBe(false)
          seen.add(q.id)
          expect(q.id).toMatch(/^[a-z0-9]+-cq-\d{3}$/)
          expect(q.topic.toLowerCase()).toBe(concept)
          expect(q.type).toBe('multiple-choice')
          expect(q.options.map(o => o.key)).toEqual(['A', 'B', 'C', 'D'])
          expect(['A', 'B', 'C', 'D']).toContain(q.answer)
          expect(q.wiki_link).toEqual([`Concepts/${q.topic.replace(/ /g, '+')}`])
          expect(q.explanation).toContain('**Why not the others**')
        }
      }
    }
    expect(seen.size).toBeGreaterThan(0)
  })
})
