// A team project's views (docs/team-projects.md): Overview (with the brief
// folded at its foot), Tasks (with the deliverables at theirs), Data and Team. Each is read from the brief and the team's
// state through lib/teamProjects.ts; none accepts a file, and shared data is a
// name and a status, never a link. A public source with a vault page opens it
// in the reader. With an `editor` (a viewer who may change
// the project), a task, a milestone, a deliverable, a shared source and this
// week's update each open their popup in TeamEdits.tsx; without one the view
// is read only.

import { useState, type ReactNode } from 'react'
import { ChevronDown, ExternalLink } from 'lucide-react'
import { CheckMark } from '@/components/CheckMark'
import { Button } from '@/components/ui/button'
import { Chevron, CARD_LINK_FOCUS as FOCUS } from '@/components/apply/ApplyParts'
import { OUTLINE_CARD, OUTLINE_ROW_RULE, OUTLINE_TILE } from '@/components/ui/OutlineCard'
import {
  DATA_TIER_LABEL, DELIVERABLE_STATUS_LABEL, DELIVERABLE_TONE, TASK_STATUS_LABEL, TASK_TONE,
  canEditUpdate, dataSourceTone, milestonePill, dataRequest, dataSourceStatus, deliverableState, memberRole, milestoneDate, milestoneState, nextMilestone,
  objectiveProgress, overviewRows, relativeDays, taskAssignees, taskStatus, thisWeeksUpdate, updatesNewestFirst,
  type DataTier, type StatusTone, type TaskStatus, type TeamDataSource, type TeamDeliverable, type TeamMembership, type TeamMilestone,
  type TeamProject, type TeamSection, type TeamState, type TeamTask, type TeamView,
} from '@/lib/teamProjects'
import { cn } from '@/lib/utils'
import { openPagesOverlay } from '@/hooks/useConceptPopup'
import { pathToEntryRef } from '@/lib/wikiRoutes'
import { DataRequestSheet, DeliverableSheet, MilestoneSheet, TaskSheet, UpdateSheet } from './TeamEdits'
import { ConceptChips, ProgressBar, SectionLabel } from './TeamParts'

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

function StatusDot({ status }: { status: TaskStatus }) {
  if (status === 'done') return <CheckMark className={cn('mt-0.5 h-[18px] w-[18px] shrink-0', TONE_TEXT.done)} />
  return (
    <span
      role="img"
      aria-label={TASK_STATUS_LABEL[status]}
      className={cn(
        'mt-0.5 box-border h-[18px] w-[18px] shrink-0 rounded-full border-2',
        status === 'in-progress' ? 'border-status-active bg-[linear-gradient(90deg,hsl(var(--status-active))_50%,transparent_50%)]' : 'border-foreground',
        status === 'dropped' && 'opacity-50',
        status === 'dropped' && 'border-dashed',
      )}
    />
  )
}

// ── Overview ────────────────────────────────────────────────────────────────

export function OverviewView({
  project, state, milestones, now, onOpen, editor, names,
}: {
  project: TeamProject
  state: TeamState
  milestones: TeamMilestone[]
  now: number
  onOpen: (view: TeamView | TeamSection) => void
  editor: TeamEditor | null
  names: Map<string, string>
}) {
  const next = nextMilestone(milestones, now)
  const rows = overviewRows(project, state)
  const [open, setOpen] = useState<TeamMilestone | null>(null)
  return (
    <div className={PAGE} data-testid="team-overview">
      {project.brief.researchQuestions.length > 0 && (
        <section className="flex flex-col gap-2">
          <SectionLabel>{project.brief.researchQuestions.length > 1 ? 'Research questions' : 'Research question'}</SectionLabel>
          {project.brief.researchQuestions.map(q => <p key={q} className="text-[17px] font-medium leading-snug">{q}</p>)}
        </section>
      )}
      {next && (
        <div className="flex flex-col gap-1 rounded-[18px] border-2 border-foreground px-4 py-3.5" data-testid="team-next-milestone">
          <SectionLabel>Next milestone · {relativeDays(next.days)}</SectionLabel>
          <p className="text-lg font-bold">{next.milestone.title} · {milestoneDate(next.milestone)}</p>
          {next.milestone.reviews && <p className="text-sm">{next.milestone.reviews}</p>}
        </div>
      )}
      <ul className="flex flex-col gap-2.5">
        {rows.map(row => (
          <li key={row.title}>
            <button
              type="button"
              onClick={() => onOpen(row.view)}
              className={cn(OUTLINE_TILE, 'flex w-full flex-col gap-1.5 px-4 py-3.5 text-left hover:border-foreground', FOCUS)}
              data-testid={`team-row-${row.title.toLowerCase()}`}
            >
              <span className="flex w-full items-center gap-2">
                <span className="flex-1 text-base font-bold">{row.title}</span>
                <span className="text-sm font-semibold tabular-nums">{row.value}</span>
                <Chevron />
              </span>
              <span className="text-sm leading-snug">{row.body}</span>
            </button>
          </li>
        ))}
      </ul>
      {milestones.length > 0 && (
        <section className="flex flex-col gap-2">
          <SectionLabel>Milestones</SectionLabel>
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

export function TasksView({ project, state, names, editor, own }: { project: TeamProject; state: TeamState; names: Map<string, string>; editor: TeamEditor | null; own: boolean }) {
  const [open, setOpen] = useState<TeamTask | null>(null)
  return (
    <div className={PAGE} data-testid="team-tasks">
      {objectiveProgress(project, state).map(({ objective, progress }, i) => (
        <section key={objective.id} className="flex flex-col gap-2">
          <div className="flex flex-col gap-1.5">
            <SectionLabel>{i + 1} · {objective.title}</SectionLabel>
            <ProgressBar progress={progress} label={`${progress.done} of ${progress.total}`} />
          </div>
          <ul className="flex flex-col gap-2">
            {objective.tasks.map(task => {
              const status = taskStatus(state, project.id, task.id)
              const who = taskAssignees(state, project.id, task.id).map(id => names.get(id) ?? 'A member')
              return (
                <li key={task.id} className={cn(OUTLINE_TILE, 'flex flex-col gap-2 px-3.5 py-3')} data-testid="team-task" data-status={status}>
                  {editor ? (
                    <button type="button" onClick={() => setOpen(task)} className={cn('-m-1 flex items-start gap-2.5 rounded-[12px] p-1 text-left', FOCUS)} data-testid="team-task-edit">
                      <StatusDot status={status} />
                      <span className={cn('flex-1 text-[15px] font-semibold leading-snug', status === 'dropped' && 'line-through')}>{task.title}</span>
                      <Chevron />
                    </button>
                  ) : (
                    <span className="flex items-start gap-2.5">
                      <StatusDot status={status} />
                      <span className={cn('flex-1 text-[15px] font-semibold leading-snug', status === 'dropped' && 'line-through')}>{task.title}</span>
                    </span>
                  )}
                  <span className="flex flex-wrap items-center gap-1.5 pl-7 text-xs">
                    <span><span className={cn('font-semibold', TONE_TEXT[TASK_TONE[status]])}>{TASK_STATUS_LABEL[status]}</span>{who.length ? ` · ${who.join(', ')}` : ''}</span>
                    {task.kind !== 'core' && (
                      <span className="rounded-full border-[1.5px] border-foreground px-2 py-px font-bold">{task.kind === 'stretch' ? 'Stretch' : 'Cut first'}</span>
                    )}
                  </span>
                  {task.gate && <p className="pl-7 text-[13px] leading-snug">{task.gate}</p>}
                  {task.concepts.length > 0 && <div className="pl-7"><ConceptChips names={task.concepts} /></div>}
                </li>
              )
            })}
          </ul>
        </section>
      ))}
      {open && editor && (
        <TaskSheet
          projectId={project.id}
          task={open}
          status={taskStatus(state, project.id, open.id)}
          assignees={taskAssignees(state, project.id, open.id)}
          team={editor.team}
          userId={editor.userId}
          onClose={() => setOpen(null)}
        />
      )}
      <DeliverablesSection project={project} state={state} own={own} editor={editor} />
    </div>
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
            <SectionLabel>{DATA_TIER_LABEL[tier]}</SectionLabel>
            <ul className={cn(OUTLINE_CARD, 'px-4')}>
              {items.map(source => (
                <li key={source.id} className={cn(OUTLINE_ROW_RULE, 'flex min-h-12 items-center gap-3 py-2.5 text-[15px]')} data-testid="team-source" data-tier={tier}>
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

/** What the tasks hand in, at the foot of Tasks: each deliverable, its link and its review. */
function DeliverablesSection({ project, state, own, editor }: { project: TeamProject; state: TeamState; own: boolean; editor: TeamEditor | null }) {
  const restricted = project.releaseLevel === 'restricted' && !own
  const [open, setOpen] = useState<TeamDeliverable | null>(null)
  if (project.brief.deliverables.length === 0) return null
  return (
    <section className="flex scroll-mt-4 flex-col gap-2.5 pt-2" data-section="deliverables" data-testid="team-deliverables">
      <SectionLabel>Deliverables</SectionLabel>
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

function PeopleList({ label, people }: { label: string; people: { name: string; role: string }[] }) {
  if (people.length === 0) return null
  return (
    <section className="flex flex-col gap-2">
      <SectionLabel>{label}</SectionLabel>
      <ul className={cn(OUTLINE_CARD, 'px-4')}>
        {people.map((p, i) => (
          <li key={`${p.name}-${i}`} className={cn(OUTLINE_ROW_RULE, 'flex flex-col gap-0.5 py-2.5')}>
            <span className="text-[15px] font-semibold">{p.name}</span>
            <span className="text-[13px]">{p.role}</span>
          </li>
        ))}
      </ul>
    </section>
  )
}

export function TeamMembersView({ project, state, members, mentors, editor, now }: {
  project: TeamProject
  state: TeamState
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
                {u.done && <span><b>Done:</b> {u.done}</span>}
                {u.next && <span><b>Next:</b> {u.next}</span>}
                {u.blockers && <span><b>Blockers:</b> {u.blockers}</span>}
              </li>
            ))}
          </ul>
        )}
      </section>
      {writing && editor && (
        <UpdateSheet projectId={project.id} existing={current} author={editor.author} userId={editor.userId} now={now} onClose={() => setWriting(false)} />
      )}
    </div>
  )
}

// ── Brief ───────────────────────────────────────────────────────────────────

/** One part of the brief, folded under its title. */
function Fold({ title, children, open }: { title: string; children: ReactNode; open?: boolean }) {
  return (
    <details open={open} className={cn(OUTLINE_ROW_RULE, 'group')}>
      <summary className={cn('flex min-h-12 cursor-pointer list-none items-center gap-3 py-2.5 text-[15px] font-semibold [&::-webkit-details-marker]:hidden', FOCUS)}>
        <span className="flex-1">{title}</span>
        <ChevronDown className="h-4 w-4 shrink-0 transition-transform group-open:rotate-180" aria-hidden />
      </summary>
      <div className="pb-3.5 text-[15px] leading-relaxed">{children}</div>
    </details>
  )
}

/**
 * The brief, at the foot of the overview: what the partner asked for, each part
 * folded so the project's state stays on top. The research question is the
 * overview's first line, so it isn't repeated here.
 */
function BriefSection({ project }: { project: TeamProject }) {
  const b = project.brief
  const parts: [string, string][] = ([
    ['Context', b.context],
    ['Problem', b.problem],
    ['Success', b.success],
    ['Use of results', b.useOfResults],
    ...b.extra.map(s => [s.title, s.body] as [string, string]),
    ['In scope', b.inScope],
    ['Out of scope', b.outOfScope],
    ['Release', b.release],
  ] as [string, string][]).filter(([, body]) => body)
  return (
    <section className="flex scroll-mt-4 flex-col gap-2.5 pt-2" data-section="brief" data-testid="team-brief">
      <SectionLabel>The brief</SectionLabel>
      <div className={cn(OUTLINE_CARD, 'px-4')}>
        {parts.map(([title, body]) => (
          <Fold key={title} title={title}><p className="whitespace-pre-line">{body}</p></Fold>
        ))}
        {b.objectives.length > 0 && (
          <Fold title="Objectives">
            <ol className="flex list-decimal flex-col gap-1.5 pl-5">
              {b.objectives.map(o => <li key={o.id}>{o.question ?? o.title}</li>)}
            </ol>
          </Fold>
        )}
        {b.risks.length > 0 && (
          <Fold title="Top risks">
            <ul className="flex flex-col gap-3">
              {b.risks.map(r => (
                <li key={r.id} className="flex flex-col gap-0.5 text-sm leading-snug">
                  <span className="text-[15px] font-semibold">{r.risk}</span>
                  <span>{r.mitigation}</span>
                  <span className="text-[13px]">Owner: {r.owner}</span>
                </li>
              ))}
            </ul>
          </Fold>
        )}
      </div>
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
