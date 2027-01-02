import { useCallback, useEffect, useId, useLayoutEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { OverlayPortal } from '@/components/ui/OverlayPortal'
import { INK_MENU } from '@/components/ui/ink'
import { buttonVariants } from '@/components/ui/buttonVariants'
import { useSubscription } from '@/hooks/useSubscription'
import { openBillingPage } from '@/lib/billing'
import { placeMenu, type MenuPlacement } from '@/lib/menuPlacement'
import { proThanks } from '@/lib/you'
import { cn } from '@/lib/utils'

const WIDTH_PX = 280
const MAX_HEIGHT_PX = 320

/**
 * The reader's own **Pro** tag (on You, and under the name at the foot of the
 * rail), as a button. Pressed, it opens a small popup hanging off it: thanks
 * for as long as they have had Pro (`proThanks`), and Manage subscription —
 * Stripe's billing page for a paid plan, Settings' Pro row for Pro from a code
 * or an extension, which has no bill to manage. A one-time pass offers the next.
 *
 * `className` is the chip's look, which each surface keeps as it was.
 */
export function ProTag({ className, title }: { className: string; title?: string }) {
  const { proSince, hasBilling, hasPass, paymentDue } = useSubscription()
  const [open, setOpen] = useState(false)
  const [box, setBox] = useState<MenuPlacement | null>(null)
  const [busy, setBusy] = useState(false)
  const [failed, setFailed] = useState(false)
  const anchorRef = useRef<HTMLButtonElement>(null)
  const panelRef = useRef<HTMLDivElement>(null)
  const panelId = useId()
  const close = useCallback(() => { setOpen(false); setFailed(false); setBusy(false) }, [])

  const measure = useCallback(() => {
    const el = anchorRef.current
    if (!el) return
    setBox(placeMenu(el.getBoundingClientRect(), { width: window.innerWidth, height: window.innerHeight }, { width: WIDTH_PX, maxHeight: MAX_HEIGHT_PX }))
  }, [])

  useLayoutEffect(() => { if (open) measure() }, [open, measure])

  useEffect(() => {
    if (!open) return
    const onPointerDown = (e: PointerEvent) => {
      const target = e.target as Node | null
      if (panelRef.current?.contains(target) || anchorRef.current?.contains(target)) return
      close()
    }
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== 'Escape') return
      close()
      anchorRef.current?.focus()
    }
    window.addEventListener('resize', measure)
    window.addEventListener('scroll', measure, true)
    document.addEventListener('pointerdown', onPointerDown)
    document.addEventListener('keydown', onKey)
    return () => {
      window.removeEventListener('resize', measure)
      window.removeEventListener('scroll', measure, true)
      document.removeEventListener('pointerdown', onPointerDown)
      document.removeEventListener('keydown', onKey)
    }
  }, [open, close, measure])

  const { thanks, since } = proThanks(proSince)
  const billing = hasBilling || paymentDue
  const button = cn(buttonVariants({ variant: 'edge' }), 'w-full')

  return (
    <>
      <button
        ref={anchorRef}
        type="button"
        title={title}
        aria-haspopup="dialog"
        aria-expanded={open}
        aria-controls={open ? panelId : undefined}
        data-testid="pro-tag"
        onClick={e => { e.preventDefault(); e.stopPropagation(); setOpen(o => !o) }}
        className={cn(className, 'cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-ground')}
      >
        Pro
      </button>
      {open && box && (
        <OverlayPortal>
          <div
            ref={panelRef}
            id={panelId}
            role="dialog"
            aria-label="Pro"
            data-overlay-sound="menu"
            data-testid="pro-tag-popup"
            className={cn(INK_MENU, 'fixed z-[90] flex flex-col gap-3 divide-y-0 p-4')}
            style={{
              left: box.left,
              width: WIDTH_PX,
              maxHeight: box.maxHeight,
              ...(box.top !== null ? { top: box.top } : { bottom: box.bottom ?? 0 }),
            }}
          >
            <p className="text-[17px] font-bold leading-snug">{thanks}</p>
            {since && <p className="-mt-2 text-[15px] leading-snug">{since}</p>}
            {failed && <p role="alert" className="text-[15px] leading-snug text-destructive">The billing page didn’t open. Try again in a minute.</p>}
            {billing ? (
              <button
                type="button"
                className={button}
                disabled={busy}
                onClick={() => {
                  setBusy(true)
                  setFailed(false)
                  void openBillingPage().then(ok => { if (!ok) { setBusy(false); setFailed(true) } })
                }}
              >
                {busy ? 'Opening…' : 'Manage subscription'}
              </button>
            ) : (
              <Link to={hasPass ? '/upgrade' : '/settings'} className={button} onClick={close}>{hasPass ? 'Get another pass' : 'Manage subscription'}</Link>
            )}
          </div>
        </OverlayPortal>
      )}
    </>
  )
}
