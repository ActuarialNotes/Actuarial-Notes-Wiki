// The pieces the team-project screens share (docs/team-projects.md): the
// term's timeline, a progress bar, a section's label, a project as a card,
// and a task's concept chips. Drawn in Ink like the rest of Apply: outlines on
// the ground, one filled shape for what is chosen or done.

import { useMemo, useState, type ReactNode } from 'react'
import { Link } from 'react-router-dom'
import { Chevron, CARD_LINK_FOCUS as FOCUS } from '@/components/apply/ApplyParts'
import { LevelSquare } from '@/components/LevelSquare'
import { OUTLINE_CARD } from '@/components/ui/OutlineCard'
import { useConceptLevels } from '@/hooks/useConceptLevels'
import { openConceptOverlay } from '@/hooks/useConceptPopup'
import {
  daysBetween, localDay, milestoneDate, relativeDays, timelineClusters, timelineMonths,
  type Progress, type TeamMilestone, type TermTimeline,
} from '@/lib/teamProjects'
import { cn } from '@/lib/utils'
import type { TeamPhoto } from '@/lib/teamProjects'
import { projectFigure } from '@/lib/teamMedia'
import { ProjectPhoto, VaultPicture } from './TeamMedia'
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
 * The term as one line, a segment a week: the weeks gone filled, this week
 * half filled, today a mark across it. Over the line each milestone is a mark
 * placed by its date (filled once passed; milestones too close to tell apart
 * share one mark with their count), under it the term's first day, each
 * month and its last day. A mark and a row of the list under the card are the
 * same milestone: tapping either selects both, and the selected mark is
 * joined to the line by a stem. Before the term starts there is no today
 * mark: the headline says how far off it is.
 */
export function TermLine({ timeline, upcoming, headline, starts, ends }: {
  timeline: TermTimeline
  upcoming: TeamMilestone[]
  /** "Starts Jan 11 · in 27 days", "Week 6 of 16" (`termHeadline`). */
  headline: string
  starts: string
  ends: string
}) {
  const clusters = useMemo(() => timelineClusters(timeline.points), [timeline.points])
  const clusterOf = (id: string) => clusters.findIndex(c => c.points.some(i => timeline.points[i].milestone.id === id))
  const firstAhead = clusters.findIndex(c => !c.passed)
  const [picked, setPicked] = useState<number | null>(null)
  const selected = picked ?? (upcoming[0] ? clusterOf(upcoming[0].id) : firstAhead)
  const selectedIds = new Set((clusters[selected]?.points ?? []).map(i => timeline.points[i].milestone.id))
  const pastPicked = (clusters[selected]?.points ?? [])
    .map(i => timeline.points[i])
    .filter(p => !upcoming.some(m => m.id === p.milestone.id))
  const today = localDay(Date.now())

  const span = Math.max(1, daysBetween(timeline.start, timeline.end) + 1)
  const weekDays = Array.from({ length: timeline.weeks }, (_, i) => Math.max(1, Math.min(7, span - 7 * i)))
  const months = timelineMonths(timeline).filter(m => m.pct > 14 && m.pct < 84)
  const passedCount = timeline.points.filter(p => p.passed).length

  return (
    <div className={cn(OUTLINE_CARD, 'flex flex-col gap-3 p-5')} data-testid="team-timeline">
      <div className="flex items-baseline justify-between gap-3">
        <SectionLabel>Term</SectionLabel>
        <span className="text-[13px] tabular-nums">
          {timeline.phase === 'during' ? `${passedCount} of ${timeline.points.length} milestones` : `${timeline.weeks} weeks`}
        </span>
      </div>
      <p className="text-xl font-bold leading-tight" data-testid="team-term-headline">{headline}</p>

      <div className="relative mt-2 h-12" aria-label={`${headline}. ${passedCount} of ${timeline.points.length} milestones passed.`} role="group">
        {/* The weeks */}
        <div className="absolute inset-x-0 top-8 flex h-2 gap-[3px]" aria-hidden="true">
          {weekDays.map((days, i) => {
            const n = i + 1
            const tone = timeline.phase === 'after' || (timeline.phase === 'during' && n < timeline.week)
              ? 'bg-foreground'
              : timeline.phase === 'during' && n === timeline.week ? 'bg-foreground/45' : 'bg-border'
            return <span key={i} className={cn('h-2 rounded-[2px]', tone)} style={{ flexGrow: days, flexBasis: 0 }} />
          })}
        </div>
        {/* The selected milestone's stem */}
        {clusters[selected] && (
          <span
            className="absolute top-4 h-4 w-0.5 -translate-x-1/2 bg-foreground"
            style={{ left: `${clusters[selected].pct}%` }}
            aria-hidden="true"
          />
        )}
        {/* The milestones */}
        {clusters.map((c, ci) => {
          const first = timeline.points[c.points[0]].milestone
          const many = c.points.length > 1
          const on = ci === selected
          const label = c.points.map(i => {
            const m = timeline.points[i].milestone
            return `${milestoneDate(m)}: ${m.title}`
          }).join('; ')
          return (
            <button
              key={first.id}
              type="button"
              onClick={() => setPicked(ci)}
              aria-pressed={on}
              aria-label={label}
              title={label}
              data-pick-slide="none"
              className={cn(
                'absolute top-0 grid -translate-x-1/2 place-items-center rounded-full border-2 border-foreground text-[11px] font-bold leading-none tabular-nums',
                many ? 'h-5 min-w-5 px-1' : on ? 'h-5 w-5' : 'h-4 w-4 mt-0.5',
                c.passed || on ? 'bg-foreground text-background' : 'bg-ground text-foreground',
                on && 'ring-2 ring-foreground ring-offset-2 ring-offset-ground',
                FOCUS,
              )}
              style={{ left: `${c.pct}%` }}
            >
              {many ? c.points.length : null}
            </button>
          )
        })}
        {/* Today */}
        {timeline.phase === 'during' && (
          <span
            className="absolute top-6 h-6 w-[3px] -translate-x-1/2 rounded-full bg-foreground ring-2 ring-ground"
            style={{ left: `${timeline.todayPct}%` }}
            data-testid="team-today"
            aria-hidden="true"
          />
        )}
      </div>

      <div className="relative h-4 text-[13px]" aria-hidden="true">
        <span className="absolute left-0">{starts}</span>
        {months.map(m => (
          <span key={m.label} className="absolute -translate-x-1/2 text-muted-foreground" style={{ left: `${m.pct}%` }}>{m.label}</span>
        ))}
        <span className="absolute right-0">{ends}</span>
      </div>

      {(pastPicked.length > 0 || upcoming.length > 0) && (
        <ul className="mt-1 flex flex-col" aria-label="Milestones">
          {pastPicked.map(p => (
            <li key={p.milestone.id} className="flex gap-3 border-t border-border py-2.5 text-sm font-bold">
              <span className="w-28 shrink-0">{milestoneDate(p.milestone)}</span>
              <span className="min-w-0 flex-1">{p.milestone.title}</span>
              <span className="shrink-0 text-[13px] font-normal">{relativeDays(daysBetween(today, p.milestone.date))}</span>
            </li>
          ))}
          {upcoming.map(m => {
            const on = selectedIds.has(m.id)
            return (
              <li key={m.id} className="border-t border-border">
                <button
                  type="button"
                  onClick={() => setPicked(clusterOf(m.id))}
                  aria-pressed={on}
                  data-pick-slide="none"
                  className={cn('flex w-full gap-3 py-2.5 text-left text-sm', on && 'font-bold', FOCUS)}
                >
                  <span className="w-28 shrink-0">{milestoneDate(m)}</span>
                  <span className="min-w-0 flex-1">{m.title}{m.tentative ? ' (tentative)' : ''}</span>
                  <span className={cn('shrink-0 text-[13px]', on ? 'font-semibold' : 'font-normal text-muted-foreground')}>
                    {relativeDays(daysBetween(today, m.date))}
                  </span>
                </button>
              </li>
            )
          })}
        </ul>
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
 * A project as a card on the cohort page. The viewer's own is the page's lead:
 * its picture across the top, outlined in ink. Another team's is a row with
 * its picture small at its head.
 */
export function ProjectCardLink({
  to, title, partner, line, progress, own, tag, testId, concepts = [], photo,
}: {
  /** The brief's photograph, which wins over a concept's figure. */
  photo?: TeamPhoto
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
  const shownPhoto = photo && !photoFailed ? photo : undefined
  if (own) {
    return (
      <Link
        to={to}
        data-testid={testId}
        className={cn('flex flex-col overflow-hidden rounded-[22px] border-2 border-foreground bg-ground text-left', FOCUS)}
      >
        {shownPhoto ? (
          <ProjectPhoto photo={shownPhoto} onFail={() => setPhotoFailed(true)} className="h-48 border-b border-border sm:h-56" />
        ) : picture && (
          <span className="relative grid h-44 place-items-center border-b border-border bg-ground px-6 py-4">
            <VaultPicture src={picture.src} alt="" className="h-full w-full" />
          </span>
        )}
        <span className="flex items-center gap-3 p-5">
          <span className="flex min-w-0 flex-1 flex-col gap-2">
            <span className="flex items-center gap-2 text-[13px]">
              {tag && <span className="shrink-0 rounded-full bg-foreground px-2 py-0.5 text-xs font-semibold text-background">{tag}</span>}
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
      {shownPhoto ? (
        <ProjectPhoto photo={shownPhoto} credit={false} onFail={() => setPhotoFailed(true)} className="h-14 w-14 shrink-0 rounded-[14px] border border-border" />
      ) : picture && (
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
