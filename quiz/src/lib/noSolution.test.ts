// A question published without a solution, and with none here yet: it can be
// sat on its paper, found and read, and never counts for or against the reader.
import { describe, expect, it } from 'vitest'
import { mainConceptsByExam, pointsForConcepts } from './masteryCredit'
import { drawIds, drawable, type QuestionResult } from './oneSearch'
import { parseQuestion } from './questionParser'
import { filterQuestions, type Question } from './parser'
import { tallyStates } from './paperResults'
import { paperScore } from './practiceExamEstimate'
import { bankMix, quizBankInfo } from './quizBankInfo'
import { quizPoints, scoredQuestions } from './quizScore'
import { answerCounts, countsLabel, finalSegments, sessionSegments } from './sessionProgress'
import { defaultQuestionsFilter, questionsChips, toFix } from './sessionResults'
import { pickSimilarQuestion } from './similarQuestion'
import { noAnswerNote, noAnswerText, ungradedWrittenParts } from './writtenAnswer'
import { questionMarkdown } from './seoQuestions'

const file = (id: string, noSolution: boolean) => `---
id: ${id}
exam: "Exam F2FIE"
topic: "Duration"
learning_objective: "1. Something"
difficulty: medium
type: multi-part
${noSolution ? 'no_solution: true\n' : ''}wiki_link:
  - "Concepts/Duration"
points: 4
year: 2024
session: "Fall"
---

The setup.

## Part A (4 points)

Describe it.

### Explanation

${noSolution ? 'No answer yet. The CIA published this paper without solutions.' : 'Duration is the weighted time.'}
`
const without = parseQuestion(file('a-q1', true))!
const solved = parseQuestion(file('a-q2', false))!
const both: Question[] = [without, solved]
const answered = { 'a-q1': { chosen: '{"a":"x"}' }, 'a-q2': { chosen: '{"a":"x"}' } }
const label = solved.parts![0].label
const grades = { [`a-q2__${label}`]: 'correct' as const }

describe('a question with no answer yet', () => {
  it('is read off its frontmatter', () => {
    expect(without.no_solution).toBe(true)
    expect(solved.no_solution).toBeUndefined()
  })

  it('is on its paper, in a search and by id, and in no draw', () => {
    const ids = (filters: Parameters<typeof filterQuestions>[1]) => filterQuestions(both, filters).map(q => q.id)
    expect(ids({ exam: 'Exam F2FIE' })).toEqual(['a-q2'])
    expect(ids({ concept: 'Duration' })).toEqual(['a-q2'])
    expect(ids({ exam: 'Exam F2FIE', year: 2024, session: 'Fall' })).toEqual(['a-q1', 'a-q2'])
    expect(ids({ exam: 'Exam F2FIE', year: 2024, syllabusOnly: true })).toEqual(['a-q1', 'a-q2'])
    expect(ids({ ids: ['a-q1'] })).toEqual(['a-q1'])
    expect(pickSimilarQuestion(solved, both)).toBeNull()
  })

  it('is left out of a random practice, unless nothing in the list has an answer', () => {
    const rows = both.map(question => ({ question, otherExam: null })) as QuestionResult[]
    expect(drawIds(rows, 5)).toEqual(['a-q2'])
    expect(drawable([rows[0]])).toHaveLength(1)
  })

  it('asks for no grade and is out of the score in every mode', () => {
    expect(ungradedWrittenParts(without, {})).toEqual([])
    for (const mode of ['quiz', 'mock-exam']) {
      const points = quizPoints(scoredQuestions(both, answered, mode, grades), answered, grades)
      expect([points.earned, points.possible]).toEqual([4, 4])
    }
    expect(paperScore(both, answered, grades)).toMatchObject({ earned: 4, possible: 4, ungraded: [] })
  })

  it('has no verdict in the bar, the counts, what to fix or the paper’s result', () => {
    const states = finalSegments(both, answered, grades)
    expect(states).toEqual(['ungraded', 'correct'])
    expect(toFix('ungraded')).toBe(false)
    expect(questionsChips(states)).toEqual([])
    expect(defaultQuestionsFilter(states)).toBe('all')
    expect(countsLabel(answerCounts(states))).toBe('1 correct, 1 with no answer yet')
    expect(tallyStates(states, 't')).toEqual({ correct: 1, incorrect: 0, partial: 0, unanswered: 0, at: 't' })
    expect(sessionSegments({ questions: both, responses: answered, currentIndex: 1, revealed: true })[0].state).toBe('answered')
  })

  it('does not count towards its concepts’ questions', () => {
    expect(mainConceptsByExam([without]).size).toBe(0)
    expect(pointsForConcepts(without, ['Duration'])).toEqual([])
  })

  it('is counted apart from what a quiz can draw', () => {
    const info = quizBankInfo(both, 'Exam F2FIE')
    expect([info.total, info.noSolution]).toEqual([1, 1])
    expect(bankMix(info).find(p => p.key === 'noSolution')).toMatchObject({ label: 'No answer yet', count: 1 })
  })

  it('says so in its solution’s place', () => {
    expect(noAnswerText(without)).toBe('No answer yet. The CIA published this paper without solutions.')
    expect(noAnswerText({ parts: [{ ...without.parts![0], explanation: 'No solutions deemed sufficient were available.' }] }))
      .toBe('No answer yet. No solutions deemed sufficient were available.')
    expect(noAnswerNote([without])).toBe("No answer yet. The CIA published this paper without solutions. Your answers won't be scored.")
    expect(noAnswerNote(both)).toBe("1 question has no answer yet and won't be scored.")
    expect(noAnswerNote([solved])).toBeNull()
    expect(questionMarkdown(without)).toContain('No answer yet')
  })
})
