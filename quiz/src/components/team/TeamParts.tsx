// The pieces the team-project screens share (docs/team-projects.md): the
// term's timeline, a progress bar, a section's label, a project as a card,
// and a task's concept chips. Drawn in Ink like the rest of Apply: outlines on
// the ground, one filled shape for what is chosen or done.

import { useState, type ReactNode } from 'react'
import { Link } from 'react-router-dom'
import { Chevron, CARD_LINK_FOCUS as FOCUS } from '@/components/apply/ApplyParts'
import { LevelSquare } from '@/components/LevelSquare'
import { OUTLINE_CARD } from '@/components/ui/OutlineCard'
import { useConceptLevels } from '@/hooks/useConceptLevels'
import { openConceptOverlay } from '@/hooks/useConceptPopup'
import {
  daysBetween, localDay, milestoneDate, relativeDays,
  type Progress, type TermTimeline,
} from '@/lib/teamProjects'
import { cn } from '@/lib/utils'
import type { TeamPhoto } from '@/lib/teamProjects'
import { projectFigure } from '@/lib/teamMedia'
import { ProjectPhotoReel, VaultPicture } from './TeamMedia'
import { figureUrl, useTeamFigures } from './teamPictures'

/** A section's label: small capitals over what it names. */
export function SectionLabel({ children, className }: { children: ReactNode; className?: string }) {
  return <h2 className={cn('text-[13px] font-bold uppercase tracking-[0.04em]', className)}>{children}</h2>
}

/** Done out of total, as one bar and its count. */
export function ProgressBar({ progress, label, className }: { progress: Progress; label: string; className?: string }) {
  const pct = progress.total ? Math.round((100 * progress.done) / progress.total) : 0
  return (
    <span className={cn('flex w-full items-center gap-2.5', className)}>
      <span className="h-1.5 flex-1 rounded-full bg-border" role="img" aria-label={label}>
        <span className="block h-1.5 rounded-full bg-foreground" style={{ width: `${pct}%` }} />
      </span>
      <span className="shrink-0 text-[13px] font-semibold tabular-nums" aria-hidden="true">{label}</span>
    </span>
  )
}

/**
 * The term in three facts: where it stands (the headline, with its dates
 * beside it), one line from its first day to its last with a dot a milestone
 * (the part gone filled, the next milestone's dot the large one), and the next
 * milestone in words. Every other milestone is folded under one row. Nothing
 * is said twice: the next milestone's countdown is left out when the headline
 * already counts down to the same day.
 */
export function TermLine({ timeline, headline, starts, ends }: {
  timeline: TermTimeline
  /** "Starts in 27 days", "Week 6 of 16" (`termHeadline`). */
  headline: string
  starts: string
  ends: string
}) {
  const [open, setOpen] = useState(false)
  const today = localDay(Date.now())
  const { points } = timeline
  const nextIndex = points.findIndex(p => p.milestone.date >= today)
  const next = nextIndex < 0 ? null : points[nextIndex].milestone
  const gone = timeline.phase === 'after' ? 100 : timeline.phase === 'during' ? timeline.todayPct : 0
  // Before the term, the headline counts down to its first day already.
  const countdown = next && !(timeline.phase === 'before' && next.date === timeline.start)
    ? relativeDays(daysBetween(today, next.date))
    : null

  return (
    <div className={cn(OUTLINE_CARD, 'flex flex-col gap-4 p-5')} data-testid="team-timeline">
      <div className="flex items-baseline justify-between gap-3">
        <p className="text-xl font-bold leading-tight" data-testid="team-term-headline">{headline}</p>
        <span className="shrink-0 text-[13px] tabular-nums">{starts} to {ends}</span>
      </div>

      <div className="relative mx-1.5 h-3" aria-hidden="true">
        <span className="absolute inset-x-0 top-1/2 h-1 -translate-y-1/2 rounded-full bg-border" />
        <span
          className="absolute left-0 top-1/2 h-1 -translate-y-1/2 rounded-full bg-foreground"
          style={{ width: `${gone}%` }}
          data-testid="team-today"
        />
        {points.map((p, i) => (
          <span
            key={p.milestone.id}
            className={cn(
              'absolute top-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-foreground',
              i === nextIndex ? 'h-3 w-3 bg-foreground ring-2 ring-ground' : 'h-2 w-2',
              i !== nextIndex && (p.passed ? 'bg-foreground' : 'bg-ground'),
            )}
            style={{ left: `${p.pct}%` }}
          />
        ))}
      </div>

      {next && (
        <div className="flex items-baseline gap-3 text-sm" data-testid="team-next-milestone">
          <p className="min-w-0 flex-1">
            <span className="font-bold">{next.title}{next.tentative ? ' (tentative)' : ''}</span>
            <span className="block">{milestoneDate(next)}</span>
          </p>
          {countdown && <span className="shrink-0 text-[13px] font-semibold tabular-nums">{countdown}</span>}
        </div>
      )}

      {points.length > (next ? 1 : 0) && (
        <div className="-mb-2 border-t border-border">
          <button
            type="button"
            onClick={() => setOpen(o => !o)}
            aria-expanded={open}
            className={cn('flex w-full items-center justify-between gap-3 py-2.5 text-left text-sm font-semibold', FOCUS)}
          >
            All {points.length} milestones
            <Chevron className={cn('transition-transform', open && 'rotate-90')} />
          </button>
          {open && (
            <ul className="flex flex-col pb-1" aria-label="Milestones">
              {points.map((p, i) => (
                <li
                  key={p.milestone.id}
                  className={cn('flex gap-3 py-1.5 text-sm', i === nextIndex && 'font-bold', p.passed && 'text-muted-foreground line-through')}
                >
                  <span className="w-28 shrink-0">{milestoneDate(p.milestone)}</span>
                  <span className="min-w-0 flex-1">{p.milestone.title}{p.milestone.tentative ? ' (tentative)' : ''}</span>
                </li>
              ))}
            </ul>
          )}
        </div>
      )}
    </div>
  )
}

/** A project's picture (`projectFigure`): the figure of the concept its title names, as a URL. */
export function useProjectPicture(title: string, concepts: string[]): { concept: string; src: string } | null {
  const fig = projectFigure(concepts, useTeamFigures(), title)
  const src = fig ? figureUrl(fig.concept) : null
  return fig && src ? { concept: fig.concept, src } : null
}

/**
 * A project as a card on the cohort page. A project with photos has them
 * across the card's top (`ProjectPhotoReel`); the viewer's own is the page's
 * lead, taller and outlined in ink. A project with none is a row with its
 * figure small at its head.
 */
export function ProjectCardLink({
  to, title, partner, line, progress, own, tag, testId, concepts = [], photos = [],
}: {
  /** The brief's photographs, which win over a concept's figure. */
  photos?: TeamPhoto[]
  to: string
  title: string
  partner: string
  line?: string
  progress?: { progress: Progress; label: string }
  own: boolean
  tag?: string
  testId?: string
  /** The project's concepts in the order of the work: the first with a figure is its picture. */
  concepts?: string[]
}) {
  const picture = useProjectPicture(title, concepts)
  const [photoFailed, setPhotoFailed] = useState(false)
  const hasPhotos = photos.length > 0 && !photoFailed
  if (own || hasPhotos) {
    return (
      <Link
        to={to}
        data-testid={testId}
        className={cn('flex flex-col overflow-hidden rounded-[22px] bg-ground text-left', own ? 'border-2 border-foreground' : 'border border-border transition-colors hover:border-foreground', FOCUS)}
      >
        {hasPhotos ? (
          <ProjectPhotoReel photos={photos} onFail={() => setPhotoFailed(true)} className={cn('border-b border-border', own ? 'h-48 sm:h-56' : 'h-40 sm:h-48')} />
        ) : picture && (
          <span className="relative grid h-44 place-items-center border-b border-border bg-ground px-6 py-4">
            <VaultPicture src={picture.src} alt="" className="h-full w-full" />
          </span>
        )}
        <span className="flex items-center gap-3 p-5">
          <span className="flex min-w-0 flex-1 flex-col gap-2">
            <span className="flex items-center gap-2 text-[13px]">
              {tag && <span className={cn('shrink-0 rounded-full px-2 py-0.5 text-xs', own ? 'bg-foreground font-semibold text-background' : 'border border-border')}>{tag}</span>}
              <span className="min-w-0 truncate">{partner}</span>
            </span>
            <span className="text-xl font-bold leading-tight">{title}</span>
            {line && <span className="text-sm">{line}</span>}
            {progress && <ProgressBar progress={progress.progress} label={progress.label} className="mt-1" />}
          </span>
          <Chevron />
        </span>
      </Link>
    )
  }
  return (
    <Link
      to={to}
      data-testid={testId}
      className={cn('flex items-center gap-3.5 rounded-[22px] border border-border bg-ground p-4 text-left transition-colors hover:border-foreground', FOCUS)}
    >
      {picture && (
        <span className="grid h-14 w-14 shrink-0 place-items-center rounded-[14px] border border-border bg-ground p-1.5">
          <VaultPicture src={picture.src} alt="" className="h-full w-full" />
        </span>
      )}
      <span className="flex min-w-0 flex-1 flex-col gap-1.5">
        <span className="truncate text-[13px]">{partner}</span>
        <span className="text-base font-bold leading-tight">{title}</span>
        {line && <span className="text-sm">{line}</span>}
        {progress && <ProgressBar progress={progress.progress} label={progress.label} />}
      </span>
      {tag && <span className="shrink-0 rounded-full border border-border px-2 py-0.5 text-xs">{tag}</span>}
      <Chevron />
    </Link>
  )
}

/**
 * A task's concept pages as chips, each with the reader's level. A tap opens
 * the page in the reader, over the workspace, and Previous / Next walk the
 * task's other concepts.
 */
export function ConceptChips({ names }: { names: string[] }) {
  const { levelOf } = useConceptLevels()
  if (names.length === 0) return null
  return (
    <ul className="flex flex-wrap gap-1.5" aria-label="Concepts in Learn">
      {names.map((name, i) => (
        <li key={name}>
          <button
            type="button"
            onClick={() => openConceptOverlay(names, i)}
            className={cn('flex h-8 items-center gap-1.5 rounded-full border border-border px-3 text-[13px] font-medium hover:border-foreground', FOCUS)}
            data-testid="team-concept"
          >
            <LevelSquare state={levelOf(name)} size="xs" />
            {name}
          </button>
        </li>
      ))}
    </ul>
  )
}
