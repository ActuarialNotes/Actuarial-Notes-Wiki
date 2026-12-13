// "How did Exam P go?" (roadmap L18, decision D34): a notice on Today, once an
// exam date the reader set has gone by (from the published results date where
// there is one). Asked once per exam date; the answer is private, and no score
// is asked for. What comes after follows the answer: a pass can be marked as
// passed, and a reader sitting it again picks the next date. The rule is
// lib/examOutcome.ts; the record is hooks/useExamOutcomes.ts.

import { useMemo, useState } from 'react'
import { Notice, NOTICE_ACTION } from '@/components/ui/Notice'
import { EXAM_SITTINGS } from '@/data/examSittings'
import { sittingDetailsFor } from '@/data/examSittingDetails'
import { useExamOutcomes } from '@/hooks/useExamOutcomes'
import { outcomeToAsk, resultsDateFor, type ExamOutcome, type OutcomeExamRow, type OutcomeQuestion } from '@/lib/examOutcome'

const ANSWERS: { outcome: ExamOutcome | 'waiting'; label: string }[] = [
  { outcome: 'passed', label: 'Passed' },
  { outcome: 'not-passed', label: "Didn't pass" },
  { outcome: 'did-not-sit', label: "Didn't sit" },
  { outcome: 'waiting', label: 'Waiting for results' },
  { outcome: 'rather-not-say', label: 'Rather not say' },
]

const results = (examId: string, examDate: string) => resultsDateFor(examId, examDate, EXAM_SITTINGS, sittingDetailsFor)

function monthDay(iso: string): string {
  return new Date(`${iso}T00:00:00`).toLocaleDateString(undefined, { month: 'short', day: 'numeric' })
}

export function ExamOutcomeNotice({
  userId,
  rows,
  today,
  nameOf,
  onMarkPassed,
  onNewDate,
  className,
}: {
  userId: string | null
  rows: readonly OutcomeExamRow[]
  /** ISO, the reader's day. */
  today: string
  /** "Exam P", for an exam_progress key. */
  nameOf: (examId: string) => string
  /** Resolves false when it wasn't saved. */
  onMarkPassed: (examId: string) => Promise<boolean>
  onNewDate: (examId: string) => void
  className?: string
}) {
  const { records, later, loaded, answer, askLater } = useExamOutcomes(userId)
  const question = useMemo(
    () => (loaded ? outcomeToAsk(rows, records, today, results, later) : null),
    [loaded, rows, records, today, later],
  )
  // The answer given, while what follows from it is on screen.
  const [after, setAfter] = useState<{ q: OutcomeQuestion; outcome: ExamOutcome } | null>(null)
  const [error, setError] = useState(false)

  if (after) {
    const name = nameOf(after.q.examId)
    if (after.outcome === 'passed') {
      return (
        <Notice
          className={className}
          testId="exam-outcome-passed"
          title={`Congratulations on passing ${name}.`}
          onDismiss={() => setAfter(null)}
          actions={
            <button
              type="button"
              className={NOTICE_ACTION}
              onClick={async () => {
                setError(false)
                if (await onMarkPassed(after.q.examId)) setAfter(null)
                else setError(true)
              }}
            >
              Mark as passed
            </button>
          }
        >
          {error
            ? `${name} wasn't changed. Check your connection and try again.`
            : 'Marked as passed, it moves from Your exams to Completed.'}
        </Notice>
      )
    }
    return (
      <Notice
        className={className}
        testId="exam-outcome-next"
        title={after.outcome === 'did-not-sit' ? `When will you sit ${name}?` : `When will you sit ${name} again?`}
        onDismiss={() => setAfter(null)}
        actions={
          <button
            type="button"
            className={NOTICE_ACTION}
            onClick={() => { const id = after.q.examId; setAfter(null); onNewDate(id) }}
          >
            Choose a date
          </button>
        }
      />
    )
  }

  if (!question) return null
  const name = nameOf(question.examId)
  const choose = (outcome: ExamOutcome | 'waiting') => {
    answer(question, outcome, results(question.examId, question.examDate))
    if (outcome === 'passed' || outcome === 'not-passed' || outcome === 'did-not-sit') setAfter({ q: question, outcome })
  }

  return (
    <Notice
      className={className}
      testId="exam-outcome"
      title={`How did ${name} go?`}
      onDismiss={() => askLater(question, today)}
      dismissLabel="Ask me later"
      actions={ANSWERS.map(a => (
        <button key={a.outcome} type="button" className={NOTICE_ACTION} onClick={() => choose(a.outcome)}>
          {a.label}
        </button>
      ))}
    >
      Your exam date was {monthDay(question.examDate)}.{' '}
      {userId
        ? 'Your answer is private. It is only counted together with other readers’ answers, to check whether the app helps people pass.'
        : 'Your answer stays in this browser.'}
    </Notice>
  )
}
