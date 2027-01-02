// A study plan drawing itself: the sweep walks back from the ready date to
// today, a day at a time, with a pencil stroke for each day it fills. The pace
// is lib/planForming.ts; the picture is components/switcher/PlanHeatmap.tsx.

import { useEffect, useMemo, useRef, useState } from 'react'
import { buildFormingTimeline, buildPlanFormingDays, formingIndexAt, type PlanFormingDay } from '@/lib/planForming'
import { playSound } from '@/lib/soundEngine'
import type { StudyPlan } from '@/lib/studyPlan'
import { motionAllowed } from '@/lib/viewTransition'

export interface PlanSweep {
  days: PlanFormingDay[]
  /** The ready date, as an index into `days`. */
  readyIdx: number
  /** The day the sweep is on: from the ready date down to 0 (today). */
  index: number
  done: boolean
  skip: () => void
}

/** `settled` shows the plan as drawn, with no sweep and no sound. */
export function usePlanSweep(plan: StudyPlan, examDate: string | null, settled = false): PlanSweep {
  const days = useMemo(() => buildPlanFormingDays({ plan, examDate }), [plan, examDate])
  const readyIdx = useMemo(() => {
    const i = days.findIndex(d => d.isReadyDay)
    return i >= 0 ? i : days.length - 1
  }, [days])
  const timeline = useMemo(() => buildFormingTimeline(days.slice(0, readyIdx + 1)), [days, readyIdx])

  const [index, setIndex] = useState(() => (settled || !motionAllowed() ? 0 : readyIdx))
  const [done, setDone] = useState(() => settled || !motionAllowed() || timeline.durationMs === 0)
  const frame = useRef(0)

  useEffect(() => {
    if (done) return
    const start = performance.now()
    const step = (now: number) => {
      const elapsed = now - start
      setIndex(formingIndexAt(timeline, elapsed))
      if (elapsed >= timeline.durationMs) {
        setDone(true)
        return
      }
      frame.current = requestAnimationFrame(step)
    }
    frame.current = requestAnimationFrame(step)
    return () => cancelAnimationFrame(frame.current)
  }, [done, timeline])

  // The pencil: a stroke for each day the sweep fills with concepts, and the
  // fifth when the plan is drawn (docs/sound-design.md, "The plan forming").
  // Skipping lands it at once.
  const stroked = useRef(index)
  useEffect(() => {
    if (done || index === stroked.current) return
    stroked.current = index
    if ((days[index]?.concepts.length ?? 0) > 0) playSound('planStroke')
  }, [index, done, days])
  useEffect(() => {
    if (done && !settled) playSound('planForm')
  }, [done, settled])

  function skip() {
    cancelAnimationFrame(frame.current)
    setIndex(0)
    setDone(true)
  }

  return { days, readyIdx, index, done, skip }
}
