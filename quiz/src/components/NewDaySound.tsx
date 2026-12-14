// Midnight with the app open: a page torn off the tear-off calendar
// (`newDay`, docs/sound-design.md). Once per midnight, and only for a reader
// who is looking: a tab hidden as the day turns stays silent.

import { useEffect } from 'react'
import { playSound } from '@/lib/soundEngine'

/** Milliseconds from `now` to the next local midnight (DST-safe: the calendar, not 24 h). */
function msUntilLocalMidnight(now: Date): number {
  const next = new Date(now.getFullYear(), now.getMonth(), now.getDate() + 1)
  return next.getTime() - now.getTime()
}

/** A timer this late was asleep, not watching the clock turn. */
const LATE_MS = 60_000

export default function NewDaySound() {
  useEffect(() => {
    let timer = 0
    const arm = () => {
      // A beat past midnight, so the day has turned whatever the clock's jitter.
      const wait = msUntilLocalMidnight(new Date()) + 500
      const due = Date.now() + wait
      timer = window.setTimeout(() => {
        // A laptop woken in the morning fires a sleeping timer late: that
        // reader wasn't here at midnight, so the page isn't torn for them.
        const onTime = Date.now() - due < LATE_MS
        if (onTime && document.visibilityState === 'visible') playSound('newDay')
        arm()
      }, wait)
    }
    arm()
    return () => window.clearTimeout(timer)
  }, [])
  return null
}
