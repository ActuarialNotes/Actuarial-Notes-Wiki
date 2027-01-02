// The redesign's popup (docs/redesign-spec.md §2.3, R14; style guide §13.5):
// the ground colour with a 1.5px edge in the text colour, over a page dimmed
// to about a third. Below `sm` it is a sheet rising from the foot of the
// screen with a handle that resizes and closes it; from `sm` it is a panel in the middle.
//
// The session length sheet and the exam switcher are built from it. An info
// popup (`InfoSheet`) draws the same shape and keeps its own keys.

import { useEffect, useRef, type ReactNode } from 'react'
import { useDragToClose } from '@/hooks/useDragToClose'
import { SheetHandle } from '@/components/ui/SheetHandle'
import { OverlayPortal } from '@/components/ui/OverlayPortal'
import { ChevronLeft } from 'lucide-react'
import { cn } from '@/lib/utils'

const FOCUSABLE =
  'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])'

export function Popup({
  onClose,
  label,
  labelledBy,
  children,
  layer = 'z-[80]',
  full = false,
  suspended = false,
  aboveReader = false,
  className,
  sound,
  back,
}: {
  onClose: () => void
  label?: string
  labelledBy?: string
  children: ReactNode
  /** The overlay's stacking layer (style guide §8.2). */
  layer?: string
  /** Below `sm`, fill the screen instead of rising as a sheet. */
  full?: boolean
  /**
   * Something opened from the popup has the keyboard (the PDF reader over a
   * past paper): Escape and Tab are left to it until it closes.
   */
  suspended?: boolean
  /**
   * The popup stays up while the concept reader is open and sits in the room
   * above the reader's pane. Esc and Tab are then the reader's: Esc closes
   * the reader first, and the popup on the next press.
   */
  aboveReader?: boolean
  className?: string
  /**
   * How it is heard arriving and leaving (`lib/overlaySound.ts`): a popup is a
   * sheet (`open`, `close`), a More menu drawn as one is a `menu` (`lift`, `lay`).
   */
  sound?: 'sheet' | 'menu' | 'none'
  /**
   * The popup was opened from another one (an event's organiser, a group's next
   * meeting): a row at its top goes back to it, named by its title.
   */
  back?: { label: string; onBack: () => void }
}) {
  const panelRef = useRef<HTMLDivElement>(null)
  const backdropRef = useRef<HTMLDivElement>(null)
  // Below `sm` the sheet is resized by its handle, and pulled down to close it.
  useDragToClose(panelRef, onClose, { backdrop: backdropRef, enabled: !full })
  const onCloseRef = useRef(onClose)
  onCloseRef.current = onClose
  const suspendedRef = useRef(suspended)
  suspendedRef.current = suspended

  // Focus moves into the popup, stays there, and goes back where it was.
  useEffect(() => {
    const before = document.activeElement as HTMLElement | null
    const panel = panelRef.current
    panel?.focus()

    function onKeyDown(e: KeyboardEvent) {
      if (suspendedRef.current) return
      // A calculator over the popup keeps its own keys, Escape among them.
      if ((e.target as Element | null)?.closest?.('[data-own-keys]')) return
      if (aboveReader && document.documentElement.dataset.conceptSplitOpen) return
      if (e.key === 'Escape') {
        e.stopPropagation()
        onCloseRef.current()
        return
      }
      if (e.key !== 'Tab' || !panel) return
      const stops = Array.from(panel.querySelectorAll<HTMLElement>(FOCUSABLE))
      if (stops.length === 0) {
        e.preventDefault()
        return
      }
      const first = stops[0]
      const last = stops[stops.length - 1]
      const active = document.activeElement
      if (e.shiftKey && (active === first || active === panel)) {
        e.preventDefault()
        last.focus()
      } else if (!e.shiftKey && active === last) {
        e.preventDefault()
        first.focus()
      }
    }

    document.addEventListener('keydown', onKeyDown, true)
    const overflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', onKeyDown, true)
      document.body.style.overflow = overflow
      before?.focus?.()
    }
  }, [aboveReader])

  return (
    <OverlayPortal>
      <div
        className={cn('fixed inset-0 flex items-end justify-center sm:items-center sm:p-4 paper-scrim', layer)}
        data-overlay-sound={sound}
        data-above-reader={aboveReader || undefined}
        style={aboveReader ? { bottom: 'var(--concept-split-height, 0px)' } : undefined}
      >
        {/* The page behind, dimmed to about 30%. No blur: it stays readable as a page. */}
        <div ref={backdropRef} className="absolute inset-0 bg-ground/70" onClick={onClose} aria-hidden="true" />
        <div
          ref={panelRef}
          role="dialog"
          aria-modal="true"
          aria-label={label}
          aria-labelledby={labelledBy}
          tabIndex={-1}
          style={aboveReader && !full ? { maxHeight: 'calc(92dvh - var(--concept-split-height, 0px))' } : undefined}
          className={cn(
            // A scrolling flex column shrinks its children to fit before it scrolls,
            // which squashed a 58px main button to its text height: nothing shrinks.
            'relative z-10 flex max-h-[92dvh] w-full flex-col gap-[18px] overflow-y-auto bg-ground text-foreground outline-none [&>*]:shrink-0',
            full
              ? cn('h-dvh px-5 pb-6 pt-3 sm:h-auto', aboveReader
                  ? 'max-h-[calc(100dvh-var(--concept-split-height,0px))] sm:max-h-[calc(92dvh-var(--concept-split-height,0px))]'
                  : 'max-h-dvh sm:max-h-[92dvh]')
              : 'rounded-t-[22px] border border-b-0 border-border px-5 pb-7 pt-2.5',
            'sm:max-w-md sm:rounded-[22px] sm:border sm:border-border sm:p-6 sm:shadow-[0_12px_48px_rgba(0,0,0,0.22)]',
            className,
          )}
        >
          {/* The handle stays at the top while the sheet scrolls, so the title never
              slides up under the sheet's rounded edge and the handle is always there. */}
          {!full && <SheetHandle className="sticky -top-2.5 z-10 -mx-5 -mb-2 -mt-2.5 bg-ground sm:hidden" />}
          {back && (
            <button
              type="button"
              onClick={back.onBack}
              data-testid="popup-back"
              data-sound="back"
              className="-ml-1.5 -mb-1.5 inline-flex min-w-0 max-w-full items-center gap-1 self-start rounded-full py-1 pl-0.5 pr-3 text-[15px] font-semibold hover:bg-foreground/5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              <ChevronLeft className="h-5 w-5 shrink-0" strokeWidth={2.5} aria-hidden />
              <span className="truncate">{back.label}</span>
            </button>
          )}
          {children}
        </div>
      </div>
    </OverlayPortal>
  )
}

/**
 * A popup's foot: its filled button (and an outlined one under it) held at the
 * bottom of the sheet while the rest scrolls, flush with the sheet's edge and
 * clear of a phone's home indicator. The last child of a `Popup`, or of the one
 * column or form that holds everything in it.
 */
export function PopupFoot({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <div
      data-popup-foot
      className={cn(
        'material-bar sticky -bottom-7 z-10 -mx-5 -mb-7 mt-auto flex flex-col gap-2.5 bg-ground px-5 pb-[max(1.75rem,env(safe-area-inset-bottom))] pt-3',
        'sm:-bottom-6 sm:-mx-6 sm:-mb-6 sm:px-6 sm:pb-6',
        className,
      )}
    >
      {children}
    </div>
  )
}

/** A popup's title: 22px, bold. Pass its `id` to the popup's `labelledBy`. */
export function PopupTitle({ id, children, className }: { id?: string; children: ReactNode; className?: string }) {
  return (
    <h2 id={id} className={cn('text-title font-bold leading-tight', className)}>
      {children}
    </h2>
  )
}
