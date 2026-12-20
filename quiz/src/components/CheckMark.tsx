// The app's one checkmark.
//
// A check means the same thing everywhere it is drawn — *this is done*, or
// *this is picked* — so it is one shape: a filled disc with the tick cut out
// of it. The tick is genuinely void, not a white glyph painted on top: the
// disc is masked, so whatever the badge sits on shows through the stroke. That
// is what lets the same mark ride a card, a tinted row, a photo or a coloured
// pill without carrying a background of its own, and it is why this is an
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

import type { CSSProperties } from 'react'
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

const GLYPHS: Record<CheckGlyph, string> = {
  check: 'M6.6 12.4 L10.3 16.1 L17.4 8.5',
  cross: 'M8 8 L16 16 M16 8 L8 16',
  // The hook, then a zero-length segment the round cap draws as the dot.
  question: 'M9.3 9.4 A2.75 2.75 0 1 1 13.2 11.9 C12.4 12.3 12 12.9 12 13.7 M12 17.2 L12 17.2',
  dash: 'M7.5 12 L16.5 12',
}

/** The exam's accent where one is in scope, else the "done" green. */
export const CHECK_COLOR = 'text-foreground'

/**
 * The cut-out, as a CSS mask: a picture of the disc with the glyph cut out of
 * it. It used to be an SVG `<mask>` referenced by id, and Safari drops such a
 * mask (and with it the whole disc) once the mark sits in a layer it
 * composites, as it does under any transform or opacity animation: the
 * results' level-up tick popped in as an empty notch. A mask image is drawn
 * as a picture, so nothing around the mark can lose it.
 */
const maskCache = new Map<string, string>()
export function checkMaskImage(glyph: CheckGlyph, strokeWidth: number): string {
  const key = `${glyph}:${strokeWidth}`
  let url = maskCache.get(key)
  if (!url) {
    const svg =
      "<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24'>" +
      "<mask id='m' maskUnits='userSpaceOnUse' x='0' y='0' width='24' height='24'>" +
      "<circle cx='12' cy='12' r='12' fill='white'/>" +
      `<path d='${GLYPHS[glyph]}' fill='none' stroke='black' stroke-width='${strokeWidth}' stroke-linecap='round' stroke-linejoin='round'/>` +
      '</mask>' +
      "<circle cx='12' cy='12' r='12' fill='black' mask='url(#m)'/>" +
      '</svg>'
    url = `url("data:image/svg+xml,${encodeURIComponent(svg)}")`
    maskCache.set(key, url)
  }
  return url
}

export function CheckMark({ className, strokeWidth = 2.75, label, glyph = 'check' }: CheckMarkProps) {
  const mask = checkMaskImage(glyph, strokeWidth)
  const style: CSSProperties = {
    maskImage: mask,
    WebkitMaskImage: mask,
    maskSize: '100% 100%',
    WebkitMaskSize: '100% 100%',
    maskRepeat: 'no-repeat',
    WebkitMaskRepeat: 'no-repeat',
  }
  return (
    <svg
      viewBox="0 0 24 24"
      className={cn(CHECK_COLOR, 'shrink-0', className)}
      style={style}
      role={label ? 'img' : undefined}
      aria-label={label}
      aria-hidden={label ? undefined : true}
      focusable="false"
    >
      <circle cx="12" cy="12" r="12" fill="currentColor" />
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
