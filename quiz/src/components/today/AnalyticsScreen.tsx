// **Analytics** (docs/redesign-spec.md §4.5), an overlay on Today: how one
// exam's practice is going over a span of 7, 30 or 90 days. The main view
// answers three questions in order: how am I doing (the answers as a fraction,
// or a percentage once there are `ENOUGH_ANSWERS`, and a dot each), what to
// fix next (the Biggest win's concept, with Practice), and am I fast enough
// (the pace against the exam's). Below the threshold one meter stands in for
// the figures the answers can't support yet. Every figure opens what is behind
// it: a section its learning objectives, a day its questions, the pace its
// slowest questions (`AnalyticsViews.tsx`); repeat misses and written answers
// are rows at the foot. Presentational: the rows and trends come in from
// `useAccuracyTrend`, and every figure is one the libs compute
// (`accuracyTrend.ts`, `performanceAnalytics.ts`, `analyticsInsights.ts`,
// `todayAnalytics.ts`).

import { useId, useMemo, useState, type CSSProperties } from 'react'
import { ChevronRight } from 'lucide-react'
import examPages from 'virtual:exam-pages'
import { ACCURACY_SPANS, accuracyPercent, spanChange, type AccuracySpan, type AnswerRow } from '@/lib/accuracyTrend'
import { clock, pacing, rowsInSpan, sectionLeaks } from '@/lib/performanceAnalytics'
import { biggestWin, conceptCosts, repeatMisses, slowestAnswers } from '@/lib/analyticsInsights'
import { paceForExam } from '@/lib/quizTiming'
import { parseExamPage } from '@/lib/examPage'
import { localDayKey } from '@/lib/streak'
import {
  ANALYTICS_SPAN_KEY, DOT_LIMIT, ENOUGH_ANSWERS, analyticsGate, answerMarks, dayHeading, paceReadout, paceVerdict,
  practiceCells, sectionRows, spanFromStored, type ChartColumn,
} from '@/lib/todayAnalytics'
import { ANSWER_FILL } from '@/lib/answerState'
import { todayISO } from '@/lib/studyPlan'
import { cn } from '@/lib/utils'
import type { AccuracyTrends } from '@/hooks/useAccuracyTrend'
import type { Question } from '@/lib/parser'
import type { WikiExamSyllabus } from '@/lib/wikiParser'
import { ExamLogo } from '@/components/ExamLogo'
import { LoadingMark } from '@/components/LoadingMark'
import { Popup, PopupFoot } from '@/components/ui/Popup'
import { CloseButton } from './SyllabusPanel'
import { useNavigate } from 'react-router-dom'
import { WrittenAnswersSection, WrittenGroupView, type WrittenGroup } from './WrittenAnswers'
import { BackHeader, DayView, QuestionRow, SectionView, SlowView, TryDots } from './AnalyticsViews'
import { Button } from '@/components/ui/button'
import type { ConceptMasteryRecord } from '@/lib/mastery'
import { hasWrittenFeedback, type GradeRecord } from '@/lib/writtenFeedback'
import { quizLaunchUrl, storeSelectedIds } from '@/lib/quizBuilder'
import { useQuizBuilderSettings } from '@/hooks/useQuizBuilderSettings'

function loadSpan(): AccuracySpan {
  try { return spanFromStored(localStorage.getItem(ANALYTICS_SPAN_KEY)) } catch { return spanFromStored(null) }
}

function saveSpan(span: AccuracySpan) {
  try { localStorage.setItem(ANALYTICS_SPAN_KEY, String(span)) } catch { /* ignore */ }
}

/** Stacked columns, red missed over green correct: the chart's bars at any size. */
export function Columns({ columns, gap, segmentGap }: { columns: readonly ChartColumn[]; gap: number; segmentGap: number }) {
  return (
    <>
      {columns.map((c, i) => (
        <span key={i} className="flex min-w-0 flex-1 basis-0 flex-col" style={{ gap: segmentGap, marginLeft: i === 0 ? 0 : gap }}>
          <ColumnBars column={c} />
        </span>
      ))}
    </>
  )
}

/** One column's two segments, red over green; a day with no answers is a line at the foot. */
function ColumnBars({ column: c }: { column: ChartColumn }) {
  if (c.missed === 0 && c.correct === 0) return <span className="h-0.5 rounded-full bg-border" />
  return (
    <>
      {c.missed > 0 && <span className={cn('rounded-[2px]', ANSWER_FILL.incorrect)} style={{ height: c.missed }} />}
      {c.correct > 0 && <span className={cn('rounded-[2px]', ANSWER_FILL.correct)} style={{ height: c.correct }} />}
    </>
  )
}

/** The Today page's Analytics tile chart: ten small columns from `tileColumns`. */
export function AnalyticsTileChart({ columns }: { columns: readonly ChartColumn[] }) {
  return (
    <span aria-hidden="true" className="flex h-4 items-end">
      <Columns columns={columns} gap={3} segmentGap={1} />
    </span>
  )
}

export interface AnalyticsScreenProps {
  /** Null while the answers are being read. */
  trends: AccuracyTrends | null
  rows: readonly AnswerRow[] | null
  /** The question bank's exam label (`questionExamLabel`). */
  examLabel: string
  /** The `exam_progress` key, for the exam's logo. */
  examKey: string
  syllabus: WikiExamSyllabus
  questions: readonly Question[]
  /** The exam's mastery records, for the level squares on a section's concepts. */
  examRecords?: readonly ConceptMasteryRecord[]
  /**
   * The reader's written-part grades for the exam (`useWrittenGrades`): null
   * while they are read, and for an exam with no written paper, which draws
   * no Written answers section.
   */
  writtenRows?: readonly GradeRecord[] | null
  /** Opens a concept in the reader, over the overlay. */
  onConcept?: (name: string) => void
  onClose: () => void
}

/** The overlay Today's Analytics tile opens. */
export function AnalyticsOverlay({ trends, rows, onClose, accent, ...rest }: AnalyticsScreenProps & {
  /** The exam's `examAccentStyle`: the popup portals out of Today's scope. */
  accent?: CSSProperties
}) {
  const titleId = useId()
  return (
    <Popup onClose={onClose} labelledBy={titleId} aboveReader className="sm:max-w-[640px]">
      <div className="contents" style={accent}>
      {trends && rows ? (
        <AnalyticsBody trends={trends} rows={rows} onClose={onClose} titleId={titleId} {...rest} />
      ) : (
        <div className="flex min-h-[240px] items-center justify-center">
          <h2 id={titleId} className="sr-only">Analytics</h2>
          <LoadingMark />
        </div>
      )}
      </div>
    </Popup>
  )
}

/** What Analytics shows in place of its main view. */
type View =
  | { kind: 'main' }
  | { kind: 'section'; name: string }
  | { kind: 'day'; day: string }
  | { kind: 'slowest' }
  | { kind: 'written'; group: WrittenGroup }
  | { kind: 'written-all' }
  | { kind: 'repeats' }

const dayOf = (iso: string) => localDayKey(new Date(iso))

/** The answers as dots, green right and red missed, oldest first; past `DOT_LIMIT` one bar. */
export function AnswerMarks({ marks, label, small }: { marks: readonly boolean[]; label: string; small?: boolean }) {
  const right = marks.filter(Boolean).length
  if (marks.length > DOT_LIMIT) {
    return (
      <span role="img" aria-label={label} className="flex h-3 gap-[3px] overflow-hidden rounded-full">
        {right > 0 && <span className={ANSWER_FILL.correct} style={{ width: `${(100 * right) / marks.length}%` }} />}
        {right < marks.length && <span className={cn('flex-1', ANSWER_FILL.incorrect)} />}
      </span>
    )
  }
  return (
    <span role="img" aria-label={label} className={cn('flex flex-wrap', small ? 'gap-1' : 'gap-1.5')}>
      {marks.map((m, i) => (
        <span key={i} className={cn(small ? 'h-2.5 w-2.5 rounded-full' : 'h-4 w-4 rounded-full', m ? ANSWER_FILL.correct : ANSWER_FILL.incorrect)} />
      ))}
    </span>
  )
}

/** A row at the foot of the main view that opens one of its views. */
function FootRow({ label, value, onOpen }: { label: string; value?: string; onOpen: () => void }) {
  return (
    <li>
      <button type="button" onClick={onOpen} className="flex min-h-[52px] w-full items-center gap-2 border-t border-border text-left">
        <span className="min-w-0 flex-1 text-base font-semibold">{label}</span>
        {value && <span className="text-[15px] tabular-nums">{value}</span>}
        <ChevronRight aria-hidden="true" className="h-4 w-4 shrink-0" />
      </button>
    </li>
  )
}

const CELL_SHADE = ['bg-border', 'bg-foreground/25', 'bg-foreground/50', 'bg-foreground/75', 'bg-foreground'] as const

function plural(n: number, one: string, many = `${one}s`): string {
  return `${n} ${n === 1 ? one : many}`
}

function AnalyticsBody({
  trends, rows, examLabel, examKey, syllabus, questions, examRecords = [], writtenRows = null, onConcept, onClose, titleId,
}: Omit<AnalyticsScreenProps, 'trends' | 'rows'> & { trends: AccuracyTrends; rows: readonly AnswerRow[]; titleId: string }) {
  const [span, setSpanState] = useState<AccuracySpan>(loadSpan)
  const setSpan = (s: AccuracySpan) => { setSpanState(s); saveSpan(s) }
  const [view, setView] = useState<View>({ kind: 'main' })
  const back = () => setView({ kind: 'main' })
  const navigate = useNavigate()
  const quizSettings = useQuizBuilderSettings('quiz')
  const showWritten = hasWrittenFeedback(examLabel) && writtenRows !== null

  const today = todayISO()
  const trend = trends[span]
  const bank = useMemo(() => questions.filter(q => q.exam === examLabel), [questions, examLabel])
  const examQuestions = useMemo(() => new Map(bank.map(q => [q.id, q])), [bank])
  const spanRows = useMemo(
    () => rowsInSpan(rows, today, { span }).filter(r => examQuestions.has(r.question_id)),
    [rows, today, span, examQuestions],
  )
  const leaks = useMemo(() => sectionLeaks(spanRows, examQuestions, syllabus), [spanRows, examQuestions, syllabus])
  const costs = useMemo(() => conceptCosts(spanRows, examQuestions, syllabus, leaks), [spanRows, examQuestions, syllabus, leaks])
  const win = useMemo(() => biggestWin(spanRows, bank, syllabus, costs), [spanRows, bank, syllabus, costs])
  const repeats = useMemo(() => repeatMisses(spanRows, examQuestions), [spanRows, examQuestions])
  const pace = useMemo(() => paceReadout(pacing(spanRows, examQuestions, examLabel)), [spanRows, examQuestions, examLabel])
  const slowest = useMemo(
    () => slowestAnswers(spanRows, examQuestions, paceForExam(examLabel)),
    [spanRows, examQuestions, examLabel],
  )
  const sections = useMemo(() => sectionRows(spanRows, examQuestions, syllabus), [spanRows, examQuestions, syllabus])
  const marks = useMemo(() => answerMarks(spanRows), [spanRows])
  const cells = useMemo(() => practiceCells(trend, today), [trend, today])
  const page = useMemo(() => {
    const md = syllabus.fileName ? (examPages as Record<string, string>)[`${syllabus.fileName}.md`] : undefined
    return md ? parseExamPage(md) : null
  }, [syllabus.fileName])

  const answered = marks.length
  const right = marks.filter(Boolean).length
  const gate = analyticsGate(answered)
  const percent = accuracyPercent({ answered, correct: right })
  const change = spanChange(trend)
  const previousEnough = (trend.previous?.answered ?? 0) >= ENOUGH_ANSWERS

  function practice(ids: readonly string[]) {
    if (ids.length === 0) return
    storeSelectedIds(ids)
    onClose()
    navigate(quizLaunchUrl(
      { kind: 'plan', count: ids.length },
      { mode: 'quiz', reveal: quizSettings.reveal, links: quizSettings.conceptLinks ? '1' : '0', timed: quizSettings.timed },
    ))
  }

  if (view.kind === 'written' && showWritten) {
    return (
      <div data-testid="analytics-overlay" className="flex flex-col gap-[26px]">
        <h2 id={titleId} className="sr-only">Analytics</h2>
        <WrittenGroupView
          rows={writtenRows}
          questions={examQuestions}
          today={today}
          span={span}
          group={view.group}
          onBack={() => setView({ kind: 'written-all' })}
          onPractice={practice}
        />
      </div>
    )
  }

  if (view.kind === 'written-all' && showWritten) {
    return (
      <div data-testid="analytics-overlay" className="flex flex-col gap-5">
        <h2 id={titleId} className="sr-only">Analytics</h2>
        <BackHeader title="Written answers" onBack={back} />
        <WrittenAnswersSection
          rows={writtenRows}
          questions={examQuestions}
          today={today}
          span={span}
          onOpen={group => setView({ kind: 'written', group })}
        />
      </div>
    )
  }

  if (view.kind === 'repeats' && repeats.length > 0) {
    return (
      <div data-testid="analytics-overlay" className="flex flex-col gap-5">
        <h2 id={titleId} className="sr-only">Analytics</h2>
        <BackHeader title="Missed more than once" onBack={back} />
        <ul className="flex flex-col">
          {repeats.map(r => (
            <QuestionRow key={r.questionId} question={examQuestions.get(r.questionId)!} trailing={<TryDots tries={r.tries} />} />
          ))}
        </ul>
        <PopupFoot>
          <Button size="main" className="w-full" onClick={() => practice(repeats.map(r => r.questionId))}>
            Fix {repeats.length === 1 ? 'this one' : `these ${repeats.length}`}
          </Button>
        </PopupFoot>
      </div>
    )
  }

  if (view.kind === 'section') {
    const index = syllabus.topics.findIndex(t => t.name === view.name)
    const leak = leaks.find(l => l.name === view.name)
    if (index !== -1 && leak) {
      return (
        <div data-testid="analytics-overlay">
          <h2 id={titleId} className="sr-only">Analytics</h2>
          <SectionView
            topic={syllabus.topics[index]}
            objective={page?.objectives.find(o => o.name === view.name) ?? page?.objectives[index] ?? null}
            leak={leak}
            rows={spanRows}
            questionsById={examQuestions}
            bank={bank}
            examRecords={examRecords}
            span={span}
            onBack={back}
            onPractice={practice}
            onConcept={onConcept}
          />
        </div>
      )
    }
  }

  if (view.kind === 'day') {
    const day = trend.days.find(d => d.day === view.day)
    if (day) {
      return (
        <div data-testid="analytics-overlay">
          <h2 id={titleId} className="sr-only">Analytics</h2>
          <DayView day={day} rows={spanRows} questionsById={examQuestions} dayOf={dayOf} onBack={back} onPractice={practice} />
        </div>
      )
    }
  }

  if (view.kind === 'slowest' && pace && slowest.length > 0) {
    return (
      <div data-testid="analytics-overlay">
        <h2 id={titleId} className="sr-only">Analytics</h2>
        <SlowView
          answers={slowest}
          allowed={pace.allowed}
          per={pace.per}
          questionsById={examQuestions}
          span={span}
          onBack={back}
          onPractice={practice}
        />
      </div>
    )
  }

  const active = cells.filter(c => c.answered > 0).length
  const pooled = cells.length > 0 && cells[0].days > 1
  const paceShown = gate.enough && pace

  return (
      <div data-testid="analytics-overlay" className="flex flex-col gap-7">
        <div className="flex flex-col gap-4">
          <div className="flex items-center gap-3">
            <ExamLogo examKey={examKey} size="sm" />
            <h2 id={titleId} className="min-w-0 flex-1 text-xl font-bold">Analytics</h2>
            <CloseButton onClose={onClose} />
          </div>
          <div role="group" aria-label="Days" className="grid grid-cols-3 rounded-full border-[1.5px] border-border p-[3px]">
            {ACCURACY_SPANS.map(s => (
              <button
                key={s}
                type="button"
                aria-pressed={s === span}
                onClick={() => setSpan(s)}
                className={cn(
                  'h-9 rounded-full text-sm tabular-nums',
                  s === span ? 'bg-foreground font-bold text-ground' : 'font-semibold',
                )}
              >
                {s} days
              </button>
            ))}
          </div>
        </div>

        {answered === 0 || percent === null ? (
          <p className="text-[17px] leading-normal">No answers in the past {span} days yet. Today's session is the quickest way to start.</p>
        ) : (
          <>
            <section aria-label="How you're doing" data-testid="analytics-headline" className="flex flex-col gap-3">
              <div className="flex flex-wrap items-baseline gap-x-2.5">
                <span className="text-[54px] font-bold leading-none tracking-[-0.03em] tabular-nums">
                  {gate.enough ? `${percent}%` : `${right} of ${answered}`}
                </span>
                <span className="text-lg font-medium">right</span>
              </div>
              <p className="text-[15px] leading-normal">
                {gate.enough ? `${right} of ${plural(answered, 'answer')}` : `In the past ${span} days`}
                {gate.enough && previousEnough && change !== null && (
                  change === 0
                    ? ` · the same as the ${span} days before`
                    : ` · ${change > 0 ? 'up' : 'down'} ${plural(Math.abs(change), 'point')} on the ${span} days before`
                )}
              </p>
              <AnswerMarks marks={marks} label={`${right} of ${answered} right, oldest first`} />
            </section>

            {!gate.enough && (
              <div data-testid="analytics-gate" className="flex flex-col gap-3 rounded-[16px] border-[1.5px] border-dashed border-border px-4 py-3.5">
                <p className="text-[15px] leading-normal">
                  Answer {gate.more} more to see how you're doing by section and whether you're on pace.
                </p>
                <span
                  role="progressbar"
                  aria-label="Answers towards the full view"
                  aria-valuemin={0}
                  aria-valuemax={ENOUGH_ANSWERS}
                  aria-valuenow={answered}
                  className="block h-1.5 overflow-hidden rounded-full bg-border"
                >
                  <span className="block h-full bg-foreground" style={{ width: `${gate.percent}%` }} />
                </span>
              </div>
            )}

            {win && (
              <section
                aria-labelledby="analytics-fix"
                data-testid="analytics-fix-next"
                className="flex flex-col gap-2 rounded-[18px] border-[1.5px] border-foreground p-[18px]"
              >
                <span className="text-[13px] font-semibold">Fix next</span>
                <h3 id="analytics-fix" className="text-[22px] font-bold leading-tight">{win.name}</h3>
                <p className="text-[15px] leading-normal">
                  You missed {win.answered - win.correct} of {win.answered} on it in the past {span} days.
                </p>
                <div className="mt-2 flex items-center gap-2.5">
                  <Button size="main" className="flex-1" onClick={() => practice(win.practice)}>
                    Practice {win.practice.length}
                  </Button>
                  {onConcept && (
                    <Button variant="edge" size="main" onClick={() => onConcept(win.name)}>Read it</Button>
                  )}
                </div>
              </section>
            )}

            {sections.length > 0 && (
              <section aria-labelledby="analytics-sections" className="flex flex-col">
                <div className="flex items-baseline gap-2 pb-1">
                  <h3 id="analytics-sections" className="min-w-0 flex-1 text-base font-semibold">By section</h3>
                  <span className="text-[13px]">Share of the exam</span>
                </div>
                <ul className="flex flex-col">
                  {sections.map(sec => (
                    <li key={sec.name} className="border-t border-border first:border-t-0">
                      <button
                        type="button"
                        onClick={() => setView({ kind: 'section', name: sec.name })}
                        className="flex w-full flex-col gap-2.5 py-3.5 text-left"
                      >
                        <span className="flex w-full items-start gap-2">
                          <span className="min-w-0 flex-1 text-[15px] font-semibold">
                            {sec.name}
                            {sec.startHere && (
                              <span className="ml-2 inline-block whitespace-nowrap rounded-full border-[1.5px] border-foreground px-2 text-[13px] font-bold">
                                Start here
                              </span>
                            )}
                          </span>
                          {sec.weight && <span className="shrink-0 text-[15px] tabular-nums">{sec.weight}</span>}
                          <ChevronRight aria-hidden="true" className="mt-0.5 h-4 w-4 shrink-0" />
                        </span>
                        {sec.answered > 0 ? (
                          <>
                            <AnswerMarks marks={sec.marks} label={`${sec.correct} of ${sec.answered} right`} />
                            <span className="flex w-full justify-between gap-2 text-[13px] tabular-nums">
                              <span>{sec.correct} of {sec.answered} right</span>
                              <span>{gate.enough && sec.judged ? `${accuracyPercent(sec)}%` : 'Too few to judge'}</span>
                            </span>
                          </>
                        ) : (
                          <span className="text-[13px]">Not practised in the past {span} days</span>
                        )}
                      </button>
                    </li>
                  ))}
                </ul>
              </section>
            )}

            {paceShown && (
              <section aria-labelledby="analytics-pace" className="flex flex-col gap-2">
                <div className="flex items-baseline gap-2">
                  <h3 id="analytics-pace" className="min-w-0 flex-1 text-base font-semibold">Pace</h3>
                  <span className="text-[15px] font-semibold">{paceVerdict(pace.median, pace.allowed)}</span>
                </div>
                <p className="text-[15px] tabular-nums">
                  {clock(pace.median)} a {pace.per}. The exam allows {clock(pace.allowed)}.
                </p>
                <span aria-hidden="true" className="relative block h-7">
                  <span className="absolute inset-x-0 top-3 h-1.5 rounded-full bg-border" />
                  <span className="absolute top-0.5 h-[26px] border-l-2 border-dashed border-foreground/50" style={{ left: `${pace.line.tick}%` }} />
                  <span className="absolute top-1.5 h-[18px] w-1 -translate-x-1/2 rounded-full bg-foreground" style={{ left: `${pace.line.dot}%` }} />
                </span>
                {slowest.length > 0 && (
                  <button
                    type="button"
                    onClick={() => setView({ kind: 'slowest' })}
                    className="flex min-h-[44px] items-center gap-1.5 self-start text-[15px] font-semibold"
                  >
                    Your {slowest.length === 1 ? 'slowest question' : `${slowest.length} slowest questions`}
                    <ChevronRight aria-hidden="true" className="h-4 w-4" />
                  </button>
                )}
              </section>
            )}

            <section aria-labelledby="analytics-days" className="flex flex-col gap-2.5">
              <div className="flex items-baseline gap-2">
                <h3 id="analytics-days" className="min-w-0 flex-1 text-base font-semibold">Days practised</h3>
                <span className="text-[13px] tabular-nums">
                  {active} of {cells.length}{pooled ? `, ${cells[0].days} days a square` : ''}
                </span>
              </div>
              <div className={cn('grid gap-1', cells.length <= 7 ? 'grid-cols-7' : 'grid-cols-[repeat(15,minmax(0,1fr))]')}>
                {cells.map(c => {
                  const cls = cn('aspect-square rounded-[4px]', CELL_SHADE[c.shade])
                  const day = !pooled && c.answered > 0 ? trend.days.find(d => d.day === c.day) : undefined
                  return day ? (
                    <button
                      key={c.day}
                      type="button"
                      onClick={() => setView({ kind: 'day', day: day.day })}
                      aria-label={`${dayHeading(day.day)}: ${day.correct} of ${day.answered} right`}
                      className={cls}
                    />
                  ) : (
                    <span key={c.day} aria-hidden="true" className={cls} />
                  )
                })}
              </div>
            </section>

          </>
        )}

        {(repeats.length > 0 || showWritten) && (
          <ul className="flex flex-col">
            {repeats.length > 0 && (
              <FootRow label="Missed more than once" value={plural(repeats.length, 'question')} onOpen={() => setView({ kind: 'repeats' })} />
            )}
            {showWritten && <FootRow label="Written answers" onOpen={() => setView({ kind: 'written-all' })} />}
          </ul>
        )}
      </div>
  )
}
