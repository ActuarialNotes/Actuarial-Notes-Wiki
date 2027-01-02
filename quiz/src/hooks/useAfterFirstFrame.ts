import { useEffect, useState } from 'react'

/**
 * False until the component has been on screen for a frame, when `wait` is set
 * as it mounts; true from the start otherwise. For a sheet whose contents take
 * a while to draw: the sheet starts to move the moment it is asked for, and
 * the contents arrive on the way up, rather than the tap doing nothing until
 * all of it is ready.
 */
export function useAfterFirstFrame(wait: boolean): boolean {
  const [ready, setReady] = useState(!wait)
  useEffect(() => {
    if (ready) return
    let timer = 0
    // The frame callback runs before the paint, so the timer is what comes after it.
    const frame = requestAnimationFrame(() => { timer = window.setTimeout(() => setReady(true)) })
    return () => {
      cancelAnimationFrame(frame)
      window.clearTimeout(timer)
    }
  }, [ready])
  return ready
}
