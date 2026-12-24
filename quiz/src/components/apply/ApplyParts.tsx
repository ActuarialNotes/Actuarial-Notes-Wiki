// The pieces Apply's screens share (docs/redesign-spec.md §7c): the card a
// place's home is made of and the labelled row that leads somewhere (a
// project's four-step bar is `StepBar.tsx`). Practice's home is drawn from the same cards.

import type { ReactNode } from 'react'
import { Link } from 'react-router-dom'
import type { LucideIcon } from 'lucide-react'
import { OUTLINE_CARD } from '@/components/ui/OutlineCard'
import { cn } from '@/lib/utils'

export function Chevron({ className }: { className?: string }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className={cn('h-4 w-4 shrink-0', className)}>
      <path d="M9 6l6 6-6 6" />
    </svg>
  )
}

const FOCUS = 'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-ground'

/**
 * One entry of a place's home (Apply, Practice): a heading that is tapped
 * into, with a count, and under it what the reader last touched there.
 */
/** Marks something open to readers while it is still being worked on. */
export function PreviewTag() {
  return <span className="shrink-0 rounded-full border-[1.5px] border-border px-2 text-[13px] font-semibold leading-[22px]" data-testid="preview-tag">Preview</span>
}

export function PlaceCard({
  to,
  onOpen,
  icon: Icon,
  title,
  tag,
  count,
  testId,
  children,
}: {
  /** Where the heading goes; or `onOpen`, for a card that opens a popup. */
  to?: string
  onOpen?: () => void
  icon: LucideIcon
  title: string
  /** A tag beside the title (Coming soon). */
  tag?: ReactNode
  count: string
  testId: string
  children?: ReactNode
}) {
  const heading = (
    <>
      <Icon className="h-[26px] w-[26px] shrink-0" strokeWidth={2} aria-hidden />
      <span className="flex min-w-0 flex-1 items-center gap-2">
        <h2 className="min-w-0 truncate text-[22px] font-bold">{title}</h2>
        {tag}
      </span>
      {count && <span className="shrink-0 text-[15px]" data-testid={`${testId}-count`}>{count}</span>}
      <Chevron />
    </>
  )
  const headingClass = cn('flex w-full items-center gap-3.5 rounded-[22px] p-5 text-left', FOCUS)
  return (
    <section className={cn(OUTLINE_CARD, 'transition-colors hover:border-foreground')} data-testid={testId}>
      {onOpen ? (
        <button type="button" onClick={onOpen} aria-haspopup="dialog" className={headingClass} data-testid={`${testId}-open`}>
          {heading}
        </button>
      ) : (
        <Link to={to ?? '/'} className={headingClass} data-testid={`${testId}-open`}>
          {heading}
        </Link>
      )}
      {/* What the card says below its heading is often read after the card is
          drawn (levels, attempts, a recent quiz): it rises in when it comes. */}
      {children && <div className="mx-5 border-t border-border py-3.5" data-arrive>{children}</div>}
    </section>
  )
}

/** The focus ring a link inside a card wears. */
export const CARD_LINK_FOCUS = 'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-ground'

/** A row that leads somewhere: what leads it, its label, a value, a chevron. */
export function ApplyRow({
  to,
  onClick,
  leading,
  label,
  value,
  replace,
  className,
  testId,
}: {
  to?: string
  onClick?: () => void
  leading?: ReactNode
  label: ReactNode
  value?: ReactNode
  replace?: boolean
  className?: string
  testId?: string
}) {
  const cls = cn(
    'flex min-h-14 w-full items-center gap-3.5 text-left text-[17px] font-medium text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring',
    className,
  )
  const body = (
    <>
      {leading}
      <span className="min-w-0 flex-1 truncate">{label}</span>
      {value && <span className="shrink-0 text-[15px]">{value}</span>}
      <Chevron />
    </>
  )
  return to
    ? <Link to={to} replace={replace} onClick={onClick} className={cls} data-testid={testId}>{body}</Link>
    : <button type="button" onClick={onClick} className={cls} data-testid={testId}>{body}</button>
}
