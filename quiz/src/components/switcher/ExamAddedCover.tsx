// An exam has been added: its cover art draws itself over the whole screen
// with the exam's logo and name, and holds there with two buttons (style guide
// §14.6): a study plan, which is Pro's and is drawn but can't be pressed
// without it, or staying where the reader is. Staying, where the page
// underneath opens with that same cover (Today and Practice on a phone), the
// art folds up into it, so the picture the reader just met is the one they
// keep. Anywhere else it fades.
//
// What the buttons lead to is `AddExamFlow`'s, through `stores/examAdded.ts`.
// Escape and the browser's Back stay. A tap on the art does nothing, so the
// offer isn't lost to a stray one.

import { useEffect, useId, useLayoutEffect, useRef } from 'react'
import { ExamLogo } from '@/components/ExamLogo'
import { ProBadge } from '@/components/ProBadge'
import { Button } from '@/components/ui/button'
import { CoverArt } from '@/components/ui/Cover'
import { OverlayPortal } from '@/components/ui/OverlayPortal'
import { useSubscription } from '@/hooks/useSubscription'
import { examCoverHue, examCoverMotif } from '@/lib/examCover'
import { motionAllowed } from '@/lib/viewTransition'
import { useExamAdded } from '@/stores/examAdded'

const FOLD_MS = 640
/** One unbroken ease. Not the smear cut: it skips the middle of a move, and on art this size that reads as a snap. */
const FOLD_EASING = 'cubic-bezier(0.6, 0, 0.15, 1)'

/** How many frames the way out waits for the popup to close, so it is never seen again behind the art. */
const CLOSE_FRAMES = 30

const popupOpen = () => document.querySelector('[aria-modal="true"]:not(.exam-added)') !== null

/** The cover at the top of the page underneath, when it is there to be seen. */
function coverUnderneath(): DOMRect | null {
  const rect = document.querySelector('.place-cover')?.getBoundingClientRect()
  return rect && rect.height > 0 && Math.abs(rect.top) < 1 ? rect : null
}

export default function ExamAddedCover() {
  const exam = useExamAdded(s => s.exam)
  const leaving = useExamAdded(s => s.leaving)
  const onto = useExamAdded(s => s.onto)
  const shown = useExamAdded(s => s.shown)
  const choose = useExamAdded(s => s.choose)
  const done = useExamAdded(s => s.done)
  const rootRef = useRef<HTMLDivElement>(null)
  const holdRef = useRef<HTMLDivElement>(null)
  const artRef = useRef<HTMLDivElement>(null)
  const labelRef = useRef<HTMLDivElement>(null)
  const titleId = useId()
  const { isPro, loading } = useSubscription()

  useEffect(() => {
    if (!exam || leaving) return
    shown()
    const root = rootRef.current
    // The screen itself, not a button: the key that added the exam can't also answer this.
    root?.focus()

    // Ahead of the popup's own keys, which would close it or move focus about under the art.
    function onKeyDown(e: KeyboardEvent) {
      if (e.key === 'Escape') {
        e.preventDefault()
        e.stopPropagation()
        if (!e.repeat) choose('stay')
      } else if (e.key === 'Tab') {
        e.preventDefault()
        e.stopPropagation()
        const stops = Array.from(root?.querySelectorAll<HTMLElement>('button:not([disabled])') ?? [])
        const at = stops.indexOf(document.activeElement as HTMLElement)
        const next = e.shiftKey ? (at <= 0 ? stops.length - 1 : at - 1) : (at + 1) % stops.length
        stops[next]?.focus()
      } else if ((e.key === 'Enter' || e.key === ' ') && (e.repeat || !root?.contains(document.activeElement))) {
        e.preventDefault()
        e.stopPropagation()
      }
    }
    const onBack = () => choose('stay')
    window.addEventListener('keydown', onKeyDown, true)
    window.addEventListener('popstate', onBack)
    return () => {
      window.removeEventListener('keydown', onKeyDown, true)
      window.removeEventListener('popstate', onBack)
    }
  }, [exam, leaving, shown, choose])

  useLayoutEffect(() => {
    const root = rootRef.current
    const hold = holdRef.current
    const art = artRef.current
    if (!leaving || !root || !hold || !art) return
    let frame = 0
    let waited = 0
    function wayOut() {
      if (!root || !hold || !art) return
      if (!motionAllowed()) {
        done()
        return
      }
      labelRef.current?.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 200, easing: 'ease-out', fill: 'forwards' })
      const cover = onto === 'page' && !popupOpen() ? coverUnderneath() : null
      if (!cover) {
        root.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 260, easing: 'ease-out', fill: 'forwards' }).onfinish = done
        return
      }
      // Where `CoverArt anchor="top"` hangs its square on a short cover: 130% of its width, a third above its top.
      const from = art.getBoundingClientRect()
      const side = cover.width * 1.3
      const x = cover.left + (cover.width - side) / 2 - from.left
      const y = cover.top - side * 0.34 - from.top
      const timing = { duration: FOLD_MS, easing: FOLD_EASING, fill: 'forwards' } as const
      art.animate([{ transform: 'none' }, { transform: `translate(${x}px, ${y}px) scale(${side / from.width})` }], timing)
      // The screen folds by sliding up while what is in it slides down by as much, so only its foot
      // is seen to move. Transforms alone, which stay smooth while the page underneath is drawing.
      const rise = root.clientHeight - cover.bottom
      root.animate([{ transform: 'none' }, { transform: `translateY(${-rise}px)` }], timing)
      hold.animate([{ transform: 'none' }, { transform: `translateY(${rise}px)` }], timing)
      // The page's own cover, with its controls, shows through once the art lies on it.
      root.animate([{ opacity: 1 }, { opacity: 0 }], { delay: FOLD_MS - 220, duration: 300, easing: 'ease-in-out', fill: 'forwards' }).onfinish = done
    }
    // Two frames for what is underneath to change, and as many as the popup takes to close.
    function wait() {
      waited++
      if (waited < 2 || (onto !== 'popup' && popupOpen() && waited < CLOSE_FRAMES)) frame = requestAnimationFrame(wait)
      else wayOut()
    }
    frame = requestAnimationFrame(wait)
    return () => cancelAnimationFrame(frame)
  }, [leaving, onto, done])

  if (!exam) return null
  return (
    <OverlayPortal>
      <div
        ref={rootRef}
        // z-[120]: a ceremony, over the popup the exam was added in (style guide §8.2).
        className="exam-added fixed inset-0 z-[120] overflow-hidden bg-black text-white outline-none"
        style={leaving ? { pointerEvents: 'none' } : undefined}
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        tabIndex={-1}
        data-testid="exam-added-cover"
      >
        <div ref={holdRef} className="absolute inset-0">
          {/* Larger than the screen, so every design fills it; most sit a little below the middle of their square. */}
          <div
            ref={artRef}
            aria-hidden="true"
            className="absolute left-1/2 top-1/2 -ml-[105vmax] -mt-[115vmax] h-[210vmax] w-[210vmax] origin-top-left"
          >
            <CoverArt seed={exam.key} motif={examCoverMotif(exam.key)} hue={examCoverHue(exam.key)} drawIn />
          </div>
          <div ref={labelRef} className="absolute inset-0 flex flex-col">
            <div className="relative flex min-h-0 flex-1 flex-col items-center justify-center gap-5 px-6 text-center">
              <div aria-hidden="true" className="exam-added-shade absolute inset-0" />
              <span aria-hidden="true" className="exam-added-logo relative"><ExamLogo examKey={exam.key} size="lg" /></span>
              <h2 id={titleId} className="exam-added-name relative flex flex-col gap-2.5 font-bold tracking-tight">
                <span className="text-[46px] leading-none">{exam.name}</span>{' '}
                <span className="text-title leading-tight">is added</span>
              </h2>
            </div>
            <div className="exam-added-foot relative flex flex-col items-center gap-2.5 px-5 pb-[max(1.75rem,env(safe-area-inset-bottom))] pt-16">
              <Button
                size="main"
                className="w-full max-w-sm bg-white text-black hover:bg-white/90 focus-visible:ring-white focus-visible:ring-offset-black disabled:bg-neutral-700 disabled:text-white disabled:opacity-100"
                disabled={!isPro}
                onClick={() => choose('plan')}
              >
                Generate study plan
                {!isPro && !loading && <ProBadge className="bg-white text-black" />}
              </Button>
              <Button
                variant="edge"
                size="main"
                className="w-full max-w-sm border-white bg-black/50 text-white hover:bg-black/70 active:bg-black/70 focus-visible:ring-white focus-visible:ring-offset-black"
                onClick={() => choose('stay')}
              >
                Stay here
              </Button>
            </div>
          </div>
        </div>
      </div>
    </OverlayPortal>
  )
}
