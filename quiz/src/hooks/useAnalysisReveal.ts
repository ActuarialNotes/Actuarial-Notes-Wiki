import { useEffect, useRef, useState } from 'react'
import { motionAllowed } from '@/lib/viewTransition'
import { playSound } from '@/lib/soundEngine'
import { revealAt, revealEnd, revealPlan, type RevealFrame } from '@/lib/analysisReveal'

const DONE = (rows: number): RevealFrame => ({ step: 'done', grow: 1, rows, progress: 1 })

/**
 * The knowledge graph's analysis as it is worked out (lib/analysisReveal.ts):
 * the frame to draw now. It starts over when the analysis opens (reading the
 * map first) and, shorter, when the measure or the map changes. A reader who
 * asked for less motion sees the result at once.
 *
 * It is heard on the desk's own cues (docs/sound-design.md): a drawer pulled
 * out when the work starts (`loading`), a pencil tick as each row is written
 * (`tick`), and the drawer pushed home when it is done (`loaded`).
 */
export function useAnalysisReveal(metric: string | null, rows: number, mapKey: string): RevealFrame {
  const [frame, setFrame] = useState<RevealFrame>(() => DONE(rows))
  const was = useRef<string | null>(null)

  useEffect(() => {
    const opened = was.current === null
    was.current = metric
    if (metric === null) return
    if (!motionAllowed() || typeof requestAnimationFrame !== 'function') {
      setFrame(DONE(rows))
      return
    }
    const plan = revealPlan(!opened)
    const end = revealEnd(plan, rows)
    const began = performance.now()
    let raf = 0
    let written = 0
    const tick = (now: number) => {
      const elapsed = now - began
      const next = revealAt(elapsed, rows, plan)
      if (next.rows > written) { written = next.rows; playSound('tick') }
      setFrame(next)
      if (elapsed < end) raf = requestAnimationFrame(tick)
      else playSound('loaded')
    }
    playSound('loading')
    setFrame(revealAt(0, rows, plan))
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [metric, rows, mapKey])

  return metric === null ? DONE(rows) : frame
}
