// A team project's views (docs/team-projects.md): Brief (where the project
// stands, then the partner's brief as folded cards in PCPA's order, the
// deliverables and milestones among them), Tasks, Data and Team. Each is read
// from the brief and the team's state through lib/teamProjects.ts; none accepts
// a file, and shared data is a name and a status, never a link. A public source
// with a vault page opens it in the reader. With an `editor` (a viewer who may
// change the project), a task, a milestone, a deliverable, a shared source and
// this week's update each open their popup (a task's is here, the rest in
// TeamEdits.tsx); without one the view is read only.

import { useEffect, useId, useLayoutEffect, useRef, useState, type ReactNode } from 'react'
import { BookOpenText, Building2, Mail, Phone, ChevronDown, ChevronsDownUp, ChevronsUpDown, Crosshair, Database, ExternalLink, FileText, Flag, Globe, Handshake, HelpCircle, Landmark, Send, ShieldAlert, type LucideIcon } from 'lucide-react'
import { CheckMark } from '@/components/CheckMark'
import { Button } from '@/components/ui/button'
import { buttonVariants } from '@/components/ui/buttonVariants'
import { Notice } from '@/components/ui/Notice'
import { ContactEditSheet, PersonSheet, type Person } from './TeamContact'
import { Chevron, CARD_LINK_FOCUS as FOCUS } from '@/components/apply/ApplyParts'
import { OUTLINE_CARD, OUTLINE_ROW_RULE, OUTLINE_TILE } from '@/components/ui/OutlineCard'
import {
  DATA_TIER_LABEL, DELIVERABLE_STATUS_LABEL, DELIVERABLE_TONE, TASK_STATUSES, TASK_STATUS_LABEL,
  blockedLine, canEditUpdate, draftUpdate, dataSourceTone, deliverablesTally, dueLine, projectProgress, taskBlockers, taskDueState, milestonePill, dataRequest, dataSourceStatus, deliverableState, memberRole, milestoneDate, milestoneState, nextMilestone,
  askParts, briefGroups, briefLead, briefSections, initials, nextTaskStatus, objectivePips, overviewRows, taskMatchesFilter, taskName, upNextTask, relativeDays, taskAssignees, taskStatus, thisWeeksUpdate, updatesNewestFirst, hasContact, mailtoHref, teamEmails,
  type BriefGroup, type BriefPart as BriefPartData, type BriefSectionId, type BriefSectionSpec, type DataTier, type StatusTone, type TaskStatus, type TeamDataSource, type TeamDeliverable, type TeamMembership, type TeamMilestone,
  type TaskFilter, type TeamProject, type TeamSection, type TeamState, type TeamTask, type TeamView,
} from '@/lib/teamProjects'
import { cn } from '@/lib/utils'
import { openConceptOverlay, openPagesOverlay } from '@/hooks/useConceptPopup'
import { pathToEntryRef } from '@/lib/wikiRoutes'
import { activeSectionIndex } from '@/lib/scrollSpy'
import { DataRequestSheet, DeliverableSheet, MilestoneSheet, UpdateSheet } from './TeamEdits'
import { Popup, PopupTitle } from '@/components/ui/Popup'
import { inkChip } from '@/components/ui/ink'
import { ConceptChips, SectionLabel } from './TeamParts'
import { deliverableIcon, projectFigure, type TeamIcon } from '@/lib/teamMedia'
import { IconTile, PersonDisc, ProjectPhotoReel, VaultPicture } from './TeamMedia'
import { coverUrl, figureUrl, sourcePage, useTeamFigures } from './teamPictures'
import { teamWrites } from '@/hooks/useTeamProjects'
import { Fold } from '@/components/ui/Fold'

/**
 * Who is changing the project, for a viewer who may (`canEditProject`): their
 * account, their name on an update, the project's team, and whether they are
 * one of its mentors or the cohort's lead mentor. The database checks each of
 * these again on every write.
 */
export interface TeamEditor {
  userId: string
  author: string
  team: TeamMembership[]
  mentor: boolean
  admin: boolean
}

const ROW_BUTTON = cn('w-full text-left hover:border-foreground', FOCUS)

const PAGE = 'mx-auto flex w-full max-w-2xl flex-col gap-5 px-4 pb-16 pt-5 sm:px-6'

/** A rule that holds for the whole view, as a fixed note in ink. */
function RuleNote({ title, children, testId }: { title: string; children: ReactNode; testId?: string }) {
  return (
    <div className="rounded-[16px] border-[1.5px] border-foreground px-4 py-3 text-[15px] leading-snug" data-testid={testId}>
      <b>{title}</b> {children}
    </div>
  )
}

/** A section's heading with its count at the end, e.g. TASKS … 1 of 3 done. */
function CountedLabel({ label, count }: { label: string; count?: string }) {
  return (
    <span className="flex items-baseline justify-between gap-3 px-1">
      <SectionLabel>{label}</SectionLabel>
      {count && <span className="text-[13px] font-semibold tabular-nums">{count}</span>}
    </span>
  )
}

/** Each tone's ink: the text, and a pill's outline and soft fill (`StatusTone`). */
const TONE_TEXT: Record<StatusTone, string> = {
  todo: 'text-foreground',
  active: 'text-status-active',
  review: 'text-status-review',
  done: 'text-status-done',
  late: 'text-status-late',
}
const TONE_PILL: Record<StatusTone, string> = {
  todo: 'border-foreground',
  active: 'border-status-active bg-status-active/10 text-status-active',
  review: 'border-status-review bg-status-review/10 text-status-review',
  done: 'border-status-done bg-status-done text-ground',
  late: 'border-status-late bg-status-late/10 text-status-late',
}

function StatusDot({ status, blocked }: { status: TaskStatus; blocked?: boolean }) {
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

// ── Brief ────────────────────────────────────────────────────────────────

/** A task the Brief's card asked the Tasks view to open, once it shows. */
let pendingTask: string | null = null

/** Open sections per project, for the session: switching views keeps the brief as it was. */
const openByProject = new Map<string, Set<BriefSectionId>>()

/** The nearest ancestor that scrolls: the project page's view pane. */
function scrollParent(el: HTMLElement | null): HTMLElement | null {
  for (let node = el?.parentElement ?? null; node; node = node.parentElement) {
    const { overflowY } = getComputedStyle(node)
    if (overflowY === 'auto' || overflowY === 'scroll') return node
  }
  return null
}

/**
 * The Brief, laid out as PCPA's project materials are (`components/project/BriefView.tsx`):
 * an outline of chips held at the top, the project's picture and the question
 * it asks (`BriefLead`), where the
 * project stands in two lines, then every other part of the
 * brief as a folded card that names it and says in a line what is inside. An
 * outline of chips stays at the top while the brief scrolls, marks the part
 * being read and opens the one chosen. Every card starts folded. The tasks
 * are a view of their own (`TasksView`).
 */
export function BriefView({
  project, state, milestones, now, onOpen, editor, names, own, section,
}: {
  project: TeamProject
  state: TeamState
  milestones: TeamMilestone[]
  now: number
  onOpen: (view: TeamView | TeamSection) => void
  editor: TeamEditor | null
  names: Map<string, string>
  own: boolean
  /** A part a link asked to open on (`?view=deliverables`). */
  section?: TeamSection | null
}) {
  const next = nextMilestone(milestones, now)
  // The card's first row names the task up next; tapped, it opens in Tasks.
  const upNext = upNextTask(project, state, milestones)
  const upNextDue = upNext ? dueLine(taskDueState(upNext, taskStatus(state, project.id, upNext.id), milestones, now)) : null
  const rows = overviewRows(project, state)
  const sections = briefSections(project, state, milestones)
  const [openMilestone, setOpenMilestone] = useState<TeamMilestone | null>(null)
  const [open, setOpen] = useState<Set<BriefSectionId>>(() => new Set(openByProject.get(project.id) ?? []))
  const [active, setActive] = useState<BriefSectionId | null>(sections[0]?.id ?? null)
  const rootRef = useRef<HTMLDivElement>(null)
  const chipsRef = useRef<HTMLElement>(null)
  const sectionEls = useRef(new Map<BriefSectionId, HTMLElement>())
  const pendingScroll = useRef<BriefSectionId | null>(null)
  const holdUntil = useRef(0)

  useEffect(() => { openByProject.set(project.id, open) }, [project.id, open])

  // Follow the scroll: the outline marks the section being read.
  useEffect(() => {
    const scroller = scrollParent(rootRef.current)
    if (!scroller) return
    let frame = 0
    const measure = () => {
      frame = 0
      if (Date.now() < holdUntil.current) return
      const top = scroller.getBoundingClientRect().top
      const ids = sections.map(x => x.id)
      const tops = ids.map(id => (sectionEls.current.get(id)?.getBoundingClientRect().top ?? Infinity) - top)
      const index = activeSectionIndex({ tops, anchor: Math.min(140, scroller.clientHeight * 0.25), scrollTop: scroller.scrollTop, clientHeight: scroller.clientHeight, scrollHeight: scroller.scrollHeight })
      if (index >= 0) setActive(ids[index])
    }
    const onScroll = () => { if (!frame) frame = requestAnimationFrame(measure) }
    scroller.addEventListener('scroll', onScroll, { passive: true })
    return () => {
      scroller.removeEventListener('scroll', onScroll)
      if (frame) cancelAnimationFrame(frame)
    }
    // The sections are fixed for a project.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [project.id])

  // Bring what was chosen into view once it has opened.
  useLayoutEffect(() => {
    const target = pendingScroll.current
    if (!target) return
    pendingScroll.current = null
    const reduce = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches
    sectionEls.current.get(target)?.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' })
  }, [open, active])

  // Keep the current chip in view.
  useEffect(() => {
    const row = chipsRef.current
    const chip = row?.querySelector<HTMLElement>(`[data-chip="${active}"]`)
    if (!row || !chip) return
    row.scrollTo?.({ left: chip.offsetLeft - row.clientWidth / 2 + chip.clientWidth / 2, behavior: 'smooth' })
  }, [active])

  const goTo = (id: BriefSectionId) => {
    holdUntil.current = Date.now() + 700
    pendingScroll.current = id
    setActive(id)
    setOpen(prev => (prev.has(id) ? new Set(prev) : new Set(prev).add(id)))
  }

  // A link to a part opens the brief on it.
  useEffect(() => {
    if (section && sections.some(x => x.id === section)) goTo(section)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [section])

  const toggle = (id: BriefSectionId) => {
    setOpen(prev => {
      const nextSet = new Set(prev)
      if (nextSet.has(id)) nextSet.delete(id)
      else nextSet.add(id)
      return nextSet
    })
    setActive(id)
  }
  const showTask = (taskId: string) => {
    pendingTask = taskId
    onOpen('tasks')
  }
  const allOpen = sections.length > 0 && sections.every(x => open.has(x.id))
  const toggleAll = () => setOpen(allOpen ? new Set() : new Set(sections.map(x => x.id)))
  const setRef = (id: BriefSectionId) => (el: HTMLElement | null) => {
    if (el) sectionEls.current.set(id, el)
    else sectionEls.current.delete(id)
  }
  const groups = briefGroups(project.brief)
  const parts = (id: BriefGroup['id']) => groups.find(g => g.id === id)?.parts ?? []

  const body = (id: BriefSectionId): ReactNode => {
    switch (id) {
      case 'problem':
        return (
          <>
            {askParts(project.brief).map(part => <BriefPart key={part.title} part={part} />)}
            <PhotoCredits project={project} />
          </>
        )
      case 'background':
        return parts('background').map(part => <BriefPart key={part.title} part={part} />)
      case 'scope':
        return parts('boundaries').map(part => <BriefPart key={part.title} part={part} />)
      case 'data':
        return <DataSummary project={project} state={state} onOpen={() => onOpen('data')} />
      case 'deliverables':
        return (
          <>
            <DeliverablesSection project={project} state={state} own={own} editor={editor} />
            <MilestonesList project={project} state={state} milestones={milestones} now={now} onEdit={editor ? setOpenMilestone : undefined} />
          </>
        )
      case 'risks':
        return (
          <>
            {parts('risks').map(part => <BriefPart key={part.title} part={part} />)}
            <AgreementLink project={project} />
          </>
        )
    }
  }

  return (
    <>
    <div ref={rootRef} className={PAGE} data-testid="team-brief-view">
      {sections.length > 1 && (
        <nav
          ref={chipsRef}
          aria-label="Brief outline"
          className="sticky top-0 z-10 -mx-4 -mb-2 -mt-5 flex gap-2 overflow-x-auto bg-ground px-4 pb-2 pt-3 [scrollbar-width:none] sm:-mx-6 sm:px-6"
          data-testid="team-brief-outline"
        >
          {sections.map(x => (
            <button
              key={x.id}
              type="button"
              data-chip={x.id}
              onClick={() => goTo(x.id)}
              aria-current={x.id === active ? 'location' : undefined}
              className={cn(
                'inline-flex h-9 shrink-0 items-center rounded-full border-[1.5px] border-foreground px-3.5 text-sm font-bold transition-colors',
                x.id === active ? 'bg-foreground text-ground' : 'hover:bg-foreground/10',
                FOCUS,
              )}
              data-testid={`team-brief-chip-${x.id}`}
            >
              {x.title}
            </button>
          ))}
          <button
            type="button"
            onClick={toggleAll}
            aria-label={allOpen ? 'Collapse all sections' : 'Expand all sections'}
            className={cn('ml-auto flex h-9 w-9 shrink-0 items-center justify-center rounded-full', FOCUS)}
          >
            {allOpen ? <ChevronsDownUp className="h-4 w-4" aria-hidden /> : <ChevronsUpDown className="h-4 w-4" aria-hidden />}
          </button>
        </nav>
      )}

      <BriefLead project={project} />
      {(upNext || next || rows.length > 0) && (
        <div className={cn(OUTLINE_CARD, 'px-4')} data-testid="team-standing">
          {upNext ? (
            <button
              type="button"
              onClick={() => showTask(upNext.id)}
              className={cn(OUTLINE_ROW_RULE, 'flex min-h-14 w-full items-center gap-3 py-2.5 text-left', FOCUS)}
              aria-label={`Up next: ${taskName(upNext)}${upNextDue ? `. ${upNextDue}` : ''}. Open it in Tasks`}
              data-testid="team-next-action"
            >
              <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-foreground text-background" aria-hidden>
                <Flag className="h-4 w-4" strokeWidth={2} />
              </span>
              <span className="flex min-w-0 flex-1 flex-col">
                <span className="truncate text-[15px] font-bold leading-snug">{taskName(upNext)}</span>
                <span className="truncate text-[13px]">{upNextDue ?? 'Up next'}</span>
              </span>
              <Chevron />
            </button>
          ) : next && (
            <button
              type="button"
              onClick={() => goTo('deliverables')}
              className={cn(OUTLINE_ROW_RULE, 'flex min-h-14 w-full items-center gap-3 py-2.5 text-left', FOCUS)}
              aria-label={`Next milestone: ${next.milestone.title}, ${milestoneDate(next.milestone)}. Show every milestone`}
              data-testid="team-next-milestone"
            >
              <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-foreground text-background" aria-hidden>
                <Flag className="h-4 w-4" strokeWidth={2} />
              </span>
              <span className="flex min-w-0 flex-1 flex-col">
                <span className="truncate text-[15px] font-bold leading-snug">{next.milestone.title}</span>
                <span className="text-[13px]">{milestoneDate(next.milestone)} · {relativeDays(next.days)}</span>
              </span>
              <Chevron />
            </button>
          )}
          {rows.map(row => (
            <button
              key={row.title}
              type="button"
              onClick={() => onOpen(row.view)}
              className={cn(OUTLINE_ROW_RULE, 'flex min-h-14 w-full items-center gap-3 py-2.5 text-left', FOCUS)}
              data-testid={`team-row-${row.title.toLowerCase()}`}
            >
              <IconTile icon={OVERVIEW_ICON[row.title] ?? 'objective'} size="sm" />
              <span className="flex min-w-0 flex-1 flex-col">
                <span className="flex items-baseline justify-between gap-3">
                  <span className="text-[15px] font-bold">{row.title}</span>
                  <span className="text-[13px] font-semibold tabular-nums">{row.value}</span>
                </span>
                <span className="truncate text-[13px]">{row.body}</span>
              </span>
              <Chevron />
            </button>
          ))}
        </div>
      )}

      <div className="flex flex-col gap-3">
        {sections.map(x => (
          <BriefFold key={x.id} spec={x} open={open.has(x.id)} onToggle={() => toggle(x.id)} sectionRef={setRef(x.id)}>
            {body(x.id)}
          </BriefFold>
        ))}
      </div>

      {openMilestone && editor && (
        <MilestoneSheet
          projectId={project.id}
          milestone={openMilestone}
          record={milestoneState(state, project.id, openMilestone.id)}
          canEdit
          admin={editor.admin}
          names={names}
          userId={editor.userId}
          onClose={() => setOpenMilestone(null)}
        />
      )}
    </div>
    </>
  )
}

const SECTION_ICON: Record<BriefSectionId, LucideIcon> = {
  problem: FileText,
  background: BookOpenText,
  scope: Crosshair,
  data: Database,
  deliverables: Send,
  risks: ShieldAlert,
}

/** One part of the brief as PCPA draws it: a card naming it and saying in a line what is inside, opened in place. */
function BriefFold({ spec, open, onToggle, sectionRef, children }: {
  spec: BriefSectionSpec
  open: boolean
  onToggle: () => void
  sectionRef: (el: HTMLElement | null) => void
  children: ReactNode
}) {
  const Icon = SECTION_ICON[spec.id]
  const bodyId = `team-brief-${spec.id}-body`
  return (
    <section ref={sectionRef} className="scroll-mt-14" data-section={spec.id} data-testid={`team-brief-${spec.id}`} data-open={open || undefined}>
      <div className={cn(OUTLINE_TILE, 'overflow-hidden')}>
        <h2>
          <button
            type="button"
            onClick={onToggle}
            aria-expanded={open}
            aria-controls={bodyId}
            className="flex min-h-14 w-full items-center gap-3.5 px-4 py-3.5 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-ring"
          >
            <Icon className="h-[22px] w-[22px] shrink-0" strokeWidth={2} aria-hidden />
            <span className="min-w-0 flex-1">
              <span className="block text-[17px] font-semibold">{spec.title}</span>
              {spec.summary && <Fold as="span" open={!open}><span className="mt-0.5 block truncate text-sm font-normal">{spec.summary}</span></Fold>}
            </span>
            <ChevronDown className={cn('h-4 w-4 shrink-0 transition-transform duration-200', open && 'rotate-180')} strokeWidth={2.5} aria-hidden />
          </button>
        </h2>
        <Fold open={open}>
          <div id={bodyId} className="flex flex-col gap-4 border-t border-border p-4 text-[15px] leading-relaxed sm:p-5">
            {children}
          </div>
        </Fold>
      </div>
    </section>
  )
}

/** One part of the partner's brief, under its own small heading. */
function BriefPart({ part }: { part: BriefPartData }) {
  return (
    <div className="flex flex-col gap-1.5">
      <h3 className="text-[13px] font-bold uppercase tracking-[0.04em]">{part.title}</h3>
      <BriefPartBody part={part} />
    </div>
  )
}

/** The data sets, as a list of names with where each stands, and the way to the Data view. */
function DataSummary({ project, state, onOpen }: { project: TeamProject; state: TeamState; onOpen: () => void }) {
  return (
    <>
      <ul className="flex flex-col">
        {project.brief.dataSources.map(source => {
          const asked = source.tier === 'shared-agreement' || source.tier === 'city'
          return (
            <li key={source.id} className={cn(OUTLINE_ROW_RULE, 'flex min-h-11 items-center gap-3 py-2')}>
              <span className="min-w-0 flex-1">{source.name}</span>
              <span className="shrink-0 text-[13px] font-semibold">{asked ? dataSourceStatus(source, dataRequest(state, project.id, source.id)) : DATA_TIER_LABEL[source.tier]}</span>
            </li>
          )
        })}
      </ul>
      <Button variant="edge" size="sm" className="self-start" onClick={onOpen} data-testid="team-brief-open-data">Open Data</Button>
    </>
  )
}

/** Every milestone of the term, each with where it stands. */
function MilestonesList({ project, state, milestones, now, onEdit }: {
  project: TeamProject
  state: TeamState
  milestones: TeamMilestone[]
  now: number
  onEdit?: (m: TeamMilestone) => void
}) {
  if (milestones.length === 0) return null
  return (
    <section className="flex flex-col gap-2.5" data-testid="team-milestones">
      <CountedLabel label="Milestones" />
      <ul className={cn(OUTLINE_CARD, 'px-4')}>
        {milestones.map(m => {
          const status = milestoneState(state, project.id, m.id)?.status ?? 'upcoming'
          const pill = milestonePill(m, status, now)
          const inner = (
            <>
              <span className="w-24 shrink-0 text-[13px]">{milestoneDate(m)}</span>
              <span className="min-w-0 flex-1 text-[15px]">{m.title}{m.tentative ? ' (tentative)' : ''}</span>
              <StatusPill tone={pill.tone}>{pill.label}</StatusPill>
            </>
          )
          return (
            <li key={m.id} className={OUTLINE_ROW_RULE} data-testid="team-milestone" data-status={status}>
              {onEdit ? (
                <button type="button" onClick={() => onEdit(m)} className={cn('flex min-h-12 w-full items-center gap-3 py-2.5 text-left', FOCUS)}>{inner}</button>
              ) : <span className="flex min-h-12 items-center gap-3 py-2.5">{inner}</span>}
            </li>
          )
        })}
      </ul>
    </section>
  )
}

function AgreementLink({ project }: { project: TeamProject }) {
  const b = project.brief
  if (!b.agreementUrl) return null
  return (
    <a
      href={b.agreementUrl}
      target="_blank"
      rel="noreferrer"
      className={cn('inline-flex h-11 items-center gap-2 self-start rounded-full border-[1.5px] border-foreground px-4 text-[15px] font-semibold', FOCUS)}
      data-testid="team-agreement"
    >
      Open the agreement{b.agreementVersion ? ` (${b.agreementVersion})` : ''}
      <ExternalLink className="h-4 w-4" aria-hidden />
    </a>
  )
}

/** Each status row's icon, by its title (`overviewRows`). */
const OVERVIEW_ICON: Record<string, TeamIcon> = {
  Blockers: 'risk',
  Data: 'data',
  Handover: 'gap',
}

/** Every concept the tasks rely on, in the order of the work, once each. */
function conceptsInOrder(project: TeamProject): string[] {
  return [...new Set(project.brief.objectives.flatMap(o => o.tasks.flatMap(t => t.concepts)))]
}

/**
 * What the Brief opens on: the project's picture and the question it asks,
 * above every fold. The picture is the project's photographs, the ones its
 * card shows (`ProjectPhotoReel`), else (or when none can be loaded) the figure of the concept
 * the work starts from, which opens that concept.
 */
function BriefLead({ project }: { project: TeamProject }) {
  const figures = useTeamFigures()
  const concepts = conceptsInOrder(project)
  const fig = projectFigure(concepts, figures, project.title)
  const photos = project.brief.photos
  const [photoFailed, setPhotoFailed] = useState(false)
  const lead = briefLead(project.brief)
  const showPhoto = photos.length > 0 && !photoFailed
  if (!lead && !showPhoto && !fig) return null
  return (
    <section className={cn(OUTLINE_CARD, 'flex flex-col overflow-hidden')} data-testid="team-hero">
      {showPhoto ? (
        <ProjectPhotoReel photos={photos} className="h-44 border-b border-border sm:h-60" onFail={() => setPhotoFailed(true)} />
      ) : fig && (
        <button
          type="button"
          onClick={() => openConceptOverlay(concepts, concepts.indexOf(fig.concept))}
          className={cn('flex items-center justify-center border-b border-border bg-ground p-4', FOCUS)}
          aria-label={`Read ${fig.concept}`}
        >
          <VaultPicture src={figureUrl(fig.concept) ?? ''} alt={fig.concept} className="h-36 w-full sm:h-44" />
        </button>
      )}
      {lead && (
        <div className="flex flex-col gap-2 px-4 py-4 sm:px-5">
          <SectionLabel>{lead.label}</SectionLabel>
          {lead.lines.map(line => <p key={line} className="text-[19px] font-semibold leading-snug sm:text-[21px]">{line}</p>)}
        </div>
      )}
    </section>
  )
}

/** Every photo the project shows, credited: each links to the page its licence was read from. */
function PhotoCredits({ project }: { project: TeamProject }) {
  const photos = project.brief.photos
  if (photos.length === 0) return null
  return (
    <p className="flex flex-col gap-0.5 text-[12px]" data-testid="team-photo-credits">
      {photos.map(p => (
        <span key={p.url}>
          {p.source
            ? <a href={p.source} target="_blank" rel="noreferrer" className={cn('underline underline-offset-2', FOCUS)}>{p.credit}</a>
            : p.credit}
          {photos.length > 1 && ` (${p.alt || 'photo'})`}, cropped
        </span>
      ))}
    </p>
  )
}

function StatusPill({ children, tone }: { children: ReactNode; tone: StatusTone }) {
  return (
    <span className={cn('shrink-0 rounded-full border-[1.5px] px-2.5 py-0.5 text-xs font-bold', TONE_PILL[tone])} data-tone={tone}>
      {children}
    </span>
  )
}

// ── Tasks ───────────────────────────────────────────────────────────────────

const TASK_FILTER_LABEL: Record<TaskFilter, string> = { all: 'All', mine: 'Mine', open: 'No one on it' }

/**
 * The Tasks view: every objective's tasks as one open list, with nothing
 * suggested. A task's ring changes its status, the task opens its popup, and
 * three filters narrow the list: all, the viewer's own, the ones no one is on.
 */
export function TasksView({ project, state, milestones, now, editor, names }: {
  project: TeamProject
  state: TeamState
  milestones: TeamMilestone[]
  now: number
  editor: TeamEditor | null
  names: Map<string, string>
}) {
  const [filter, setFilter] = useState<TaskFilter>('all')
  // Arriving from the Brief's card: the task it named opens.
  const [openTask, setOpenTask] = useState<string | null>(() => pendingTask)
  useEffect(() => { pendingTask = null }, [])
  const onTeam = !!editor && editor.team.some(m => m.userId === editor.userId)
  const filters: TaskFilter[] = onTeam ? ['all', 'mine', 'open'] : ['all', 'open']
  const total = projectProgress(project, state)
  const objectives = project.brief.objectives
    .map(objective => ({ objective, tasks: objective.tasks.filter(t => taskMatchesFilter(state, project.id, t.id, filter, editor?.userId ?? null)) }))
    .filter(o => o.tasks.length > 0)
  const opened = openTask ? project.brief.objectives.flatMap(o => o.tasks).find(t => t.id === openTask) : undefined

  if (project.brief.objectives.length === 0) {
    return <div className={PAGE} data-testid="team-tasks-view"><p className="text-[15px]">This brief lists no tasks yet.</p></div>
  }
  return (
    <div className={PAGE} data-testid="team-tasks-view">
      <div className="flex items-center justify-between gap-3">
        <div role="radiogroup" aria-label="Show" className="flex flex-wrap gap-1.5" data-testid="team-task-filters">
          {filters.map(f => (
            <button key={f} type="button" role="radio" aria-checked={filter === f} onClick={() => setFilter(f)} className={inkChip(filter === f)}>
              {TASK_FILTER_LABEL[f]}
            </button>
          ))}
        </div>
        {total.total > 0 && <span className="shrink-0 text-[13px] font-semibold tabular-nums" data-testid="team-tasks-count">{total.done} of {total.total} done</span>}
      </div>

      <div className="flex flex-col gap-7" data-testid="team-tasks">
        {objectives.length === 0 && (
          <p className="py-6 text-[15px]" data-testid="team-tasks-empty">
            {filter === 'mine' ? 'You\'re on no tasks yet. Open any task and add yourself.' : 'Every open task has someone on it.'}
          </p>
        )}
        {objectives.map(({ objective, tasks }) => {
          const pips = objectivePips(project, state, objective)
          const due = objective.dueAt ? milestones.find(m => m.id === objective.dueAt) : undefined
          return (
            <section key={objective.id} className="flex flex-col" data-testid="team-objective">
              <h3 className="flex items-baseline justify-between gap-3 border-b border-border pb-2">
                <span className="min-w-0 text-[15px] font-bold leading-snug">{objective.title}</span>
                <span className="shrink-0 text-[13px] tabular-nums text-muted-foreground" data-testid="team-objective-count">
                  {pips.filter(st => st === 'done').length} of {pips.length} done{due ? ` · due ${milestoneDate(due)}` : ''}
                </span>
              </h3>
              <ul className="flex flex-col">
                {tasks.map(task => {
                  const status = taskStatus(state, project.id, task.id)
                  return (
                    <TaskRow
                      key={task.id}
                      projectId={project.id}
                      task={task}
                      status={status}
                      due={taskDueState(task, status, milestones, now)}
                      blockers={taskBlockers(project, state, task)}
                      assignees={taskAssignees(state, project.id, task.id)}
                      names={names}
                      editor={editor}
                      onOpen={() => setOpenTask(task.id)}
                    />
                  )
                })}
              </ul>
            </section>
          )
        })}
      </div>

      {opened && (
        <TaskPopup
          project={project}
          task={opened}
          status={taskStatus(state, project.id, opened.id)}
          due={taskDueState(opened, taskStatus(state, project.id, opened.id), milestones, now)}
          blockers={taskBlockers(project, state, opened)}
          assignees={taskAssignees(state, project.id, opened.id)}
          names={names}
          editor={editor}
          onClose={() => setOpenTask(null)}
        />
      )}
    </div>
  )
}

/** What a task's row and popup say needs attention: blocked, due within a week, or late. */
function taskFlag(status: TaskStatus, due: ReturnType<typeof taskDueState>, blockers: string[]): { tone: StatusTone; text: string } | null {
  const live = status === 'not-started' || status === 'in-progress'
  if (live && blockers.length > 0) return { tone: 'review', text: blockedLine(blockers)! }
  if (due.state === 'late' || due.state === 'soon') return { tone: due.state === 'late' ? 'late' : 'todo', text: dueLine(due)! }
  return null
}

/**
 * One task as one roomy row: its ring (the status), its name and who is on
 * it. For the team the ring is a button that moves the task on a status; a
 * task no one is on takes whoever starts it. The rest of the row opens the
 * task's popup.
 */
function TaskRow({ projectId, task, status, due, blockers, assignees, names, editor, onOpen }: {
  projectId: string
  task: TeamTask
  status: TaskStatus
  due: ReturnType<typeof taskDueState>
  blockers: string[]
  assignees: string[]
  names: Map<string, string>
  editor: TeamEditor | null
  onOpen: () => void
}) {
  // The ring shows the new status while the database takes it.
  const [pending, setPending] = useState<TaskStatus | null>(null)
  const [refused, setRefused] = useState<string | null>(null)
  const shown = pending ?? status
  const who = assignees.map(id => names.get(id) ?? 'A member')
  const flag = taskFlag(shown, due, blockers)
  const blocked = flag?.tone === 'review'
  const move = async () => {
    if (!editor || pending) return
    const next = nextTaskStatus(status)
    const onTeam = editor.team.some(m => m.userId === editor.userId)
    const people = next === 'in-progress' && assignees.length === 0 && onTeam ? [editor.userId] : assignees
    setPending(next)
    setRefused(await teamWrites.saveTask(projectId, task.id, next, people))
    setPending(null)
  }
  return (
    <li className="flex items-center" data-testid="team-task" data-task={task.id} data-status={shown} data-blocked={blocked || undefined} data-due={due.state}>
      {editor ? (
        <button
          type="button"
          onClick={() => void move()}
          aria-label={`${taskName(task)}: ${TASK_STATUS_LABEL[shown]}. Change to ${TASK_STATUS_LABEL[nextTaskStatus(shown)]}`}
          className={cn('-ml-3 grid h-11 w-11 shrink-0 place-items-center rounded-full hover:bg-muted/60', FOCUS)}
          data-testid="team-task-ring"
        >
          <StatusDot status={shown} blocked={blocked} />
        </button>
      ) : (
        <span className="grid h-11 w-8 shrink-0 place-items-center justify-items-start"><StatusDot status={shown} blocked={blocked} /></span>
      )}
      <button
        type="button"
        onClick={onOpen}
        className={cn('flex min-h-[60px] min-w-0 flex-1 items-center gap-3 rounded-[12px] py-2 pl-1 pr-1 text-left hover:bg-muted/60', FOCUS)}
        data-testid="team-task-open"
      >
        <span className="flex min-w-0 flex-1 flex-col gap-0.5">
          <span className={cn('text-[16px] font-semibold leading-snug', (shown === 'dropped' || shown === 'done') && 'line-through', shown === 'done' && 'text-muted-foreground')}>
            {taskName(task)}
          </span>
          {refused ? <span className={cn('text-[13px] leading-snug', TONE_TEXT.late)} role="alert">{refused}</span>
            : flag ? <span className={cn('text-[13px] font-semibold leading-snug', TONE_TEXT[flag.tone])} data-testid="team-task-flag">{flag.text}</span>
            : task.kind !== 'core' && shown !== 'done' ? <span className="text-[13px] leading-snug text-muted-foreground">{task.kind === 'stretch' ? 'Stretch' : 'Cut first'}</span>
            : null}
        </span>
        {who.length > 0 && (
          <span className="flex shrink-0 pl-1.5" aria-label={`On it: ${who.join(', ')}`} title={who.join(', ')}>
            {who.slice(0, 3).map((name, k) => (
              <span key={k} aria-hidden="true" className="-ml-1.5 grid h-7 w-7 place-items-center rounded-full border-2 border-ground bg-foreground text-[11px] font-extrabold text-background">{initials(name)}</span>
            ))}
            {who.length > 3 && <span aria-hidden="true" className="-ml-1.5 grid h-7 w-7 place-items-center rounded-full border-2 border-ground bg-muted text-[11px] font-extrabold">+{who.length - 3}</span>}
          </span>
        )}
      </button>
    </li>
  )
}

/**
 * A task, opened: what it is, when it is due and what it waits on, its status
 * and who is on it, and the concepts it draws on. For the team, status and
 * people are saved as they are tapped; anyone on the team can be put on it.
 */
function TaskPopup({ project, task, status, due, blockers, assignees, names, editor, onClose }: {
  project: TeamProject
  task: TeamTask
  status: TaskStatus
  due: ReturnType<typeof taskDueState>
  blockers: string[]
  assignees: string[]
  names: Map<string, string>
  editor: TeamEditor | null
  onClose: () => void
}) {
  const titleId = useId()
  const [refused, setRefused] = useState<string | null>(null)
  const flag = taskFlag(status, due, blockers)
  const save = async (next: TaskStatus, people: string[]) => setRefused(await teamWrites.saveTask(project.id, task.id, next, people))
  const toggle = (id: string) => void save(status, assignees.includes(id) ? assignees.filter(x => x !== id) : [...assignees, id])
  const who = assignees.map(id => names.get(id) ?? 'A member')
  return (
    <Popup onClose={onClose} labelledBy={titleId}>
      <div className="flex flex-col gap-5" data-testid="team-task-sheet">
        <div className="flex flex-col gap-2">
          <PopupTitle id={titleId}>{task.title}</PopupTitle>
          {task.gate && <p className="text-[15px] leading-snug">{task.gate}</p>}
          {flag && <p className={cn('text-[14px] font-semibold leading-snug', TONE_TEXT[flag.tone])}>{flag.text}</p>}
          {due.milestone && !flag?.text.startsWith('Due') && <p className="text-[14px] leading-snug text-muted-foreground">Due {due.milestone.title}, {milestoneDate(due.milestone)}</p>}
        </div>
        {editor ? (
          <>
            <div className="flex flex-col gap-2">
              <SectionLabel>Status</SectionLabel>
              <div role="radiogroup" aria-label="Status" className="flex flex-wrap gap-1.5">
                {TASK_STATUSES.map(o => (
                  <button key={o} type="button" role="radio" aria-checked={status === o} onClick={() => void save(o, assignees)} className={cn(inkChip(status === o), 'text-[15px]')}>
                    {TASK_STATUS_LABEL[o]}
                  </button>
                ))}
              </div>
            </div>
            {editor.team.length > 0 && (
              <div className="flex flex-col gap-2">
                <SectionLabel>Who's on it</SectionLabel>
                <div role="group" aria-label="Who's on it" className="flex flex-wrap gap-1.5" data-testid="team-task-people">
                  {editor.team.map(m => (
                    <button key={m.userId} type="button" aria-pressed={assignees.includes(m.userId)} onClick={() => toggle(m.userId)} className={cn(inkChip(assignees.includes(m.userId)), 'text-[15px]')}>
                      {m.userId === editor.userId ? 'Me' : m.displayName || 'A member'}
                    </button>
                  ))}
                </div>
              </div>
            )}
            {refused && <p className="text-[15px] text-answer-incorrect" role="alert" data-testid="team-edit-error">{refused}</p>}
          </>
        ) : (
          <p className="text-[15px] leading-snug">{TASK_STATUS_LABEL[status]}{who.length ? ` · ${who.join(', ')}` : ''}</p>
        )}
        {task.concepts.length > 0 && (
          // A concept opens in the reader, so the popup gets out of its way.
          <div className="flex flex-col gap-2.5" onClick={e => { if ((e.target as HTMLElement).closest('button')) onClose() }}>
            <SectionLabel>Draws on</SectionLabel>
            <ConceptFigures names={task.concepts} />
            <ConceptChips names={task.concepts} />
          </div>
        )}
      </div>
    </Popup>
  )
}

/**
 * The figures of a task's concepts, as a strip of small cards: what the task
 * draws on, as the concept pages draw it. A tap opens the page. Concepts the
 * vault has no figure for are left to their chips.
 */
function ConceptFigures({ names }: { names: string[] }) {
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

// ── Data ────────────────────────────────────────────────────────────────────

/**
 * A public source with a page in the vault opens it in the reader, over the
 * project; Previous and Next walk the other sources that have one.
 */
function openVaultPage(source: TeamDataSource, sources: TeamDataSource[]) {
  const withPages = sources.flatMap(s => {
    const page = sourcePage(s)
    const ref = page ? pathToEntryRef(page) : null
    return ref ? [{ id: s.id, ref }] : []
  })
  openPagesOverlay(withPages.map(p => p.ref), Math.max(0, withPages.findIndex(p => p.id === source.id)))
}

const TIER_ORDER: readonly DataTier[] = ['shared-agreement', 'city', 'public', 'to-confirm']

/** Where a tier's data comes from, as its icon. */
const TIER_ICON: Record<DataTier, LucideIcon> = {
  'shared-agreement': Handshake,
  city: Landmark,
  public: Globe,
  'to-confirm': HelpCircle,
}

/** A source's picture: its vault page's cover, else its tier's icon in a tile. */
function SourceThumb({ source }: { source: TeamDataSource }) {
  const cover = coverUrl(sourcePage(source))
  if (cover) {
    return (
      <span className="grid h-12 w-10 shrink-0 place-items-center overflow-hidden rounded-[6px] border border-border bg-ground" data-testid="team-source-cover">
        <VaultPicture src={cover} alt="" fit="cover" className="h-full w-full" />
      </span>
    )
  }
  const Icon = TIER_ICON[source.tier]
  return (
    <span className="grid h-10 w-10 shrink-0 place-items-center rounded-[11px] border-[1.5px] border-foreground" aria-hidden>
      <Icon className="h-5 w-5" strokeWidth={1.75} />
    </span>
  )
}

export function DataView({ project, state, editor, now }: { project: TeamProject; state: TeamState; editor: TeamEditor | null; now: number }) {
  const sources = project.brief.dataSources
  const [open, setOpen] = useState<TeamDataSource | null>(null)
  return (
    <div className={PAGE} data-testid="team-data">
      <RuleNote title="No partner data here." testId="team-data-rule">
        Code repositories hold code and summary outputs only. Working copies of shared data are deleted at handover.
      </RuleNote>
      {TIER_ORDER.map(tier => {
        const items = sources.filter(s => s.tier === tier)
        if (items.length === 0) return null
        return (
          <section key={tier} className="flex flex-col gap-2">
            <SectionLabel className="flex items-center gap-2">
              {(() => { const Icon = TIER_ICON[tier]; return <Icon className="h-4 w-4" strokeWidth={2} aria-hidden /> })()}
              {DATA_TIER_LABEL[tier]}
            </SectionLabel>
            <ul className={cn(OUTLINE_CARD, 'px-4')}>
              {items.map(source => (
                <li key={source.id} className={cn(OUTLINE_ROW_RULE, 'flex min-h-14 items-center gap-3 py-2.5 text-[15px]')} data-testid="team-source" data-tier={tier}>
                  <SourceThumb source={source} />
                  {pathToEntryRef(sourcePage(source) ?? '') ? (
                    <button
                      type="button"
                      onClick={() => openVaultPage(source, items)}
                      className={cn(ROW_BUTTON, 'flex items-center gap-3')}
                      data-testid="team-source-page"
                    >
                      <span className="flex-1">{source.name}</span>
                      <Chevron />
                    </button>
                  ) : source.url ? (
                    <a href={source.url} target="_blank" rel="noreferrer" className={cn('flex flex-1 items-center gap-2 underline-offset-4 hover:underline', FOCUS)}>
                      <span className="flex-1">{source.name}</span>
                      <ExternalLink className="h-4 w-4 shrink-0" aria-label="Opens in a new tab" />
                    </a>
                  ) : editor && tier !== 'public' ? (
                    <button type="button" onClick={() => setOpen(source)} className={cn(ROW_BUTTON, 'flex items-center gap-3')} data-testid="team-source-edit">
                      <span className="flex flex-1 flex-col">
                        <span>{source.name}</span>
                        {source.owner && <span className="text-[13px]">{source.owner}</span>}
                      </span>
                      <SourceStatus source={source} request={dataRequest(state, project.id, source.id)} now={now} />
                      <Chevron />
                    </button>
                  ) : (
                    <>
                      <span className="flex flex-1 flex-col">
                        <span>{source.name}</span>
                        {source.owner && <span className="text-[13px]">{source.owner}</span>}
                      </span>
                      {tier !== 'public' && <SourceStatus source={source} request={dataRequest(state, project.id, source.id)} now={now} />}
                    </>
                  )}
                </li>
              ))}
            </ul>
          </section>
        )
      })}
      {open && editor && (
        <DataRequestSheet projectId={project.id} source={open} request={dataRequest(state, project.id, open.id)} onClose={() => setOpen(null)} />
      )}
    </div>
  )
}

function SourceStatus({ source, request, now }: { source: TeamDataSource; request: ReturnType<typeof dataRequest>; now: number }) {
  const tone = dataSourceTone(source, request, now)
  return (
    <span className={cn('shrink-0 text-[13px] font-semibold', TONE_TEXT[tone])} data-testid="team-source-status" data-tone={tone}>
      {dataSourceStatus(source, request)}
    </span>
  )
}

// ── Deliverables ────────────────────────────────────────────────────────────

/** What the tasks hand in, under them in the Brief: each deliverable, its link and its review. */
function DeliverablesSection({ project, state, own, editor }: { project: TeamProject; state: TeamState; own: boolean; editor: TeamEditor | null }) {
  const restricted = project.releaseLevel === 'restricted' && !own
  const [open, setOpen] = useState<TeamDeliverable | null>(null)
  const tally = deliverablesTally(project, state)
  if (project.brief.deliverables.length === 0) return null
  return (
    <section className="flex flex-col gap-2.5" data-testid="team-deliverables">
      <CountedLabel label="Deliverables" count={tally.total ? `${tally.done} of ${tally.total} releasable` : undefined} />
      {project.brief.release && <RuleNote title="Release rule." testId="team-release-rule">{project.brief.release}</RuleNote>}
      {project.brief.wording.length > 0 && (
        <ul className="flex list-disc flex-col gap-1 pl-5 text-sm leading-snug">
          {project.brief.wording.map(w => <li key={w}>{w}</li>)}
        </ul>
      )}
      {restricted && <p className="text-sm">This project's results are restricted, so its links are for its own team.</p>}
      <ul className={cn(OUTLINE_CARD, 'px-4')}>
        {project.brief.deliverables.map(d => {
          const st = deliverableState(state, project.id, d.id)
          const meta = [d.optional && 'Optional', d.reviewer && `Reviewer: ${d.reviewer}`].filter(Boolean).join(' · ')
          return (
            <li key={d.id} className={cn(OUTLINE_ROW_RULE, 'flex min-h-14 items-center gap-3 py-2.5')} data-testid="team-deliverable">
              <IconTile icon={deliverableIcon(d.title)} />
              <span className="flex min-w-0 flex-1 flex-col gap-0.5">
                {st?.url && !restricted ? (
                  <a href={st.url} target="_blank" rel="noreferrer" className={cn('flex items-center gap-1.5 text-[15px] font-semibold underline-offset-4 hover:underline', FOCUS)}>
                    {d.title}<ExternalLink className="h-3.5 w-3.5 shrink-0" aria-label="Opens in a new tab" />
                  </a>
                ) : <span className="text-[15px] font-semibold">{d.title}</span>}
                {meta && <span className="text-[13px]">{meta}</span>}
              </span>
              <StatusPill tone={DELIVERABLE_TONE[st?.status ?? 'none']}>{DELIVERABLE_STATUS_LABEL[st?.status ?? 'none']}</StatusPill>
              {editor && (
                <button
                  type="button"
                  onClick={() => setOpen(d)}
                  className={cn('-mr-2 flex h-11 w-11 shrink-0 items-center justify-center rounded-full hover:bg-foreground/10', FOCUS)}
                  aria-label={`Edit ${d.title}`}
                  data-testid="team-deliverable-edit"
                >
                  <Chevron />
                </button>
              )}
            </li>
          )
        })}
      </ul>
      {open && editor && (
        <DeliverableSheet
          projectId={project.id}
          deliverable={open}
          current={deliverableState(state, project.id, open.id)}
          canEdit
          mentor={editor.mentor}
          admin={editor.admin}
          onClose={() => setOpen(null)}
        />
      )}
    </section>
  )
}

// ── Team ────────────────────────────────────────────────────────────────────

function PeopleList({ label, people, org, onOpen }: { label: string; people: Person[]; org?: boolean; onOpen: (p: Person) => void }) {
  if (people.length === 0) return null
  return (
    <section className="flex flex-col gap-2">
      <SectionLabel className="flex items-center gap-2">
        {org && <Building2 className="h-4 w-4" strokeWidth={2} aria-hidden />}
        {label}
      </SectionLabel>
      <ul className={cn(OUTLINE_CARD, 'px-4')}>
        {people.map((p, i) => {
          const ways = [p.contact.email && Mail, p.contact.phone && Phone, p.contact.link && Globe].filter((w): w is LucideIcon => !!w)
          return (
            <li key={`${p.name}-${i}`} className={OUTLINE_ROW_RULE}>
              <button
                type="button"
                onClick={() => onOpen(p)}
                className={cn(FOCUS, 'flex w-full items-center gap-3 py-2.5 text-left')}
                data-testid="team-person"
                data-reachable={hasContact(p.contact) ? 'true' : undefined}
              >
                <PersonDisc initials={initials(p.name)} className={org ? 'border-[1.5px] border-foreground bg-ground text-foreground' : undefined} />
                <span className="flex min-w-0 flex-1 flex-col gap-0.5">
                  <span className="text-[15px] font-semibold">{p.name}{p.self && <span className="font-normal"> (you)</span>}</span>
                  <span className="text-[13px]">{p.note ? `${p.role}. ${p.note}` : p.role}</span>
                </span>
                {ways.length > 0 ? (
                  <span className="flex shrink-0 items-center gap-1.5" aria-label={`Reach by ${[p.contact.email && 'email', p.contact.phone && 'phone', p.contact.link && 'link'].filter(Boolean).join(', ')}`}>
                    {ways.map((Icon, k) => <Icon key={k} className="h-4 w-4" strokeWidth={2} aria-hidden />)}
                  </span>
                ) : p.self ? <span className="shrink-0 text-[13px] font-semibold underline">Add yours</span> : null}
                <Chevron />
              </button>
            </li>
          )
        })}
      </ul>
    </section>
  )
}

const asPerson = (m: TeamMembership, userId: string, fallback: string): Person => ({
  name: m.displayName || fallback,
  role: memberRole(m),
  contact: m.contact,
  self: m.userId === userId || undefined,
})

export function TeamMembersView({ project, state, members, mentors, steering, editor, now, milestones, names, userId }: {
  project: TeamProject
  state: TeamState
  milestones: TeamMilestone[]
  names: Map<string, string>
  members: TeamMembership[]
  mentors: TeamMembership[]
  steering: TeamMembership[]
  editor: TeamEditor | null
  now: number
  userId: string
}) {
  const [person, setPerson] = useState<Person | null>(null)
  const [editing, setEditing] = useState(false)
  const team = members.map(m => asPerson(m, userId, 'A member'))
  const own = [...members, ...mentors, ...steering].find(m => m.userId === userId)
  const teamTo = teamEmails(members, userId)
  const everyoneTo = teamEmails([...members, ...mentors], userId)
  const updates = updatesNewestFirst(state, project.id)
  const current = thisWeeksUpdate(state, project.id, now)
  // One update a week: post it, edit your own, or read a teammate's.
  const action = !editor ? null : !current ? 'post' : canEditUpdate(current, editor.userId) ? 'edit' : null
  const [writing, setWriting] = useState(false)
  const orgs = [...new Set(project.brief.contacts.map(c => c.org))]
  return (
    <div className={PAGE} data-testid="team-team">
      {(teamTo.length > 0 || everyoneTo.length > teamTo.length) && (
        <div className="grid grid-cols-2 gap-2" data-testid="team-email-all">
          {teamTo.length > 0 && (
            <a href={mailtoHref(teamTo, project.title)} className={cn(buttonVariants({ variant: 'edge' }), 'gap-2 px-3', everyoneTo.length <= teamTo.length && 'col-span-2')} data-testid="team-email-team"><Mail className="h-4 w-4" aria-hidden /> Email the team</a>
          )}
          {everyoneTo.length > teamTo.length && (
            <a href={mailtoHref(everyoneTo, project.title)} className={cn(buttonVariants({ variant: 'edge' }), 'px-3', teamTo.length === 0 && 'col-span-2')} data-testid="team-email-mentors">Team and mentors</a>
          )}
        </div>
      )}
      <PeopleList label="Team" people={team} onOpen={setPerson} />
      <PeopleList label="Mentors" people={mentors.map(m => asPerson(m, userId, 'A mentor'))} onOpen={setPerson} />
      <PeopleList label="Steering committee" people={steering.map(m => asPerson(m, userId, 'A member'))} onOpen={setPerson} />
      {orgs.map(org => (
        <PeopleList
          key={org}
          label={org}
          org
          onOpen={setPerson}
          people={project.brief.contacts.filter(c => c.org === org).map(c => ({ name: c.name, role: c.role, note: c.provides, org: true, contact: { email: c.email, phone: c.phone } }))}
        />
      ))}
      {own && !hasContact(own.contact) && (
        <Notice
          title="Add your contact details so your team and mentors can reach you."
          actions={<Button variant="edge" onClick={() => setEditing(true)} data-testid="team-contact-add">Add yours</Button>}
        />
      )}
      <section className="flex flex-col gap-2">
        <SectionLabel>Weekly updates</SectionLabel>
        {action && (
          <Button variant="edge" className="self-start" onClick={() => setWriting(true)} data-testid="team-update-open">
            {action === 'post' ? 'Post this week\'s update' : 'Edit this week\'s update'}
          </Button>
        )}
        {updates.length === 0 ? <p className="text-[15px]">No updates yet.</p> : (
          <ul className="flex flex-col gap-2.5">
            {updates.map(u => (
              <li key={u.id} className={cn(OUTLINE_TILE, 'flex flex-col gap-1 px-4 py-3 text-sm leading-snug')} data-testid="team-update">
                <span className="font-bold">{milestoneDate({ date: u.weekOf, week: true })}{u.author ? ` · ${u.author}` : ''}</span>
                {u.done && <span className="whitespace-pre-line"><b>Done:</b> {u.done}</span>}
                {u.next && <span className="whitespace-pre-line"><b>Next:</b> {u.next}</span>}
                {u.blockers && <span className="whitespace-pre-line"><b>Blockers:</b> {u.blockers}</span>}
              </li>
            ))}
          </ul>
        )}
      </section>
      {person && (
        <PersonSheet
          person={person}
          subject={project.title}
          onClose={() => setPerson(null)}
          onEdit={person.self && own ? () => { setPerson(null); setEditing(true) } : undefined}
        />
      )}
      {editing && own && <ContactEditSheet cohortId={project.cohortId} userId={userId} current={own.contact} onClose={() => setEditing(false)} />}
      {writing && editor && (
        <UpdateSheet projectId={project.id} existing={current} draft={current ? undefined : draftUpdate(project, state, milestones, names, now)} author={editor.author} userId={editor.userId} now={now} onClose={() => setWriting(false)} />
      )}
    </div>
  )
}

// ── Brief ───────────────────────────────────────────────────────────────────

/** What one part of the brief holds, drawn by its kind. */
function BriefPartBody({ part }: { part: BriefPartData }) {
  switch (part.kind) {
    case 'text':
      return <p className="whitespace-pre-line">{part.body}</p>
    case 'objectives':
      return (
        <ol className="flex list-decimal flex-col gap-1.5 pl-5">
          {part.items.map(item => <li key={item}>{item}</li>)}
        </ol>
      )
    case 'scope':
      return (
        <dl className="flex flex-col gap-3">
          {part.inScope && (
            <div className="flex flex-col gap-0.5">
              <dt className="text-[13px] font-bold uppercase tracking-[0.04em]">In</dt>
              <dd className="whitespace-pre-line">{part.inScope}</dd>
            </div>
          )}
          {part.outOfScope && (
            <div className="flex flex-col gap-0.5">
              <dt className="text-[13px] font-bold uppercase tracking-[0.04em]">Out</dt>
              <dd className="whitespace-pre-line">{part.outOfScope}</dd>
            </div>
          )}
        </dl>
      )
    case 'risks':
      return (
        <ul className="flex flex-col gap-3">
          {part.risks.map(r => (
            <li key={r.id} className="flex flex-col gap-0.5 text-sm leading-snug">
              <span className="text-[15px] font-semibold">{r.risk}</span>
              {r.trigger && <span><b>Watch for:</b> {r.trigger}</span>}
              <span>{r.mitigation}</span>
              <span className="text-[13px]">Owner: {r.owner}</span>
            </li>
          ))}
        </ul>
      )
  }
}
