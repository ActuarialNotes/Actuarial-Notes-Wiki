import { describe, expect, it } from 'vitest'
import {
  byDay,
  countStates,
  dayLabel,
  DEFAULT_FILTERS,
  filtersFrom,
  filtersInto,
  gradesFrom,
  historyEntry,
  todayHistory,
  historyResultPath,
  hoursMinutes,
  inServedOrder,
  kindOf,
  netMoves,
  rebuildQuiz,
  responseState,
  scoreColumns,
  scoreLabel,
  sessionKind,
  sittingTitle,
  sittingValue,
  spanStart,
  summarize,
  type ResponseRow,
  type SessionRow,
} from './quizHistory'
import type { Question } from './parser'

function session(over: Partial<SessionRow> = {}): SessionRow {
  return {
    id: 's1',
    mode: 'quiz',
    kind: 'quiz',
    sitting: null,
    exam: 'Exam 5',
    topic: 'Reserving',
    total_questions: 10,
    correct_count: 7,
    time_taken_seconds: 660,
    completed_at: '2026-12-09T15:40:00.000Z',
    points_earned: 7,
    points_possible: 10,
    ...over,
  }
}

function response(over: Partial<ResponseRow> = {}): ResponseRow {
  return {
    session_id: 's1',
    question_id: 'q1',
    chosen_answer: 'A',
    is_correct: true,
    credit: null,
    points: null,
    position: null,
    time_spent_seconds: 30,
    ...over,
  }
}

function question(id: string, over: Partial<Question> = {}): Question {
  return { id, exam: 'Exam 5', type: 'multiple-choice', stem: '', options: [], answer: 'A', wiki_link: [], points: 1, ...over } as unknown as Question
}

describe('what was sat', () => {
  it("is Today's session when the quiz has steps, else a Practice Exam or a quiz by its mode", () => {
    expect(sessionKind('quiz', ['fix', 'learn'])).toBe('session')
    expect(sessionKind('mock-exam', null)).toBe('practice-exam')
    expect(sessionKind('quiz', [])).toBe('quiz')
  })

  it('reads an old row by its mode and leaves answers banked one at a time out', () => {
    expect(kindOf({ kind: null, mode: 'mock-exam' })).toBe('practice-exam')
    expect(kindOf({ kind: null, mode: 'quiz' })).toBe('quiz')
    expect(kindOf({ kind: 'review', mode: 'quiz' })).toBeNull()
    expect(kindOf({ kind: 'session', mode: 'quiz' })).toBe('session')
  })

  it('names a paper by its season and year', () => {
    expect(sittingValue({ year: 2019, session: 'Spring' })).toBe('2019 Spring')
    expect(sittingValue({ year: 2019 })).toBe('2019')
    expect(sittingValue(null)).toBeNull()
    expect(sittingTitle('2019 Spring')).toBe('Spring 2019 paper')
    expect(sittingTitle('2019')).toBe('2019 paper')
  })
})

describe('a row of the list', () => {
  it('prints the score the results screen printed', () => {
    const entry = historyEntry(session({ points_earned: 38.25, points_possible: 55.5, total_questions: 30 }))!
    expect(scoreLabel(entry)).toBe('38.25 of 55.5 points')
    expect(scoreLabel(historyEntry(session())!)).toBe('7 of 10')
  })

  it('scores a row written before points were kept by its whole questions', () => {
    const entry = historyEntry(session({ points_earned: null, points_possible: null, correct_count: 4 }))!
    expect([entry.earned, entry.possible, entry.unitPoints]).toEqual([4, 10, true])
  })

  it("says a quiz's topic and a whole paper's name, and nothing for Today's session", () => {
    expect(historyEntry(session())!.detail).toBe('Reserving')
    expect(historyEntry(session({ kind: 'practice-exam', mode: 'mock-exam', sitting: '2019 Spring' }))!.detail).toBe('Spring 2019 paper')
    expect(historyEntry(session({ kind: 'session' }))!.detail).toBeNull()
    expect(historyEntry(session({ kind: 'review' }))).toBeNull()
  })
})

describe('answer states', () => {
  it('reads credit where kept, else right or wrong; no answer is unanswered', () => {
    expect(responseState(response({ credit: 0.5 }))).toBe('partial')
    expect(responseState(response({ credit: 1 }))).toBe('correct')
    expect(responseState(response({ is_correct: false }))).toBe('incorrect')
    expect(responseState(response({ chosen_answer: null }))).toBe('unanswered')
    expect(countStates([response(), response({ credit: 0 }), response({ chosen_answer: null })]))
      .toEqual({ correct: 1, incorrect: 1, partial: 0, unanswered: 1, ungraded: 0 })
  })
})

describe('filters', () => {
  it('round-trip through the address, leaving out the defaults', () => {
    const params = filtersInto(new URLSearchParams('x=1'), { kind: 'quiz', span: 90, allExams: true })
    expect(params.toString()).toBe('x=1&kind=quiz&span=90&exams=all')
    expect(filtersFrom(params)).toEqual({ kind: 'quiz', span: 90, allExams: true })
    expect(filtersInto(params, DEFAULT_FILTERS).toString()).toBe('x=1')
    expect(filtersFrom(new URLSearchParams('kind=nope&span=12'))).toEqual(DEFAULT_FILTERS)
  })

  it('reaches back a span of days, or forever', () => {
    const now = new Date('2026-12-09T12:00:00Z')
    expect(spanStart(7, now)).toBe('2026-12-02T12:00:00.000Z')
    expect(spanStart('all', now)).toBeNull()
  })
})

describe('the summary', () => {
  it('adds up the rows shown', () => {
    const a = historyEntry(session())!
    const b = historyEntry(session({ id: 's2', points_earned: 3, points_possible: 10, time_taken_seconds: null }))!
    expect(summarize([a, b])).toEqual({ quizzes: 2, questions: 20, pointsPct: 50, seconds: 660 })
    expect(summarize([]).pointsPct).toBeNull()
    expect(scoreColumns([a, b])).toEqual([0.3, 0.7])
  })
})

describe('words', () => {
  const now = new Date(2026, 11, 9, 20, 0)
  it('names the day as a reader says it', () => {
    expect(dayLabel(new Date(2026, 11, 9, 8).toISOString(), now)).toBe('Today')
    expect(dayLabel(new Date(2026, 11, 8, 23).toISOString(), now)).toBe('Yesterday')
    expect(dayLabel(new Date(2026, 11, 7, 9).toISOString(), now)).toBe('Mon, Dec 7')
    expect(dayLabel(new Date(2025, 11, 7, 9).toISOString(), now)).toBe('Dec 7, 2025')
  })

  it('groups rows under their day', () => {
    const at = (d: number) => ({ at: new Date(2026, 11, d, 9).toISOString() })
    expect(byDay([at(9), at(9), at(7)], now).map(g => [g.day, g.entries.length])).toEqual([['Today', 2], ['Mon, Dec 7', 1]])
  })

  it('prints time in hours and minutes', () => {
    expect(hoursMinutes(840)).toBe('14 min')
    expect(hoursMinutes(13_920)).toBe('3 hr 52 min')
    expect(hoursMinutes(7200)).toBe('2 hr')
  })

  it('addresses a quiz under the history', () => {
    expect(historyResultPath('abc')).toBe('/practice/history/abc')
  })
})

describe('one quiz, read back', () => {
  it('keeps the served order, by position where kept', () => {
    const rows = [response({ question_id: 'b', position: 1 }), response({ question_id: 'a', position: 0 }), response({ question_id: 'c' })]
    expect(inServedOrder(rows).map(r => r.question_id)).toEqual(['a', 'b', 'c'])
  })

  it('nets each concept to one move with its path, and drops one that came back', () => {
    const moves = netMoves([
      { exam_id: '5-1', concept_slug: 'Reinsurance', from_state: 'level1', to_state: 'level2', at: '2026-12-09T10:00:00.001Z' },
      { exam_id: '5-1', concept_slug: 'Reinsurance', from_state: 'new', to_state: 'level1', at: '2026-12-09T10:00:00.000Z' },
      { exam_id: '5-1', concept_slug: 'Data Issues', from_state: 'level2', to_state: 'level1', at: '2026-12-09T10:00:00.000Z' },
      { exam_id: '5-1', concept_slug: 'Data Issues', from_state: 'level1', to_state: 'level2', at: '2026-12-09T10:00:00.001Z' },
    ])
    expect(moves).toEqual([{ conceptSlug: 'Reinsurance', examId: '5-1', from: 'new', to: 'level2', path: ['level1', 'level2'] }])
  })

  it('keys the written grades as the quiz keyed them', () => {
    const bank = new Map<string, Question>([
      ['w', question('w', { type: 'multi-part', parts: [{ label: 'a' }, { label: 'b' }] } as Partial<Question>)],
      ['u', question('u', { type: 'multi-part', parts: [{ label: 'a', stem: '' }] } as Partial<Question>)],
      ['f', question('f', { type: 'free-entry' })],
    ])
    expect(gradesFrom([
      { question_id: 'w', part_label: 'b', grade: 'partial' },
      { question_id: 'u', part_label: null, grade: 'correct' },
      { question_id: 'f', part_label: null, grade: 'incorrect' },
      { question_id: 'gone', part_label: null, grade: 'correct' },
    ], bank)).toEqual({ w__b: 'partial', u__a: 'correct', f: 'incorrect' })
  })

  it('rebuilds the questions and answers, counting what left the bank', () => {
    const bank = new Map<string, Question>([['q1', question('q1')], ['q2', question('q2')]])
    const quiz = rebuildQuiz(
      [
        response({ question_id: 'q2', position: 1, chosen_answer: null }),
        response({ question_id: 'q1', position: 0, chosen_answer: 'B', time_spent_seconds: 12 }),
        response({ question_id: 'gone', position: 2 }),
      ],
      bank, [], [],
    )
    expect(quiz.questions.map(q => q.id)).toEqual(['q1', 'q2'])
    expect(quiz.responses).toEqual({ q1: { chosen: 'B', timeSpent: 12 } })
    expect(quiz.missing).toBe(1)
  })
})

describe('todayHistory', () => {
  it('counts the span, the points kept and the last three', () => {
    const entries = ['a', 'b', 'c', 'd'].map(id => historyEntry(session({ id }))!)
    const shown = todayHistory(entries)
    expect(shown.count).toBe(4)
    expect(shown.keptPct).toBe(70)
    expect(shown.recent.map(e => e.id)).toEqual(['a', 'b', 'c'])
    expect(todayHistory([])).toEqual({ count: 0, keptPct: null, recent: [] })
  })
})
