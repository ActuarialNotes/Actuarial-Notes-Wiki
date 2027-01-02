// **Analytics** (docs/redesign-spec.md §4.5), an overlay on Today. One
// question to do next leads (`focusQuestion`), then the figures over 7, 30 or
// 90 days, each in a filled card: the answers as a fraction, or a percentage
// once there are `ENOUGH_ANSWERS`, over a bar a day (`AnswersCard.tsx`); the
// sections; the pace against the exam's.
// Below the threshold one meter stands in for the figures the answers can't
// support yet. Wherever it offers questions to do, it offers one. Every figure
// opens what is behind it: a section its learning objectives, the pace its
// slowest questions (`AnalyticsViews.tsx`); repeat misses and written answers
// are rows at the foot. Marks over words: a caption the drawing already gives
// is its accessible name instead. Presentational: the rows and trends come in
// from `useAccuracyTrend`, and every figure is one the libs compute
// (`accuracyTrend.ts`, `performanceAnalytics.ts`, `analyticsInsights.ts`,
// `todayAnalytics.ts`).

import { useId, useLayoutEffect, useMemo, useRef, useState, type CSSProperties } from 'react'
import { ChevronRight } from 'lucide-react'
import examPages from 'virtual:exam-pages'
import { ACCURACY_SPANS, accuracyPercent, spanChange, type AccuracySpan, type AnswerRow } from '@/lib/accuracyTrend'
import { clock, pacing, rowsInSpan, sectionLeaks } from '@/lib/performanceAnalytics'
import { focusQuestion, repeatMisses, slowestAnswers } from '@/lib/analyticsInsights'
import { paceForExam } from '@/lib/quizTiming'
import { parseExamPage } from '@/lib/examPage'
import {
  ANALYTICS_SPAN_KEY, DOT_LIMIT, ENOUGH_ANSWERS, analyticsGate, chartBars, paceReadout, paceVerdict,
  sectionRows, spanFromStored, type ChartColumn,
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
import { ListPanel, ListRow } from '@/components/ui/ListPanel'
import { OUTLINE_CARD, ROW_CARD } from '@/components/ui/OutlineCard'
import { SegmentedControl } from '@/components/ui/SegmentedControl'
import { CloseButton } from './SyllabusPanel'
import { FocusQuestionCard } from './FocusQuestion'
import { useNavigate } from 'react-router-dom'
import { WrittenAnswersSection, WrittenGroupView, type WrittenGroup } from './WrittenAnswers'
import { AnswersCard } from './AnswersCard'
import { BackHeader, QuestionRow, RightBar, SectionView, SlowView, TryDots } from './AnalyticsViews'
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
  | { kind: 'slowest' }
  | { kind: 'written'; group: WrittenGroup }
  | { kind: 'written-all' }
  | { kind: 'repeats' }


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
  // A view opens at its top, and going back finds the main view where it was left.
  const mainScroll = useRef(0)
  const openView = (v: View) => {
    mainScroll.current = document.getElementById(titleId)?.closest('[role="dialog"]')?.scrollTop ?? 0
    setView(v)
  }
  useLayoutEffect(() => {
    const sheet = document.getElementById(titleId)?.closest('[role="dialog"]')
    if (sheet) sheet.scrollTop = view.kind === 'main' ? mainScroll.current : 0
  }, [view, titleId])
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
  // The question doesn't move with the figures' span: the past month, else all that was read.
  const focus = useMemo(() => {
    const over = (s: AccuracySpan) =>
      focusQuestion(rowsInSpan(rows, today, { span: s }).filter(r => examQuestions.has(r.question_id)), bank, syllabus)
    return over(30) ?? over(90)
  }, [rows, today, examQuestions, bank, syllabus])
  const repeats = useMemo(() => repeatMisses(spanRows, examQuestions), [spanRows, examQuestions])
  const pace = useMemo(() => paceReadout(pacing(spanRows, examQuestions, examLabel)), [spanRows, examQuestions, examLabel])
  const slowest = useMemo(
    () => slowestAnswers(spanRows, examQuestions, paceForExam(examLabel)),
    [spanRows, examQuestions, examLabel],
  )
  const sections = useMemo(() => sectionRows(spanRows, examQuestions, syllabus), [spanRows, examQuestions, syllabus])
  const page = useMemo(() => {
    const md = syllabus.fileName ? (examPages as Record<string, string>)[`${syllabus.fileName}.md`] : undefined
    return md ? parseExamPage(md) : null
  }, [syllabus.fileName])

  const bars = useMemo(() => chartBars(spanRows, span, today), [spanRows, span, today])

  const answered = spanRows.length
  const right = spanRows.filter(r => r.is_correct).length
  const gate = analyticsGate(answered)
  const percent = accuracyPercent({ answered, correct: right })
  const change = spanChange(trend)
  const previousEnough = (trend.previous?.answered ?? 0) >= ENOUGH_ANSWERS

  function practice(id: string) {
    storeSelectedIds([id])
    onClose()
    navigate(quizLaunchUrl(
      { kind: 'plan', count: 1 },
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
        <ul className={ROW_CARD}>
          {repeats.map(r => (
            <QuestionRow key={r.questionId} question={examQuestions.get(r.questionId)!} trailing={<TryDots tries={r.tries} />} />
          ))}
        </ul>
        <PopupFoot>
          <Button size="main" className="w-full" onClick={() => practice(repeats[0].questionId)}>
            Fix {repeats.length === 1 ? 'this one' : 'the first one'}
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

  if (view.kind === 'slowest' && pace && slowest.length > 0) {
    return (
      <div data-testid="analytics-overlay">
        <h2 id={titleId} className="sr-only">Analytics</h2>
        <SlowView
          answers={slowest}
          allowed={pace.allowed}
          per={pace.per}
          questionsById={examQuestions}
          onBack={back}
          onPractice={practice}
        />
      </div>
    )
  }

  const paceShown = gate.enough && pace

  return (
      <div data-testid="analytics-overlay" className="flex flex-col gap-6">
        <div className="flex items-center gap-3">
          <ExamLogo examKey={examKey} size="sm" />
          <h2 id={titleId} className="min-w-0 flex-1 text-title font-bold leading-tight">Analytics</h2>
          <CloseButton tonal onClose={onClose} />
        </div>

        {focus && (
          <div className={cn(OUTLINE_CARD, 'p-[18px]')}>
            <FocusQuestionCard
              focus={focus}
              question={examQuestions.get(focus.questionId)!}
              onConcept={onConcept}
              onStart={onClose}
            />
          </div>
        )}

        <div className="flex flex-col gap-3">
          <SegmentedControl
            tray
            size="sm"
            label="Days"
            value={String(span)}
            onChange={v => setSpan(spanFromStored(v))}
            options={ACCURACY_SPANS.map(s => ({ value: String(s), label: `${s} days` }))}
            className="tabular-nums"
          />

          {answered === 0 || percent === null ? (
            <p className={cn(OUTLINE_CARD, 'p-[18px] text-[17px]')}>No answers in these {span} days</p>
          ) : (
            <AnswersCard
              key={span}
              bars={bars}
              right={right}
              answered={answered}
              percent={gate.enough ? percent : null}
              change={gate.enough && previousEnough && change ? { points: change, span } : null}
            >
              {!gate.enough && (
                <div data-testid="analytics-gate" className="flex flex-col gap-2.5 border-t border-border pt-4">
                  <p className="text-[15px]">{plural(gate.more, 'more answer')} for percentages and pace</p>
                  <span
                    role="progressbar"
                    aria-label="Answers towards the full view"
                    aria-valuemin={0}
                    aria-valuemax={ENOUGH_ANSWERS}
                    aria-valuenow={answered}
                    className="block h-1.5 overflow-hidden rounded-full bg-border"
                  >
                    <span className="block h-full rounded-full bg-foreground" style={{ width: `${gate.percent}%` }} />
                  </span>
                </div>
              )}
            </AnswersCard>
          )}
        </div>

        {answered > 0 && sections.length > 0 && (
          <section aria-labelledby="analytics-sections" className="flex flex-col gap-2.5">
            <h3 id="analytics-sections" className="px-1 text-lg font-bold">By section</h3>
            <ul className={ROW_CARD}>
              {sections.map(sec => (
                <li key={sec.name}>
                  <button
                    type="button"
                    onClick={() => openView({ kind: 'section', name: sec.name })}
                    className="flex w-full items-center gap-3 py-4 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                  >
                    <span className="flex min-w-0 flex-1 flex-col gap-2.5">
                      <span className="flex items-baseline gap-3">
                        <span className="min-w-0 flex-1 text-[17px] font-semibold leading-snug">{sec.name}</span>
                        {sec.answered > 0 && (
                          <span className="shrink-0 text-[17px] font-semibold tabular-nums">
                            {gate.enough && sec.judged ? `${accuracyPercent(sec)}%` : `${sec.correct}/${sec.answered}`}
                          </span>
                        )}
                      </span>
                      <RightBar
                        correct={sec.correct}
                        answered={sec.answered}
                        label={sec.answered > 0 ? `${sec.correct} of ${sec.answered} right` : 'Not practiced'}
                      />
                      {(sec.weight || sec.startHere) && (
                        <span className="flex flex-wrap items-center gap-x-3 gap-y-1 text-[13px] tabular-nums">
                          {sec.weight && <span>{sec.weight} of the exam</span>}
                          {sec.startHere && <span className="ml-auto font-bold">Start here</span>}
                        </span>
                      )}
                    </span>
                    <ChevronRight aria-hidden="true" className="h-4 w-4 shrink-0" strokeWidth={2.5} />
                  </button>
                </li>
              ))}
            </ul>
          </section>
        )}

        {answered > 0 && paceShown && (
          <section aria-labelledby="analytics-pace" className="flex flex-col gap-2.5">
            <h3 id="analytics-pace" className="px-1 text-lg font-bold">Pace</h3>
            <div className={ROW_CARD}>
              <div className="flex flex-col gap-3 py-4">
                <span className="text-title font-bold leading-none">{paceVerdict(pace.median, pace.allowed)}</span>
                <span aria-hidden="true" className="relative block h-5">
                  <span className="absolute inset-x-0 top-[7px] h-1.5 overflow-hidden rounded-full bg-border">
                    <span className="block h-full rounded-full bg-foreground" style={{ width: `${pace.line.dot}%` }} />
                  </span>
                  {/* The exam's pace, ringed in the card's own fill so it reads on the bar and off it. */}
                  <span
                    className="absolute inset-y-0 w-[3px] -translate-x-1/2 rounded-full bg-foreground ring-2 ring-card"
                    style={{ left: `${pace.line.tick}%` }}
                  />
                </span>
                <p className="flex justify-between gap-3 text-[15px] tabular-nums">
                  <span>You <b>{clock(pace.median)}</b></span>
                  <span>Exam <b>{clock(pace.allowed)}</b> a {pace.per}</span>
                </p>
              </div>
              {slowest.length > 0 && (
                <button
                  type="button"
                  onClick={() => openView({ kind: 'slowest' })}
                  className="flex min-h-[52px] items-center gap-2 text-left text-[17px] font-semibold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                >
                  <span className="min-w-0 flex-1">Your {slowest.length === 1 ? 'slowest question' : `${slowest.length} slowest questions`}</span>
                  <ChevronRight aria-hidden="true" className="h-4 w-4 shrink-0" strokeWidth={2.5} />
                </button>
              )}
            </div>
          </section>
        )}

        {(repeats.length > 0 || showWritten) && (
          <ListPanel>
            {repeats.length > 0 && (
              <ListRow
                icon
                title="Missed more than once"
                trailing={<span className="text-[15px] tabular-nums">{plural(repeats.length, 'question')}</span>}
                onClick={() => openView({ kind: 'repeats' })}
              />
            )}
            {showWritten && <ListRow icon title="Written answers" onClick={() => openView({ kind: 'written-all' })} />}
          </ListPanel>
        )}
      </div>
  )
}
