// **Days practised**, an overlay on Today opened from the debrief's circles:
// the days of one exam's practice over 7, 30 or 90 days as circles, drawn as
// the debrief draws its week (a ring for a day not practised, shaded by how
// much was answered on a day that was), a
// day opened into its questions (`DayView`). It was a section of Analytics.
// Lazy, with the Analytics screen.

import { useId, useMemo, useState, type CSSProperties } from 'react'
import { useNavigate } from 'react-router-dom'
import { ACCURACY_SPANS, type AccuracySpan, type AnswerRow } from '@/lib/accuracyTrend'
import { rowsInSpan } from '@/lib/performanceAnalytics'
import { localDayKey } from '@/lib/streak'
import { dayHeading, practiceCells } from '@/lib/todayAnalytics'
import { DEBRIEF_SPAN, debriefDays } from '@/lib/todayDebrief'
import { quizLaunchUrl, storeSelectedIds } from '@/lib/quizBuilder'
import { todayISO } from '@/lib/studyPlan'
import { cn } from '@/lib/utils'
import type { AccuracyTrends } from '@/hooks/useAccuracyTrend'
import { useQuizBuilderSettings } from '@/hooks/useQuizBuilderSettings'
import type { Question } from '@/lib/parser'
import { ExamLogo } from '@/components/ExamLogo'
import { LoadingMark } from '@/components/LoadingMark'
import { Popup } from '@/components/ui/Popup'
import { DayView } from './AnalyticsViews'
import { CloseButton } from './SyllabusPanel'

/** The calendar's shades, no answers (an empty ring) to the busiest day. */
const CELL_SHADE = [
  'border-border',
  'border-transparent bg-foreground/25',
  'border-transparent bg-foreground/50',
  'border-transparent bg-foreground/75',
  'border-foreground bg-foreground',
] as const

const dayOf = (iso: string) => localDayKey(new Date(iso))

export function DaysOverlay({
  trends, rows, examLabel, examKey, questions, onClose, accent,
}: {
  /** Null while the answers are being read. */
  trends: AccuracyTrends | null
  rows: readonly AnswerRow[] | null
  examLabel: string
  examKey: string
  questions: readonly Question[]
  onClose: () => void
  accent?: CSSProperties
}) {
  const titleId = useId()
  return (
    <Popup onClose={onClose} labelledBy={titleId} aboveReader className="sm:max-w-[640px]">
      <div className="contents" style={accent}>
        {trends && rows ? (
          <DaysBody trends={trends} rows={rows} examLabel={examLabel} examKey={examKey} questions={questions} onClose={onClose} titleId={titleId} />
        ) : (
          <div className="flex min-h-[240px] items-center justify-center">
            <h2 id={titleId} className="sr-only">Days practised</h2>
            <LoadingMark />
          </div>
        )}
      </div>
    </Popup>
  )
}

function DaysBody({
  trends, rows, examLabel, examKey, questions, onClose, titleId,
}: {
  trends: AccuracyTrends
  rows: readonly AnswerRow[]
  examLabel: string
  examKey: string
  questions: readonly Question[]
  onClose: () => void
  titleId: string
}) {
  const [span, setSpan] = useState<AccuracySpan>(DEBRIEF_SPAN)
  const [open, setOpen] = useState<string | null>(null)
  const navigate = useNavigate()
  const quizSettings = useQuizBuilderSettings('quiz')
  const today = todayISO()
  const trend = trends[span]
  const examQuestions = useMemo(
    () => new Map(questions.filter(q => q.exam === examLabel).map(q => [q.id, q])),
    [questions, examLabel],
  )
  const cells = useMemo(() => practiceCells(trend, today), [trend, today])
  const letters = useMemo(() => (span === 7 ? debriefDays(trend, today).map(d => d.letter) : null), [span, trend, today])

  function practice(ids: readonly string[]) {
    if (ids.length === 0) return
    storeSelectedIds(ids)
    onClose()
    navigate(quizLaunchUrl(
      { kind: 'plan', count: ids.length },
      { mode: 'quiz', reveal: quizSettings.reveal, links: quizSettings.conceptLinks ? '1' : '0', timed: quizSettings.timed },
    ))
  }

  const day = open ? trends[90].days.find(d => d.day === open) : undefined
  if (day) {
    const dayRows = rowsInSpan(rows, today, { span: 90 }).filter(r => examQuestions.has(r.question_id))
    return (
      <div data-testid="days-overlay">
        <h2 id={titleId} className="sr-only">Days practised</h2>
        <DayView
          day={day}
          rows={dayRows}
          questionsById={examQuestions}
          dayOf={dayOf}
          onBack={() => setOpen(null)}
          onPractice={practice}
          backLabel="Back to Days practised"
        />
      </div>
    )
  }

  const active = cells.filter(c => c.answered > 0).length
  const pooled = cells.length > 0 && cells[0].days > 1

  return (
    <div data-testid="days-overlay" className="flex flex-col gap-6">
      <div className="flex flex-col gap-4">
        <div className="flex items-center gap-3">
          <ExamLogo examKey={examKey} size="sm" />
          <h2 id={titleId} className="min-w-0 flex-1 text-xl font-bold">Days practised</h2>
          <CloseButton onClose={onClose} />
        </div>
        <div role="group" aria-label="Days" className="grid grid-cols-3 rounded-full border-[1.5px] border-border p-[3px]">
          {ACCURACY_SPANS.map(s => (
            <button
              key={s}
              type="button"
              aria-pressed={s === span}
              onClick={() => setSpan(s)}
              className={cn('h-9 rounded-full text-sm tabular-nums', s === span ? 'bg-foreground font-bold text-ground' : 'font-semibold')}
            >
              {s} days
            </button>
          ))}
        </div>
      </div>

      <p className="flex items-baseline gap-2">
        <span className="text-[34px] font-bold leading-none tabular-nums">{active}</span>
        <span className="text-[15px]">of {cells.length}{pooled ? ` circles, ${cells[0].days} days each` : ' days'}</span>
      </p>

      <div className={cn('grid gap-1.5', cells.length <= 7 ? 'grid-cols-7' : 'grid-cols-[repeat(10,minmax(0,1fr))] sm:grid-cols-[repeat(15,minmax(0,1fr))]')}>
        {cells.map((c, i) => {
          const cls = cn(
            'aspect-square w-full rounded-full border-[1.5px]',
            CELL_SHADE[c.shade],
            i === cells.length - 1 && c.shade === 0 && 'border-foreground',
          )
          const d = !pooled && c.answered > 0 ? trend.days.find(x => x.day === c.day) : undefined
          const cell = d ? (
            <button
              type="button"
              onClick={() => setOpen(d.day)}
              aria-label={`${dayHeading(d.day)}: ${d.correct} of ${d.answered} right`}
              className={cn(cls, 'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring')}
            />
          ) : (
            <span aria-hidden="true" className={cls} />
          )
          return letters ? (
            <span key={c.day} className="flex flex-col items-center gap-1.5">
              {cell}
              <span aria-hidden="true" className={cn('text-xs', i === cells.length - 1 && 'font-bold')}>{letters[i]}</span>
            </span>
          ) : <span key={c.day} className="contents">{cell}</span>
        })}
      </div>
    </div>
  )
}
