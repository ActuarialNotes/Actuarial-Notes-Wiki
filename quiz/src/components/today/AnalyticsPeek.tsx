// Analytics as Today shows it before the screen is opened: the tile's small
// chart on a phone, and on desktop two cards, Accuracy and Priority study
// area (docs/redesign-spec.md §4.1). Lazy, with the Analytics screen:
// it reads the answer history, which Today's first paint doesn't wait for.

import { useMemo } from 'react'
import { useNavigate } from 'react-router-dom'
import { ChevronRight, Target } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { OUTLINE_TILE } from '@/components/ui/OutlineCard'
import { useQuizBuilderSettings } from '@/hooks/useQuizBuilderSettings'
import { accuracyPercent, spanChange } from '@/lib/accuracyTrend'
import { biggestWin, conceptCosts, practiceFor } from '@/lib/analyticsInsights'
import { quizLaunchUrl, storeSelectedIds } from '@/lib/quizBuilder'
import { cn } from '@/lib/utils'
import type { AccuracyTrends } from '@/hooks/useAccuracyTrend'
import type { AnswerRow } from '@/lib/accuracyTrend'
import type { Question } from '@/lib/parser'
import { formatMarks } from '@/lib/analyticsSummary'
import { clock, pacing, rowsInSpan, sectionLeaks } from '@/lib/performanceAnalytics'
import { todayISO } from '@/lib/studyPlan'
import { accuracyColumns, answerMarks, marksBars, paceReadout, tileColumns, totalMarksLost, winHeadline } from '@/lib/todayAnalytics'
import type { WikiExamSyllabus } from '@/lib/wikiParser'
import { ANSWER_FILL } from '@/lib/answerState'
import { AnalyticsTileChart, AnswerMarks, Columns } from './AnalyticsScreen'
import { DEBRIEF_SPAN, debriefDays, debriefOf } from '@/lib/todayDebrief'

/** The span Today's tile and summary cover. */
export const PEEK_SPAN = 30

export function AnalyticsTilePeek({ trends }: { trends: AccuracyTrends }) {
  const columns = useMemo(() => tileColumns(trends[PEEK_SPAN]), [trends])
  return <AnalyticsTileChart columns={columns} />
}

function Figure({ label, value }: { label: string; value: string }) {
  return (
    <span className="flex flex-col gap-1">
      <span className="text-sm">{label}</span>
      <span className="text-[28px] font-bold leading-none tabular-nums">{value}</span>
    </span>
  )
}

const CARD = cn(OUTLINE_TILE, 'flex min-w-0 flex-col gap-3 p-5')
/** The sections the priority card lists under its headline. */
const SECTIONS_SHOWN = 3

/**
 * Analytics on Today's wide layout (docs/redesign-spec.md §4.1): two cards,
 * **Accuracy** (the figure, its change, pace, marks lost and the answers day
 * by day) and **Priority study area** (the concept costing the most marks,
 * with Practice, and the sections losing the most). Either card's heading
 * opens the overlay.
 */
export function AnalyticsPanel({
  trends, rows, examLabel, syllabus, questions, onOpen, onConcept,
}: {
  trends: AccuracyTrends
  rows: readonly AnswerRow[]
  examLabel: string
  syllabus: WikiExamSyllabus
  questions: readonly Question[]
  /** Opens the Analytics overlay. */
  onOpen: () => void
  /** Opens a concept in the reader. */
  onConcept?: (name: string) => void
}) {
  const navigate = useNavigate()
  const quizSettings = useQuizBuilderSettings('quiz')
  const today = todayISO()
  const trend = trends[PEEK_SPAN]
  const percent = accuracyPercent(trend.total)
  const change = spanChange(trend)
  const bank = useMemo(() => questions.filter(q => q.exam === examLabel), [questions, examLabel])
  const examQuestions = useMemo(() => new Map(bank.map(q => [q.id, q])), [bank])
  const spanRows = useMemo(
    () => rowsInSpan(rows, today, { span: PEEK_SPAN }).filter(r => examQuestions.has(r.question_id)),
    [rows, today, examQuestions],
  )
  const pace = useMemo(() => paceReadout(pacing(spanRows, examQuestions, examLabel)), [spanRows, examQuestions, examLabel])
  const leaks = useMemo(() => sectionLeaks(spanRows, examQuestions, syllabus), [spanRows, examQuestions, syllabus])
  const lost = totalMarksLost(leaks)
  const costs = useMemo(() => conceptCosts(spanRows, examQuestions, syllabus, leaks), [spanRows, examQuestions, syllabus, leaks])
  const win = useMemo(() => biggestWin(spanRows, bank, syllabus, costs), [spanRows, bank, syllabus, costs])
  const bars = useMemo(() => marksBars(leaks).slice(0, SECTIONS_SHOWN), [leaks])
  const columns = useMemo(() => accuracyColumns(trend, today, { height: 96 }), [trend, today])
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

  const head = (label: string) => (
    <button
      type="button"
      onClick={onOpen}
      aria-haspopup="dialog"
      className="-m-1 flex items-center justify-between rounded-md p-1 text-left text-sm font-semibold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
    >
      {label}
      <ChevronRight className="h-3.5 w-3.5" strokeWidth={2.5} aria-hidden="true" />
    </button>
  )

  return (
    <div className="grid gap-3 xl:grid-cols-2">
      <section aria-label="Accuracy" className={CARD}>
        {head(`Accuracy, past ${PEEK_SPAN} days`)}
        <div className="flex flex-wrap items-end justify-between gap-x-5 gap-y-3">
          <span className="flex items-baseline gap-2">
            <span className="text-[40px] font-bold leading-none tracking-tight tabular-nums">{percent === null ? '–' : `${percent}%`}</span>
            {change !== null && change !== 0 && (
              <span className={cn('text-sm font-bold tabular-nums', change > 0 ? 'text-answer-correct' : 'text-answer-incorrect')}>
                <span aria-hidden="true">{change > 0 ? '▲' : '▼'} {Math.abs(change)}</span>
                <span className="sr-only">{change > 0 ? 'Up' : 'Down'} {Math.abs(change)} points on the {PEEK_SPAN} days before</span>
              </span>
            )}
          </span>
          <span className="flex gap-5">
            {pace && <Figure label={pace.per === 'point' ? 'Pace per point' : 'Pace'} value={clock(pace.median)} />}
            {lost !== null && <Figure label="Marks lost" value={formatMarks(lost)} />}
          </span>
        </div>
        <span
          role="img"
          aria-label={`Answers each day over ${PEEK_SPAN} days, right in green and missed in red. ${trend.total.correct} of ${trend.total.answered} right.`}
          className="mt-auto flex h-[96px] items-end"
        >
          <Columns columns={columns} gap={3} segmentGap={2} />
        </span>
        <span className="text-sm tabular-nums">{trend.total.correct} of {trend.total.answered} right</span>
      </section>

      <section aria-label="Priority study area" data-testid="today-priority" className={cn(CARD, 'border-[1.5px] border-foreground')}>
        {head('Priority study area')}
        {win ? (
          <>
            <p className="text-lg font-bold leading-snug">{winHeadline(win.name, win.marks)}</p>
            <p className="text-sm leading-normal">
              You missed {win.answered - win.correct} of {win.answered} on it, in {win.section}.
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
        {bars.some(b => b.marksLost !== null) && (
          <ul className="flex flex-col gap-2">
            {bars.map(b => (
              <li key={b.name} className="grid grid-cols-[minmax(0,1fr)_auto] items-end gap-x-3">
                <span className="flex min-w-0 flex-col gap-1">
                  <span className="truncate text-sm">{b.name}</span>
                  <span aria-hidden="true" className="flex h-2 overflow-hidden rounded bg-border" style={{ width: `${b.width}%` }}>
                    {b.lost !== null && (
                      <>
                        <span className="bg-foreground" style={{ width: `${100 - b.lost}%` }} />
                        <span className={ANSWER_FILL.incorrect} style={{ width: `${b.lost}%` }} />
                      </>
                    )}
                  </span>
                </span>
                <span className="text-right text-sm font-bold tabular-nums">
                  {b.marksLost === null ? '–' : formatMarks(b.marksLost)}
                  <span className="sr-only"> marks lost</span>
                </span>
              </li>
            ))}
          </ul>
        )}
        {(win || sectionPractice.length > 0) && (
          <div className="mt-auto flex items-center gap-2.5 pt-1">
            <Button
              className="flex-1"
              onClick={() => practice(win ? win.practice : sectionPractice)}
            >
              Practice {win ? win.practice.length : sectionPractice.length}
            </Button>
            {win && onConcept && (
              <Button variant="edge" onClick={() => onConcept(win.name)}>Read it</Button>
            )}
          </div>
        )}
      </section>
    </div>
  )
}

/**
 * The performance debrief at the top of Today (Pro), drawn rather than told:
 * the past week's accuracy with its change on the week before, the week's
 * days as circles (filled where studied), every answer as a dot (green right,
 * red missed) and the concept costing the most marks behind a target. The
 * heading, the accuracy and the dots open the Analytics overlay, the circles
 * the Days practised overlay, and the concept opens in the reader.
 */
export function DebriefCard({
  trends, rows, examLabel, syllabus, questions, onOpen, onDays, onConcept, className,
}: {
  trends: AccuracyTrends
  rows: readonly AnswerRow[]
  examLabel: string
  syllabus: WikiExamSyllabus
  questions: readonly Question[]
  onOpen: () => void
  /** Opens the Days practised overlay. */
  onDays: () => void
  onConcept?: (name: string) => void
  className?: string
}) {
  const today = todayISO()
  const trend = trends[DEBRIEF_SPAN]
  const d = useMemo(() => debriefOf(trend), [trend])
  const week = useMemo(() => debriefDays(trend, today), [trend, today])
  const bank = useMemo(() => questions.filter(q => q.exam === examLabel), [questions, examLabel])
  const spanRows = useMemo(() => {
    const ids = new Set(bank.map(q => q.id))
    return rowsInSpan(rows, today, { span: DEBRIEF_SPAN }).filter(r => ids.has(r.question_id))
  }, [rows, bank, today])
  const marks = useMemo(() => answerMarks(spanRows), [spanRows])
  const win = useMemo(() => biggestWin(spanRows, bank, syllabus), [spanRows, bank, syllabus])

  return (
    <section aria-label="Your past 7 days" data-testid="today-debrief" className={cn(OUTLINE_TILE, 'flex flex-col gap-3 px-5 py-4', className)}>
      <button
        type="button"
        onClick={onOpen}
        aria-haspopup="dialog"
        className="-m-1 flex items-center justify-between rounded-md p-1 text-left text-sm font-semibold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
      >
        Your past {DEBRIEF_SPAN} days
        <ChevronRight className="h-3.5 w-3.5" strokeWidth={2.5} aria-hidden="true" />
      </button>
      <div className="flex items-stretch justify-between gap-4">
        <button
          type="button"
          onClick={onOpen}
          aria-haspopup="dialog"
          aria-label={d.percent === null
            ? 'Analytics: no answers this week'
            : `Analytics: ${d.percent}% accuracy, ${d.correct} of ${d.answered} answers right${d.change ? `, ${d.change > 0 ? 'up' : 'down'} ${Math.abs(d.change)} points on the week before` : ''}`}
          data-testid="today-debrief-accuracy"
          className="-m-1 flex min-w-0 flex-1 flex-col items-start gap-2.5 rounded-lg p-1 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
        >
          <span className="flex items-baseline gap-1.5">
            <span className="text-[34px] font-bold leading-none tabular-nums">{d.percent === null ? '–' : `${d.percent}%`}</span>
            {d.change !== null && d.change !== 0 && (
              <span aria-hidden="true" className={cn('text-sm font-bold tabular-nums', d.change > 0 ? 'text-answer-correct' : 'text-answer-incorrect')}>
                {d.change > 0 ? '▲' : '▼'}{Math.abs(d.change)}
              </span>
            )}
          </span>
          {marks.length > 0 && <span aria-hidden="true" className="w-full"><AnswerMarks small marks={marks} label="Answers" /></span>}
        </button>
        <button
          type="button"
          onClick={onDays}
          aria-haspopup="dialog"
          aria-label={`Days practised: ${d.daysStudied} of the past ${DEBRIEF_SPAN} days`}
          data-testid="today-debrief-days"
          className="-m-1 flex shrink-0 items-start gap-1.5 self-start rounded-lg p-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
        >
          {week.map((w, i) => (
            <span key={w.day} aria-hidden="true" className="flex flex-col items-center gap-1">
              <span
                className={cn(
                  'h-4 w-4 rounded-full border-[1.5px]',
                  w.studied ? 'border-foreground bg-foreground' : 'border-border',
                  i === week.length - 1 && !w.studied && 'border-foreground',
                )}
              />
              <span className={cn('text-[11px] leading-none', i === week.length - 1 && 'font-bold')}>{w.letter}</span>
            </span>
          ))}
        </button>
      </div>
      {win && (
        <button
          type="button"
          onClick={() => onConcept?.(win.name)}
          disabled={!onConcept}
          aria-label={`Most marks lost: ${win.name}`}
          className="-mx-1 flex items-center gap-2 rounded-md border-t border-border px-1 pt-3 text-left text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
        >
          <Target className="h-4 w-4 shrink-0 text-answer-incorrect" strokeWidth={2.25} aria-hidden="true" />
          <span className="min-w-0 flex-1 truncate font-semibold">{win.name}</span>
          <ChevronRight className="h-3.5 w-3.5 shrink-0" strokeWidth={2.5} aria-hidden="true" />
        </button>
      )}
    </section>
  )
}
