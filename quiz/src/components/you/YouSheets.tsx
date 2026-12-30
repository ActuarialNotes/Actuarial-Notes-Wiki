// The popups the profile opens (docs/redesign-spec.md §7b.1): the daily goal's
// presets and Help.

import { lazy, Suspense, useId, useMemo, useState } from 'react'
import { useAuth } from '@/hooks/useAuth'
import { useXp } from '@/hooks/useXp'
import { useSubscription } from '@/hooks/useSubscription'
import { useOnboardingTour } from '@/hooks/useOnboardingTour'
import { useConceptMastery } from '@/hooks/useConceptMastery'
import { useStudyPlan } from '@/hooks/useStudyPlan'
import { useExamProgress } from '@/contexts/examProgress'
import { useExamInFocus } from '@/hooks/useExamInFocus'
import { wikiExamIdToProgressKey } from '@/lib/wikiParser'
import { setDailyGoal } from '@/lib/xpStore'
import { DAILY_GOALS } from '@/lib/xp'
import { TOUR_ENABLED } from '@/lib/featureFlags'
import { supabase } from '@/lib/supabase'
import { CheckMark } from '@/components/CheckMark'
import { ContactDialog } from '@/components/ContactDialog'
import { useFeedback } from '@/stores/feedback'
import { Button } from '@/components/ui/button'
import { ROW_CARD } from '@/components/ui/OutlineCard'
import { Popup, PopupFoot, PopupTitle } from '@/components/ui/Popup'
import { Row } from '@/components/you/rows'
import { cn } from '@/lib/utils'

const DashboardGuideModal = lazy(() =>
  import('@/components/DashboardGuideModal').then(m => ({ default: m.DashboardGuideModal })))

const PICK_ROW = 'grid min-h-[64px] grid-cols-[minmax(0,1fr)_auto_28px] items-center gap-x-3.5 rounded-[18px] px-[18px] py-3 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-ground'

// ── The daily goal ───────────────────────────────────────────────────────────

/** The four daily goals. Picking one keeps it at once; Done closes. */
export function GoalSheet({ onClose }: { onClose: () => void }) {
  const titleId = useId()
  const { user } = useAuth()
  const { goalId } = useXp()
  return (
    <Popup onClose={onClose} labelledBy={titleId}>
      <PopupTitle id={titleId}>Daily goal</PopupTitle>
      <div role="radiogroup" aria-label="Daily goal" className="flex flex-col gap-2.5">
        {DAILY_GOALS.map(goal => {
          const on = goal.id === goalId
          return (
            <button
              key={goal.id}
              type="button"
              role="radio"
              aria-checked={on}
              onClick={() => void setDailyGoal(user?.id ?? null, goal.id)}
              className={cn(PICK_ROW, on ? 'border-2 border-foreground' : 'border-[1.5px] border-border')}
            >
              <span className="text-[17px] font-semibold">{goal.label}</span>
              <span className="flex items-baseline gap-1.5">
                <span className="text-title font-bold tabular-nums">{goal.xp}</span>
                <span className="text-[15px]">XP</span>
              </span>
              {on ? <CheckMark className="h-7 w-7 text-foreground" /> : <span />}
            </button>
          )
        })}
      </div>
      <PopupFoot>
        <Button size="main" className="w-full" onClick={onClose}>Done</Button>
      </PopupFoot>
    </Popup>
  )
}

// ── Help ─────────────────────────────────────────────────────────────────────

/**
 * How Today works, for the exam Today last showed. Its last slide reads that
 * exam's syllabus, levels and plan, so they are derived here the way Today
 * derives them, and only while the guide is open.
 */
function TodayGuide({ isPro, onClose }: { isPro: boolean; onClose: () => void }) {
  const { targetDates } = useExamProgress()
  const { records, loading: masteryLoading } = useConceptMastery()

  const syllabus = useExamInFocus().active

  const progressKey = syllabus ? wikiExamIdToProgressKey(syllabus.examId) : null
  const examDate = progressKey ? (targetDates[progressKey] ?? null) : null
  const { plan } = useStudyPlan(syllabus, records, examDate, masteryLoading)
  const examRecords = useMemo(
    () => (progressKey ? records.filter(r => r.exam_id === progressKey) : []),
    [records, progressKey],
  )

  return (
    <Suspense fallback={null}>
      <DashboardGuideModal
        open
        onClose={onClose}
        syllabus={syllabus}
        masteryRecords={examRecords}
        examDate={examDate}
        // Only a Pro account has a plan (as on Today).
        plan={isPro ? plan : null}
      />
    </Suspense>
  )
}

/** Help: the guide to Today, a way to write to us, and a lost purchase checked. */
export function HelpSheet({ onClose }: { onClose: () => void }) {
  const titleId = useId()
  const { user } = useAuth()
  const { isPro, loading: subLoading } = useSubscription()
  const restartTour = useOnboardingTour(s => s.restart)
  const showFeedback = useFeedback(s => s.show)
  const [guide, setGuide] = useState(false)
  const [contact, setContact] = useState(false)
  const [restoring, setRestoring] = useState(false)
  const [restoreMessage, setRestoreMessage] = useState<string | null>(null)

  const restore = async () => {
    setRestoring(true)
    setRestoreMessage(null)
    try {
      const { data, error } = await supabase.functions.invoke('stripe-sync-session', { body: {} })
      if (error) throw new Error(error.message)
      setRestoreMessage(data?.synced && data?.tier === 'premium'
        ? 'Pro restored. Reload the page if the Pro features don’t show yet.'
        : 'There’s no active Pro subscription on this account. If you paid with another email, sign in with that one, or contact us.')
    } catch (err) {
      console.error('help: restore purchase failed:', err)
      setRestoreMessage('Your purchase couldn’t be checked just now. Try again in a minute.')
    } finally {
      setRestoring(false)
    }
  }

  if (guide && user) return <TodayGuide isPro={isPro} onClose={() => { setGuide(false); onClose() }} />
  if (contact) return <ContactDialog onClose={() => { setContact(false); onClose() }} />

  return (
    <Popup onClose={onClose} labelledBy={titleId}>
      <PopupTitle id={titleId}>Help</PopupTitle>
      <div className={ROW_CARD}>
        {user && <Row label="How Today works" onClick={() => setGuide(true)} />}
        {TOUR_ENABLED && <Row label="Take the tour" onClick={() => { onClose(); restartTour() }} />}
        <Row label="Send feedback" onClick={() => { onClose(); showFeedback() }} testId="help-feedback" />
        <Row label="Contact us" onClick={() => setContact(true)} />
        {user && !isPro && !subLoading && (
          <Row label="Restore purchase" value={restoring ? 'Checking…' : null} onClick={() => { if (!restoring) void restore() }} />
        )}
      </div>
      {restoreMessage && <p role="status" className="text-[15px] leading-normal">{restoreMessage}</p>}
    </Popup>
  )
}
