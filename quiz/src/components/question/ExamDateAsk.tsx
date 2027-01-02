// "When is your exam?", asked in three places (lib/examDateAsk.ts):
//
// - on a question page, right after the first answer there (docs/seo.md,
//   "Question pages"). The date is saved where it is asked: the exam is added
//   (or its date filled in) without leaving the question, so the reader keeps
//   the solution they just opened. "Not sure yet" there is for good, on this
//   device.
// - on Today, above the session, while the exam in focus has no date. "Not sure
//   yet" there puts it off until tomorrow: Today asks until it is answered.
//
// - on the results of the question a placement test led to (lib/placement.ts),
//   before the account is asked for. "Not sure yet" there adds the exam with no
//   date, so Practice and Today open on it.
//
// Lazy, so the add-exam code stays out of the question page's and Today's chunks.

import { useEffect, useId, useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { Calendar } from 'lucide-react'
import { ExamLogo } from '@/components/ExamLogo'
import { Button } from '@/components/ui/button'
import { OutlineCard } from '@/components/ui/OutlineCard'
import { examChoiceFor, useAddExam } from '@/components/switcher/AddExamFlow'
import { useExamProgress } from '@/contexts/examProgress'
import { daysAwayLabel, daysUntil, isUsableExamDate, offeredSittings, variantForPage, type ExamPage } from '@/lib/examFocus'
import { isExamInDevelopment } from '@/lib/examStatus'
import { loadSkipped, loadSkippedToday, saveSkipped, saveSkippedToday, shouldAskExamDate } from '@/lib/examDateAsk'
import { trackExamDateAsked, trackExamDateSet, trackExamDateSkipped } from '@/lib/analytics'
import { cn } from '@/lib/utils'

/** Where the question is asked: `question_page`, `today` or `placement` (the analytics events' `surface`). */
export type ExamDateSurface = 'question_page' | 'today' | 'placement'
const FOCUS_RING = 'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-ground'
const ROW = cn(
  'flex min-h-[52px] w-full items-center gap-3 rounded-[14px] border-[1.5px] border-border px-4 py-2 text-left hover:border-foreground disabled:opacity-50',
  FOCUS_RING,
)

function isoDay(d: Date): string {
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`
}

function longDay(iso: string): string {
  return new Date(`${iso}T12:00:00`).toLocaleDateString(undefined, { month: 'long', day: 'numeric', year: 'numeric' })
}

export default function ExamDateAsk({ page, surface = 'question_page', onDone, className }: {
  page: ExamPage
  surface?: ExamDateSurface
  /** Answered, put off, or never needed: whatever waits for this can go on. */
  onDone?: () => void
  className?: string
}) {
  const SURFACE = surface
  const onToday = surface === 'today'
  const titleId = useId()
  const exam = useMemo(() => examChoiceFor(page), [page])
  const { progress, targetDates, loadingExams, updateTargetDate } = useExamProgress()
  const addExam = useAddExam()
  const today = useMemo(() => new Date(), [])
  const sittings = useMemo(
    () => offeredSittings(exam.key, today, undefined, 2, variantForPage(exam.key, exam.examId)),
    [exam.key, exam.examId, today],
  )

  // Decided once, when the reader's exams are known: saving the date would
  // otherwise make the card vanish before it says what it saved.
  const [ask, setAsk] = useState<boolean | null>(null)
  useEffect(() => {
    if (ask !== null || loadingExams) return
    const yes = shouldAskExamDate({
      examKey: exam.key,
      inDevelopment: isExamInDevelopment(exam.key, exam.examId),
      status: progress[exam.key],
      targetDate: targetDates[exam.key],
      skipped: onToday ? loadSkippedToday(isoDay(today)) : loadSkipped(),
    })
    setAsk(yes)
    if (yes) trackExamDateAsked({ exam: exam.key, surface: SURFACE })
    else onDone?.()
  }, [ask, loadingExams, exam, progress, targetDates, onToday, today, SURFACE, onDone])

  const [other, setOther] = useState<string | null>(null)
  const [saving, setSaving] = useState(false)
  const [saved, setSaved] = useState<string | null>(null)
  const [error, setError] = useState<string | null>(null)

  if (!ask) return null

  async function save(date: string, choice: 'sitting' | 'other') {
    if (saving) return
    setSaving(true)
    setError(null)
    // An exam the reader already has keeps its plan; only the date is filled in.
    const ok = progress[exam.key]
      ? await updateTargetDate(exam.key, date)
      : await addExam(exam, date)
    setSaving(false)
    if (!ok) {
      setError("The date wasn't saved. Check your connection and try again.")
      return
    }
    trackExamDateSet({ exam: exam.key, surface: SURFACE, choice, days_away: daysUntil(date, today) })
    setSaved(date)
    onDone?.()
  }

  async function notNow() {
    if (surface === 'placement' && !progress[exam.key]) {
      if (saving) return
      setSaving(true)
      setError(null)
      const ok = await addExam(exam, null)
      setSaving(false)
      if (!ok) {
        setError("The exam wasn't added. Check your connection and try again.")
        return
      }
    } else if (onToday) saveSkippedToday(exam.key, isoDay(today))
    else saveSkipped(exam.key)
    trackExamDateSkipped({ exam: exam.key, surface: SURFACE })
    setAsk(false)
    onDone?.()
  }

  if (saved) {
    const days = daysUntil(saved, today)
    return (
      <OutlineCard className={cn('space-y-3', className)} data-testid="exam-date-saved" role="status">
        <div className="flex items-center gap-3">
          <ExamLogo examKey={exam.key} size="md" />
          <p className="text-[15px] font-semibold">
            {exam.name} on {longDay(saved)}{days > 0 ? `, ${days === 1 ? 'tomorrow' : `${days} days away`}` : ''}.
          </p>
        </div>
        {onToday ? (
          <p className="text-sm">Today now plans your study up to that date.</p>
        ) : (
          <>
            <p className="text-sm">Today plans your study up to that date, and your answers here count toward it.</p>
            <Link to="/dashboard" className={cn('inline-flex text-sm font-semibold underline-offset-4 hover:underline', FOCUS_RING)}>
              Go to Today
            </Link>
          </>
        )}
      </OutlineCard>
    )
  }

  const otherOk = other !== null && isUsableExamDate(other, today)

  return (
    <OutlineCard className={cn('space-y-4', className)} data-testid="exam-date-ask" data-surface={surface} role="group" aria-labelledby={titleId}>
      <div className="flex items-center gap-3">
        <ExamLogo examKey={exam.key} size="md" />
        <h2 id={titleId} className="text-lg font-bold leading-tight">When is your {exam.name}?</h2>
      </div>
      <p className="text-sm">With a date, Today plans what to study each day until then.</p>

      <div className="flex flex-col gap-2">
        {sittings.map(s => (
          <button key={s.id} type="button" disabled={saving} onClick={() => save(s.date, 'sitting')} className={ROW}>
            <span className="flex min-w-0 flex-1 flex-col">
              <span className="text-[15px] font-bold">{s.label}</span>
              <span className="text-sm">{daysAwayLabel(s.daysAway)}</span>
            </span>
          </button>
        ))}
        {other === null ? (
          <button type="button" disabled={saving} onClick={() => setOther('')} className={cn(ROW, 'text-[15px] font-semibold')}>
            <Calendar className="h-5 w-5 shrink-0" aria-hidden="true" />
            Another date
          </button>
        ) : (
          <div className="flex flex-wrap items-center gap-2">
            <label className="flex min-w-0 flex-1 items-center gap-3 text-[15px]">
              <span className="shrink-0">Exam date</span>
              <input
                type="date"
                value={other}
                min={isoDay(today)}
                onChange={e => setOther(e.target.value)}
                autoFocus
                className={cn('h-11 min-w-0 flex-1 rounded-xl border-[1.5px] border-border bg-ground px-3 text-base text-foreground [color-scheme:light] dark:[color-scheme:dark]', FOCUS_RING)}
              />
            </label>
            <Button variant="edge" disabled={!otherOk || saving} onClick={() => other && save(other, 'other')}>
              Save date
            </Button>
          </div>
        )}
      </div>

      {error && <p role="alert" className="text-sm font-semibold">{error}</p>}

      <button
        type="button"
        onClick={notNow}
        className={cn('text-sm text-muted-foreground underline-offset-4 hover:text-foreground hover:underline', FOCUS_RING)}
      >
        Not sure yet
      </button>
    </OutlineCard>
  )
}
