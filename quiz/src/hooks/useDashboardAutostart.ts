import { useEffect, useRef, useState } from 'react'
import { useSearchParams } from 'react-router-dom'

/**
 * One-click launch from the dashboard (`/?topic=…&autostart=1`): as soon as
 * the plan + question bank are ready, jump straight into a quiz sized to
 * complete today's plan. Falls back to the normal config screen when there is
 * nothing to launch: no session handed over and no Pro plan, or no questions.
 * A visitor's session launches the same way as an account's.
 *
 * While this is pending the quiz builder renders a brief loading state (the
 * returned `isAutostarting`) instead of the config screen — the dashboard's
 * launch animation flows straight into the quiz's concept list with no flash
 * of the config UI in between. `autostartFailed` flips it back to the config
 * screen only once we know autostart can't proceed (not Pro / no plan / no
 * questions).
 */
export function useDashboardAutostart({
  isQuiz,
  topic,
  loading,
  eligible,
  launch,
}: {
  /** The format is Quiz — a practice exam is never autostarted. */
  isQuiz: boolean
  topic: string
  /**
   * Mastery, concepts, the study plan, the subscription or the question bank
   * is still loading. The bank must be in: judged before it lands, `eligible`
   * reads false and the builder is shown for good.
   */
  loading: boolean
  /** Studying this exam, Pro, with a plan that has concepts and a bank to draw on. */
  eligible: boolean
  /**
   * Launch the plan's quiz (replacing the address that asked for it); false,
   * having launched nothing, when the plan has no questions to draw.
   */
  launch: () => boolean
}): boolean {
  const [searchParams] = useSearchParams()
  const didAutostartRef = useRef(false)
  const [autostartFailed, setAutostartFailed] = useState(false)
  const requested = searchParams.get('autostart') === '1'

  useEffect(() => {
    if (didAutostartRef.current) return
    if (!requested) return
    if (!isQuiz || !topic) return
    if (loading) return
    // Everything the autostart decision depends on has loaded. If we're not
    // eligible, reveal the config screen instead of holding the spinner forever.
    if (!eligible) {
      setAutostartFailed(true)
      return
    }
    // Marked before launching, since the launch navigates away.
    didAutostartRef.current = true
    if (!launch()) {
      didAutostartRef.current = false
      setAutostartFailed(true)
    }
  }, [requested, isQuiz, topic, loading, eligible, launch])

  // True while a dashboard-initiated autostart is still resolving (loading data
  // or navigating into the quiz). Suppresses the config screen so the launch is
  // seamless; `autostartFailed` ends it if we can't autostart after all.
  return requested && !autostartFailed && isQuiz && !!topic
}
