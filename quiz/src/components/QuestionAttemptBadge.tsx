import { X } from 'lucide-react'
import { CheckMark } from '@/components/CheckMark'
import { ANSWER_TEXT } from '@/lib/answerState'
import { summarizeAttempts, type AttemptCounts } from '@/lib/questionAttempts'

// The one chip that says whether a question has been tried and how it went.
// Used by every list that renders questions so the signal is identical
// wherever a learner meets it: a tick with the number of successful attempts,
// a cross with the number of unsuccessful ones, both when the history is mixed.
// The chip is an outline in the text colour; only the marks carry the answer
// colours (style guide §13.3), never a tinted fill.

const CHIP = 'inline-flex items-center gap-1 text-[13px] font-semibold px-2 py-0.5 rounded-full border border-border bg-ground text-foreground shrink-0 tabular-nums'

const STATUS_CLASS = {
  new: 'border-dashed',
  correct: '',
  incorrect: '',
  mixed: '',
} as const

interface QuestionAttemptBadgeProps {
  summary: AttemptCounts | null | undefined
  /** Render a muted "Not attempted" chip for untouched questions (default) —
   *  set false where the surface is already only showing new questions. */
  showNew?: boolean
  className?: string
}

export function QuestionAttemptBadge({ summary, showNew = true, className = '' }: QuestionAttemptBadgeProps) {
  const d = summarizeAttempts(summary)
  if (d.status === 'new' && !showNew) return null

  return (
    <span
      title={d.description}
      aria-label={d.description}
      className={`${CHIP} ${STATUS_CLASS[d.status]} ${className}`}
    >
      {d.status === 'new' && 'Not attempted'}

      {d.status === 'correct' && (
        <>
          <CheckMark className={`h-3.5 w-3.5 ${ANSWER_TEXT.correct}`} />
          {d.correct}
        </>
      )}

      {d.status === 'incorrect' && (
        <>
          <X className={`h-3.5 w-3.5 ${ANSWER_TEXT.incorrect}`} aria-hidden="true" />
          {d.incorrect}
        </>
      )}

      {d.status === 'mixed' && (
        <>
          <span className="inline-flex items-center gap-0.5">
            <CheckMark className={`h-3.5 w-3.5 ${ANSWER_TEXT.correct}`} />
            {d.correct}
          </span>
          <span className="inline-flex items-center gap-0.5">
            <X className={`h-3.5 w-3.5 ${ANSWER_TEXT.incorrect}`} aria-hidden="true" />
            {d.incorrect}
          </span>
        </>
      )}
    </span>
  )
}
