// The pieces the team-project screens share (docs/team-projects.md): the
// term's timeline, a progress bar, a section's label, a project as a card,
// and a task's concept chips. Drawn in Ink like the rest of Apply: outlines on
// the ground, one filled shape for what is chosen or done.

import type { ReactNode } from 'react'
import { Link } from 'react-router-dom'
import { Chevron, CARD_LINK_FOCUS as FOCUS } from '@/components/apply/ApplyParts'
import { LevelSquare } from '@/components/LevelSquare'
import { OUTLINE_CARD } from '@/components/ui/OutlineCard'
import { useConceptLevels } from '@/hooks/useConceptLevels'
import { openConceptOverlay } from '@/hooks/useConceptPopup'
import {
  milestoneDate, type Progress, type TeamMilestone, type TermTimeline,
} from '@/lib/teamProjects'
import { cn } from '@/lib/utils'
import { projectFigure } from '@/lib/teamMedia'
import { VaultPicture } from './TeamMedia'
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
 * The term as one line: each milestone a dot placed by its date, filled once
 * passed, and today a mark across the line. Under it, today's week and the
 * milestones still to come.
 */
export function TermLine({ timeline, upcoming }: { timeline: TermTimeline; upcoming: TeamMilestone[] }) {
  const caption = timeline.phase === 'before'
    ? 'The term has not started'
    : timeline.phase === 'after' ? 'The term is over' : `Week ${timeline.week} of ${timeline.weeks}`
  return (
    <div className={cn(OUTLINE_CARD, 'flex flex-col gap-3 p-4')} data-testid="team-timeline">
      <SectionLabel>Term</SectionLabel>
      <div className="relative h-7" role="img" aria-label={`${caption}. ${timeline.points.filter(p => p.passed).length} of ${timeline.points.length} milestones passed.`}>
        <span className="absolute inset-x-0 top-3 h-1 rounded-full bg-border" />
        <span className="absolute left-0 top-3 h-1 rounded-full bg-foreground" style={{ width: `${timeline.todayPct}%` }} />
        {timeline.points.map(p => (
          <span
            key={p.milestone.id}
            className={cn('absolute top-2 h-3 w-3 -translate-x-1/2 rounded-full border-2 border-foreground', p.passed ? 'bg-foreground' : 'bg-ground')}
            style={{ left: `${p.pct}%` }}
          />
        ))}
        <span className="absolute top-0 h-7 w-0.5 -translate-x-1/2 bg-foreground" style={{ left: `${timeline.todayPct}%` }} data-testid="team-today" />
      </div>
      <p className="text-[13px]"><b>{caption}</b></p>
      {upcoming.length > 0 && (
        <ul className="flex flex-col" aria-label="Coming up">
          {upcoming.map((m, i) => (
            <li key={m.id} className={cn('flex gap-3 border-t border-border py-2 text-sm', i === 0 && 'font-bold')}>
              <span className="w-28 shrink-0">{milestoneDate(m)}</span>
              <span className="min-w-0 flex-1">{m.title}{m.tentative ? ' (tentative)' : ''}</span>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}

/** A project as a card on the cohort page: the viewer's own large and outlined in ink, another team's small. */
export function ProjectCardLink({
  to, title, partner, line, progress, own, tag, testId, concepts = [],
}: {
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
  const fig = projectFigure(concepts, useTeamFigures(), title)
  const src = fig ? figureUrl(fig.concept) : null
  return (
    <Link
      to={to}
      data-testid={testId}
      className={cn(
        'flex items-center gap-3 rounded-[22px] bg-ground text-left transition-colors',
        own ? 'border-2 border-foreground p-5' : 'border border-border p-4 hover:border-foreground',
        FOCUS,
      )}
    >
      {src && (
        <span className={cn('grid shrink-0 place-items-center rounded-[14px] border border-border bg-ground p-1.5', own ? 'h-16 w-16' : 'h-12 w-12')}>
          <VaultPicture src={src} alt="" className="h-full w-full" />
        </span>
      )}
      <span className="flex min-w-0 flex-1 flex-col gap-2">
        <span className="text-[13px]">{partner}</span>
        <span className={cn('font-bold leading-tight', own ? 'text-xl' : 'text-base')}>{title}</span>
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
