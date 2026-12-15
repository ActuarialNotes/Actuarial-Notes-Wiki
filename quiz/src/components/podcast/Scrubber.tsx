import { useRef, useState, type PointerEvent } from 'react'
import { clockLabel } from '@/lib/podcast'
import { cn } from '@/lib/utils'

/**
 * The podcast player's position bar, shared by the daily episode and a
 * Community show (PodcastPlayer.tsx): a thick track with a large thumb that
 * grows while held, and a bubble over it saying the time it is on — and, for
 * the daily episode, the chapter — while it is dragged, or where a mouse
 * points before it presses.
 *
 * The native range input lies over the drawing, transparent, so touch,
 * keyboard and screen readers get the browser's own slider; the rest is only
 * what it looks like.
 */
export function Scrubber({
  time,
  length,
  disabled,
  onSeek,
  marks = [],
  describe,
  testId,
}: {
  time: number
  length: number
  disabled: boolean
  onSeek: (seconds: number) => void
  /** Where chapters start, drawn as small gaps in the track. */
  marks?: readonly number[]
  /** A line under the time in the bubble (the chapter it falls in). */
  describe?: (seconds: number) => string | null
  testId?: string
}) {
  const wrap = useRef<HTMLDivElement>(null)
  const [held, setHeld] = useState(false)
  const [hover, setHover] = useState<number | null>(null)
  const [keyed, setKeyed] = useState(false)
  const max = Math.max(1, Math.round(length))
  const value = Math.min(Math.max(0, time), max)
  const pct = (value / max) * 100
  const shown = held || keyed ? value : hover
  const shownPct = shown == null ? 0 : (shown / max) * 100
  const sub = shown != null && describe ? describe(shown) : null

  const at = (e: PointerEvent) => {
    const r = wrap.current?.getBoundingClientRect()
    if (!r || r.width <= 24) return null
    // The same half-thumb inset the native slider maps the pointer through.
    return Math.round(Math.min(1, Math.max(0, (e.clientX - r.left - 12) / (r.width - 24))) * max)
  }

  return (
    <div
      ref={wrap}
      className={cn('group relative h-11 select-none touch-none', disabled && 'opacity-60')}
      onPointerMove={e => { if (e.pointerType === 'mouse' && !disabled) setHover(at(e)) }}
      onPointerLeave={() => setHover(null)}
    >
      {/* Inset by half a thumb, so the thumb sits inside the bar at either end, as the native one does. */}
      <div className="pointer-events-none absolute inset-y-0 left-3 right-3">
      {/* The track: thick, rounded, the part heard filled. */}
      <div
        className={cn(
          'absolute -inset-x-3 top-1/2 -translate-y-1/2 overflow-hidden rounded-full bg-foreground/20 transition-[height] duration-150',
          held ? 'h-4' : 'h-3 group-hover:h-3.5',
        )}
      >
        <div className="absolute inset-y-0 left-0 bg-foreground" style={{ width: `calc(0.75rem + (100% - 1.5rem) * ${pct / 100})` }} />
        {hover != null && !held && (
          <div className="absolute inset-y-0 left-0 bg-foreground/25" style={{ width: `calc(0.75rem + (100% - 1.5rem) * ${shownPct / 100})` }} />
        )}
        {marks.filter(m => m > 0 && m < max).map(m => (
          <div key={m} className="absolute inset-y-0 w-[3px] -translate-x-1/2 bg-ground" style={{ left: `calc(0.75rem + (100% - 1.5rem) * ${m / max})` }} />
        ))}
      </div>

      {/* The thumb. */}
      <div
        aria-hidden
        className={cn(
          'pointer-events-none absolute top-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full border-[3px] border-ground bg-foreground shadow-md transition-[width,height] duration-150',
          held ? 'h-8 w-8' : 'h-6 w-6',
          keyed && 'ring-2 ring-ring ring-offset-2 ring-offset-ground',
        )}
        style={{ left: `${pct}%` }}
      />

      {/* The bubble: the time it is on, and the chapter. */}
      {shown != null && (
        <div
          aria-hidden
          data-testid="scrub-bubble"
          className="pointer-events-none absolute bottom-full z-20 mb-1 flex -translate-x-1/2 flex-col items-center rounded-xl bg-foreground px-3 py-1.5 text-ground shadow-lg"
          style={{ left: `clamp(2.75rem, ${shownPct}%, calc(100% - 2.75rem))` }}
        >
          <span className="text-lg font-bold leading-tight tabular-nums">{clockLabel(shown)}</span>
          {sub && <span className="max-w-[12rem] truncate text-[13px] font-medium leading-tight">{sub}</span>}
        </div>
      )}
      </div>

      <input
        type="range"
        min={0}
        max={max}
        step={1}
        value={value}
        onChange={e => onSeek(Number(e.target.value))}
        onPointerDown={() => {
          setHeld(true)
          // Let go anywhere: the finger or mouse may leave the bar while dragging.
          const up = () => { setHeld(false); window.removeEventListener('pointerup', up); window.removeEventListener('pointercancel', up) }
          window.addEventListener('pointerup', up)
          window.addEventListener('pointercancel', up)
        }}
        onKeyDown={() => setKeyed(true)}
        onFocus={e => setKeyed(e.currentTarget.matches(':focus-visible'))}
        onBlur={() => { setHeld(false); setKeyed(false) }}
        disabled={disabled}
        aria-label="Position"
        aria-valuetext={`${clockLabel(value)} of ${clockLabel(max)}`}
        data-testid={testId}
        className="absolute inset-0 h-full w-full cursor-pointer opacity-0 disabled:cursor-default"
      />
    </div>
  )
}
