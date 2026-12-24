// Analytics as Today shows it before the screen is opened: the tile's small
// chart on a phone, and on desktop the one question to do next (docs/redesign-spec.md §4.1). Lazy, with the Analytics screen:
// it reads the answer history, which Today's first paint doesn't wait for.

import { useMemo } from 'react'
import { focusQuestion } from '@/lib/analyticsInsights'
import { cn } from '@/lib/utils'
import type { AccuracyTrends } from '@/hooks/useAccuracyTrend'
import type { AnswerRow } from '@/lib/accuracyTrend'
import type { Question } from '@/lib/parser'
import { rowsInSpan } from '@/lib/performanceAnalytics'
import { todayISO } from '@/lib/studyPlan'
import { answerMarks } from '@/lib/todayAnalytics'
import type { WikiExamSyllabus } from '@/lib/wikiParser'
import { AnswerMarks } from './AnalyticsScreen'
import { FocusQuestionCard } from './FocusQuestion'
import { DEBRIEF_SPAN, debriefOf } from '@/lib/todayDebrief'

/** The span Today's tile and summary cover. */
export const PEEK_SPAN = 30

/**
 * The Analytics tile's figure and dots: the past week's accuracy on the exam
 * in focus, its change on the week before, and every answer as a dot (green
 * right, red missed), oldest first.
 */
export function AnalyticsTilePeek({
  trends, rows, examLabel, questions,
}: {
  trends: AccuracyTrends
  rows: readonly AnswerRow[]
  examLabel: string
  questions: readonly Question[]
}) {
  const today = todayISO()
  const d = useMemo(() => debriefOf(trends[DEBRIEF_SPAN]), [trends])
  const marks = useMemo(() => {
    const ids = new Set(questions.filter(q => q.exam === examLabel).map(q => q.id))
    return answerMarks(rowsInSpan(rows, today, { span: DEBRIEF_SPAN }).filter(r => ids.has(r.question_id)))
  }, [rows, questions, examLabel, today])
  return (
    <>
      <span className="flex items-baseline gap-1.5">
        <span className="text-2xl font-bold leading-none tabular-nums">{d.percent === null ? '–' : `${d.percent}%`}</span>
        {d.change !== null && d.change !== 0 && (
          <span aria-hidden="true" className={cn('text-sm font-bold tabular-nums', d.change > 0 ? 'text-answer-correct' : 'text-answer-incorrect')}>
            {d.change > 0 ? '▲' : '▼'}{Math.abs(d.change)}
          </span>
        )}
      </span>
      {marks.length > 0
        ? <span aria-hidden="true" className="w-full"><AnswerMarks small marks={marks} label="Answers" /></span>
        : <span aria-hidden="true" className="flex h-4 items-end"><span className="h-0.5 flex-1 bg-border" /></span>}
    </>
  )
}

/**
 * Analytics on Today's wide layout (docs/redesign-spec.md §4.1), folded to
 * what to do about it: the one question to do next. The figures behind it are
 * the overlay's, one tap away.
 */
export function AnalyticsPanel({
  rows, examLabel, syllabus, questions, onConcept,
}: {
  rows: readonly AnswerRow[]
  examLabel: string
  syllabus: WikiExamSyllabus
  questions: readonly Question[]
  /** Opens a concept in the reader. */
  onConcept?: (name: string) => void
}) {
  const today = todayISO()
  const bank = useMemo(() => questions.filter(q => q.exam === examLabel), [questions, examLabel])
  const examQuestions = useMemo(() => new Map(bank.map(q => [q.id, q])), [bank])
  const focus = useMemo(
    () => focusQuestion(rowsInSpan(rows, today, { span: PEEK_SPAN }).filter(r => examQuestions.has(r.question_id)), bank, syllabus),
    [rows, today, examQuestions, bank, syllabus],
  )
  if (!focus) return <p className="text-[15px] leading-normal">No missed questions to fix from the past {PEEK_SPAN} days.</p>
  return (
    <div data-testid="today-priority">
      <FocusQuestionCard quiet focus={focus} question={examQuestions.get(focus.questionId)!} onConcept={onConcept} />
    </div>
  )
}
