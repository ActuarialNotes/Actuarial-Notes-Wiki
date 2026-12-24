// The pieces every project is drawn with, a Community Project's
// (components/team/TeamViews.tsx) and an exam project's
// (components/project/Figures*.tsx) alike, so the two read as one thing: the
// page's measure, a rule held for a whole view, a task's status ring, the
// figures of the concepts a task draws on, and the brief's opening card and
// standing rows.

import type { ReactNode } from 'react'
import { Flag } from 'lucide-react'
import { Chevron, CARD_LINK_FOCUS as FOCUS } from '@/components/apply/ApplyParts'
import { CheckMark } from '@/components/CheckMark'
import { SectionLabel } from '@/components/team/TeamParts'
import { VaultPicture } from '@/components/team/TeamMedia'
import { figureUrl } from '@/components/team/teamPictures'
import { OUTLINE_CARD, OUTLINE_ROW_RULE, OUTLINE_TILE } from '@/components/ui/OutlineCard'
import { openConceptOverlay } from '@/hooks/useConceptPopup'
import { TASK_STATUS_LABEL, type StatusTone, type TaskStatus } from '@/lib/teamProjects'
import { cn } from '@/lib/utils'

/** A project view's column. */
export const PROJECT_PAGE = 'mx-auto flex w-full max-w-2xl flex-col gap-5 px-4 pb-16 pt-5 sm:px-6'

/** A rule that holds for the whole view, as a fixed note in ink. */
export function RuleNote({ title, children, testId }: { title: string; children: ReactNode; testId?: string }) {
  return (
    <div className="rounded-[16px] border-[1.5px] border-foreground px-4 py-3 text-[15px] leading-snug" data-testid={testId}>
      <b>{title}</b> {children}
    </div>
  )
}

/** Each tone's ink: the text, and a pill's outline and soft fill (`StatusTone`). */
export const TONE_TEXT: Record<StatusTone, string> = {
  todo: 'text-foreground',
  active: 'text-status-active',
  review: 'text-status-review',
  done: 'text-status-done',
  late: 'text-status-late',
}
export const TONE_PILL: Record<StatusTone, string> = {
  todo: 'border-foreground',
  active: 'border-status-active bg-status-active/10 text-status-active',
  review: 'border-status-review bg-status-review/10 text-status-review',
  done: 'border-status-done bg-status-done text-ground',
  late: 'border-status-late bg-status-late/10 text-status-late',
}

export function StatusDot({ status, blocked }: { status: TaskStatus; blocked?: boolean }) {
  if (status === 'done') return <CheckMark className={cn('mt-0.5 h-[18px] w-[18px] shrink-0', TONE_TEXT.done)} />
  return (
    <span
      role="img"
      aria-label={blocked ? `${TASK_STATUS_LABEL[status]}, blocked` : TASK_STATUS_LABEL[status]}
      className={cn(
        'mt-0.5 box-border h-[18px] w-[18px] shrink-0 rounded-full border-2',
        blocked ? 'border-dashed border-status-review'
          : status === 'in-progress' ? 'border-status-active bg-[linear-gradient(90deg,hsl(var(--status-active))_50%,transparent_50%)]' : 'border-foreground',
        status === 'dropped' && 'opacity-50',
        status === 'dropped' && 'border-dashed',
      )}
    />
  )
}

/**
 * The figures of a task's concepts, as a strip of small cards: what the task
 * draws on, as the concept pages draw it. A tap opens the page. Concepts the
 * vault has no figure for are left to their chips.
 */
export function ConceptFigures({ names }: { names: string[] }) {
  const pics = names.flatMap((name, i) => {
    const src = figureUrl(name)
    return src ? [{ name, i, src }] : []
  })
  if (pics.length === 0) return null
  return (
    <ul className="-mx-1 flex gap-2 overflow-x-auto px-1 pb-1" aria-label="Figures" data-testid="team-task-figures">
      {pics.map(p => (
        <li key={p.name} className="shrink-0">
          <button
            type="button"
            onClick={() => openConceptOverlay(names, p.i)}
            className={cn(OUTLINE_TILE, 'flex w-32 flex-col gap-1.5 p-2 text-left hover:border-foreground', FOCUS)}
          >
            <span className="grid h-20 place-items-center"><VaultPicture src={p.src} alt="" className="h-20 w-full" /></span>
            <span className="line-clamp-2 text-[12px] font-semibold leading-tight">{p.name}</span>
          </button>
        </li>
      ))}
    </ul>
  )
}

/**
 * What a brief opens on: a picture over the question it asks. With no picture
 * of its own, the figure of a concept the work draws on, which opens it.
 */
export function LeadCard({ label, lines, picture, concept, concepts, testId }: {
  label: string
  lines: readonly string[]
  picture?: ReactNode
  /** The concept whose figure is drawn when there is no picture, one of `concepts`. */
  concept?: string
  concepts?: string[]
  testId?: string
}) {
  if (lines.length === 0 && !picture && !concept) return null
  return (
    <section className={cn(OUTLINE_CARD, 'flex flex-col overflow-hidden')} data-testid={testId}>
      {picture ?? (concept && (
        <button
          type="button"
          onClick={() => openConceptOverlay(concepts ?? [concept], Math.max(0, (concepts ?? []).indexOf(concept)))}
          className={cn('flex items-center justify-center border-b border-border bg-ground p-4', FOCUS)}
          aria-label={`Read ${concept}`}
        >
          <VaultPicture src={figureUrl(concept) ?? ''} alt={concept} className="h-36 w-full sm:h-44" />
        </button>
      ))}
      {lines.length > 0 && (
        <div className="flex flex-col gap-2 px-4 py-4 sm:px-5">
          <SectionLabel>{label}</SectionLabel>
          {lines.map(line => <p key={line} className="text-[19px] font-semibold leading-snug sm:text-[21px]">{line}</p>)}
        </div>
      )}
    </section>
  )
}

/** The first row of a brief's standing card: what is up next, flagged. */
export function UpNextRow({ title, detail, label, onClick, testId }: {
  title: string
  detail: string
  /** The row said in full to a screen reader. */
  label: string
  onClick: () => void
  testId?: string
}) {
  return (
    <button type="button" onClick={onClick} className={cn(OUTLINE_ROW_RULE, 'flex min-h-14 w-full items-center gap-3 py-2.5 text-left', FOCUS)} aria-label={label} data-testid={testId}>
      <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-foreground text-background" aria-hidden>
        <Flag className="h-4 w-4" strokeWidth={2} />
      </span>
      <span className="flex min-w-0 flex-1 flex-col">
        <span className="truncate text-[15px] font-bold leading-snug">{title}</span>
        <span className="truncate text-[13px]">{detail}</span>
      </span>
      <Chevron />
    </button>
  )
}

/** A row of the standing card: an icon, what it is, where it stands, and a line on it. */
export function StandingRow({ icon, title, value, body, onClick, testId }: {
  icon: ReactNode
  title: string
  value: string
  body: string
  onClick: () => void
  testId?: string
}) {
  return (
    <button type="button" onClick={onClick} className={cn(OUTLINE_ROW_RULE, 'flex min-h-14 w-full items-center gap-3 py-2.5 text-left', FOCUS)} data-testid={testId}>
      {icon}
      <span className="flex min-w-0 flex-1 flex-col">
        <span className="flex items-baseline justify-between gap-3">
          <span className="text-[15px] font-bold">{title}</span>
          <span className="text-[13px] font-semibold tabular-nums">{value}</span>
        </span>
        <span className="truncate text-[13px]">{body}</span>
      </span>
      <Chevron />
    </button>
  )
}
