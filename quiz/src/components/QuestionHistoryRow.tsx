import { useState } from 'react'
import { ChevronDown, History } from 'lucide-react'
import { Fold } from '@/components/ui/Fold'
import { cn } from '@/lib/utils'
import { ANSWER_LABEL } from '@/lib/answerState'
import { attemptDay, attemptTime, questionAttempts, type QuestionAttempt } from '@/lib/questionHistory'
import { useQuestionHistory } from '@/hooks/useQuestionHistory'
import { AnswerDot } from '@/components/AnswerDot'
import { GROUP_ACTION_ROW, RowTile } from '@/components/ui/infoRows'

const ROW = 'flex items-center gap-3 px-3.5 py-3 text-[15px]'

/**
 * **Attempts**, a row of Question info: folded, the latest attempt (its result
 * as a dot, the day and the time it took); open, every attempt, newest first.
 * Nothing for a signed-out reader, whose answers aren't kept.
 */
export function QuestionHistoryRow({ questionId, current }: {
  questionId: string
  /** The answer just given in a quiz that isn't saved yet, once its result shows. */
  current?: QuestionAttempt | null
}) {
  const [open, setOpen] = useState(false)
  const { tracked, rows, failed } = useQuestionHistory(questionId)
  if (!tracked) return null

  const now = new Date()
  const attempts = questionAttempts(rows ?? [], current)
  const latest = attempts[0]

  // Nothing to unfold: still reading, never answered, or the read failed.
  if (!latest || (!rows && !failed)) {
    return (
      <div className={ROW} data-testid="question-attempts" aria-busy={!rows && !failed}>
        <RowTile><History /></RowTile>
        <span className="min-w-0 flex-1">Attempts</span>
        {failed ? <span className="shrink-0">Couldn't load</span> : rows && <span className="shrink-0">None yet</span>}
      </div>
    )
  }

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(v => !v)}
        aria-expanded={open}
        data-sound="click"
        data-testid="question-attempts"
        className={GROUP_ACTION_ROW}
      >
        <RowTile><History /></RowTile>
        {/* On the narrowest phone a long date wraps under the label. */}
        <span className="flex min-w-0 flex-1 flex-wrap items-center justify-between gap-x-3 gap-y-0.5 tabular-nums">
          <span>Attempts</span>
          {open
            ? <span>{attempts.length}</span>
            : (
              <span className="flex items-center gap-2" data-testid="question-attempts-latest">
                <AnswerDot state={latest.state} />
                {[attemptDay(latest.at, now), attemptTime(latest)].filter(Boolean).join(' · ')}
              </span>
            )}
        </span>
        <ChevronDown className={cn('h-4 w-4 shrink-0 transition-transform', open && 'rotate-180')} aria-hidden />
      </button>
      <Fold open={open}><div className="divide-y divide-border">{attempts.map((attempt, i) => (
        <div key={`${attempt.at}-${i}`} className={cn(ROW, 'pl-6')} data-testid="question-attempt">
          <AnswerDot state={attempt.state} decorative />
          <span className="min-w-0 flex-1">{ANSWER_LABEL[attempt.state]}</span>
          <span className="shrink-0 tabular-nums">{attemptDay(attempt.at, now)}</span>
          <span className="w-14 shrink-0 text-right tabular-nums">{attemptTime(attempt)}</span>
        </div>
      ))}</div></Fold>
    </>
  )
}
