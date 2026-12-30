// The pieces You's three screens are drawn from (docs/redesign-spec.md §7b,
// §2.3): the top row with its way out, a titled group of rows in an outlined
// card, a row that shows its value, and a switch.

import type { ReactNode } from 'react'
import { Link } from 'react-router-dom'
import { ChevronLeft, ChevronRight, X, type LucideIcon } from 'lucide-react'
import { useExamFamily } from '@/components/nav/PlaceCover'
import { IconTile } from '@/components/ui/IconTile'
import { useBack } from '@/hooks/useBack'
import { RESTORE_SCROLL } from '@/lib/routeScrollMemory'
import { GROUND, ROW_CARD } from '@/components/ui/OutlineCard'
import { cn } from '@/lib/utils'
import { holdFollowUps } from '@/lib/soundEngine'
import type { SoundEvent } from '@/lib/soundConfig'

const FOCUS = 'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-ground'

/** One of You's screens: the ground, at reading width, under its top row. */
export function YouScreen({
  title, way, to, label, trailing, children, testId, sticky = false,
}: {
  title?: string
  /** A cross leaves You; an arrow goes back up it. */
  way: 'close' | 'back'
  /** Where the way out goes for a reader who opened the app on this screen. */
  to: string
  label: string
  trailing?: ReactNode
  children: ReactNode
  testId?: string
  /** Keep the top row on screen as the page scrolls (the Gem Shop's balance). */
  sticky?: boolean
}) {
  const back = useBack({ to, label })
  const Icon = way === 'close' ? X : ChevronLeft
  const family = useExamFamily()
  return (
    <div className={cn(GROUND, family.className, 'min-h-dvh')} style={family.style} data-testid={testId}>
      <div className="mx-auto flex min-h-dvh w-full max-w-[460px] flex-col lg:max-w-[520px] lg:pt-6">
        <div className={cn('flex items-center gap-2 pl-2 pr-5 pt-3', sticky && 'sticky top-0 z-20 bg-ground pb-2')} data-testid={sticky ? 'you-top-row' : undefined}>
          <Link
            to={back.to}
            state={RESTORE_SCROLL}
            onClick={back.onLinkClick}
            aria-label={way === 'close' ? 'Close' : `Back to ${back.label}`}
            className={cn('flex h-11 w-11 shrink-0 items-center justify-center rounded-full', FOCUS)}
          >
            <Icon className="h-[22px] w-[22px]" strokeWidth={2.5} aria-hidden="true" />
          </Link>
          <h1 className="min-w-0 flex-1 truncate text-title font-bold">{title}</h1>
          {trailing}
        </div>
        {children}
      </div>
    </div>
  )
}

/** A titled group: its rows in one outlined card, hairlines between them. */
/** A group of rows under a heading; `label` alone for a group whose one row already names it. */
export function RowGroup({ title, label, children }: { title?: string; label?: string; children: ReactNode }) {
  return (
    <section className="flex flex-col" aria-label={title ?? label}>
      {title && <h2 className="mb-1 text-[15px] font-bold">{title}</h2>}
      <div className={ROW_CARD}>{children}</div>
    </section>
  )
}

/** How long a row's own cue covers the page move it makes. */
const ROW_SOUND_COVERS_MS = 600

const ROW = 'flex min-h-[56px] w-full items-center gap-3.5 text-left'
/** A row that opens on a 32px tile: the line over it starts under its label. */
const TILE_INSET = '[--row-inset:46px]'

/** A row that goes somewhere or opens something: its label, its value, a chevron. */
export function Row({
  label, value, tag, leading, icon, to, onClick, testId, sound,
}: {
  label: string
  /** The row's icon, on a tile in the colour of the exam in focus. */
  icon?: LucideIcon
  value?: string | null
  /** A tag beside the label (Coming soon). */
  tag?: ReactNode
  leading?: ReactNode
  to?: string
  onClick?: () => void
  testId?: string
  /**
   * The row's own cue (`data-sound`). On a row that goes somewhere it stands
   * for the page move too, so the move's `navigate` is held back.
   */
  sound?: SoundEvent
}) {
  const row = cn(ROW, (leading || icon) && TILE_INSET)
  const inner = (
    <>
      {leading ?? (icon && <IconTile icon={icon} tone="soft" size="sm" />)}
      <span className="flex min-w-0 flex-1 items-center gap-2">
        <span className="min-w-0 truncate text-[17px] font-medium">{label}</span>
        {tag}
      </span>
      {value && <span className="max-w-[55%] shrink-0 truncate text-[15px]">{value}</span>}
      {(to || onClick) && <ChevronRight className="h-4 w-4 shrink-0" strokeWidth={2.5} aria-hidden="true" />}
    </>
  )
  if (to) {
    return (
      <Link
        to={to}
        className={cn(row, FOCUS)}
        data-testid={testId}
        data-sound={sound}
        onClick={sound ? () => holdFollowUps(ROW_SOUND_COVERS_MS) : undefined}
      >
        {inner}
      </Link>
    )
  }
  if (onClick) {
    return (
      <button type="button" onClick={onClick} aria-haspopup="dialog" className={cn(row, FOCUS)} data-testid={testId}>
        {inner}
      </button>
    )
  }
  return <div className={row} data-testid={testId}>{inner}</div>
}

/** The switch as drawn: on is filled in the text colour, off is its outline. */
export function SwitchMark({ on }: { on: boolean }) {
  return (
    <span
      aria-hidden="true"
      className={cn(
        'flex h-8 w-[52px] shrink-0 rounded-full border-[1.5px] border-foreground p-[3px] transition-colors',
        on ? 'justify-end bg-foreground' : 'justify-start',
      )}
    >
      <span className={cn('h-[23px] w-[23px] rounded-full', on ? 'bg-ground' : 'bg-foreground')} />
    </span>
  )
}

/** A row that is a switch, flipped in place. */
export function SwitchRow({
  label, icon, on, onChange, sound, testId,
}: {
  label: string
  /** The row's icon, on a tile, as `Row`'s. */
  icon?: LucideIcon
  on: boolean
  onChange: (next: boolean) => void
  /** `data-sound`, for a switch that makes its own sound or none. */
  sound?: string
  testId?: string
}) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={on}
      data-sound={sound}
      data-testid={testId}
      onClick={() => onChange(!on)}
      className={cn(ROW, icon && TILE_INSET, FOCUS)}
    >
      {icon && <IconTile icon={icon} tone="soft" size="sm" />}
      <span className="min-w-0 flex-1 truncate text-[17px] font-medium">{label}</span>
      <SwitchMark on={on} />
    </button>
  )
}

/** Two or three choices on one row, the chosen one filled. */
export function ChoiceRow<T extends string>({
  label, icon, value, options, onChange, sound,
}: {
  label: string
  /** The row's icon, on a tile, as `Row`'s. */
  icon?: LucideIcon
  value: T
  options: readonly { value: T; label: string }[]
  onChange: (next: T) => void
  /** The cue for choosing another option (`data-sound`); the chosen one is a plain press. */
  sound?: SoundEvent
}) {
  return (
    <div className={cn(ROW, icon && TILE_INSET)}>
      {icon && <IconTile icon={icon} tone="soft" size="sm" />}
      <span className="min-w-0 flex-1 truncate text-[17px] font-medium">{label}</span>
      <span role="group" aria-label={label} className="flex shrink-0 gap-1 rounded-full border border-border p-[3px]">
        {options.map(option => {
          const on = option.value === value
          return (
            <button
              key={option.value}
              type="button"
              aria-pressed={on}
              data-sound={on ? undefined : sound}
              onClick={() => { if (!on) onChange(option.value) }}
              className={cn(
                'flex h-[30px] items-center rounded-full px-3 text-sm',
                FOCUS,
                on ? 'bg-foreground font-bold text-ground' : 'font-semibold',
              )}
            >
              {option.label}
            </button>
          )
        })}
      </span>
    </div>
  )
}

/** A track with its fill, in the text colour: a level, a goal, a quest. */
export function Meter({ ratio, className, label }: { ratio: number; className?: string; label?: string }) {
  const pct = Math.round(Math.min(1, Math.max(0, ratio)) * 100)
  return (
    <span
      role={label ? 'img' : undefined}
      aria-label={label}
      aria-hidden={label ? undefined : true}
      className={cn('block h-2 overflow-hidden rounded-full bg-border', className)}
    >
      <span className="block h-full rounded-full bg-foreground transition-[width] duration-300" style={{ width: `${pct}%` }} />
    </span>
  )
}
