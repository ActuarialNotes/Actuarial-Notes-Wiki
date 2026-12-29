// Quiz history on Today (Pro, docs/quiz-history.md): the exam in focus's
// quizzes over the last 30 days. On a phone a tile under Syllabus and
// Analytics, opening the history; on a wide screen a section of "Where you
// stand" with the last three quizzes, each opening its results again. Both
// open over Today (QuizHistoryOverlay), as Analytics does. Lazy:
// Today is in the first-paint bundle and the history is read only for Pro.

import { useMemo } from 'react'
import { ChevronRight } from 'lucide-react'
import { OUTLINE_ROW_RULE } from '@/components/ui/OutlineCard'
import { TODAY_TILE, TODAY_TILE_PRESSABLE } from './todayLook'
import { useQuizHistory } from '@/hooks/useQuizHistory'
import {
  dayLabel, scoreColumns, scoreLabel, TODAY_HISTORY_SPAN, todayHistory,
  type HistoryEntry,
} from '@/lib/quizHistory'
import { cn } from '@/lib/utils'

function useTodayHistory(userId: string, examLabel: string) {
  const history = useQuizHistory({ userId, exams: [examLabel], span: TODAY_HISTORY_SPAN, enabled: true })
  const shown = useMemo(() => todayHistory(history.entries), [history.entries])
  const columns = useMemo(() => scoreColumns(history.entries, 12), [history.entries])
  return { ...shown, columns, loading: history.loading }
}

/** Each quiz's score as a column, oldest first. */
function ScoreColumns({ columns, className }: { columns: readonly number[]; className?: string }) {
  if (columns.length === 0) {
    return <span aria-hidden="true" className={cn('flex items-end', className)}><span className="h-0.5 flex-1 bg-border" /></span>
  }
  return (
    <span aria-hidden="true" className={cn('flex items-end gap-[3px]', className)}>
      {columns.map((share, i) => (
        <span key={i} className="max-w-[10px] flex-1 rounded-[2px] bg-foreground/70" style={{ height: `${Math.max(12, share * 100)}%` }} />
      ))}
    </span>
  )
}

function countLabel(count: number): string {
  return `${count} ${count === 1 ? 'quiz' : 'quizzes'} in ${TODAY_HISTORY_SPAN} days`
}

/** The phone's tile, the width of the two above it. */
export function QuizHistoryTile({ userId, examLabel, onOpen }: { userId: string; examLabel: string; onOpen: () => void }) {
  const { count, keptPct, columns, loading } = useTodayHistory(userId, examLabel)
  return (
    <button
      type="button"
      onClick={onOpen}
      aria-label={loading ? 'Quiz history' : `Quiz history: ${countLabel(count)}${keptPct !== null ? `, ${keptPct}% of points kept` : ''}`}
      data-testid="today-quiz-history"
      className={cn(TODAY_TILE, TODAY_TILE_PRESSABLE, 'flex w-full min-w-0 items-center gap-4 px-4 py-3.5 text-left')}
    >
      <span className="flex min-w-0 flex-1 flex-col gap-2">
        <span className="flex items-center justify-between text-sm">
          Quiz history
          <ChevronRight className="h-3.5 w-3.5" strokeWidth={2.5} aria-hidden="true" />
        </span>
        <span className="flex items-baseline gap-2">
          <span className="text-2xl font-bold leading-none tabular-nums">{loading ? '–' : count}</span>
          <span className="truncate text-sm">
            {loading ? '' : `${count === 1 ? 'quiz' : 'quizzes'} in ${TODAY_HISTORY_SPAN} days${keptPct !== null ? `, ${keptPct}% kept` : ''}`}
          </span>
        </span>
        <ScoreColumns columns={loading ? [] : columns} className="h-5" />
      </span>
    </button>
  )
}

function RecentRow({ entry, now, onOpen }: { entry: HistoryEntry; now: Date; onOpen: (id: string) => void }) {
  return (
    <li className={OUTLINE_ROW_RULE}>
      <button
        type="button"
        onClick={() => onOpen(entry.id)}
        data-testid="today-quiz-history-entry"
        className="flex min-h-[48px] w-full text-left items-center gap-3 px-4 py-2.5 text-[15px] hover:bg-foreground/5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-ring"
      >
        <span className="w-24 shrink-0 whitespace-nowrap font-semibold">{dayLabel(entry.at, now)}</span>
        <span className="min-w-0 flex-1 truncate">{entry.title}{entry.detail ? ` · ${entry.detail}` : ''}</span>
        <span className="shrink-0 tabular-nums">{scoreLabel(entry)}</span>
        <ChevronRight className="h-4 w-4 shrink-0" strokeWidth={2.5} aria-hidden="true" />
      </button>
    </li>
  )
}

/** The wide screen's section: the figure and the last three quizzes. */
export function QuizHistoryPanel({ userId, examLabel, onOpen, onOpenEntry }: {
  userId: string
  examLabel: string
  /** Opens Quiz history over Today. */
  onOpen: () => void
  /** Opens one quiz's results over Today. */
  onOpenEntry: (id: string) => void
}) {
  const { count, keptPct, recent, columns, loading } = useTodayHistory(userId, examLabel)
  const now = new Date()
  return (
    <div className="flex flex-col gap-4" data-testid="today-quiz-history-panel">
      <button
        type="button"
        onClick={onOpen}
        data-testid="today-quiz-history"
        className="flex items-center gap-2 self-start rounded-lg text-xl font-bold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
      >
        Quiz history
        <ChevronRight className="h-4 w-4" strokeWidth={2.5} aria-hidden="true" />
      </button>
      {loading ? (
        <div className="h-[120px]" />
      ) : count === 0 ? (
        <p className="text-[15px]">A quiz on {examLabel} shows here once it's finished.</p>
      ) : (
        <>
          <div className="flex items-end gap-6">
            <p className="flex shrink-0 items-baseline gap-2">
              <span className="text-display font-bold leading-none tabular-nums">{count}</span>
              <span className="text-[15px]">{countLabel(count).replace(/^\d+ /, '')}{keptPct !== null ? `, ${keptPct}% of points kept` : ''}</span>
            </p>
            <ScoreColumns columns={columns} className="h-8 max-w-[220px] flex-1" />
          </div>
          <ul className={cn(TODAY_TILE, 'overflow-hidden')}>
            {recent.map(e => <RecentRow key={e.id} entry={e} now={now} onOpen={onOpenEntry} />)}
          </ul>
        </>
      )}
    </div>
  )
}
