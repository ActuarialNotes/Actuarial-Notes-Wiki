import { useState } from 'react'
import { Link } from 'react-router-dom'
import { CalendarClock, ExternalLink } from 'lucide-react'
import { NOTICE_ACTION, Notice } from '@/components/ui/Notice'
import { REGISTRATION_PAGES, registrationStatus } from '@/lib/store'
import { STORE_EXAMS } from '@/lib/storeExams'
import { timeToRegister, monthDay, registrationNudge } from '@/lib/registrationNudge'
import { todayISO } from '@/lib/studyPlan'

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
 * Dismissed per sitting, so the next deadline still shows.
 */
export default function RegistrationNudge({ examKey }: { examKey: string }) {
  const [dismissed, setDismissed] = useState(readDismissed)
  const nudge = registrationNudge(examKey, registrationStatus(examKey, todayISO()))
  if (!nudge || dismissed.includes(nudge.dismissKey)) return null

  const exam = STORE_EXAMS.find(e => e.key === examKey)
  const register = exam?.body ? REGISTRATION_PAGES[exam.body] : null
  const examName = exam?.name ?? examKey

  function dismiss() {
    const next = [...dismissed, nudge!.dismissKey]
    setDismissed(next)
    writeDismissed(next)
  }

  return (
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
        <Link to={`/store?exam=${encodeURIComponent(examKey)}&aisle=registration`} className={NOTICE_ACTION}>
          Fee and dates
        </Link>
      </>}
    >
      This is for the {monthDay(nudge.sittingStart)} sitting. You can register until {monthDay(nudge.deadline)}{nudge.deadlineNote ? `, ${nudge.deadlineNote}` : ''}.
    </Notice>
  )
}
