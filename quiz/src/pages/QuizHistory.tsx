// Quiz history (Pro, docs/quiz-history.md; canvas "Quiz history"): every quiz
// the reader has finished, newest first. One exam (the exam in focus) or all
// of them, a kind, a span; the figures for those rows; then the rows, a table
// on a wide screen and grouped by day on a phone. A row opens the quiz's
// results screen again (pages/QuizHistoryResult.tsx).

import { useMemo, type ReactNode } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { ChevronRight, Loader2 } from 'lucide-react'
import { PaperResultBar } from '@/components/practice/PaperPopup'
import { PracticeHeader } from '@/components/practice/PracticeHeader'
import { ProBadge } from '@/components/ProBadge'
import { ShowMore } from '@/components/ShowMore'
import { ExamScopeSwitch } from '@/components/switcher/ExamScope'
import { buttonVariants } from '@/components/ui/buttonVariants'
import { inkChip } from '@/components/ui/ink'
import { GROUND, OUTLINE_TILE } from '@/components/ui/OutlineCard'
import { usePageLabel } from '@/hooks/useBack'
import { useAuth } from '@/hooks/useAuth'
import { useExamInFocus } from '@/hooks/useExamInFocus'
import { usePagedList } from '@/hooks/usePagedList'
import { useHistoryStates, useQuizHistory } from '@/hooks/useQuizHistory'
import { useSubscription } from '@/hooks/useSubscription'
import { questionExamLabel } from '@/lib/examIds'
import { QUIZ_SCREEN } from '@/lib/practiceHome'
import {
  byDay,
  clockLabel,
  dayLabel,
  filtersFrom,
  filtersInto,
  historyResultPath,
  hoursMinutes,
  KIND_FILTERS,
  matchesKind,
  QUIZ_HISTORY_PATH,
  scoreColumns,
  scoreLabel,
  SPAN_FILTERS,
  summarize,
  type HistoryEntry,
  type HistoryFilters,
  type StateCounts,
} from '@/lib/quizHistory'
import { upgradePath } from '@/lib/upgradeBenefits'
import { cn } from '@/lib/utils'

const FOCUS = 'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring'

function ScoreBar({ counts, className }: { counts: StateCounts | undefined; className?: string }) {
  if (!counts) return <span aria-hidden="true" className={cn('block h-2 rounded-full bg-border', className)} />
  return <PaperResultBar result={{ ...counts, at: '' }} className={className} />
}

function Figure({ label, value }: { label: string; value: string }) {
  return (
    <div className={cn(OUTLINE_TILE, 'flex min-w-0 flex-col gap-0.5 px-4 py-3.5')}>
      <span className="text-[13px] font-semibold">{label}</span>
      <span className="truncate text-[26px] font-extrabold tabular-nums leading-tight">{value}</span>
    </div>
  )
}

function Locked({ signedIn }: { signedIn: boolean }) {
  return (
    <section className={cn(OUTLINE_TILE, 'mt-6 flex flex-col gap-3 p-5')} data-testid="quiz-history-locked">
      <ProBadge size="md" className="self-start" />
      <p className="text-[15px] leading-relaxed">
        Quiz history is part of Pro: every quiz you finish, with its score and time, and its results screen to
        open again.
      </p>
      {signedIn ? (
        <Link to={upgradePath('history')} className={cn(buttonVariants({ size: 'main' }), 'w-full')}>Upgrade to Pro</Link>
      ) : (
        <Link to="/auth" state={{ from: QUIZ_HISTORY_PATH }} className={cn(buttonVariants({ size: 'main' }), 'w-full')}>Sign in</Link>
      )}
    </section>
  )
}

export default function QuizHistory() {
  usePageLabel('Quiz history')
  const [params, setParams] = useSearchParams()
  const filters = filtersFrom(params)
  return (
    <div className={cn(GROUND, 'min-h-full')} data-testid="quiz-history">
      <div className="mx-auto flex w-full max-w-5xl flex-col px-5 pb-12 pt-3 lg:px-8 lg:pt-8">
        <PracticeHeader title="Quiz history" />
        <QuizHistoryBody
          filters={filters}
          onFilters={next => setParams(filtersInto(params, next), { replace: true })}
          pageKey={`quiz-history:${params.toString()}`}
        />
      </div>
    </div>
  )
}

/**
 * A row's way into a quiz's results: a link on the page, a button in the
 * overlay on Today, which opens the results in place.
 */
function EntryLink({ id, onOpen, className, children, ...rest }: {
  id: string
  onOpen?: (id: string) => void
  className?: string
  children: ReactNode
  'aria-label'?: string
  'data-testid'?: string
  tabIndex?: number
}) {
  if (onOpen) {
    return <button type="button" onClick={() => onOpen(id)} className={cn('w-full text-left', className)} {...rest}>{children}</button>
  }
  return <Link to={historyResultPath(id)} className={className} {...rest}>{children}</Link>
}

/**
 * Everything under the title: the filters, the figures and the rows. The page
 * keeps the filters in its address; the overlay on Today keeps them itself.
 */
export function QuizHistoryBody({ filters, onFilters, pageKey, onOpen }: {
  filters: HistoryFilters
  onFilters: (next: HistoryFilters) => void
  /** Keeps how far the list was opened, per list and filter choice. */
  pageKey: string
  /** Opens a quiz's results in place; without it a row is a link to its page. */
  onOpen?: (id: string) => void
}) {
  const { user, loading: authLoading } = useAuth()
  const { isPro, loading: subLoading } = useSubscription()
  const { active } = useExamInFocus()
  const unlocked = !!user && isPro

  const examLabel = active ? questionExamLabel(active) : null
  const allExams = filters.allExams || !examLabel
  const history = useQuizHistory({
    userId: user?.id ?? null,
    exams: allExams ? null : [examLabel!],
    span: filters.span,
    enabled: unlocked,
  })

  const rows = useMemo(
    () => history.entries.filter(e => matchesKind(e, filters.kind)),
    [history.entries, filters.kind],
  )
  const summary = useMemo(() => summarize(rows), [rows])
  const columns = useMemo(() => scoreColumns(rows), [rows])
  const paged = usePagedList(rows, pageKey)
  const states = useHistoryStates(user?.id ?? null, paged.shown.map(e => e.id))
  const now = new Date()

  const setFilters = (patch: Partial<HistoryFilters>) => onFilters({ ...filters, ...patch })

  const showExam = allExams

  const detailLine = (e: HistoryEntry) =>
    [showExam ? e.exam : null, e.detail].filter(Boolean).join(' · ')

  return (
      <>
        {authLoading || subLoading ? (
          <div className="flex justify-center py-16"><Loader2 className="h-6 w-6 animate-spin" aria-label="Loading" /></div>
        ) : !unlocked ? (
          <Locked signedIn={!!user} />
        ) : (
          <>
            <div className="mt-5 flex flex-col gap-3 lg:flex-row lg:flex-wrap lg:items-center">
              {examLabel && (
                <ExamScopeSwitch
                  value={filters.allExams ? 'all' : 'yours'}
                  onChange={next => setFilters({ allExams: next === 'all' })}
                  yoursLabel={examLabel}
                  className="lg:w-72"
                />
              )}
              <div role="group" aria-label="Kind" className="-mx-1 flex gap-1 overflow-x-auto px-1">
                {KIND_FILTERS.map(k => (
                  <button
                    key={k.value}
                    type="button"
                    aria-pressed={filters.kind === k.value}
                    onClick={() => setFilters({ kind: k.value })}
                    className={inkChip(filters.kind === k.value)}
                  >
                    {k.label}
                  </button>
                ))}
              </div>
              <div role="group" aria-label="Span" className="-mx-1 flex gap-1 overflow-x-auto px-1 lg:ml-auto">
                {SPAN_FILTERS.map(s => (
                  <button
                    key={String(s.value)}
                    type="button"
                    aria-pressed={filters.span === s.value}
                    onClick={() => setFilters({ span: s.value })}
                    className={inkChip(filters.span === s.value)}
                  >
                    {s.label}
                  </button>
                ))}
              </div>
            </div>

            {history.loading ? (
              <div className="flex justify-center py-16"><Loader2 className="h-6 w-6 animate-spin" aria-label="Loading" /></div>
            ) : history.error ? (
              <p className="py-10 text-[15px]">Your quiz history couldn't be loaded. Try again in a moment.</p>
            ) : rows.length === 0 ? (
              <div className="flex flex-col items-start gap-3 py-10" data-testid="quiz-history-empty">
                <p className="text-[17px] font-semibold">No quizzes here yet.</p>
                <p className="text-[15px]">A quiz shows here once it's finished. Try a longer span or All exams.</p>
                <Link to={QUIZ_SCREEN} className={buttonVariants({ variant: 'edge' })}>Start a quiz</Link>
              </div>
            ) : (
              <>
                <section aria-label="Summary" className="mt-6 grid grid-cols-2 gap-3 lg:grid-cols-[repeat(4,minmax(0,1fr))_minmax(0,2fr)]">
                  <Figure label="Quizzes" value={String(summary.quizzes)} />
                  <Figure label="Questions" value={String(summary.questions)} />
                  <Figure label="Points kept" value={summary.pointsPct === null ? '—' : `${summary.pointsPct}%`} />
                  <Figure label="Time" value={hoursMinutes(summary.seconds)} />
                  {columns.length > 1 && (
                    <div className={cn(OUTLINE_TILE, 'col-span-2 flex flex-col gap-2 px-4 py-3.5 lg:col-span-1')}>
                      <span className="text-[13px] font-semibold">Score, quiz by quiz</span>
                      <div
                        role="img"
                        aria-label={`The score of each of the last ${columns.length} quizzes, oldest first`}
                        className="flex h-12 items-end gap-[3px]"
                      >
                        {columns.map((share, i) => (
                          <span key={i} className="flex-1 rounded-[3px] bg-foreground/70" style={{ height: `${Math.max(6, share * 100)}%` }} />
                        ))}
                      </div>
                    </div>
                  )}
                </section>

                {/* A wide screen: one table. */}
                <div className="mt-6 hidden overflow-x-auto lg:block">
                  <table className="w-full border-separate border-spacing-0 text-left" data-testid="quiz-history-table">
                    <thead>
                      <tr className="text-[13px] font-semibold">
                        <th scope="col" className="border-b border-border px-3 py-2.5 font-semibold">When</th>
                        <th scope="col" className="border-b border-border px-3 py-2.5 font-semibold">What</th>
                        <th scope="col" className="border-b border-border px-3 py-2.5 text-right font-semibold">Questions</th>
                        <th scope="col" className="border-b border-border px-3 py-2.5 font-semibold">Score</th>
                        <th scope="col" className="border-b border-border px-3 py-2.5 text-right font-semibold">Time</th>
                        <th scope="col" className="w-12 border-b border-border px-3 py-2.5"><span className="sr-only">Open</span></th>
                      </tr>
                    </thead>
                    <tbody>
                      {paged.shown.map(e => (
                        <tr key={e.id} className="group text-[15px]" data-testid="quiz-history-entry">
                          <td className="border-b border-border px-3 py-3.5 align-middle">
                            <span className="block font-semibold">{dayLabel(e.at, now)}</span>
                            <span className="block text-[13px]">{clockLabel(e.at)}</span>
                          </td>
                          <td className="border-b border-border px-3 py-3.5 align-middle">
                            <EntryLink id={e.id} onOpen={onOpen} className={cn('block rounded-sm', FOCUS)}>
                              <span className="block font-semibold group-hover:underline">{e.title}</span>
                              {detailLine(e) && <span className="block text-[13px]">{detailLine(e)}</span>}
                            </EntryLink>
                          </td>
                          <td className="border-b border-border px-3 py-3.5 text-right align-middle tabular-nums">{e.questions}</td>
                          <td className="border-b border-border px-3 py-3.5 align-middle">
                            <ScoreBar counts={states[e.id]} className="w-32" />
                            <span className="mt-1.5 block text-[13px] tabular-nums">{scoreLabel(e)}</span>
                          </td>
                          <td className="border-b border-border px-3 py-3.5 text-right align-middle tabular-nums">
                            {e.seconds === null ? '—' : hoursMinutes(e.seconds)}
                          </td>
                          <td className="border-b border-border px-3 py-3.5 text-right align-middle">
                            <EntryLink
                              id={e.id}
                              onOpen={onOpen}
                              aria-label={`Open the results of ${e.title}, ${dayLabel(e.at, now)} ${clockLabel(e.at)}`}
                              className={cn('inline-flex h-9 w-9 items-center justify-center rounded-full', FOCUS)}
                              tabIndex={-1}
                            >
                              <ChevronRight className="h-4 w-4" strokeWidth={2.5} aria-hidden="true" />
                            </EntryLink>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                {/* A phone: the rows under the day each was finished. */}
                <div className="mt-6 flex flex-col gap-5 lg:hidden">
                  {byDay(paged.shown, now).map(group => (
                    <section key={group.day} aria-label={group.day} className="flex flex-col gap-2">
                      <h2 className="text-[15px] font-bold">{group.day}</h2>
                      <ul className={cn(OUTLINE_TILE, 'flex flex-col divide-y divide-border overflow-hidden')}>
                        {group.entries.map(e => (
                          <li key={e.id}>
                            <EntryLink
                              id={e.id}
                              onOpen={onOpen}
                              data-testid="quiz-history-entry"
                              className={cn('flex items-center gap-3 px-4 py-3.5', FOCUS, 'focus-visible:ring-inset')}
                            >
                              <span className="flex min-w-0 flex-1 flex-col gap-1.5">
                                <span className="flex items-baseline justify-between gap-2">
                                  <span className="truncate text-base font-bold">{e.title}</span>
                                  <span className="shrink-0 text-[15px] font-semibold tabular-nums">{scoreLabel(e)}</span>
                                </span>
                                {detailLine(e) && <span className="truncate text-[13px]">{detailLine(e)}</span>}
                                <ScoreBar counts={states[e.id]} className="h-1.5" />
                                <span className="text-[13px] tabular-nums">
                                  {clockLabel(e.at)}{e.seconds === null ? '' : ` · ${hoursMinutes(e.seconds)}`}
                                </span>
                              </span>
                              <ChevronRight className="h-4 w-4 shrink-0" strokeWidth={2.5} aria-hidden="true" />
                            </EntryLink>
                          </li>
                        ))}
                      </ul>
                    </section>
                  ))}
                </div>

                <ShowMore nextSize={paged.nextSize} remaining={paged.remaining} noun="quizzes" onShowMore={paged.showMore} />
              </>
            )}
          </>
        )}
      </>
  )
}
