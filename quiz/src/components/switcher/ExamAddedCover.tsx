// An exam has been added: its cover art draws itself over the whole screen
// with the exam's logo and name, then gives the screen back (style guide
// §14.6). Where the page underneath opens with that same cover (Today and
// Practice on a phone), the art folds up into it, so the picture the reader
// just met is the one they keep. Anywhere else it fades.
//
// When it plays and for how long is `stores/examAdded.ts`. A tap, Escape,
// Enter or Space ends it, and the exam's theme with it (`lib/examThemes.ts`).

import { useCallback, useEffect, useLayoutEffect, useRef } from 'react'
import { ExamLogo } from '@/components/ExamLogo'
import { CoverArt } from '@/components/ui/Cover'
import { OverlayPortal } from '@/components/ui/OverlayPortal'
import { examCoverHue, examCoverMotif } from '@/lib/examCover'
import { stopExamTheme } from '@/lib/examThemePlayer'
import { useExamAdded } from '@/stores/examAdded'

const FOLD_MS = 640
/** One unbroken ease. Not the smear cut: it skips the middle of a move, and on art this size that reads as a snap. */
const FOLD_EASING = 'cubic-bezier(0.6, 0, 0.15, 1)'

/** How many frames the way out waits for the popup to close, so it is never seen again behind the art. */
const CLOSE_FRAMES = 30

const popupOpen = () => document.querySelector('[aria-modal="true"]') !== null

/** The cover at the top of the page underneath, when it is there to be seen. */
function coverUnderneath(): DOMRect | null {
  const rect = document.querySelector('.place-cover')?.getBoundingClientRect()
  return rect && rect.height > 0 && Math.abs(rect.top) < 1 ? rect : null
}

export default function ExamAddedCover() {
  const exam = useExamAdded(s => s.exam)
  const leaving = useExamAdded(s => s.leaving)
  const onto = useExamAdded(s => s.onto)
  const leaveNow = useExamAdded(s => s.skip)
  const done = useExamAdded(s => s.done)
  const rootRef = useRef<HTMLDivElement>(null)
  const holdRef = useRef<HTMLDivElement>(null)
  const artRef = useRef<HTMLDivElement>(null)
  const labelRef = useRef<HTMLDivElement>(null)
  const skip = useCallback(() => { stopExamTheme(); leaveNow() }, [leaveNow])

  // Ahead of the popup's own keys, which would close it under the art.
  useEffect(() => {
    if (!exam || leaving) return
    function onKeyDown(e: KeyboardEvent) {
      if (e.key !== 'Escape' && e.key !== 'Enter' && e.key !== ' ') return
      e.preventDefault()
      e.stopPropagation()
      if (!e.repeat) skip()
    }
    window.addEventListener('keydown', onKeyDown, true)
    return () => window.removeEventListener('keydown', onKeyDown, true)
  }, [exam, leaving, skip])

  useLayoutEffect(() => {
    const root = rootRef.current
    const hold = holdRef.current
    const art = artRef.current
    if (!leaving || !root || !hold || !art) return
    let frame = 0
    let waited = 0
    function wayOut() {
      if (!root || !hold || !art) return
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
      if (waited < 2 || (onto === 'page' && popupOpen() && waited < CLOSE_FRAMES)) frame = requestAnimationFrame(wait)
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
        className="exam-added fixed inset-0 z-[120] overflow-hidden bg-black text-white"
        style={leaving ? { pointerEvents: 'none' } : undefined}
        onClick={skip}
        data-testid="exam-added-cover"
      >
        <p role="status" className="sr-only">{exam.name} is added</p>
        <div ref={holdRef} className="absolute inset-0">
          {/* Larger than the screen, so every design fills it; most sit a little below the middle of their square. */}
          <div
            ref={artRef}
            aria-hidden="true"
            className="absolute left-1/2 top-1/2 -ml-[105vmax] -mt-[115vmax] h-[210vmax] w-[210vmax] origin-top-left"
          >
            <CoverArt seed={exam.key} motif={examCoverMotif(exam.key)} hue={examCoverHue(exam.key)} drawIn />
          </div>
          <div ref={labelRef} aria-hidden="true" className="absolute inset-0 flex flex-col items-center justify-center gap-5 px-6 text-center">
            <div className="exam-added-shade absolute inset-0" />
            <span className="exam-added-logo relative"><ExamLogo examKey={exam.key} size="lg" /></span>
            <span className="exam-added-name relative text-[46px] font-bold leading-none tracking-tight">{exam.name}</span>
          </div>
        </div>
      </div>
    </OverlayPortal>
  )
}
