// A grouped list: one card surface holding a run of rows, each a link with a
// chevron — the pattern a phone's Settings and its App Store use for "tap to go
// somewhere". The exam lists on the Quiz and Study Guides tabs are drawn with
// it (`components/ExamRow.tsx`), and so are the one-row panels above them
// (Quiz Battle, Concept Craft, the general guide), so everything on those two
// pages that opens somewhere looks it.
//
// Why rows rather than a grid of cards: a card with no arrow and a row of
// filled pills inside it read as a panel of information, not as one target. A
// row has a chevron, presses as a whole (the row fills with a wash), and carries
// its facts as plain text so nothing on it looks like a second button.
//
// Since 2026-11-29 it is drawn in the redesign's base (style guide §13.1): an
// outline on the ground, no fill and no shadow, every word in the text colour.
//
// A hairline separates two rows, inset to start under the text rather than the
// tile — it is drawn by each row's `::before` and the panel hides it on the
// first row (the first two, in two columns), so a row needs no idea of where it
// sits. A row with no tile (an icon, or nothing) draws it from the row's edge.

import type { CSSProperties, ReactNode } from 'react'
import { Link } from 'react-router-dom'
import { ChevronRight } from 'lucide-react'
import { cn } from '@/lib/utils'

export function ListPanel({
  columns = 1,
  className,
  children,
}: {
  /** Two columns from `sm` up, for a list long enough to fill them. */
  columns?: 1 | 2
  className?: string
  children: ReactNode
}) {
  return (
    <div
      className={cn(
        'corner-card grid grid-cols-1 overflow-hidden rounded-[22px] border border-border bg-ground text-foreground',
        '[&>*:first-child]:before:hidden',
        columns === 2 && 'sm:grid-cols-2 sm:[&>*:nth-child(2)]:before:hidden',
        className,
      )}
    >
      {children}
    </div>
  )
}

export interface ListRowProps {
  /** The row's tile — a 48px `LogoTile` (`ExamLogo`, `BattleLogo`, …). */
  leading?: ReactNode
  /** The leading is a 22px icon rather than a tile, so the hairline starts at the row's edge. */
  icon?: boolean
  title: ReactNode
  /** A small status tag set beside the title (an exam's *Beta*). */
  tag?: ReactNode
  /** One line under the title; truncated rather than wrapped, unless `subtitleLines` allows two. */
  subtitle?: ReactNode
  /** How many lines the subtitle may take before it is cut — 2 for a sentence, such as a tool's question. */
  subtitleLines?: 1 | 2
  /** A line of facts under that, as plain text — never pills. */
  meta?: ReactNode
  /** Before the chevron: a count, a checkmark. */
  trailing?: ReactNode
  /** Material that isn't there yet: the title steps back to muted. */
  dimmed?: boolean
  /** A route makes the row a link; otherwise it is a button calling `onClick`. */
  to?: string
  onClick?: () => void
  /** Custom properties the row's classes read — an exam's accent. */
  style?: CSSProperties
  /** Extra classes; the hover/press wash can be overridden from here. */
  className?: string
  'data-tour'?: string
  'data-testid'?: string
  /** The row's own press cue, as any control's `data-sound`. */
  'data-sound'?: string
}

export function ListRow({
  leading,
  title,
  tag,
  subtitle,
  subtitleLines = 1,
  meta,
  trailing,
  icon = false,
  dimmed = false,
  to,
  onClick,
  style,
  className,
  ...data
}: ListRowProps) {
  const body = (
    <>
      {leading}
      <span className="min-w-0 flex-1">
        {/* Wraps rather than squeezing: a long tag drops under the title
            instead of cutting the title short. */}
        <span className="flex min-w-0 flex-wrap items-center gap-x-1.5 gap-y-0.5">
          <span className={cn('min-w-0 max-w-full truncate text-[17px] font-semibold leading-snug', dimmed && 'opacity-50')}>
            {title}
          </span>
          {tag}
        </span>
        {subtitle && <span className={cn('block text-[15px] leading-snug', subtitleLines === 2 ? 'line-clamp-2' : 'truncate')}>{subtitle}</span>}
        {meta && (
          <span className="mt-1 flex flex-wrap items-center gap-x-1.5 text-sm font-medium tabular-nums">
            {meta}
          </span>
        )}
      </span>
      <span className="flex shrink-0 items-center gap-2">
        {trailing}
        <ChevronRight
          className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-0.5 group-active:translate-x-0.5"
          strokeWidth={2.5}
          aria-hidden
        />
      </span>
    </>
  )

  const classes = cn(
    'group relative flex w-full items-center text-left transition-colors duration-150',
    icon ? 'min-h-[56px] gap-3.5 py-2 pl-4 pr-3' : 'gap-3 py-3 pl-4 pr-3',
    'hover:bg-foreground/5 active:bg-foreground/10',
    'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-ring',
    // The hairline above every row but the first: inset by the row's left
    // padding, the 48px tile and the gap (16 + 48 + 12), so it runs under
    // the text the way a phone's grouped lists draw it. With no tile, from
    // the row's padding.
    "hair-before before:pointer-events-none before:absolute before:right-0 before:top-0 before:h-px before:bg-border before:content-['']",
    leading && !icon ? 'before:left-[76px]' : 'before:left-4',
    className,
  )

  return to ? (
    <Link to={to} style={style} className={classes} {...data}>
      {body}
    </Link>
  ) : (
    <button type="button" onClick={onClick} style={style} className={classes} {...data}>
      {body}
    </button>
  )
}
