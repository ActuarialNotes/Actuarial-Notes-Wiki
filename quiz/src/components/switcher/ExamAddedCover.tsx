// An exam has been added: its cover art draws itself over the whole screen
// with the exam's logo and name, and holds there with two buttons (style guide
// §14.6): a study plan, which is Pro's, or staying where the reader is.
// Without Pro the first opens what the plan does and the way to get Pro over
// the cover (StudyPlanOffer.tsx), and closing that comes back here. Either way it flows
// on through: the words and then the bands, first in and first out, keep going
// the way they were moving, and what is underneath is already in its place.
//
// What the buttons lead to is `AddExamFlow`'s, through `stores/examAdded.ts`.
// Escape and the browser's Back stay. A tap on the art does nothing, so the
// offer isn't lost to a stray one.

import { useId, useLayoutEffect, useRef, useState } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import { ExamLogo } from '@/components/ExamLogo'
import { ProBadge } from '@/components/ProBadge'
import { StudyPlanOffer } from '@/components/switcher/StudyPlanOffer'
import { Button } from '@/components/ui/button'
import { COVER_GROUND, CoverArt } from '@/components/ui/Cover'
import { OverlayPortal } from '@/components/ui/OverlayPortal'
import { useSubscription } from '@/hooks/useSubscription'
import { COVER_ONWARD, type CoverMove } from '@/lib/coverArt'
import { examCoverHue, examCoverMotif } from '@/lib/examCover'
import { upgradePath } from '@/lib/upgradeBenefits'
import { stateWithUnder, UPGRADE_PATH } from '@/lib/upgradeOver'
import { cn } from '@/lib/utils'
import { motionAllowed } from '@/lib/viewTransition'
import { useExamAdded } from '@/stores/examAdded'

/** The way out of the art, first band to last, and of one band within it. */
const ART_OUT_MS = 620
const BAND_OUT_MS = 380
/** The mirror of the ease the bands arrive on: they settled, and now they gather speed. */
const ONWARD_EASING = 'cubic-bezier(0.8, 0, 0.8, 0.3)'

/** The longest the art waits for what is underneath to be drawn, and the popup to have closed. */
const READY_MS = 500
/** A frame no longer than this means the page underneath has finished drawing. */
const QUIET_FRAME_MS = 34

const popupOpen = () => document.querySelector('[aria-modal="true"]:not(.exam-added)') !== null

/**
 * Carries an element on and out. Only where it ends is given, so it starts from
 * wherever its arrival has got to, and a choice made early doesn't make it jump.
 */
function onward(el: Element, to: Keyframe, duration: number, delay = 0) {
  el.animate([{ ...to, opacity: 0 }], { duration, delay, easing: ONWARD_EASING, fill: 'forwards' })
}

/** The words rose into place, and rise on. */
function wordsOnward(words: HTMLElement | null) {
  const parts = ['.exam-added-logo', '.exam-added-name', '.exam-added-foot']
  parts.forEach((part, i) => {
    const el = words?.querySelector(part)
    if (el) onward(el, { transform: 'translateY(-36px)' }, 200, i * 30)
  })
  const shade = words?.querySelector('.exam-added-shade')
  if (shade) onward(shade, {}, 260)
}

/** The bands follow one another out, in the order they came in. */
function artOnward(art: HTMLElement | null) {
  const svg = art?.querySelector<SVGElement>('.cover-draw')
  const paths = Array.from(svg?.querySelectorAll('path') ?? [])
  const lines = paths.pop()
  // The fine lines lie along the bands' edges, so they go before the bands part.
  if (lines) onward(lines, {}, 160)
  const transform = COVER_ONWARD[(svg?.dataset.draw ?? 'rise') as CoverMove]
  const step = (ART_OUT_MS - BAND_OUT_MS) / Math.max(1, paths.length - 1)
  paths.forEach((band, i) => onward(band, { transform }, BAND_OUT_MS, i * step))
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
  const titleId = useId()
  const { isPro, loading } = useSubscription()
  const navigate = useNavigate()
  const location = useLocation()
  // The exam whose plan is being offered, so the offer never outlives its cover.
  const [offerFor, setOfferFor] = useState<string | null>(null)
  const offering = exam !== null && offerFor === exam.key && !leaving && !isPro
  const offeringRef = useRef(offering)
  offeringRef.current = offering

  // The plan is heard drawing itself, so the exam's theme makes way for it.
  function offerPlan(key: string) {
    import('@/lib/examThemePlayer').then(m => m.stopExamTheme()).catch(() => {})
    setOfferFor(key)
  }

  // Signed in, the reader comes back to Upgrade on the plan, over the page they were on. The address
  // changes first: the flow then sees the page has moved, and goes nowhere else.
  function signIn() {
    navigate('/auth', { state: { from: upgradePath('plan'), fromState: stateWithUnder(location, UPGRADE_PATH, null) } })
    choose('stay')
  }

  // Before the first paint: a key pressed as the cover appears is its, and not the popup's under it.
  useLayoutEffect(() => {
    if (!exam || leaving) return
    shown()
    const root = rootRef.current
    // The screen itself, not a button: the key that added the exam can't also answer this.
    root?.focus()

    // Ahead of the popup's own keys, which would close it or move focus about under the art.
    // The offer over the art has them while it is open, and Escape closes it alone.
    function onKeyDown(e: KeyboardEvent) {
      const scope = offeringRef.current
        ? document.querySelector('[data-testid="study-plan-offer"]')?.closest<HTMLElement>('[role="dialog"]')
        : root
      if (e.key === 'Escape') {
        e.preventDefault()
        e.stopPropagation()
        if (e.repeat) return
        if (offeringRef.current) setOfferFor(null)
        else choose('stay')
      } else if (e.key === 'Tab') {
        e.preventDefault()
        e.stopPropagation()
        const stops = Array.from(scope?.querySelectorAll<HTMLElement>('button:not([disabled])') ?? [])
        const at = stops.indexOf(document.activeElement as HTMLElement)
        const next = e.shiftKey ? (at <= 0 ? stops.length - 1 : at - 1) : (at + 1) % stops.length
        stops[next]?.focus()
      } else if ((e.key === 'Enter' || e.key === ' ') && (e.repeat || !scope?.contains(document.activeElement))) {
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
    if (!leaving) return
    const moves = motionAllowed()
    if (moves) wordsOnward(wordsRef.current)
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
      artOnward(artRef.current)
      ground.animate([{ opacity: 1 }, { opacity: 0 }], { duration: ART_OUT_MS, easing: 'ease-in-out', fill: 'forwards' }).onfinish = done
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
              className="w-full max-w-sm"
              disabled={loading}
              aria-haspopup={isPro ? undefined : 'dialog'}
              onClick={() => (isPro ? choose('plan') : offerPlan(exam.key))}
            >
              Generate study plan
              {!isPro && !loading && <ProBadge className="bg-primary-foreground text-primary" />}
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
      {offering && <StudyPlanOffer examKey={exam.key} onClose={() => setOfferFor(null)} onSignIn={signIn} />}
    </OverlayPortal>
  )
}
