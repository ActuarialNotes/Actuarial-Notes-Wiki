import type { ReactNode } from 'react'
import { Link } from 'react-router-dom'
import { ChevronLeft, Clock, PenLine } from 'lucide-react'
import { CheckMark } from '@/components/CheckMark'
import { attemptPhase, timeLeft, type ProjectAttempt } from '@/lib/pcpaAttempt'
import { cn } from '@/lib/utils'
import { backLabel as backLabelOf, useBack, usePageLabel } from '@/hooks/useBack'
import { RESTORE_SCROLL } from '@/lib/routeScrollMemory'

/**
 * The project pages' one row of chrome (`drawsOwnTopRow` in `lib/places.ts`):
 * the way back, the title, whatever
 * the page puts in the middle, and the window's countdown on the right.
 *
 * The way back leads to the page the reader came from (the PCPA study guide,
 * the Dashboard), and up to `backTo` for one who came in from outside the app
 * — `hooks/useBack.ts`. The title names this page's own history entry, so
 * whatever is opened from here can say its way back.
 */
export function ProjectTopBar({
  backTo,
  backLabel,
  title,
  subtitle,
  children,
  right,
  overviewTo,
}: {
  /**
   * The attempt's overview. Given, the arrow leads there, in place: the views
   * of an attempt are one history entry, and the overview is the way out of them.
   */
  overviewTo?: string
  /** The page's parent, for a reader who came in from outside the app. */
  backTo: string
  /** The parent's name. */
  backLabel: string
  title: string
  subtitle?: string
  children?: ReactNode
  right?: ReactNode
}) {
  const back = useBack({ to: backTo, label: backLabel })
  usePageLabel(title)
  return (
    <header className="sticky top-0 z-20 flex h-14 shrink-0 items-center gap-2 border-b border-border bg-ground px-2 text-foreground sm:px-3">
      {overviewTo ? (
        <Link to={overviewTo} replace aria-label="Back to the overview" title="Back to the overview" data-testid="attempt-overview-link" className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full hover:bg-foreground/5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">
          <ChevronLeft className="h-[22px] w-[22px]" strokeWidth={2.5} aria-hidden />
        </Link>
      ) : (
        <Link to={back.to} state={RESTORE_SCROLL} onClick={back.onLinkClick} aria-label={backLabelOf(back)} title={backLabelOf(back)} className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full hover:bg-foreground/5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">
          <ChevronLeft className="h-[22px] w-[22px]" strokeWidth={2.5} aria-hidden />
        </Link>
      )}
      <div className={cn('min-w-0', children ? 'hidden flex-1 md:block' : 'flex-1')}>
        <p className="truncate text-[17px] font-semibold leading-tight">{title}</p>
        {subtitle && <p className="truncate text-[13px] leading-tight">{subtitle}</p>}
      </div>
      {children && <div className="flex min-w-0 flex-1 justify-center md:flex-none">{children}</div>}
      {right && <div className="flex shrink-0 items-center gap-2">{right}</div>}
    </header>
  )
}

// Time running out is told by the outline stepping up, not by a hue: amber
// and red are an answer's (style guide §13.3).
const URGENCY_CLASS = {
  calm: 'border border-border',
  soon: 'border-[1.5px] border-foreground',
  final: 'border-2 border-foreground font-bold',
  closed: 'border-2 border-foreground font-bold',
}

const PILL = 'inline-flex h-8 items-center gap-1.5 rounded-full px-3 text-[13px] font-medium'

/** The attempt's state in a pill: time left in the window, practice, closed or submitted. */
export function WindowPill({ attempt, now, compact = false, submitted = 'Submitted' }: { attempt: ProjectAttempt; now: number; compact?: boolean; /** What a finished attempt says: a figures brief is Delivered. */ submitted?: string }) {
  const phase = attemptPhase(attempt, now)
  if (phase === 'submitted') {
    return (
      <span className={cn(PILL, 'border-[1.5px] border-foreground')}>
        <CheckMark className="h-3.5 w-3.5 text-foreground" /> {submitted}
      </span>
    )
  }
  if (attempt.deadline === null) {
    return <span className={cn(PILL, 'border border-border')} title="Practice, no deadline"><PenLine className="h-3.5 w-3.5" /> Practice</span>
  }
  const left = timeLeft(attempt.deadline, now)
  return (
    <span
      className={cn(PILL, 'tabular-nums', URGENCY_CLASS[left.urgency])}
      title={`Submissions close ${new Date(attempt.deadline).toLocaleString()}`}
    >
      <Clock className="h-3.5 w-3.5" />
      {compact ? left.label.replace(' left', '') : left.label}
    </span>
  )
}
