// An exam has been added: its cover art draws itself over the whole screen
// with the exam's logo and name, and holds there with two buttons (style guide
// §14.6): a study plan, which is Pro's and is drawn but can't be pressed
// without it, or staying where the reader is. Either way it leaves as it came,
// played backwards: the buttons, the name and the logo go, then the bands from
// the last to the first, and what is underneath is already in its place.
//
// What the buttons lead to is `AddExamFlow`'s, through `stores/examAdded.ts`.
// Escape and the browser's Back stay. A tap on the art does nothing, so the
// offer isn't lost to a stray one.

import { useId, useLayoutEffect, useRef } from 'react'
import { ExamLogo } from '@/components/ExamLogo'
import { ProBadge } from '@/components/ProBadge'
import { Button } from '@/components/ui/button'
import { COVER_GROUND, CoverArt } from '@/components/ui/Cover'
import { OverlayPortal } from '@/components/ui/OverlayPortal'
import { useSubscription } from '@/hooks/useSubscription'
import { examCoverHue, examCoverMotif } from '@/lib/examCover'
import { cn } from '@/lib/utils'
import { motionAllowed } from '@/lib/viewTransition'
import { useExamAdded } from '@/stores/examAdded'

/** How much faster than it arrived each part leaves. The words go as soon as a button is pressed. */
const WORDS_OUT_RATE = 2.8
const ART_OUT_RATE = 1.6

/** The longest the art waits for what is underneath to be drawn, and the popup to have closed. */
const READY_MS = 500
/** A frame no longer than this means the page underneath has finished drawing. */
const QUIET_FRAME_MS = 34

const popupOpen = () => document.querySelector('[aria-modal="true"]:not(.exam-added)') !== null

const endOf = (a: Animation) => Number(a.effect?.getComputedTiming().endTime ?? 0)

/**
 * Plays a set of entrance animations backwards as one, from wherever they have
 * got to, so the last to arrive is the first to leave. Returns how long it takes.
 */
function playBack(animations: Animation[], rate: number): number {
  const end = Math.max(0, ...animations.map(endOf))
  const running = animations.filter(a => a.playState === 'running').map(a => Number(a.currentTime ?? 0))
  const from = running.length > 0 ? Math.max(1, ...running) : end
  for (const a of animations) {
    // They end at different times: padded to one end, they share a clock.
    a.effect?.updateTiming({ endDelay: end - endOf(a) })
    a.playbackRate = -rate
    a.currentTime = from
    a.play()
  }
  return from / rate
}

export default function ExamAddedCover() {
  const exam = useExamAdded(s => s.exam)
  const leaving = useExamAdded(s => s.leaving)
  const onto = useExamAdded(s => s.onto)
  const shown = useExamAdded(s => s.shown)
  const choose = useExamAdded(s => s.choose)
  const done = useExamAdded(s => s.done)
  const rootRef = useRef<HTMLDivElement>(null)
  const groundRef = useRef<HTMLDivElement>(null)
  const artRef = useRef<HTMLDivElement>(null)
  const wordsRef = useRef<HTMLDivElement>(null)
  /** The entrance, kept from the start: an animation that has ended is no longer listed by the browser. */
  const entrance = useRef<{ art: Animation[]; words: Animation[] }>({ art: [], words: [] })
  const titleId = useId()
  const { isPro, loading } = useSubscription()

  // Before the first paint: a key pressed as the cover appears is its, and not the popup's under it.
  useLayoutEffect(() => {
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
    if (!exam) return
    const of = (el: HTMLElement | null) => el?.getAnimations?.({ subtree: true }) ?? []
    entrance.current = { art: of(artRef.current), words: of(wordsRef.current) }
  }, [exam])

  useLayoutEffect(() => {
    if (!leaving) return
    const moves = motionAllowed()
    if (moves) playBack(entrance.current.words, WORDS_OUT_RATE)
    let frame = 0
    let last: number | null = null
    let quiet = 0
    let late = false
    const limit = setTimeout(() => { late = true }, READY_MS)
    // The art stays until what is underneath is in place and drawn, so nothing is seen to arrive
    // behind it and the way out isn't held up by the work.
    function wait(now: number) {
      quiet = last !== null && now - last <= QUIET_FRAME_MS ? quiet + 1 : 0
      last = now
      const ready = quiet >= 2 && (onto === 'popup' || !popupOpen())
      if (!ready && !late) {
        frame = requestAnimationFrame(wait)
        return
      }
      const ground = groundRef.current
      if (!moves || !ground) {
        done()
        return
      }
      const duration = playBack(entrance.current.art, ART_OUT_RATE) || 260
      ground.animate([{ opacity: 1 }, { opacity: 0 }], { duration, easing: 'ease-in-out', fill: 'forwards' }).onfinish = done
    }
    frame = requestAnimationFrame(wait)
    return () => {
      clearTimeout(limit)
      cancelAnimationFrame(frame)
    }
  }, [leaving, onto, done])

  if (!exam) return null
  return (
    <OverlayPortal>
      <div
        key={exam.key}
        ref={rootRef}
        // z-[120]: a ceremony, over the popup the exam was added in (style guide §8.2).
        className="exam-added fixed inset-0 z-[120] overflow-hidden text-black outline-none dark:text-white"
        style={leaving ? { pointerEvents: 'none' } : undefined}
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        tabIndex={-1}
        data-testid="exam-added-cover"
      >
        <div ref={groundRef} aria-hidden="true" className={cn(COVER_GROUND, 'absolute inset-0')} />
        {/* Larger than the screen, so every design fills it; most sit a little below the middle of their square. */}
        <div
          ref={artRef}
          aria-hidden="true"
          className="absolute left-1/2 top-1/2 -ml-[105vmax] -mt-[115vmax] h-[210vmax] w-[210vmax]"
        >
          <CoverArt seed={exam.key} motif={examCoverMotif(exam.key)} hue={examCoverHue(exam.key)} drawIn />
        </div>
        <div ref={wordsRef} className="absolute inset-0 flex flex-col">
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
              className="w-full max-w-sm disabled:bg-neutral-300 disabled:text-black disabled:opacity-100 dark:disabled:bg-neutral-700 dark:disabled:text-white"
              disabled={!isPro}
              onClick={() => choose('plan')}
            >
              Generate study plan
              {!isPro && !loading && <ProBadge />}
            </Button>
            <Button
              variant="edge"
              size="main"
              className="w-full max-w-sm bg-white/60 hover:bg-white/80 active:bg-white/80 dark:bg-black/50 dark:hover:bg-black/70 dark:active:bg-black/70"
              onClick={() => choose('stay')}
            >
              Stay here
            </Button>
          </div>
        </div>
      </div>
    </OverlayPortal>
  )
}
