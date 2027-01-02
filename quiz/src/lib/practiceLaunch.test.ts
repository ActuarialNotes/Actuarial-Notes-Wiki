import { describe, expect, it } from 'vitest'
import examSyllabi from 'virtual:exam-syllabi'
import { conceptPracticeUrl, objectivePracticeUrl, practiceExams, questionCountLabel } from './practiceLaunch'
import { examIdFromFile } from './wikiRoutes'

const settings = { mode: 'quiz', reveal: 'during', links: '1', timed: false } as const

describe('practiceLaunch', () => {
  it("opens the search on a concept's questions, named the way the Concepts filter names it", () => {
    expect(conceptPracticeUrl('Bayes Theorem')).toBe('/search?tab=questions&concept=Bayes+Theorem')
    expect(conceptPracticeUrl('Law of Total Probability'))
      .toBe('/search?tab=questions&concept=Law+Of+Total+Probability')
    expect(conceptPracticeUrl('Option Greeks', 'Exam INV-201'))
      .toBe('/search?tab=questions&concept=Option+Greeks&exam=Exam+INV-201')
  })

  it("puts the page's exam first, then the exam in focus, then the exams that name the concept", () => {
    const inv = examSyllabi.find(s => s.examId === 'INV-201')!
    const fm = examSyllabi.find(s => s.fileName?.startsWith('Exam FM'))!
    const exams = (path: string, focus: typeof inv | null) =>
      practiceExams({ concept: 'Option Greeks', path, focus, syllabi: examSyllabi })
    expect(exams(`/wiki/exam/${encodeURIComponent(inv.fileName!)}?concept=Option+Greeks`, fm).slice(0, 2))
      .toEqual(['Exam INV-201', 'Financial Mathematics'])
    expect(exams(`/wiki/concept/Option+Greeks?from=${examIdFromFile(inv.fileName!)}`, fm)[0]).toBe('Exam INV-201')
    expect(exams('/wiki/concept/Option+Greeks', inv)[0]).toBe('Exam INV-201')
    expect(exams('/practice/quiz?topic=Probability', inv).slice(0, 2)).toEqual(['Probability', 'Exam INV-201'])
    expect(exams('/wiki/concept/Option+Greeks', null)).toContain('Exam INV-201')
  })

  it('starts an objective from the exam bank, on its concepts', () => {
    expect(objectivePracticeUrl('Probability', ['Event', 'Sample Space'], 3, settings))
      .toBe('/quiz?exam=Probability&mode=quiz&reveal=during&links=1&concepts=Event%2CSample+Space&count=3')
    expect(objectivePracticeUrl('Probability', ['Event'], 40, { ...settings, timed: true }))
      .toBe('/quiz?exam=Probability&mode=quiz&reveal=during&links=1&timed=1&concepts=Event&count=10')
  })

  it('counts questions in words', () => {
    expect(questionCountLabel(1)).toBe('1 question')
    expect(questionCountLabel(1520)).toBe('1,520 questions')
  })
})
