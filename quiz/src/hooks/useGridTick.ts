import { useLayoutEffect, useState, type RefObject } from 'react'

/** A number that changes whenever the grid scrolls or is resized, so what is laid over it is placed again. */
export function useGridTick(grid: RefObject<HTMLDivElement | null>): number {
  const [tick, setTick] = useState(0)
  useLayoutEffect(() => {
    const el = grid.current
    if (!el) return
    const bump = () => setTick(n => n + 1)
    const bars = el.querySelectorAll('.luckysheet-scrollbars')
    bars.forEach(bar => bar.addEventListener('scroll', bump, { passive: true }))
    window.addEventListener('resize', bump)
    return () => {
      bars.forEach(bar => bar.removeEventListener('scroll', bump))
      window.removeEventListener('resize', bump)
    }
  }, [grid])
  return tick
}
