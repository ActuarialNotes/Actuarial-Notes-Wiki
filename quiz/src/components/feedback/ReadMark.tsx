// The mark on the feedback confirmation: a sheet of paper whose lines are read
// one after another, an ink stroke running along each, then the app's one
// checkmark landing on its corner with the pencil tick. Ink and ground only.
// Reduced motion draws the last frame. Styles: `.read-mark` in index.css.

import { useEffect, type CSSProperties } from 'react'
import { CheckMark } from '@/components/CheckMark'
import { playSound } from '@/lib/soundEngine'

// Each line's length in the 48-unit viewBox, and when its reading starts.
const LINES = [24, 20, 24, 14]
const LINE_MS = 260
const LINE_GAP_MS = 60
export const READ_DONE_MS = LINES.length * (LINE_MS + LINE_GAP_MS) + 120

function reducedMotion(): boolean {
  try { return window.matchMedia('(prefers-reduced-motion: reduce)').matches } catch { return false }
}

export function ReadMark() {
  useEffect(() => {
    const still = reducedMotion()
    const t = window.setTimeout(() => playSound('tick'), still ? 0 : READ_DONE_MS + 200)
    return () => window.clearTimeout(t)
  }, [])

  return (
    <span className="read-mark relative inline-block h-16 w-16" aria-hidden="true">
      <svg viewBox="0 0 48 48" className="h-16 w-16" fill="none">
        <rect x="9" y="5" width="30" height="38" rx="4" stroke="currentColor" strokeWidth="2" />
        {LINES.map((len, i) => {
          const y = 14 + i * 7
          const style = {
            '--read-len': len,
            '--read-delay': `${i * (LINE_MS + LINE_GAP_MS)}ms`,
          } as CSSProperties
          return (
            <g key={i}>
              <line x1="14" x2={14 + len - 4} y1={y} y2={y} stroke="currentColor" strokeOpacity="0.2" strokeWidth="2.5" strokeLinecap="round" />
              <line
                className="read-mark-ink"
                x1="14" x2={14 + len - 4} y1={y} y2={y}
                stroke="currentColor" strokeWidth="2.5" strokeLinecap="round"
                pathLength={1}
                style={style}
              />
            </g>
          )
        })}
      </svg>
      <span className="read-mark-check absolute -bottom-1 -right-1 rounded-full bg-ground p-[2px]" style={{ '--read-delay': `${READ_DONE_MS}ms` } as CSSProperties}>
        <CheckMark className="h-6 w-6" />
      </span>
    </span>
  )
}
