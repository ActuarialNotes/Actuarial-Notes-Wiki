import { useEffect, useState } from 'react'

/** Whether the main pointer is a finger (a phone or a tablet). */
export function useCoarsePointer(): boolean {
  const [coarse, setCoarse] = useState(() => typeof window !== 'undefined' && !!window.matchMedia?.('(pointer: coarse)').matches)
  useEffect(() => {
    const mq = window.matchMedia?.('(pointer: coarse)')
    if (!mq) return
    const on = () => setCoarse(mq.matches)
    mq.addEventListener?.('change', on)
    return () => mq.removeEventListener?.('change', on)
  }, [])
  return coarse
}

/**
 * How far the phone's own keyboard reaches up the screen, in px: the gap
 * between the bottom of the layout viewport and the bottom of what is visible.
 */
export function useKeyboardInset(active: boolean): number {
  const [inset, setInset] = useState(0)
  useEffect(() => {
    const vv = window.visualViewport
    if (!active || !vv) { setInset(0); return }
    const measure = () => setInset(Math.max(0, window.innerHeight - vv.height - vv.offsetTop))
    measure()
    vv.addEventListener('resize', measure)
    vv.addEventListener('scroll', measure)
    return () => { vv.removeEventListener('resize', measure); vv.removeEventListener('scroll', measure) }
  }, [active])
  return inset
}
