import { useEffect, useRef, useState } from 'react'
import { ChevronRight } from 'lucide-react'
import { GainMark, SyllabusBar } from '@/components/today/TodayTiles'
import { useSoundEffects } from '@/hooks/useSoundEffects'
import { SYLLABUS_LEAD_IN_MS as LEAD_IN_MS, syllabusTickMs } from '@/lib/sessionResults'
import { motionAllowed } from '@/lib/viewTransition'

/** A pause after the row comes into view, so the eye lands before the count starts. */

/**
 * The syllabus on the results screen: how much of it is covered, as one big
 * figure over a thick bar, and how much this quiz added. When the quiz moved
 * it, the figure starts where it was before the quiz and ticks up a point at
 * a time to where it ends, the bar growing with it and a `syllabusTick`
 * clicking on every point. The count waits for `ready` (the popups after the
 * quiz are closed) and for the row to be on screen; a reader who asked for
 * less motion sees the end at once, in silence.
 */
export function SyllabusGain({
  pct, gain, ready, onOpen,
}: {
  pct: number
  gain: number
  /** True once nothing is drawn over the results. */
  ready: boolean
  /** Opens the exam's study guide. */
  onOpen: () => void
}) {
  const before = pct - gain
  const animate = gain > 0 && motionAllowed()
  const [shown, setShown] = useState(animate ? before : pct)
  const [inView, setInView] = useState(false)
  const ref = useRef<HTMLButtonElement>(null)
  const started = useRef(!animate)
  const { play, resetCombo } = useSoundEffects()

  useEffect(() => {
    if (!animate || inView) return
    const el = ref.current
    if (!el || typeof IntersectionObserver !== 'function') { setInView(true); return }
    const observer = new IntersectionObserver(entries => {
      if (entries.some(e => e.isIntersecting)) setInView(true)
    }, { threshold: 0.6 })
    observer.observe(el)
    return () => observer.disconnect()
  }, [animate, inView])

  useEffect(() => {
    if (!ready || !inView || started.current) return
    started.current = true
    const step = syllabusTickMs(gain)
    resetCombo('syllabusTick')
    const timers: number[] = []
    for (let i = 1; i <= gain; i++) {
      timers.push(window.setTimeout(() => {
        setShown(before + i)
        play('syllabusTick')
      }, LEAD_IN_MS + (i - 1) * step))
    }
    return () => {
      timers.forEach(t => window.clearTimeout(t))
      // Interrupted (the page left, or a remount): settle on the end.
      started.current = false
    }
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [ready, inView])

  const added = shown - before
  return (
    <button
      ref={ref}
      type="button"
      onClick={onOpen}
      aria-label={`Syllabus: ${pct}% covered${gain > 0 ? `, up ${gain}` : ''}`}
      data-testid="results-syllabus"
      className="mt-4 flex w-full flex-col gap-3 rounded-xl border border-border px-4 py-4 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
    >
      <span className="flex items-center justify-between text-[15px] font-semibold">
        Syllabus
        <ChevronRight aria-hidden="true" className="h-4 w-4" strokeWidth={2.5} />
      </span>
      <span aria-hidden="true" className="flex items-baseline gap-3 tabular-nums">
        <span className="text-5xl font-bold leading-none">
          <span key={shown} className={shown !== before ? 'count-bump' : undefined}>{shown}</span>%
        </span>
        {gain > 0 && (
          // Held in place before the first tick, so the figure doesn't shift when it appears.
          <span className={added === 0 ? 'invisible' : undefined}>
            <GainMark gain={Math.max(added, 1)} className="text-xl [&_svg]:h-3.5 [&_svg]:w-3.5" />
          </span>
        )}
      </span>
      <SyllabusBar pct={shown} gain={added} thick />
    </button>
  )
}
