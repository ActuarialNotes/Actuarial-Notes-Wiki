// **Analytics** (docs/redesign-spec.md §4.5), an overlay on Today: how one
// exam's practice is going over a span of 7, 30 or 90 days, and what to do
// about it. It leads with the **Biggest win** (the concept costing the most
// marks, with Practice), then accuracy split into new questions and retries
// with the answers day by day, the marks each section is losing, the questions
// missed more than once, the reader's pace and accuracy by difficulty. Every
// figure opens what is behind it: a day its questions, a section its learning
// objectives, the pace its slowest questions (`AnalyticsViews.tsx`).
// Presentational: the rows and trends come in from `useAccuracyTrend`, and
// every figure is one the libs compute (`accuracyTrend.ts`,
// `performanceAnalytics.ts`, `analyticsInsights.ts`); the heights and
// positions are `lib/todayAnalytics.ts`.

import { useId, useMemo, useState, type CSSProperties } from 'react'
import { ChevronRight } from 'lucide-react'
import examPages from 'virtual:exam-pages'
import {
  ACCURACY_SPANS, DIFFICULTY_ORDER, RELIABLE_ANSWERS, accuracyPercent, isThin, spanChange,
  MIN_TOPIC_ANSWERS, type AccuracySpan, type AnswerRow, type Tally,
} from '@/lib/accuracyTrend'
import { clock, pacing, rowsInSpan, sectionLeaks } from '@/lib/performanceAnalytics'
import { biggestWin, conceptCosts, practiceFor, repeatMisses, slowestAnswers } from '@/lib/analyticsInsights'
import { dailyColumns, formatMarks } from '@/lib/analyticsSummary'
import { DIFFICULTY_LABEL } from '@/lib/difficultyBreakdown'
import { paceForExam } from '@/lib/quizTiming'
import { parseExamPage } from '@/lib/examPage'
import { localDayKey } from '@/lib/streak'
import {
  ANALYTICS_SPAN_KEY, MAX_CHART_COLUMNS, accuracyColumns, chartDayLabel, dayHeading, marksBars, paceReadout, spanFromStored,
  totalMarksLost, winHeadline, type ChartColumn,
} from '@/lib/todayAnalytics'
import { ANSWER_FILL } from '@/lib/answerState'
import { todayISO } from '@/lib/studyPlan'
import { cn } from '@/lib/utils'
import type { AccuracyTrends } from '@/hooks/useAccuracyTrend'
import type { Question } from '@/lib/parser'
import type { WikiExamSyllabus } from '@/lib/wikiParser'
import { ExamLogo } from '@/components/ExamLogo'
import { LoadingMark } from '@/components/LoadingMark'
import { Popup } from '@/components/ui/Popup'
import { CloseButton } from './SyllabusPanel'
import { useNavigate } from 'react-router-dom'
import { WrittenAnswersSection, WrittenGroupView, type WrittenGroup } from './WrittenAnswers'
import { DayView, QuestionRow, SectionView, SlowView, TryDots } from './AnalyticsViews'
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

const SECTION = 'flex flex-col gap-3.5 border-t border-border pt-6'
const DASH = '–'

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
    <Popup onClose={onClose} labelledBy={titleId} className="sm:max-w-[640px]">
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

const dayOf = (iso: string) => localDayKey(new Date(iso))

/** A rate and what it rests on, for the new / retry tiles. */
function RateTile({ label, tally }: { label: string; tally: Tally }) {
  const pct = accuracyPercent(tally)
  return (
    <div className="flex flex-col gap-0.5 rounded-[14px] border border-border px-3.5 py-3">
      <span className="text-[13px]">{label}</span>
      <span className="text-[22px] font-bold tabular-nums">{pct === null ? DASH : `${pct}%`}</span>
      <span className="text-[13px] tabular-nums">{tally.correct} of {tally.answered}</span>
    </div>
  )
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
  const columns = useMemo(() => accuracyColumns(trend, today), [trend, today])
  // Each column is a day while the span fits the chart; pooled days open nothing.
  const columnDays = useMemo(
    () => (span <= MAX_CHART_COLUMNS ? dailyColumns(trend, today).map(c => c.day) : null),
    [span, trend, today],
  )
  const bars = useMemo(() => marksBars(leaks), [leaks])
  const lostTotal = totalMarksLost(leaks)
  const page = useMemo(() => {
    const md = syllabus.fileName ? (examPages as Record<string, string>)[`${syllabus.fileName}.md`] : undefined
    return md ? parseExamPage(md) : null
  }, [syllabus.fileName])

  const total = trend.total
  const percent = accuracyPercent(total)
  const change = spanChange(trend)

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
          onBack={back}
          onPractice={practice}
        />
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

  return (
      <div data-testid="analytics-overlay" className="flex flex-col gap-[26px]">
        <div className="flex items-center gap-3">
          <ExamLogo examKey={examKey} size="sm" />
          <h2 id={titleId} className="min-w-0 flex-1 text-xl font-bold">Analytics</h2>
          <div role="group" aria-label="Days" className="flex shrink-0 gap-0.5">
            {ACCURACY_SPANS.map(s => (
              <button
                key={s}
                type="button"
                aria-pressed={s === span}
                onClick={() => setSpan(s)}
                className={cn(
                  'h-9 w-11 rounded-full text-sm tabular-nums',
                  s === span ? 'bg-foreground font-bold text-ground' : 'font-semibold',
                )}
              >
                {s}
              </button>
            ))}
          </div>
          <CloseButton onClose={onClose} />
        </div>

        {total.answered === 0 || percent === null ? (
          <p className="text-[17px] leading-normal">No answers in the past {span} days yet.</p>
        ) : (
          <>
            {win && (
              <section
                aria-labelledby="analytics-win"
                data-testid="analytics-biggest-win"
                className="flex flex-col gap-3 rounded-[18px] border-[1.5px] border-foreground p-[18px]"
              >
                <span className="text-[13px] font-semibold uppercase tracking-[0.04em]">Biggest win</span>
                <h3 id="analytics-win" className="text-[22px] font-bold leading-tight">{winHeadline(win.name, win.marks)}</h3>
                <p className="text-[15px] leading-normal">
                  You missed {win.answered - win.correct} of {win.answered} on it in the past {span} days.
                </p>
                <div className="mt-1 flex items-center gap-2.5">
                  <Button size="main" className="flex-1" onClick={() => practice(win.practice)}>
                    Practice {win.practice.length}
                  </Button>
                  {onConcept && (
                    <Button variant="edge" size="main" onClick={() => onConcept(win.name)}>Read it</Button>
                  )}
                </div>
              </section>
            )}

            <div className="flex flex-col gap-3.5">
              <div className="flex items-baseline gap-3">
                <span className="text-[56px] font-bold leading-none tracking-[-0.03em] tabular-nums">{percent}%</span>
                <span className="text-[17px] font-medium">accuracy</span>
                {change !== null && change !== 0 && (
                  <span
                    className={cn('ml-auto text-[15px] font-bold tabular-nums', change > 0 ? 'text-answer-correct' : 'text-answer-incorrect')}
                  >
                    <span aria-hidden="true">{change > 0 ? '▲' : '▼'} {Math.abs(change)}</span>
                    <span className="sr-only">{change > 0 ? 'Up' : 'Down'} {Math.abs(change)} points on the {span} days before</span>
                  </span>
                )}
              </div>
              {trend.attempts && trend.attempts.first.answered > 0 && trend.attempts.retry.answered > 0 && (
                <div className="grid grid-cols-2 gap-2.5">
                  <RateTile label="New questions" tally={trend.attempts.first} />
                  <RateTile label="Retries" tally={trend.attempts.retry} />
                </div>
              )}
              <div
                role={columnDays ? 'group' : 'img'}
                aria-label={`Answers each day over ${span} days, right in green and missed in red. ${total.correct} of ${total.answered} right.`}
                className="flex h-[72px] items-end"
              >
                {columnDays ? columns.map((c, i) => {
                  const day = trend.days.find(d => d.day === columnDays[i])
                  const cell = 'flex h-full min-w-0 flex-1 basis-0 flex-col justify-end gap-[2px]'
                  const style = { marginLeft: i === 0 ? 0 : span <= 7 ? 6 : 3 }
                  return day ? (
                    <button
                      key={i}
                      type="button"
                      onClick={() => setView({ kind: 'day', day: day.day })}
                      aria-label={`${dayHeading(day.day)}: ${day.correct} of ${day.answered} right`}
                      className={cn(cell, 'rounded-[3px]')}
                      style={style}
                    >
                      <ColumnBars column={c} />
                    </button>
                  ) : (
                    <span key={i} aria-hidden="true" className={cell} style={style}><ColumnBars column={c} /></span>
                  )
                }) : <Columns columns={columns} gap={3} segmentGap={2} />}
              </div>
              {columnDays && span <= 7 && (
                <div aria-hidden="true" className="-mt-1.5 flex">
                  {columnDays.map((d, i) => (
                    <span
                      key={d}
                      className={cn('min-w-0 flex-1 basis-0 text-center text-xs', d === today && 'font-bold')}
                      style={{ marginLeft: i === 0 ? 0 : 6 }}
                    >
                      {chartDayLabel(d, today)}
                    </span>
                  ))}
                </div>
              )}
            </div>

            {bars.length > 0 && (
              <div className={SECTION}>
                <div className="flex items-baseline gap-2">
                  <span className="min-w-0 flex-1 text-base font-semibold">Marks lost</span>
                  <span className="text-[28px] font-bold leading-none tabular-nums">
                    {lostTotal === null ? DASH : formatMarks(lostTotal)}
                  </span>
                  <span className="text-[15px]">of 100</span>
                </div>
                <ul className="flex flex-col gap-3">
                  {bars.map(b => {
                    const leak = leaks.find(l => l.name === b.name)!
                    if (leak.answered === 0) {
                      const start = practiceFor(leak.concepts, bank, spanRows, 10).ids
                      return (
                        <li key={b.name} className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-3 rounded-[14px] border border-dashed border-border px-3.5 py-3">
                          <span className="flex min-w-0 flex-col gap-0.5">
                            <span className="text-[15px]">{b.name}</span>
                            <span className="text-[13px]">{Math.round(leak.share)}% of the paper. Not practised in the past {span} days.</span>
                          </span>
                          {start.length > 0 && (
                            <Button variant="edge" size="sm" className="rounded-full" onClick={() => practice(start)}>Start</Button>
                          )}
                        </li>
                      )
                    }
                    const more = MIN_TOPIC_ANSWERS - leak.answered
                    return (
                      <li key={b.name}>
                        <button
                          type="button"
                          onClick={() => setView({ kind: 'section', name: b.name })}
                          className="grid min-h-[44px] w-full grid-cols-[minmax(0,1fr)_auto_16px] items-end gap-x-3 text-left"
                        >
                          <span className="flex min-w-0 flex-col gap-1.5">
                            <span className="text-[15px]">{b.name}</span>
                            <span
                              aria-hidden="true"
                              className="flex h-2.5 overflow-hidden rounded-[5px] bg-border"
                              style={{ width: `${b.width}%` }}
                            >
                              {b.lost !== null && (
                                <>
                                  <span className="bg-foreground" style={{ width: `${100 - b.lost}%` }} />
                                  <span className={ANSWER_FILL.incorrect} style={{ width: `${b.lost}%` }} />
                                </>
                              )}
                            </span>
                          </span>
                          <span className="text-right text-base font-bold tabular-nums">
                            {b.marksLost === null
                              ? <span className="text-[13px] font-medium">{more} more {more === 1 ? 'answer' : 'answers'}</span>
                              : formatMarks(b.marksLost)}
                            <span className="sr-only">{b.marksLost === null ? ' to judge it' : ' marks lost'}</span>
                          </span>
                          <ChevronRight aria-hidden="true" className="mb-0.5 h-4 w-4" />
                        </button>
                      </li>
                    )
                  })}
                </ul>
              </div>
            )}

            {repeats.length > 0 && (
              <section aria-labelledby="analytics-repeats" className={cn(SECTION, 'gap-2')}>
                <div className="flex items-baseline gap-2">
                  <h3 id="analytics-repeats" className="min-w-0 flex-1 text-base font-semibold">Missed more than once</h3>
                  <span className="text-[15px] tabular-nums">{repeats.length}</span>
                </div>
                <ul className="flex flex-col">
                  {repeats.map(r => (
                    <QuestionRow key={r.questionId} question={examQuestions.get(r.questionId)!} trailing={<TryDots tries={r.tries} />} />
                  ))}
                </ul>
                <Button variant="edge" size="main" className="w-full" onClick={() => practice(repeats.map(r => r.questionId))}>
                  Fix {repeats.length === 1 ? 'this one' : `these ${repeats.length}`}
                </Button>
              </section>
            )}

            {pace && (
              <div className={SECTION}>
                <div className="flex items-baseline gap-2.5">
                  <span className="min-w-0 flex-1 text-base font-semibold">
                    {pace.per === 'point' ? 'Pace per point' : 'Pace'}
                  </span>
                  <span className="text-[28px] font-bold leading-none tabular-nums">{clock(pace.median)}</span>
                </div>
                <div
                  role="img"
                  aria-label={`Your pace is ${clock(pace.median)} a ${pace.per}. The exam allows ${clock(pace.allowed)}.`}
                  className="relative h-[38px]"
                >
                  <span className="absolute inset-x-0 top-2 h-0.5 bg-border" />
                  <span className="absolute top-0 h-[18px] w-0.5 bg-foreground" style={{ left: `${pace.line.tick}%` }} />
                  <span
                    className="absolute top-px h-4 w-4 rounded-full bg-foreground"
                    style={{ left: `calc(${pace.line.dot}% - ${(pace.line.dot * 0.16).toFixed(1)}px)` }}
                  />
                  <span
                    className="absolute top-[22px] -translate-x-full whitespace-nowrap pr-1 text-sm tabular-nums"
                    style={{ left: `${pace.line.tick}%` }}
                  >
                    Exam {clock(pace.allowed)}
                  </span>
                </div>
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
              </div>
            )}

            <div className={cn(SECTION, 'gap-3')}>
              <span className="text-base font-semibold">By difficulty</span>
              <ul className="flex flex-col gap-3">
                {DIFFICULTY_ORDER.map(d => {
                  const tally = total.byDifficulty[d]
                  const pct = accuracyPercent(tally)
                  const shown = pct !== null && !isThin(tally)
                  const more = RELIABLE_ANSWERS - tally.answered
                  return (
                    <li key={d} className="grid grid-cols-[72px_minmax(0,1fr)_44px] items-center">
                      <span className="text-[15px]">{DIFFICULTY_LABEL[d]}</span>
                      {shown ? (
                        <>
                          <span aria-hidden="true" className="block h-2.5 rounded-[5px] bg-border">
                            <span className="block h-2.5 rounded-[5px] bg-foreground" style={{ width: `${pct}%` }} />
                          </span>
                          <span className="text-right text-[15px] font-bold tabular-nums">{pct}%</span>
                        </>
                      ) : (
                        <span className="col-span-2 text-sm">
                          {more} more {more === 1 ? 'answer' : 'answers'} to show this
                        </span>
                      )}
                    </li>
                  )
                })}
              </ul>
            </div>

            {showWritten && (
              <WrittenAnswersSection
                rows={writtenRows}
                questions={examQuestions}
                today={today}
                span={span}
                onOpen={group => setView({ kind: 'written', group })}
              />
            )}
          </>
        )}
      </div>
  )
}
