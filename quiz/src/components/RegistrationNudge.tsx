import { useRef, useState } from 'react'
import { CalendarClock, ExternalLink } from 'lucide-react'
import { NOTICE_ACTION, Notice } from '@/components/ui/Notice'
import { ExamSittingInfoDialog } from '@/components/wiki/ExamSittingInfoButton'
import { REGISTRATION_PAGES, registrationStatus } from '@/lib/store'
import { STORE_EXAMS } from '@/lib/storeExams'
import { timeToRegister, monthDay, registrationNudge } from '@/lib/registrationNudge'
import { todayISO } from '@/lib/studyPlan'
import { examIdFromFile } from '@/lib/wikiRoutes'

const DISMISSED_KEY = 'actuarial_registration_nudge_dismissed'

function readDismissed(): string[] {
  try {
    const raw = localStorage.getItem(DISMISSED_KEY)
    const parsed: unknown = raw ? JSON.parse(raw) : []
    return Array.isArray(parsed) ? parsed.filter((k): k is string => typeof k === 'string') : []
  } catch {
    return []
  }
}

function writeDismissed(keys: string[]) {
  try { localStorage.setItem(DISMISSED_KEY, JSON.stringify(keys.slice(-50))) } catch { /* private window */ }
}

/**
 * A line saying the exam's registration closes soon (`lib/registrationNudge.ts`),
 * on the quiz builder and the Dashboard. Lazy-loaded by its hosts: it reads the
 * Store's registration tables, which have no business in the first paint.
 * Dismissed per sitting, so the next deadline still shows. **Dates and fees**
 * opens the study guide's own panel over the page, on the sitting it is about.
 */
export default function RegistrationNudge({ examKey, examLabel }: {
  examKey: string
  /** The exam as its study guide is titled ("Exam FM-2"): it heads the panel and finds the guide's facts. */
  examLabel: string
}) {
  const [dismissed, setDismissed] = useState(readDismissed)
  const [datesOpen, setDatesOpen] = useState(false)
  const datesRef = useRef<HTMLButtonElement>(null)
  const status = registrationStatus(examKey, todayISO())
  const nudge = registrationNudge(examKey, status)
  if (!nudge || dismissed.includes(nudge.dismissKey)) return null

  const exam = STORE_EXAMS.find(e => e.key === examKey)
  const register = exam?.body ? REGISTRATION_PAGES[exam.body] : null
  const examName = exam?.name ?? examKey

  function dismiss() {
    const next = [...dismissed, nudge!.dismissKey]
    setDismissed(next)
    writeDismissed(next)
  }

  function closeDates() {
    setDatesOpen(false)
    datesRef.current?.focus()
  }

  return (<>
    <Notice
      icon={CalendarClock}
      title={<>{timeToRegister(nudge.daysLeft)} for {examName}</>}
      onDismiss={dismiss}
      testId="registration-nudge"
      actions={<>
        {register && (
          <a
            href={register.url}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Register with the ${exam!.body} (opens in a new tab)`}
            className={NOTICE_ACTION}
          >
            Register <ExternalLink className="h-4 w-4" aria-hidden="true" />
          </a>
        )}
        <button
          ref={datesRef}
          type="button"
          onClick={() => setDatesOpen(true)}
          aria-haspopup="dialog"
          aria-expanded={datesOpen}
          className={NOTICE_ACTION}
        >
          Dates and fees
        </button>
      </>}
    >
      This is for the {monthDay(nudge.sittingStart)} sitting. You can register until {monthDay(nudge.deadline)}{nudge.deadlineNote ? `, ${nudge.deadlineNote}` : ''}.
    </Notice>
    {datesOpen && (
      <ExamSittingInfoDialog
        progressKey={examKey}
        wikiExamId={examIdFromFile(examLabel)}
        examLabel={examLabel}
        opensOn={status.sitting}
        onClose={closeDates}
      />
    )}
  </>)
}
