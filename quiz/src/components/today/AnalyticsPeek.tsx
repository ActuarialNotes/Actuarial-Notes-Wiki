// Analytics as Today shows it before the screen is opened: the tile's small
// chart on a phone, and on desktop the one thing to do about it, the
// biggest win (docs/redesign-spec.md §4.1). Lazy, with the Analytics screen:
// it reads the answer history, which Today's first paint doesn't wait for.

import { useMemo } from 'react'
import { useNavigate } from 'react-router-dom'
import { Button } from '@/components/ui/button'
import { useQuizBuilderSettings } from '@/hooks/useQuizBuilderSettings'
import { biggestWin, conceptCosts, practiceFor } from '@/lib/analyticsInsights'
import { quizLaunchUrl, storeSelectedIds } from '@/lib/quizBuilder'
import { cn } from '@/lib/utils'
import type { AccuracyTrends } from '@/hooks/useAccuracyTrend'
import type { AnswerRow } from '@/lib/accuracyTrend'
import type { Question } from '@/lib/parser'
import { formatMarks } from '@/lib/analyticsSummary'
import { rowsInSpan, sectionLeaks } from '@/lib/performanceAnalytics'
import { todayISO } from '@/lib/studyPlan'
import { answerMarks, winHeadline } from '@/lib/todayAnalytics'
import type { WikiExamSyllabus } from '@/lib/wikiParser'
import { AnswerMarks } from './AnalyticsScreen'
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
 * what to do about it: the concept costing the most marks, in one sentence,
 * with Practice and Read it. The figures behind it (accuracy, pace, marks
 * lost by section) are the overlay's, one tap away.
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
  const navigate = useNavigate()
  const quizSettings = useQuizBuilderSettings('quiz')
  const today = todayISO()
  const bank = useMemo(() => questions.filter(q => q.exam === examLabel), [questions, examLabel])
  const examQuestions = useMemo(() => new Map(bank.map(q => [q.id, q])), [bank])
  const spanRows = useMemo(
    () => rowsInSpan(rows, today, { span: PEEK_SPAN }).filter(r => examQuestions.has(r.question_id)),
    [rows, today, examQuestions],
  )
  const leaks = useMemo(() => sectionLeaks(spanRows, examQuestions, syllabus), [spanRows, examQuestions, syllabus])
  const costs = useMemo(() => conceptCosts(spanRows, examQuestions, syllabus, leaks), [spanRows, examQuestions, syllabus, leaks])
  const win = useMemo(() => biggestWin(spanRows, bank, syllabus, costs), [spanRows, bank, syllabus, costs])
  // With no concept to name yet, the section losing the most marks leads.
  const topSection = leaks.find(l => l.marksLost !== null && l.marksLost > 0) ?? null
  const sectionPractice = useMemo(
    () => (topSection ? practiceFor(topSection.concepts, bank, spanRows).ids : []),
    [topSection, bank, spanRows],
  )

  function practice(ids: readonly string[]) {
    if (ids.length === 0) return
    storeSelectedIds(ids)
    navigate(quizLaunchUrl(
      { kind: 'plan', count: ids.length },
      { mode: 'quiz', reveal: quizSettings.reveal, links: quizSettings.conceptLinks ? '1' : '0', timed: quizSettings.timed },
    ))
  }

  const practiceIds = win ? win.practice : sectionPractice

  return (
    <section aria-label="Priority study area" data-testid="today-priority" className="flex flex-col gap-2">
      {win ? (
        <>
          <p className="text-lg font-bold leading-snug">{winHeadline(win.name, win.marks)}</p>
          <p className="text-[15px] leading-normal">
            You missed {win.answered - win.correct} of {win.answered} on it, in {win.section}. It goes first in Fix mistakes.
          </p>
        </>
      ) : topSection ? (
        <p className="text-lg font-bold leading-snug">
          {topSection.name} is losing you the most marks: about {formatMarks(topSection.marksLost ?? 0)} out of 100.
        </p>
      ) : (
        <p className="text-[15px] leading-normal">
          Answer a few more questions in each section to see where you are losing the most marks.
        </p>
      )}
      {practiceIds.length > 0 && (
        <div className="flex items-center gap-2.5 pt-2">
          <Button variant="edge" onClick={() => practice(practiceIds)}>
            Practice {practiceIds.length}
          </Button>
          {win && onConcept && (
            <Button variant="edge" onClick={() => onConcept(win.name)}>Read it</Button>
          )}
        </div>
      )}
    </section>
  )
}
