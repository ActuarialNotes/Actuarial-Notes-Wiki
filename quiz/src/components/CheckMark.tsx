// The app's one checkmark.
//
// A check means the same thing everywhere it is drawn — *this is done*, or
// *this is picked* — so it is one shape: a filled disc with the tick cut out
// of it. The tick is genuinely void, not a white glyph painted on top: the
// disc is one even-odd path with the glyph's outline as a hole in it, so
// whatever the badge sits on shows through the stroke. That is what lets the
// same mark ride a card, a tinted row, a photo or a coloured pill without carrying a background of its own, and it is why this is an
// inline SVG rather than lucide's `Check` / `CheckCircle2` (an outline mark
// whose tick is drawn, not subtracted).
//
// Colour comes from `currentColor`, so a surface sets it with a text class.
// The default is the text colour (style guide §13.4): on a redesigned screen
// green means a correct answer and the exam's colour belongs on its logo, so a
// tick that means "done" or "chosen" carries neither. A surface that marks an
// answer passes `ANSWER_TEXT.correct` itself.
//
// Sizing is the caller's: pass `h-4 w-4` (row), `h-5 w-5` (group row) or
// `h-7 w-7` (card corner). See `CompletionCornerBadge` for the corner overlay.

import { cn } from '@/lib/utils'

export interface CheckMarkProps {
  /** Size + colour classes. Colour defaults to the text colour. */
  className?: string
  /** Thickness of the cut-out tick, in the 24-unit viewBox. */
  strokeWidth?: number
  /** Accessible name. Omitted — the default — renders the mark decorative. */
  label?: string
  /** What is cut out of the disc: the tick (default), a cross for *wrong*, a
   *  question mark for *in doubt* or a dash for *not yet*. */
  glyph?: CheckGlyph
}

export type CheckGlyph = 'check' | 'cross' | 'question' | 'dash'

type Pt = readonly [number, number]

/**
 * Each glyph as the centre line a pen draws (one or more strokes, each a list
 * of points; curves are sampled finely). `glyphOutline` turns them into the
 * outline of a round-capped, round-joined stroke.
 */
function glyphStrokes(glyph: CheckGlyph): Pt[][] {
  switch (glyph) {
    case 'check':
      return [[[6.6, 12.4], [10.3, 16.1], [17.4, 8.5]]]
    case 'dash':
      return [[[7.5, 12], [16.5, 12]]]
    case 'question': {
      // The hook: from the left, over the top and round to the lower right of
      // a circle, then a smooth curve down into the stem; then the dot, a
      // stroke of no length.
      const hook: Pt[] = []
      const cx = 12, cy = 10.2, r = 2.7
      const from = Math.PI * 1.05, sweep = Math.PI * 1.2
      for (let i = 0; i <= 24; i++) {
        const a = from + (sweep * i) / 24
        hook.push([cx + r * Math.cos(a), cy + r * Math.sin(a)])
      }
      const end = hook[hook.length - 1]
      const a = from + sweep
      const ctrl: Pt = [end[0] - 1.3 * Math.sin(a), end[1] + 1.3 * Math.cos(a)]
      const stem: Pt = [12, 13.8]
      for (let i = 1; i <= 10; i++) {
        const t = i / 10, u = 1 - t
        hook.push([u * u * end[0] + 2 * u * t * ctrl[0] + t * t * stem[0], u * u * end[1] + 2 * u * t * ctrl[1] + t * t * stem[1]])
      }
      return [hook, [[12, 17.3]]]
    }
    case 'cross':
      return []
  }
}

const round = (n: number) => Math.round(n * 1000) / 1000
const arc = (c: Pt, r: number, from: number, to: number, out: Pt[]) => {
  // From angle `from` to `to`, the short way round, sampled every ~10°.
  let d = to - from
  while (d > Math.PI) d -= 2 * Math.PI
  while (d < -Math.PI) d += 2 * Math.PI
  const n = Math.max(2, Math.ceil(Math.abs(d) / (Math.PI / 18)))
  for (let i = 0; i <= n; i++) {
    const a = from + (d * i) / n
    out.push([c[0] + r * Math.cos(a), c[1] + r * Math.sin(a)])
  }
}
const cap = (c: Pt, r: number, from: number, dir: 1 | -1, out: Pt[]) => {
  // A half circle starting at angle `from`, turning in direction `dir`.
  for (let i = 0; i <= 18; i++) {
    const a = from + (dir * Math.PI * i) / 18
    out.push([c[0] + r * Math.cos(a), c[1] + r * Math.sin(a)])
  }
}

/** One stroke's outline: a closed polygon around a round-capped polyline. */
function strokeOutline(pts: Pt[], w: number): Pt[] {
  if (pts.length === 1) {
    const out: Pt[] = []
    cap(pts[0], w, 0, 1, out)
    cap(pts[0], w, Math.PI, 1, out)
    return out
  }
  const ang = (a: Pt, b: Pt) => Math.atan2(b[1] - a[1], b[0] - a[0])
  const side = (list: Pt[]): Pt[] => {
    // Walk the left side of the line (the right side is the left of the
    // line walked backwards), with a round join on the outside of a bend and
    // a mitre on the inside.
    const out: Pt[] = []
    for (let i = 0; i < list.length; i++) {
      const a0 = i > 0 ? ang(list[i - 1], list[i]) : ang(list[0], list[1])
      const a1 = i < list.length - 1 ? ang(list[i], list[i + 1]) : a0
      const n0 = a0 + Math.PI / 2
      const n1 = a1 + Math.PI / 2
      let turn = a1 - a0
      while (turn > Math.PI) turn -= 2 * Math.PI
      while (turn < -Math.PI) turn += 2 * Math.PI
      const outer = turn < 0
      if (Math.abs(turn) < 1e-9 || i === 0 || i === list.length - 1) {
        out.push([list[i][0] + w * Math.cos(n0), list[i][1] + w * Math.sin(n0)])
        if (i === list.length - 1 || i === 0) continue
      } else if (outer && Math.abs(turn) > 0.2) {
        arc(list[i], w, n0, n1, out)
      } else {
        const mid = n0 + turn / 2
        const m = w / Math.cos(turn / 2)
        out.push([list[i][0] + m * Math.cos(mid), list[i][1] + m * Math.sin(mid)])
      }
    }
    return out
  }
  const left = side(pts)
  const right = side([...pts].reverse())
  const end = pts[pts.length - 1]
  const out: Pt[] = [...left]
  const aEnd = ang(pts[pts.length - 2], end)
  cap(end, w, aEnd + Math.PI / 2, -1, out)
  out.push(...right)
  cap(pts[0], w, ang(pts[0], pts[1]) - Math.PI / 2, -1, out)
  return out
}

/** The cross: one outline of two crossed, round-ended bars. */
function crossOutline(w: number): Pt[] {
  const c: Pt = [12, 12]
  const reach = 4 * Math.SQRT2
  const out: Pt[] = []
  for (let k = 0; k < 4; k++) {
    const a = Math.PI / 4 + (k * Math.PI) / 2
    const tip: Pt = [c[0] + reach * Math.cos(a), c[1] + reach * Math.sin(a)]
    const between = a - Math.PI / 4
    out.push([c[0] + w * Math.SQRT2 * Math.cos(between), c[1] + w * Math.SQRT2 * Math.sin(between)])
    cap(tip, w, a - Math.PI / 2, 1, out)
  }
  return out
}

const polygon = (pts: Pt[]) =>
  'M' + pts.map(([x, y]) => `${round(x)} ${round(y)}`).join('L') + 'Z'

/**
 * The mark as one path: the disc, then the glyph's outline, filled even-odd so
 * the glyph is a hole. Geometry rather than a mask, so it is drawn as sharp as
 * the text beside it at any size or zoom: Safari rasterised the old mask image
 * at the mark's small size and scaled that up, so a tick read as blurred.
 */
const pathCache = new Map<string, string>()
export function checkPath(glyph: CheckGlyph, strokeWidth: number): string {
  const key = `${glyph}:${strokeWidth}`
  let d = pathCache.get(key)
  if (!d) {
    const w = strokeWidth / 2
    const disc = 'M12 0A12 12 0 1 1 12 24A12 12 0 1 1 12 0Z'
    const holes = glyph === 'cross' ? [crossOutline(w)] : glyphStrokes(glyph).map(s => strokeOutline(s, w))
    d = disc + holes.map(polygon).join('')
    pathCache.set(key, d)
  }
  return d
}

/** The exam's accent where one is in scope, else the "done" green. */
export const CHECK_COLOR = 'text-foreground'

export function CheckMark({ className, strokeWidth = 2.75, label, glyph = 'check' }: CheckMarkProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      className={cn(CHECK_COLOR, 'shrink-0', className)}
      role={label ? 'img' : undefined}
      aria-label={label}
      aria-hidden={label ? undefined : true}
      focusable="false"
    >
      <path d={checkPath(glyph, strokeWidth)} fill="currentColor" fillRule="evenodd" />
    </svg>
  )
}

const CORNER_SIZES = {
  /** Nav-tab / icon overlay. */
  sm: 'h-3.5 w-3.5',
  /** Card corner. */
  md: 'h-5 w-5',
  /** Full-width primary button corner. */
  lg: 'h-6 w-6',
} as const

export type CheckMarkCornerSize = keyof typeof CORNER_SIZES

/**
 * The corner overlay form — the mark a card, tile or button wears at its
 * top-right once the thing it stands for is finished. Absolutely positioned,
 * so the host needs `relative`; nudge it with `className` (e.g. `-top-1
 * -right-1.5`). Three sizes, so a mark sits in the corner of a small
 * pill as well as a card.
 *
 * The ring is drawn on the wrapper rather than the mark, so it separates the
 * disc from the surface behind without filling the tick back in.
 */
export function CompletionCornerBadge({
  size = 'md',
  label,
  className,
}: {
  size?: CheckMarkCornerSize
  label: string
  className?: string
}) {
  return (
    <span
      className={cn('absolute -top-1.5 -right-1.5 inline-flex rounded-full ring-2 ring-background', className)}
      title={label}
    >
      <CheckMark className={cn(CORNER_SIZES[size], 'block')} label={label} />
    </span>
  )
}
