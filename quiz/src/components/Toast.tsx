import { useEffect } from 'react'
import { Link } from 'react-router-dom'
import { ChevronRight } from 'lucide-react'
import { CheckMark } from '@/components/CheckMark'
import { useToast, TOAST_DURATION_MS } from '@/hooks/useToast'
import { msSinceSound, playSound } from '@/lib/soundEngine'

/**
 * A toast is a sticky note slapped on: unless the action it confirms has just
 * sounded its own cue (a card filed into the deck), which already says it.
 */
const TOAST_COVERED_BY = ['addToDeck'] as const
const COVER_MS = 400

// An outlined pill on the ground, the CheckMark in the text colour: no green
// and no shadow (style guide §13.1, §10.1). The edge is the text colour so the
// pill stands off whatever page it floats over.
const pillClass =
  'toast-pop-in flex items-center gap-2 rounded-full border-[1.5px] border-foreground bg-ground px-4 py-2 text-[15px] font-semibold text-foreground'

/**
 * App-wide transient confirmation pill. Mounted once in `App`; anything that
 * needs to confirm an action calls `showToast` (or a helper like
 * `showAddedToDeck`) from `hooks/useToast`.
 *
 * A toast with a `to` route is tappable — it takes the user to where the thing
 * they just did landed (e.g. "Added to Deck" → My Deck) and dismisses itself.
 */
export default function Toast() {
  const toast = useToast(s => s.toast)
  const dismissToast = useToast(s => s.dismissToast)

  const toastId = toast?.id
  useEffect(() => {
    if (toastId === undefined) return
    if (TOAST_COVERED_BY.some(cue => msSinceSound(cue) < COVER_MS)) return
    playSound('stickyNote')
  }, [toastId])

  useEffect(() => {
    if (!toast) return
    const { id } = toast
    const timer = window.setTimeout(() => dismissToast(id), TOAST_DURATION_MS)
    return () => window.clearTimeout(timer)
  }, [toast, dismissToast])

  return (
    // The live region stays mounted so screen readers announce each message.
    // z-[80] clears the popup stack (z-[55]–z-[70]) — confirmations fired from
    // the concept popup's action menu must be visible above it — while staying
    // below the ceremony band.
    <div
      className="fixed bottom-[calc(1.5rem+var(--place-bar-height,0px))] left-0 lg:left-[var(--sidebar-width)] right-0 z-[80] flex justify-center px-4 pointer-events-none"
      role="status"
      aria-live="polite"
    >
      {toast && (
        toast.to ? (
          // pointer-events-auto re-enables clicks the wrapper turns off, so only
          // the pill itself — never the strip beside it — intercepts taps.
          <Link
            key={toast.id}
            to={toast.to}
            onClick={() => dismissToast(toast.id)}
            className={`${pillClass} pointer-events-auto pr-3 hover:bg-foreground/5 transition-colors`}
          >
            <CheckMark className="h-4 w-4 text-foreground" />
            <span>{toast.message}</span>
            <ChevronRight className="h-4 w-4 shrink-0" aria-hidden="true" />
          </Link>
        ) : (
          <div key={toast.id} className={pillClass}>
            <CheckMark className="h-4 w-4 text-foreground" />
            <span>{toast.message}</span>
          </div>
        )
      )}
    </div>
  )
}
