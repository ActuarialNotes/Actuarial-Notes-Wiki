// A team project's views (docs/team-projects.md): Brief (where the project
// stands, its tasks and deliverables, the milestones and the partner's brief
// folded at its foot), Data and Team. Each is read from the brief and the team's
// state through lib/teamProjects.ts; none accepts a file, and shared data is a
// name and a status, never a link. A public source with a vault page opens it
// in the reader. With an `editor` (a viewer who may change
// the project), a task, a milestone, a deliverable, a shared source and this
// week's update each open their popup in TeamEdits.tsx; without one the view
// is read only.

import { useState, type ReactNode } from 'react'
import { Building2, ChevronDown, ExternalLink, Flag, Globe, Handshake, HelpCircle, Landmark, type LucideIcon } from 'lucide-react'
import { CheckMark } from '@/components/CheckMark'
import { Button } from '@/components/ui/button'
import { Chevron, CARD_LINK_FOCUS as FOCUS } from '@/components/apply/ApplyParts'
import { OUTLINE_CARD, OUTLINE_ROW_RULE, OUTLINE_TILE } from '@/components/ui/OutlineCard'
import {
  DATA_TIER_LABEL, DELIVERABLE_STATUS_LABEL, DELIVERABLE_TONE, TASK_STATUS_LABEL, TASK_TONE,
  blockedLine, canEditUpdate, draftUpdate, dataSourceTone, deliverablesTally, dueLine, projectProgress, taskBlockers, taskDueState, milestonePill, dataRequest, dataSourceStatus, deliverableState, memberRole, milestoneDate, milestoneState, nextMilestone,
  briefGroups, initials, objectivePips, overviewPhoto, overviewRows, taskName, upNextTask, relativeDays, taskAssignees, taskStatus, thisWeeksUpdate, updatesNewestFirst,
  type BriefPart, type DataTier, type StatusTone, type TaskStatus, type TeamDataSource, type TeamDeliverable, type TeamMembership, type TeamMilestone,
  type TeamProject, type TeamSection, type TeamState, type TeamTask, type TeamView,
} from '@/lib/teamProjects'
import { cn } from '@/lib/utils'
import { openConceptOverlay, openPagesOverlay } from '@/hooks/useConceptPopup'
import { pathToEntryRef } from '@/lib/wikiRoutes'
import { DataRequestSheet, DeliverableSheet, MilestoneSheet, TaskSheet, UpdateSheet } from './TeamEdits'
import { ConceptChips, SectionLabel } from './TeamParts'
import { LevelSquares } from '@/components/LevelSquare'
import { BRIEF_ICON, deliverableIcon, iconFor, projectFigure, type TeamIcon } from '@/lib/teamMedia'
import { IconTile, PersonDisc, ProjectPhoto, TeamIconGlyph, VaultPicture } from './TeamMedia'
import { coverUrl, figureUrl, useTeamFigures } from './teamPictures'
import { StickyFoot } from '@/components/ui/StickyFoot'
import { useConceptLevels } from '@/hooks/useConceptLevels'
import { teamWrites } from '@/hooks/useTeamProjects'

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

export function BriefView({
  project, state, milestones, now, onOpen, editor, names, own,
}: {
  project: TeamProject
  state: TeamState
  milestones: TeamMilestone[]
  now: number
  onOpen: (view: TeamView | TeamSection) => void
  editor: TeamEditor | null
  names: Map<string, string>
  own: boolean
}) {
  const next = nextMilestone(milestones, now)
  const rows = overviewRows(project, state)
  const [open, setOpen] = useState<TeamMilestone | null>(null)
  const [openTask, setOpenTask] = useState<string | null>(null)
  const showTask = (taskId: string) => {
    setOpenTask(taskId)
    requestAnimationFrame(() => document.querySelector(`[data-task="${taskId}"]`)?.scrollIntoView({ block: 'center', behavior: 'smooth' }))
  }
  return (
    <>
    <div className={PAGE} data-testid="team-brief-view">
      <ProjectPhotos project={project} />
      <ProjectHero project={project} />
      {next && (
        <button
          type="button"
          onClick={() => document.querySelector('[data-section="milestones"]')?.scrollIntoView({ block: 'start', behavior: 'smooth' })}
          className={cn('flex w-full items-start gap-3.5 rounded-[18px] border-2 border-foreground px-4 py-3.5 text-left', FOCUS)}
          aria-label={`Next milestone: ${next.milestone.title}, ${milestoneDate(next.milestone)}. Show every milestone`}
          data-testid="team-next-milestone"
        >
          <span className="mt-0.5 grid h-10 w-10 shrink-0 place-items-center rounded-full bg-foreground text-background" aria-hidden>
            <Flag className="h-5 w-5" strokeWidth={2} />
          </span>
          <span className="flex min-w-0 flex-1 flex-col gap-1">
            <SectionLabel>Next milestone · {relativeDays(next.days)}</SectionLabel>
            <span className="text-lg font-bold leading-snug">{next.milestone.title} · {milestoneDate(next.milestone)}</span>
            {next.milestone.reviews && <span className="text-sm">{next.milestone.reviews}</span>}
          </span>
          <Chevron />
        </button>
      )}
      {rows.length > 0 && <ul className="flex flex-col gap-2.5">
        {rows.map(row => (
          <li key={row.title}>
            <button
              type="button"
              onClick={() => onOpen(row.view)}
              className={cn(OUTLINE_TILE, 'flex w-full flex-col gap-1.5 px-4 py-3.5 text-left hover:border-foreground', FOCUS)}
              data-testid={`team-row-${row.title.toLowerCase()}`}
            >
              <span className="flex w-full items-center gap-3">
                <IconTile icon={OVERVIEW_ICON[row.title] ?? 'objective'} size="sm" />
                <span className="flex-1 text-base font-bold">{row.title}</span>
                <span className="text-sm font-semibold tabular-nums">{row.value}</span>
                <Chevron />
              </span>
              <span className="pl-10 text-sm leading-snug">{row.body}</span>
            </button>
          </li>
        ))}
      </ul>}
      <TasksSection project={project} state={state} names={names} editor={editor} milestones={milestones} now={now} open={openTask} setOpen={setOpenTask} />
      <DeliverablesSection project={project} state={state} own={own} editor={editor} />
      {milestones.length > 0 && (
        <section className="flex scroll-mt-4 flex-col gap-2.5 pt-2" data-section="milestones" data-testid="team-milestones">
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
                  {editor ? (
                    <button type="button" onClick={() => setOpen(m)} className={cn('flex min-h-12 w-full items-center gap-3 py-2.5 text-left', FOCUS)}>{inner}</button>
                  ) : <span className="flex min-h-12 items-center gap-3 py-2.5">{inner}</span>}
                </li>
              )
            })}
          </ul>
        </section>
      )}
      <BriefSection project={project} />
      {open && editor && (
        <MilestoneSheet
          projectId={project.id}
          milestone={open}
          record={milestoneState(state, project.id, open.id)}
          canEdit
          admin={editor.admin}
          names={names}
          userId={editor.userId}
          onClose={() => setOpen(null)}
        />
      )}
    </div>
    {editor && <UpNextFoot project={project} state={state} milestones={milestones} editor={editor} onShow={showTask} />}
    </>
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
 * The overview's photo, across the top, and under it every photo the project
 * shows with its credit linked to the page its licence was read from — the
 * cards that show them are links themselves, so the credits are kept here.
 */
function ProjectPhotos({ project }: { project: TeamProject }) {
  const photos = project.brief.photos
  const lead = overviewPhoto(photos)
  if (!lead) return null
  return (
    <figure className={cn(OUTLINE_CARD, 'm-0 overflow-hidden')} data-testid="team-overview-photo">
      <ProjectPhoto photo={lead} credit={false} className="h-48 sm:h-60" />
      <figcaption className="flex flex-col gap-0.5 border-t border-border px-4 py-2.5 text-[12px]">
        {photos.map(p => (
          <span key={p.url}>
            {p.source
              ? <a href={p.source} target="_blank" rel="noreferrer" className={cn('underline underline-offset-2', FOCUS)}>{p.credit}</a>
              : p.credit}
            {photos.length > 1 && ` (${p.alt || 'photo'})`}, cropped
          </span>
        ))}
      </figcaption>
    </figure>
  )
}

/**
 * The overview's head: the research question beside the figure of the first
 * concept the work starts from, which opens that concept. A project whose
 * concepts have no figure keeps the question alone.
 */
function ProjectHero({ project }: { project: TeamProject }) {
  const figures = useTeamFigures()
  const concepts = conceptsInOrder(project)
  const fig = projectFigure(concepts, figures, project.title)
  const qs = project.brief.researchQuestions
  if (qs.length === 0 && !fig) return null
  return (
    <section className={cn(OUTLINE_CARD, 'flex flex-col overflow-hidden sm:flex-row')} data-testid="team-hero">
      {fig && (
        <button
          type="button"
          onClick={() => openConceptOverlay(concepts, concepts.indexOf(fig.concept))}
          className={cn('flex shrink-0 items-center justify-center border-b border-border bg-ground p-4 sm:w-56 sm:border-b-0 sm:border-r', FOCUS)}
          aria-label={`Read ${fig.concept}`}
        >
          <VaultPicture src={figureUrl(fig.concept) ?? ''} alt={fig.concept} className="h-36 w-full sm:h-40" />
        </button>
      )}
      {qs.length > 0 && (
        <div className="flex min-w-0 flex-1 flex-col justify-center gap-2 px-4 py-4">
          <SectionLabel>{qs.length > 1 ? 'Research questions' : 'Research question'}</SectionLabel>
          {qs.map(q => <p key={q} className="text-[17px] font-medium leading-snug">{q}</p>)}
          {fig && <span className="text-[13px]">Starts from <b>{fig.concept}</b></span>}
        </div>
      )}
    </section>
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

/**
 * The task up next for those who may change the project, held at the foot of
 * the Brief: Start puts the team member on it and the task under way, Open
 * opens it in the list.
 */
function UpNextFoot({ project, state, milestones, editor, onShow }: { project: TeamProject; state: TeamState; milestones: TeamMilestone[]; editor: TeamEditor; onShow: (taskId: string) => void }) {
  const [starting, setStarting] = useState(false)
  const next = upNextTask(project, state, milestones)
  if (!next) return null
  const nextStatus = taskStatus(state, project.id, next.id)
  const start = async (task: TeamTask) => {
    setStarting(true)
    const who = taskAssignees(state, project.id, task.id)
    const me = editor.team.some(m => m.userId === editor.userId) && !who.includes(editor.userId) ? [editor.userId] : []
    await teamWrites.saveTask(project.id, task.id, 'in-progress', [...who, ...me])
    setStarting(false)
    onShow(task.id)
  }
  return (
    <StickyFoot innerClassName="max-w-2xl flex-row items-center gap-3" testId="team-up-next">
      <span className="min-w-0 flex-1 truncate text-[15px]">Up next: <b>{taskName(next)}</b></span>
      {nextStatus === 'not-started' ? (
        <Button size="main" className="shrink-0" disabled={starting} onClick={() => void start(next)} data-testid="team-start">Start</Button>
      ) : (
        <Button size="main" className="shrink-0" onClick={() => onShow(next.id)} data-testid="team-start">Open</Button>
      )}
    </StickyFoot>
  )
}

/** The tasks, under each objective's title and its pips, in the Brief after its status rows. */
function TasksSection({ project, state, names, editor, milestones, now, open, setOpen }: {
  project: TeamProject
  state: TeamState
  names: Map<string, string>
  editor: TeamEditor | null
  milestones: TeamMilestone[]
  now: number
  open: string | null
  setOpen: (update: (open: string | null) => string | null) => void
}) {
  const [editing, setEditing] = useState<TeamTask | null>(null)
  const next = upNextTask(project, state, milestones)
  const total = projectProgress(project, state)

  if (project.brief.objectives.length === 0) return null
  return (
      <section className="flex scroll-mt-4 flex-col gap-4 pt-2" data-section="tasks" data-testid="team-tasks">
        <CountedLabel label="Tasks" count={total.total ? `${total.done} of ${total.total} done` : undefined} />
        {project.brief.objectives.map((objective, i) => {
          const pips = objectivePips(project, state, objective)
          const done = pips.filter(s => s === 'done').length
          return (
            <section key={objective.id} className="flex flex-col gap-1">
              <h2 className="flex items-center gap-3 px-1 pb-1 text-[15px] font-bold leading-snug">
                <span className="relative shrink-0">
                  <IconTile icon={iconFor(objective.title)} />
                  <span className="absolute -right-1.5 -top-1.5 grid h-[18px] min-w-[18px] place-items-center rounded-full bg-foreground px-1 text-[11px] font-extrabold tabular-nums text-background">{i + 1}</span>
                </span>
                <span className="min-w-0 flex-1">{objective.title}</span>
                <span className="flex shrink-0 gap-[3px]" role="img" aria-label={`${done} of ${pips.length} done`} data-testid="team-pips">
                  {pips.map((st, k) => (
                    <span
                      key={k}
                      className={cn(
                        'h-2.5 w-2.5 rounded-[3px] border-[1.5px] border-foreground',
                        st === 'done' && 'bg-foreground',
                        st === 'in-progress' && 'bg-[linear-gradient(90deg,hsl(var(--foreground))_50%,transparent_50%)]',
                      )}
                    />
                  ))}
                </span>
              </h2>
              <ul className="flex flex-col gap-1">
                {objective.tasks.map(task => (
                  <TaskRow
                    key={task.id}
                    task={task}
                    status={taskStatus(state, project.id, task.id)}
                    due={taskDueState(task, taskStatus(state, project.id, task.id), milestones, now)}
                    blockers={taskBlockers(project, state, task)}
                    who={taskAssignees(state, project.id, task.id).map(id => names.get(id) ?? 'A member')}
                    upNext={next?.id === task.id}
                    open={open === task.id}
                    onToggle={() => setOpen(o => (o === task.id ? null : task.id))}
                    onEdit={editor ? () => setEditing(task) : undefined}
                  />
                ))}
              </ul>
            </section>
          )
        })}
        {editing && editor && (
          <TaskSheet
            projectId={project.id}
            task={editing}
            status={taskStatus(state, project.id, editing.id)}
            assignees={taskAssignees(state, project.id, editing.id)}
            team={editor.team}
            userId={editor.userId}
            onClose={() => setEditing(null)}
          />
        )}
      </section>
  )
}

/**
 * One task as one line: its ring (the status), its name, a Stretch or Cut
 * first tag, a level square per concept and who is on it. Tapped, it opens in
 * place: the full title, the gate, the concepts by name, and Edit.
 */
function TaskRow({ task, status, due, blockers, who, upNext, open, onToggle, onEdit }: {
  task: TeamTask
  status: TaskStatus
  due: ReturnType<typeof taskDueState>
  blockers: string[]
  who: string[]
  upNext: boolean
  open: boolean
  onToggle: () => void
  onEdit?: () => void
}) {
  const { levelOf } = useConceptLevels()
  const dropped = status === 'dropped'
  const full = task.short && task.short !== task.title ? task.title : null
  const live = status === 'not-started' || status === 'in-progress'
  const blocked = live && blockers.length > 0
  // The row says only what needs attention: blocked, due within a week, or late.
  const flag = blocked ? { tone: 'review' as const, text: blockedLine(blockers)! }
    : due.state === 'late' || due.state === 'soon' ? { tone: due.state === 'late' ? 'late' as const : 'todo' as const, text: dueLine(due)! }
    : null
  return (
    <li className={cn('rounded-[14px] border-[1.5px]', upNext ? 'border-foreground' : 'border-transparent')} data-testid="team-task" data-task={task.id} data-status={status} data-up-next={upNext || undefined} data-blocked={blocked || undefined} data-due={due.state}>
      <button
        type="button"
        onClick={onToggle}
        aria-expanded={open}
        className={cn('flex min-h-12 w-full items-center gap-2.5 rounded-[12px] px-2.5 py-2 text-left hover:bg-muted/60', FOCUS)}
        data-testid="team-task-open"
      >
        <StatusDot status={status} blocked={blocked} />
        <span className="flex min-w-0 flex-1 flex-col gap-0.5">
          <span className={cn('text-[15px] font-semibold leading-snug', (dropped || status === 'done') && 'line-through', status === 'done' && 'text-muted-foreground')}>
            {taskName(task)}
          </span>
          {flag && <span className={cn('text-[13px] font-semibold leading-snug', TONE_TEXT[flag.tone])} data-testid="team-task-flag">{flag.text}</span>}
        </span>
        {task.kind !== 'core' && (
          <span className="shrink-0 rounded-full border-[1.5px] border-dashed border-foreground px-2 text-xs font-bold">{task.kind === 'stretch' ? 'Stretch' : 'Cut first'}</span>
        )}
        {task.concepts.length > 0 && (
          <LevelSquares states={task.concepts.map(levelOf)} size="xs" className="shrink-0 flex-nowrap gap-[3px]" />
        )}
        {who.length > 0 && (
          <span className="flex shrink-0 pl-1.5" aria-label={`On it: ${who.join(', ')}`} title={who.join(', ')}>
            {who.slice(0, 3).map((name, k) => (
              <span key={k} aria-hidden="true" className="-ml-1.5 grid h-6 w-6 place-items-center rounded-full border-2 border-ground bg-foreground text-[10px] font-extrabold text-background">{initials(name)}</span>
            ))}
            {who.length > 3 && <span aria-hidden="true" className="-ml-1.5 grid h-6 w-6 place-items-center rounded-full border-2 border-ground bg-muted text-[10px] font-extrabold">+{who.length - 3}</span>}
          </span>
        )}
      </button>
      {open && (
        <div className="flex flex-col gap-2.5 pb-3 pl-[2.6rem] pr-3 pt-0.5" data-testid="team-task-detail">
          {full && <p className="text-sm leading-snug">{full}</p>}
          {status !== 'not-started' && <p className={cn('text-[13px] font-semibold', TONE_TEXT[TASK_TONE[status]])}>{TASK_STATUS_LABEL[status]}{who.length ? ` · ${who.join(', ')}` : ''}</p>}
          {due.milestone && !flag?.text.startsWith('Due') && <p className="text-[13px] leading-snug">Due {due.milestone.title}, {milestoneDate(due.milestone)}</p>}
          {task.gate && <p className="text-[13px] leading-snug">{task.gate}</p>}
          <ConceptFigures names={task.concepts} />
          <ConceptChips names={task.concepts} />
          {onEdit && (
            <Button variant="edge" size="sm" className="self-start" onClick={onEdit} data-testid="team-task-edit">Edit</Button>
          )}
        </div>
      )}
    </li>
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
    const ref = s.page ? pathToEntryRef(s.page) : null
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
  const cover = coverUrl(source.page)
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
                  {source.page && pathToEntryRef(source.page) ? (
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
    <section className="flex scroll-mt-4 flex-col gap-2.5 pt-2" data-section="deliverables" data-testid="team-deliverables">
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

function PeopleList({ label, people, org }: { label: string; people: { name: string; role: string }[]; org?: boolean }) {
  if (people.length === 0) return null
  return (
    <section className="flex flex-col gap-2">
      <SectionLabel className="flex items-center gap-2">
        {org && <Building2 className="h-4 w-4" strokeWidth={2} aria-hidden />}
        {label}
      </SectionLabel>
      <ul className={cn(OUTLINE_CARD, 'px-4')}>
        {people.map((p, i) => (
          <li key={`${p.name}-${i}`} className={cn(OUTLINE_ROW_RULE, 'flex items-center gap-3 py-2.5')}>
            <PersonDisc initials={initials(p.name)} className={org ? 'border-[1.5px] border-foreground bg-ground text-foreground' : undefined} />
            <span className="flex min-w-0 flex-col gap-0.5">
              <span className="text-[15px] font-semibold">{p.name}</span>
              <span className="text-[13px]">{p.role}</span>
            </span>
          </li>
        ))}
      </ul>
    </section>
  )
}

export function TeamMembersView({ project, state, members, mentors, editor, now, milestones, names }: {
  project: TeamProject
  state: TeamState
  milestones: TeamMilestone[]
  names: Map<string, string>
  members: TeamMembership[]
  mentors: TeamMembership[]
  editor: TeamEditor | null
  now: number
}) {
  const updates = updatesNewestFirst(state, project.id)
  const current = thisWeeksUpdate(state, project.id, now)
  // One update a week: post it, edit your own, or read a teammate's.
  const action = !editor ? null : !current ? 'post' : canEditUpdate(current, editor.userId) ? 'edit' : null
  const [writing, setWriting] = useState(false)
  const orgs = [...new Set(project.brief.contacts.map(c => c.org))]
  return (
    <div className={PAGE} data-testid="team-team">
      <PeopleList label="Team" people={members.map(m => ({ name: m.displayName || 'A member', role: memberRole(m) }))} />
      <PeopleList label="Mentors" people={mentors.map(m => ({ name: m.displayName || 'A mentor', role: memberRole(m) }))} />
      {orgs.map(org => (
        <PeopleList
          key={org}
          label={org}
          org
          people={project.brief.contacts.filter(c => c.org === org).map(c => ({ name: c.name, role: c.provides ? `${c.role}. ${c.provides}` : c.role }))}
        />
      ))}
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
      {writing && editor && (
        <UpdateSheet projectId={project.id} existing={current} draft={current ? undefined : draftUpdate(project, state, milestones, names, now)} author={editor.author} userId={editor.userId} now={now} onClose={() => setWriting(false)} />
      )}
    </div>
  )
}

// ── Brief ───────────────────────────────────────────────────────────────────

/** One part of the brief, folded under its title. */
function Fold({ title, children, open }: { title: string; children: ReactNode; open?: boolean }) {
  const icon = BRIEF_ICON[title] ?? 'book'
  return (
    <details open={open} className={cn(OUTLINE_ROW_RULE, 'group')}>
      <summary className={cn('flex min-h-12 cursor-pointer list-none items-center gap-3 py-2.5 text-[15px] font-semibold [&::-webkit-details-marker]:hidden', FOCUS)}>
        <TeamIconGlyph icon={icon} />
        <span className="flex-1">{title}</span>
        <ChevronDown className="h-4 w-4 shrink-0 transition-transform group-open:rotate-180" aria-hidden />
      </summary>
      <div className="pb-3.5 text-[15px] leading-relaxed">{children}</div>
    </details>
  )
}

/** What one part of the brief holds, drawn by its kind. */
function BriefPartBody({ part }: { part: BriefPart }) {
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

/**
 * The partner's brief in full, at the foot of the Brief, in the order a
 * student needs it (`briefGroups`): what is asked, the background, the
 * boundaries, the risks. The problem is open; everything else is folded so the
 * project's state stays on top. The research question is the view's first
 * line, so it isn't repeated here.
 */
function BriefSection({ project }: { project: TeamProject }) {
  const b = project.brief
  const groups = briefGroups(b)
  return (
    <section className="flex scroll-mt-4 flex-col gap-2.5 pt-2" data-section="brief-in-full" data-testid="team-brief">
      <SectionLabel>The brief in full</SectionLabel>
      {groups.map(group => (
        <div key={group.id} className="flex flex-col gap-1.5" data-testid="team-brief-group" data-group={group.id}>
          <h3 className="pt-1 text-[15px] font-semibold">{group.title}</h3>
          <div className={cn(OUTLINE_CARD, 'px-4')}>
            {group.parts.map((part, i) => (
              <Fold key={part.title} title={part.title} open={group.id === 'ask' && i === 0}>
                <BriefPartBody part={part} />
              </Fold>
            ))}
          </div>
        </div>
      ))}
      {b.agreementUrl && (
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
      )}
    </section>
  )
}
