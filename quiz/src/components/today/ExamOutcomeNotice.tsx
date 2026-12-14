// "How did Exam P go?" (roadmap L18, decision D34): a notice on Today, once an
// exam date the reader set has gone by (from the published results date where
// there is one). Asked once per exam date; the answer is private, and no score
// is asked for. What comes after follows the answer: a pass is celebrated and
// can be marked as passed, and a reader who didn't sit can pick a new date. A
// reader who didn't pass is asked nothing more (the maintainer, 2026-12-13:
// asking when they'll sit again presumes they will). The rule is
// lib/examOutcome.ts; the record is hooks/useExamOutcomes.ts.

import { useMemo, useState, type ReactNode, type SVGProps } from 'react'
import { PartyPopper } from 'lucide-react'
import { Notice, NOTICE_ACTION } from '@/components/ui/Notice'
import { useSoundOnMount } from '@/hooks/useSoundEffects'
import { cn } from '@/lib/utils'
import { EXAM_SITTINGS } from '@/data/examSittings'
import { sittingDetailsFor } from '@/data/examSittingDetails'
import { useExamOutcomes } from '@/hooks/useExamOutcomes'
import type { SoundEvent } from '@/lib/soundConfig'
import { outcomeToAsk, resultsDateFor, type ExamOutcome, type OutcomeExamRow, type OutcomeQuestion } from '@/lib/examOutcome'

// Each answer's sound (docs/sound-design.md): a pass is a certificate
// embossed, waiting an envelope set aside, and a fail is silent, as every
// mistake in the app is. The rest keep the plain press.
const ANSWERS: { outcome: ExamOutcome | 'waiting'; label: string; sound?: SoundEvent | 'none' }[] = [
  { outcome: 'passed', label: 'Passed', sound: 'examPassed' },
  { outcome: 'not-passed', label: "Didn't pass", sound: 'none' },
  { outcome: 'did-not-sit', label: "Didn't sit" },
  { outcome: 'waiting', label: 'Waiting for results', sound: 'resultsWait' },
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
        <PassCelebration className={className}>
        <Notice
          testId="exam-outcome-passed"
          title={`Congratulations on passing ${name}!`}
          icon={PoppingParty}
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
          {error ? `${name} wasn't changed. Check your connection and try again.` : null}
        </Notice>
        </PassCelebration>
      )
    }
    return (
      <Notice
        className={className}
        testId="exam-outcome-next"
        title={`When will you sit ${name}?`}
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
    if (outcome === 'passed' || outcome === 'did-not-sit') setAfter({ q: question, outcome })
  }

  return (
    <Notice
      className={className}
      testId="exam-outcome"
      title={`How did ${name} go?`}
      onDismiss={() => askLater(question, today)}
      dismissLabel="Ask me later"
      actions={ANSWERS.map(a => (
        <button key={a.outcome} type="button" className={NOTICE_ACTION} data-sound={a.sound} onClick={() => choose(a.outcome)}>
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

// ── A pass, celebrated ────────────────────────────────────────────────────────
// The one notice on Today allowed an exclamation mark (the maintainer asked for
// it, 2026-12-13): confetti falls through the card, the party popper pops in,
// and the level-up cue plays once. The pieces are the Pro welcome's
// (`battle-confetti`, `pro-celebrate-chip` keyframes in index.css), so the
// celebration looks like the app's others; reduced motion keeps the words and
// the icon and drops the movement.

const CONFETTI = Array.from({ length: 26 }, (_, i) => ({
  left: (i * 37 + 4) % 100,
  delay: 80 + (i % 9) * 70,
  drift: ((i * 53) % 60) - 30,
  spin: ((i * 97) % 540) + 180,
  wide: i % 2 === 0,
}))

function PoppingParty(props: SVGProps<SVGSVGElement>) {
  return <PartyPopper {...props} className={cn(props.className, 'exam-pass-pop')} />
}

function PassCelebration({ className, children }: { className?: string; children: ReactNode }) {
  useSoundOnMount('levelUp')
  return (
    <div className={cn('relative overflow-hidden rounded-[18px]', className)}>
      {children}
      <div aria-hidden className="pointer-events-none absolute inset-x-0 top-0 h-0 overflow-visible">
        {CONFETTI.map((p, i) => (
          <span
            key={i}
            className="battle-confetti absolute top-0 block rounded-[1px] bg-foreground"
            style={{
              left: `${p.left}%`,
              width: p.wide ? 8 : 5,
              height: p.wide ? 5 : 9,
              animationDelay: `${p.delay}ms`,
              ['--drift' as string]: `${p.drift}px`,
              ['--spin' as string]: `${p.spin}deg`,
            }}
          />
        ))}
      </div>
    </div>
  )
}
