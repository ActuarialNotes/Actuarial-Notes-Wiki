/**
 * **Team projects** (docs/team-projects.md): student teams working a real
 * partner's project from a shared brief, inside Apply. The first program is
 * CARE (McMaster Science Co-op), Winter 2027; the records are general, so
 * another program or cohort is new rows, not new code.
 *
 * This module is the model and every rule the screens draw from: where each
 * screen lives, the workspace's views, the term's timeline, the next
 * milestone, task progress, what a viewer may change, and what the overview
 * says. Pure and tested; the reads are `hooks/useTeamProjects.ts`.
 *
 * No brief is authored in the repository: the agreements are partner
 * documents, so the content lives in Supabase (`team_projects.brief`) and is
 * loaded by `scripts/team-seed.mjs` from a file kept outside the repo.
 * `parseBrief` reads that JSON defensively, field by field.
 */

// ---------------------------------------------------------------------------
// The records

export type TeamRole = 'student' | 'team-mentor' | 'lead-mentor' | 'faculty-lead' | 'program-admin' | 'steering-committee'

export interface TeamProgram {
  id: string
  name: string
  fullName: string
  host: string
  description: string
}

export interface TeamMilestone {
  id: string
  /** ISO date: the day, or the Monday of the week when `week` is set. */
  date: string
  title: string
  /** What is reviewed there. */
  reviews?: string
  /** Who attends. */
  attendees?: string
  /** Dated by the week, not the day ("week of January 18"). */
  week?: boolean
  tentative?: boolean
}

export interface TeamCohort {
  id: string
  programId: string
  /** "Winter 2027". */
  term: string
  startsOn: string
  endsOn: string
  teamSize?: string
  hoursPerStudent?: number
  milestones: TeamMilestone[]
}

export type TaskKind = 'core' | 'stretch' | 'cut-first'

export interface TeamTask {
  id: string
  /** What the task is and how it is done, in full: shown once the task is open. */
  title: string
  /** Two to four words naming the task, for its row (`taskName`). */
  short?: string
  kind: TaskKind
  /** Concept pages the task relies on, by name: each a chip that opens the page. */
  concepts: string[]
  /** For a stretch or cut-first task: when it goes ahead, or goes. */
  gate?: string
  /**
   * The milestone the task feeds (a cohort or brief milestone's id): its due
   * date. A task without one takes its objective's.
   */
  dueAt?: string
  /** What the task waits on: other tasks' ids, or data sources' ids. */
  needs?: string[]
}

export interface TeamObjective {
  id: string
  title: string
  question?: string
  /** The milestone the objective's tasks feed, unless a task names its own. */
  dueAt?: string
  tasks: TeamTask[]
}

export type DataTier = 'shared-agreement' | 'city' | 'public' | 'to-confirm'

export interface TeamDataSource {
  id: string
  name: string
  tier: DataTier
  owner?: string
  /** A public source only: shared data is never linked. */
  url?: string
  /**
   * A public source only: the vault page that describes it
   * (`Resources/Data/….md`), which the row opens in the reader instead of
   * sending the reader out. The page's own Sources section carries the link.
   */
  page?: string
  neededBy?: string
}

/** A vault page a public source may point at: a resource or concept page's path. */
export const VAULT_PAGE_PATH = /^(Resources\/[^/]+|Concepts)\/[^/]+\.md$/

export interface TeamDeliverable {
  id: string
  title: string
  description?: string
  optional?: boolean
  /** Who reviews it before release ("OCCI"). */
  reviewer?: string
}

export interface TeamRisk {
  id: string
  risk: string
  owner: string
  mitigation: string
  trigger?: string
}

export interface TeamContact {
  name: string
  role: string
  org: string
  provides?: string
  /** How to reach them, when the partner gave it for the team (the brief is read only by the cohort). */
  email?: string
  phone?: string
}

/** What a member chose to give their cohort to reach them by. Each field is optional. */
export interface ContactDetails {
  email?: string
  phone?: string
  /** An https page: LinkedIn, a website. */
  link?: string
}

/** A heading and its text, for what one project has and others don't (the representative homes). */
export interface BriefSection {
  title: string
  body: string
}

/**
 * A real photograph of the project's place, with who took it and where it was
 * found: never drawn without its credit. Kept in the brief (the database), not
 * the repository, like the rest of a partner's project.
 */
export interface TeamPhoto {
  /** An https address of the image. */
  url: string
  alt: string
  /** "Photo: Jane Doe, CC BY-SA 4.0". */
  credit: string
  /** The page the photo and its licence were read from. */
  source?: string
}

export interface TeamProjectBrief {
  /**
   * The project's photos, in order: the first leads its card (the cohort page,
   * Apply), the second heads its overview (the first again when there is one).
   * None, and the picture is a concept's figure.
   */
  photos: TeamPhoto[]
  context: string
  problem: string
  researchQuestions: string[]
  success: string
  useOfResults: string
  inScope: string
  outOfScope: string
  /** The release rule, drawn as a fixed note on Deliverables and Data. */
  release: string
  /** Wording rules, each shown where it applies. */
  wording: string[]
  priorities: string[]
  agreementUrl?: string
  agreementVersion?: string
  extra: BriefSection[]
  objectives: TeamObjective[]
  milestones: TeamMilestone[]
  dataSources: TeamDataSource[]
  deliverables: TeamDeliverable[]
  risks: TeamRisk[]
  contacts: TeamContact[]
}

export type ReleaseLevel = 'partner-review' | 'restricted'

export interface TeamProject {
  id: string
  cohortId: string
  title: string
  /** "City of Hamilton · OCCI". */
  partner: string
  releaseLevel: ReleaseLevel
  sort: number
  brief: TeamProjectBrief
}

export interface TeamMembership {
  userId: string
  cohortId: string
  /** Null for a cohort-wide role (lead mentor, faculty lead, program admin). */
  projectId: string | null
  role: TeamRole
  isProjectLead: boolean
  isDataLead: boolean
  displayName: string
  /** The contact details they gave the cohort (`set_team_contact`). */
  contact: ContactDetails
}

// The team's state, which changes every week.

export type TaskStatus = 'not-started' | 'in-progress' | 'done' | 'dropped'
export type MilestoneStatus = 'upcoming' | 'ready' | 'reviewed'
export type DeliverableStatus = 'draft' | 'mentor-reviewed' | 'partner-reviewed' | 'releasable'
export type DataRequestStatus = 'requested' | 'received' | 'deleted'

export interface TaskState {
  projectId: string
  taskId: string
  status: TaskStatus
  assignees: string[]
  /** When the row last changed (ISO), for the weekly update's draft. */
  updatedAt?: string
}

export interface MilestoneState {
  projectId: string
  milestoneId: string
  status: MilestoneStatus
  /** A link to the review's notes, set by the lead mentor. */
  notesUrl?: string | null
  /** Who recorded the partner's review, and when (the database stamps both). */
  reviewedBy?: string | null
  reviewedAt?: string | null
}

export interface TeamUpdate {
  id: string
  projectId: string
  /** The account that posted it: only they edit it. */
  authorId?: string | null
  author: string
  weekOf: string
  done: string
  next: string
  blockers: string
}

export interface DeliverableState {
  projectId: string
  deliverableId: string
  url: string | null
  status: DeliverableStatus
}

export interface DataRequest {
  projectId: string
  sourceId: string
  status: DataRequestStatus
  requestedOn: string | null
  receivedOn: string | null
  deletedOn: string | null
}

export interface TeamState {
  tasks: TaskState[]
  milestones: MilestoneState[]
  updates: TeamUpdate[]
  deliverables: DeliverableState[]
  dataRequests: DataRequest[]
}

export const EMPTY_TEAM_STATE: TeamState = { tasks: [], milestones: [], updates: [], deliverables: [], dataRequests: [] }

// ---------------------------------------------------------------------------
// Where each screen lives

/** Apply's way in: the viewer's cohort, or the join screen for an account with none. */
export const TEAM_HOME = '/apply/team'
export const TEAM_JOIN = '/apply/team/join'

export function cohortRoute(cohortId: string): string {
  return `${TEAM_HOME}/${encodeURIComponent(cohortId)}`
}

export type TeamView = 'brief' | 'tasks' | 'data' | 'code' | 'team'

/**
 * A part of the Brief a link can open on: the deliverables. Overview was a
 * view of its own until 2026-12-15 and Deliverables until 2026-12-14; their old
 * `?view=` links land on the Brief. Tasks was folded into the Brief on
 * 2026-12-15 and given its tab back the same day.
 */
export type TeamSection = 'deliverables'

/**
 * The project's views, in the order of the work: the brief (where it stands
 * and what it asks), the tasks that answer it, the data, the code, and the
 * people with their weekly updates.
 */
export const TEAM_VIEWS: readonly TeamView[] = ['brief', 'tasks', 'data', 'code', 'team']

/**
 * The views a reader has. **Code**, the team's R, Python and spreadsheet
 * workspace, is for those who can edit the project: another team reads the
 * project's progress, never its files.
 */
export function teamViewsFor(canEdit: boolean): TeamView[] {
  return TEAM_VIEWS.filter(v => v !== 'code' || canEdit)
}

export const TEAM_VIEW_LABEL: Record<TeamView, string> = {
  brief: 'Brief',
  tasks: 'Tasks',
  data: 'Data',
  code: 'Code',
  team: 'Team',
}

/** A project's workspace, opened on `view` when it isn't the brief. */
export function teamProjectRoute(cohortId: string, projectId: string, view?: TeamView | TeamSection): string {
  const base = `${cohortRoute(cohortId)}/${encodeURIComponent(projectId)}`
  return view && view !== 'brief' ? `${base}?view=${view}` : base
}

/** The view a `?view=` opens; a section opens the brief, and anything else, or a view the reader doesn't have, opens the brief too. */
export function resolveTeamView(requested: string | null, canEdit = true): TeamView {
  return teamViewsFor(canEdit).find(v => v === requested) ?? 'brief'
}

/** The section a `?view=` asks to open on, if it names one. */
export function teamSection(requested: string | null): TeamSection | null {
  return requested === 'deliverables' ? requested : null
}

// ---------------------------------------------------------------------------
// Reading the brief

const str = (v: unknown): string => (typeof v === 'string' ? v : '')
const optStr = (v: unknown): string | undefined => (typeof v === 'string' && v ? v : undefined)
const arr = (v: unknown): unknown[] => (Array.isArray(v) ? v : [])
const strs = (v: unknown): string[] => arr(v).filter((x): x is string => typeof x === 'string' && x.length > 0)
const obj = (v: unknown): Record<string, unknown> => (v && typeof v === 'object' && !Array.isArray(v) ? v as Record<string, unknown> : {})
const ISO_DATE = /^\d{4}-\d{2}-\d{2}$/

function parseMilestone(v: unknown): TeamMilestone | null {
  const m = obj(v)
  const id = str(m.id), date = str(m.date), title = str(m.title)
  if (!id || !ISO_DATE.test(date) || !title) return null
  return { id, date, title, reviews: optStr(m.reviews), attendees: optStr(m.attendees), week: m.week === true || undefined, tentative: m.tentative === true || undefined }
}

const TASK_KINDS: readonly TaskKind[] = ['core', 'stretch', 'cut-first']
const TIERS: readonly DataTier[] = ['shared-agreement', 'city', 'public', 'to-confirm']

export function parseMilestones(v: unknown): TeamMilestone[] {
  return arr(v).map(parseMilestone).filter((m): m is TeamMilestone => !!m).sort((a, b) => a.date.localeCompare(b.date))
}

/** A project's brief from its JSONB, or null when it has no objectives to work. */
/** A brief's photo: an https image with its alt text and credit, or nothing. */
export function parsePhoto(v: unknown): TeamPhoto | undefined {
  const r = obj(v)
  const url = str(r.url)
  const credit = str(r.credit)
  if (!url.startsWith('https://') || !credit) return undefined
  const source = str(r.source)
  return { url, alt: str(r.alt), credit, source: source.startsWith('https://') ? source : undefined }
}

/** A brief's photos: `photos`, an array, after a single `photo`; each one parsed, the rest dropped. */
export function parsePhotos(b: Record<string, unknown>): TeamPhoto[] {
  return [b.photo, ...arr(b.photos)].map(parsePhoto).filter((x): x is TeamPhoto => !!x)
}

/** The photo that heads a project's overview: its second, else its first. */
export function overviewPhoto(photos: TeamPhoto[]): TeamPhoto | undefined {
  return photos[1] ?? photos[0]
}

export function parseBrief(v: unknown): TeamProjectBrief | null {
  const b = obj(v)
  const objectives = arr(b.objectives).map(o => {
    const r = obj(o)
    const tasks = arr(r.tasks).map(t => {
      const tt = obj(t)
      const kind = TASK_KINDS.find(k => k === tt.kind) ?? 'core'
      const needs = strs(tt.needs)
      return {
        id: str(tt.id), title: str(tt.title), short: optStr(tt.short), kind, concepts: strs(tt.concepts), gate: optStr(tt.gate),
        dueAt: optStr(tt.dueAt) ?? optStr(r.dueAt), needs: needs.length ? needs : undefined,
      }
    }).filter(t => t.id && t.title)
    return { id: str(r.id), title: str(r.title), question: optStr(r.question), dueAt: optStr(r.dueAt), tasks }
  }).filter(o => o.id && o.title)
  if (objectives.length === 0) return null
  return {
    photos: parsePhotos(b),
    context: str(b.context),
    problem: str(b.problem),
    researchQuestions: strs(b.researchQuestions),
    success: str(b.success),
    useOfResults: str(b.useOfResults),
    inScope: str(b.inScope),
    outOfScope: str(b.outOfScope),
    release: str(b.release),
    wording: strs(b.wording),
    priorities: strs(b.priorities),
    agreementUrl: optStr(b.agreementUrl),
    agreementVersion: optStr(b.agreementVersion),
    extra: arr(b.extra).map(s => ({ title: str(obj(s).title), body: str(obj(s).body) })).filter(s => s.title && s.body),
    objectives,
    milestones: parseMilestones(b.milestones),
    dataSources: arr(b.dataSources).map(d => {
      const r = obj(d)
      const tier = TIERS.find(t => t === r.tier) ?? 'public'
      // Shared data is never linked, whatever the file says.
      const url = tier === 'public' ? optStr(r.url) : undefined
      const pagePath = tier === 'public' ? optStr(r.page) : undefined
      const page = pagePath && VAULT_PAGE_PATH.test(pagePath) && !pagePath.split('/').includes('..') ? pagePath : undefined
      return { id: str(r.id), name: str(r.name), tier, owner: optStr(r.owner), url, page, neededBy: ISO_DATE.test(str(r.neededBy)) ? str(r.neededBy) : undefined }
    }).filter(d => d.id && d.name),
    deliverables: arr(b.deliverables).map(d => {
      const r = obj(d)
      return { id: str(r.id), title: str(r.title), description: optStr(r.description), optional: r.optional === true || undefined, reviewer: optStr(r.reviewer) }
    }).filter(d => d.id && d.title),
    risks: arr(b.risks).map(d => {
      const r = obj(d)
      return { id: str(r.id), risk: str(r.risk), owner: str(r.owner), mitigation: str(r.mitigation), trigger: optStr(r.trigger) }
    }).filter(r => r.id && r.risk),
    contacts: arr(b.contacts).map(d => {
      const r = obj(d)
      const email = optStr(r.email)?.trim()
      const phone = optStr(r.phone)?.trim()
      return {
        name: str(r.name), role: str(r.role), org: str(r.org), provides: optStr(r.provides),
        email: email && isEmail(email) ? email : undefined,
        phone: phone && isPhone(phone) ? phone : undefined,
      }
    }).filter(c => c.name && c.role),
  }
}

// ---------------------------------------------------------------------------
// The brief, as a student reads it

/** One part of the brief: prose, two labelled halves, or a list. */
export type BriefPart =
  | { kind: 'text'; title: string; body: string }
  | { kind: 'scope'; title: string; inScope: string; outOfScope: string }
  | { kind: 'objectives'; title: string; items: string[] }
  | { kind: 'risks'; title: string; risks: TeamRisk[] }

export interface BriefGroup {
  id: 'ask' | 'background' | 'boundaries' | 'risks'
  title: string
  parts: BriefPart[]
}

/**
 * The brief in the order a student needs it: what is asked (the problem, the
 * objectives, what done looks like), the background behind it, the limits on
 * the work, then what could go wrong. A part with nothing in it is left out,
 * and so is a group with no parts.
 */
export function briefGroups(b: TeamProjectBrief): BriefGroup[] {
  const text = (title: string, body: string): BriefPart[] => (body ? [{ kind: 'text', title, body }] : [])
  const groups: BriefGroup[] = [
    {
      id: 'ask',
      title: 'What you are asked',
      parts: [
        ...text('Problem', b.problem),
        ...(b.objectives.length > 0
          ? [{ kind: 'objectives' as const, title: 'Objectives', items: b.objectives.map(o => o.question ?? o.title) }]
          : []),
        ...text('What success looks like', b.success),
      ],
    },
    {
      id: 'background',
      title: 'Background',
      parts: [
        ...text('Context', b.context),
        ...text('Who uses the results', b.useOfResults),
        ...b.extra.flatMap(s => text(s.title, s.body)),
      ],
    },
    {
      id: 'boundaries',
      title: 'Boundaries',
      parts: [
        ...(b.inScope || b.outOfScope ? [{ kind: 'scope' as const, title: 'Scope', inScope: b.inScope, outOfScope: b.outOfScope }] : []),
        ...text('Release', b.release),
      ],
    },
    {
      id: 'risks',
      title: 'Risks',
      parts: b.risks.length > 0 ? [{ kind: 'risks', title: 'Top risks', risks: b.risks }] : [],
    },
  ]
  return groups.filter(g => g.parts.length > 0)
}

/**
 * The Brief's sections, in the order of PCPA's project materials
 * (`components/project/BriefView.tsx`): the problem, what the partner says
 * around it, the scope, the data, then the work (tasks), what is handed in,
 * and the risks with the agreement. Each is a folded card that says in one
 * line what is inside; a section with nothing in it is left out.
 */
export type BriefSectionId = 'problem' | 'background' | 'scope' | 'data' | 'deliverables' | 'risks'

export interface BriefSectionSpec {
  id: BriefSectionId
  title: string
  /** The outline's name for it. */
  short: string
  /** One line of what the folded card holds. */
  summary: string
}

const plural = (n: number, one: string, many = `${one}s`) => `${n} ${n === 1 ? one : many}`

export function briefSections(project: TeamProject, state: TeamState, milestones: TeamMilestone[] = []): BriefSectionSpec[] {
  const b = project.brief
  const out: BriefSectionSpec[] = []
  const firstSentence = (text: string) => text.trim().split(/(?<=[.?!])\s/)[0] ?? ''
  if (b.problem || b.researchQuestions.length || b.success) {
    out.push({ id: 'problem', title: 'The problem', short: 'Problem', summary: b.researchQuestions[0] ?? firstSentence(b.problem) })
  }
  const background = [b.context && 'Context', b.useOfResults && 'Who uses the results', ...b.extra.filter(e => e.body).map(e => e.title)].filter(Boolean) as string[]
  if (background.length) out.push({ id: 'background', title: 'Background', short: 'Background', summary: background.join(' · ') })
  if (b.inScope || b.outOfScope || b.release) {
    out.push({ id: 'scope', title: 'Scope', short: 'Scope', summary: b.release ? 'What is in, what is out, and what may be released' : 'What is in and what is out' })
  }
  if (b.dataSources.length) {
    const requested = b.dataSources.filter(s => s.tier === 'shared-agreement' || s.tier === 'city')
    const received = requested.filter(s => {
      const st = dataRequest(state, project.id, s.id)?.status
      return st === 'received' || st === 'deleted'
    }).length
    out.push({
      id: 'data', title: 'Data sets', short: 'Data',
      summary: requested.length ? `${plural(b.dataSources.length, 'source')} · ${received} of ${requested.length} requested in` : plural(b.dataSources.length, 'source'),
    })
  }
  if (b.deliverables.length || milestones.length) {
    const t = deliverablesTally(project, state)
    const parts = [b.deliverables.length && `${plural(b.deliverables.length, 'deliverable')}, ${t.done} releasable`, milestones.length && plural(milestones.length, 'milestone')].filter(Boolean)
    out.push({ id: 'deliverables', title: 'What to hand in', short: 'Deliverables', summary: parts.join(' · ') })
  }
  if (b.risks.length || b.agreementUrl) {
    out.push({ id: 'risks', title: 'Risks and agreement', short: 'Risks', summary: [b.risks.length && plural(b.risks.length, 'risk'), b.agreementUrl && 'the agreement'].filter(Boolean).join(' and ') })
  }
  return out
}

/** The objective the Tasks view opens on: the one holding the task up next, else the first not finished. */
export function currentObjectiveId(project: TeamProject, state: TeamState, milestones: TeamMilestone[] = []): string | null {
  const next = upNextTask(project, state, milestones)
  const objectives = project.brief.objectives
  const holding = next && objectives.find(o => o.tasks.some(t => t.id === next.id))
  if (holding) return holding.id
  const unfinished = objectives.find(o => objectivePips(project, state, o).some(s => s !== 'done'))
  return (unfinished ?? objectives[0])?.id ?? null
}

/** The objective a task sits under. */
export function objectiveOfTask(project: TeamProject, taskId: string): string | null {
  return project.brief.objectives.find(o => o.tasks.some(t => t.id === taskId))?.id ?? null
}

// ---------------------------------------------------------------------------
// Dates

const DAY = 86_400_000

/** The local calendar day of `now`, as an ISO date. */
export function localDay(now: number): string {
  const d = new Date(now)
  const pad = (n: number) => String(n).padStart(2, '0')
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`
}

const dayNumber = (iso: string) => {
  const [y, m, d] = iso.split('-').map(Number)
  return Math.round(Date.UTC(y, m - 1, d) / DAY)
}

/** Whole days from `from` to `to` (negative when `to` has passed). */
export function daysBetween(from: string, to: string): number {
  return dayNumber(to) - dayNumber(from)
}

const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']

/** "Mar 5", or "Week of Apr 5" for a milestone dated by its week. */
export function milestoneDate(m: Pick<TeamMilestone, 'date' | 'week'>): string {
  const [, mo, d] = m.date.split('-').map(Number)
  const day = `${MONTHS[mo - 1]} ${d}`
  return m.week ? `Week of ${day}` : day
}

/** "today", "tomorrow", "in 13 days", "3 days ago". */
export function relativeDays(days: number): string {
  if (days === 0) return 'today'
  if (days === 1) return 'tomorrow'
  if (days === -1) return 'yesterday'
  return days > 0 ? `in ${days} days` : `${-days} days ago`
}

// ---------------------------------------------------------------------------
// The term

/** The cohort's milestones and a project's own, in date order. */
export function projectMilestones(cohort: TeamCohort, project?: TeamProject): TeamMilestone[] {
  return [...cohort.milestones, ...(project?.brief.milestones ?? [])].sort((a, b) => a.date.localeCompare(b.date))
}

export interface TimelinePoint {
  milestone: TeamMilestone
  /** Where it sits along the term, 0 to 100. */
  pct: number
  passed: boolean
}

export interface TermTimeline {
  points: TimelinePoint[]
  /** Where today sits along the term, 0 to 100 (clamped to the ends). */
  todayPct: number
  /** Week of the term, from 1; 0 before it starts. */
  week: number
  weeks: number
  phase: 'before' | 'during' | 'after'
  /** The term's first day and its last (the later of its end and its last milestone), ISO. */
  start: string
  end: string
}

/** The term as one line: every milestone placed by its date, today marked. */
export function termTimeline(cohort: TeamCohort, milestones: TeamMilestone[], now: number): TermTimeline {
  const today = localDay(now)
  const start = cohort.startsOn
  const end = milestones.reduce((latest, m) => (m.date > latest ? m.date : latest), cohort.endsOn)
  const span = Math.max(1, daysBetween(start, end))
  const at = (iso: string) => Math.max(0, Math.min(100, (100 * daysBetween(start, iso)) / span))
  const sinceStart = daysBetween(start, today)
  return {
    points: milestones.map(m => ({ milestone: m, pct: at(m.date), passed: m.date < today })),
    todayPct: at(today),
    week: sinceStart < 0 ? 0 : Math.floor(sinceStart / 7) + 1,
    weeks: Math.ceil((span + 1) / 7),
    phase: today < start ? 'before' : today > end ? 'after' : 'during',
    start,
    end,
  }
}

/** Milestones close enough on the line to draw as one mark: their place, and which points. */
export interface TimelineCluster {
  pct: number
  /** Indexes into `TermTimeline.points`, in date order. */
  points: number[]
  passed: boolean
}

/**
 * The points as marks that can be told apart: a point within `gap` (percent of
 * the line) of the cluster before it joins that cluster, drawn at its first
 * point. A cluster is passed only when every point in it is.
 */
export function timelineClusters(points: TimelinePoint[], gap = 4): TimelineCluster[] {
  const out: TimelineCluster[] = []
  points.forEach((p, i) => {
    const last = out[out.length - 1]
    if (last && p.pct - last.pct < gap) {
      last.points.push(i)
      last.passed = last.passed && p.passed
    } else out.push({ pct: p.pct, points: [i], passed: p.passed })
  })
  return out
}

/** The first of each month inside the term, placed along the line: "Feb" at 19. */
export function timelineMonths(timeline: Pick<TermTimeline, 'start' | 'end'>): { label: string; pct: number }[] {
  const span = Math.max(1, daysBetween(timeline.start, timeline.end))
  const [y0, m0] = timeline.start.split('-').map(Number)
  const out: { label: string; pct: number }[] = []
  for (let i = 1; ; i++) {
    const y = y0 + Math.floor((m0 - 1 + i) / 12)
    const m = ((m0 - 1 + i) % 12) + 1
    const iso = `${y}-${String(m).padStart(2, '0')}-01`
    if (iso > timeline.end) break
    out.push({ label: MONTHS[m - 1], pct: (100 * daysBetween(timeline.start, iso)) / span })
  }
  return out
}

/** A cohort's name as the reader knows it: "CARE Winter 2027". */
export function cohortName(cohort: Pick<TeamCohort, 'term'>, program?: Pick<TeamProgram, 'name'>): string {
  return program ? `${program.name} ${cohort.term}` : cohort.term
}

/** Where the term stands, in one line: "Starts Jan 11 · in 27 days", "Week 6 of 16", "The term is over". */
export function termHeadline(timeline: TermTimeline, cohort: Pick<TeamCohort, 'startsOn'>, now: number): string {
  if (timeline.phase === 'after') return 'The term is over'
  if (timeline.phase === 'during') return `Week ${timeline.week} of ${timeline.weeks}`
  return `Starts ${milestoneDate({ date: cohort.startsOn })} · ${relativeDays(daysBetween(localDay(now), cohort.startsOn))}`
}

/** The first milestone on or after today, and how far off it is. */
export function nextMilestone(milestones: TeamMilestone[], now: number): { milestone: TeamMilestone; days: number } | null {
  const today = localDay(now)
  const next = milestones.find(m => m.date >= today)
  return next ? { milestone: next, days: daysBetween(today, next.date) } : null
}

// ---------------------------------------------------------------------------
// Who the viewer is

/** The viewer's memberships in one cohort. */
export function membershipsIn(memberships: TeamMembership[], userId: string, cohortId: string): TeamMembership[] {
  return memberships.filter(m => m.userId === userId && m.cohortId === cohortId)
}

/** The cohort `/apply/team` opens: the one the viewer last joined, or the first. */
export function homeCohort(memberships: TeamMembership[], userId: string): string | null {
  const mine = memberships.filter(m => m.userId === userId)
  return mine.length ? mine[mine.length - 1].cohortId : null
}

/** The viewer's own project in a cohort, if they are on a team. */
export function ownProjectId(memberships: TeamMembership[], userId: string, cohortId: string): string | null {
  return membershipsIn(memberships, userId, cohortId).find(m => m.projectId)?.projectId ?? null
}

const COHORT_WIDE: readonly TeamRole[] = ['lead-mentor', 'faculty-lead', 'program-admin', 'steering-committee']

/** Whether the viewer sees a cohort as a whole (no project of their own to put first). */
export function isCohortWide(memberships: TeamMembership[], userId: string, cohortId: string): boolean {
  return membershipsIn(memberships, userId, cohortId).some(m => COHORT_WIDE.includes(m.role))
}

/**
 * Whether the viewer may change a project's records: its own students and
 * team mentors, and the cohort's lead mentor and program admins. The faculty
 * lead comments only (v1), and another team reads. The database enforces the
 * same rule (`team_can_edit_project`).
 */
export function canEditProject(memberships: TeamMembership[], userId: string, project: Pick<TeamProject, 'id' | 'cohortId'>): boolean {
  return membershipsIn(memberships, userId, project.cohortId).some(m =>
    m.role === 'lead-mentor' || m.role === 'program-admin'
    || ((m.role === 'student' || m.role === 'team-mentor') && m.projectId === project.id))
}

/** Whether the viewer is on this project's team (and so not reading another team's). */
export function isOwnProject(memberships: TeamMembership[], userId: string, project: Pick<TeamProject, 'id' | 'cohortId'>): boolean {
  return membershipsIn(memberships, userId, project.cohortId).some(m => m.projectId === project.id)
}

/** The cohort's projects with the viewer's own first, then in the order the cohort lists them. */
export function orderProjects(projects: TeamProject[], ownId: string | null): TeamProject[] {
  return [...projects].sort((a, b) => Number(b.id === ownId) - Number(a.id === ownId) || a.sort - b.sort || a.title.localeCompare(b.title))
}

export const TEAM_ROLE_LABEL: Record<TeamRole, string> = {
  student: 'Student',
  'team-mentor': 'Team mentor',
  'lead-mentor': 'Lead mentor',
  'faculty-lead': 'Faculty lead',
  'program-admin': 'Program admin',
  'steering-committee': 'Steering committee',
}

/** What one member is on the team: "Project lead", "Data lead", "Student", "Team mentor". */
export function memberRole(m: TeamMembership): string {
  const leads = [m.isProjectLead && 'Project lead', m.isDataLead && 'Data lead'].filter(Boolean)
  return leads.length ? leads.join(', ') : TEAM_ROLE_LABEL[m.role]
}

// ---------------------------------------------------------------------------
// Progress

export const TASK_STATUS_LABEL: Record<TaskStatus, string> = {
  'not-started': 'Not started',
  'in-progress': 'In progress',
  done: 'Done',
  dropped: 'Dropped',
}

export function taskStatus(state: TeamState, projectId: string, taskId: string): TaskStatus {
  return state.tasks.find(t => t.projectId === projectId && t.taskId === taskId)?.status ?? 'not-started'
}

export function taskAssignees(state: TeamState, projectId: string, taskId: string): string[] {
  return state.tasks.find(t => t.projectId === projectId && t.taskId === taskId)?.assignees ?? []
}

export interface Progress {
  done: number
  /** Tasks still in the plan: a dropped one counts for neither. */
  total: number
}

export function objectiveProgress(project: TeamProject, state: TeamState): { objective: TeamObjective; progress: Progress }[] {
  return project.brief.objectives.map(objective => {
    const statuses = objective.tasks.map(t => taskStatus(state, project.id, t.id))
    return {
      objective,
      progress: { done: statuses.filter(s => s === 'done').length, total: statuses.filter(s => s !== 'dropped').length },
    }
  })
}

/** A task's name on its row: its short title, else its title. */
export function taskName(task: TeamTask): string {
  return task.short ?? task.title
}

/** Each task's status in brief order, a dropped one left out: one pip each beside a section's title. */
export function objectivePips(project: TeamProject, state: TeamState, objective: TeamObjective): TaskStatus[] {
  return objective.tasks.map(t => taskStatus(state, project.id, t.id)).filter(s => s !== 'dropped')
}

/**
 * The task to do next: the first one in progress, else the first not
 * started, in brief order. A stretch or cut-first task waits until every core
 * task is done or dropped. Null once nothing is left.
 */
export function upNextTask(project: TeamProject, state: TeamState, milestones: TeamMilestone[] = []): TeamTask | null {
  const tasks = project.brief.objectives.flatMap(o => o.tasks)
  const open = (t: TeamTask) => {
    const s = taskStatus(state, project.id, t.id)
    return (s === 'not-started' || s === 'in-progress') && taskBlockers(project, state, t).length === 0
  }
  const core = tasks.filter(t => t.kind === 'core' && open(t))
  const pool = core.length ? core : tasks.filter(open)
  const under = pool.find(t => taskStatus(state, project.id, t.id) === 'in-progress')
  if (under) return under
  // The earliest due first; a task with no due date keeps its place after them.
  const dueDay = (t: TeamTask) => taskDue(t, milestones)?.date ?? '9999-12-31'
  return [...pool].sort((x, y) => dueDay(x).localeCompare(dueDay(y)))[0] ?? null
}

// ---------------------------------------------------------------------------
// Due dates and what a task waits on

/** The milestone a task is due at, if its brief names one that exists. */
export function taskDue(task: TeamTask, milestones: TeamMilestone[]): TeamMilestone | null {
  return task.dueAt ? milestones.find(m => m.id === task.dueAt) ?? null : null
}

export type DueState = 'none' | 'upcoming' | 'soon' | 'late'

/** Days before a due date when an open task is flagged as due soon. */
export const DUE_SOON_DAYS = 7

/**
 * Where an open task stands against its due date: `late` once the milestone's
 * day (or its week) has passed, `soon` within a week of it, else `upcoming`.
 * A done or dropped task, or one with no due date, is `none`.
 */
export function taskDueState(task: TeamTask, status: TaskStatus, milestones: TeamMilestone[], now: number): { state: DueState; milestone: TeamMilestone | null; days: number } {
  const milestone = taskDue(task, milestones)
  if (!milestone || status === 'done' || status === 'dropped') return { state: 'none', milestone, days: 0 }
  const last = milestone.week ? 6 : 0
  const days = daysBetween(localDay(now), milestone.date)
  if (days + last < 0) return { state: 'late', milestone, days: days + last }
  return { state: days <= DUE_SOON_DAYS ? 'soon' : 'upcoming', milestone, days }
}

/** "Due Steering Committee 1 · in 4 days", "… · 2 days late", or the date when it is further off. */
export function dueLine(due: ReturnType<typeof taskDueState>): string | null {
  if (!due.milestone) return null
  const head = `Due ${due.milestone.title}`
  if (due.state === 'late') return `${head} · ${-due.days === 1 ? '1 day' : `${-due.days} days`} late`
  if (due.state === 'soon') return `${head} · ${relativeDays(due.days)}`
  return `${head} · ${milestoneDate(due.milestone)}`
}

/**
 * What an open task still waits on, by name: each task it needs that isn't done
 * or dropped, and each data source it needs that is shared, from the City or to
 * be confirmed, and not yet received. A public source never blocks. A name the
 * brief doesn't define is left out.
 */
export function taskBlockers(project: TeamProject, state: TeamState, task: TeamTask): string[] {
  if (!task.needs?.length) return []
  const tasks = project.brief.objectives.flatMap(o => o.tasks)
  const out: string[] = []
  for (const id of task.needs) {
    const other = tasks.find(t => t.id === id)
    if (other) {
      const st = taskStatus(state, project.id, other.id)
      if (st !== 'done' && st !== 'dropped') out.push(taskName(other))
      continue
    }
    const source = project.brief.dataSources.find(d => d.id === id)
    if (!source || source.tier === 'public') continue
    const status = dataRequest(state, project.id, source.id)?.status
    if (status !== 'received' && status !== 'deleted') {
      out.push(source.neededBy ? `${source.name} (needed by ${milestoneDate({ date: source.neededBy })})` : source.name)
    }
  }
  return out
}

/** "Waiting on Flood calls (needed by Feb 1)", for an open task that is blocked. */
export function blockedLine(blockers: string[]): string | null {
  return blockers.length ? `Waiting on ${blockers.join('; ')}` : null
}

/**
 * This week's update, drafted from the record for its author to correct:
 * Done, the tasks finished since Monday; Next, the tasks under way and the one
 * up next, with their due dates; Blockers, the blocked tasks, the late ones and
 * the data past its needed-by date. Lines are one to a row.
 */
export function draftUpdate(project: TeamProject, state: TeamState, milestones: TeamMilestone[], names: Map<string, string>, now: number): { done: string; next: string; blockers: string } {
  const week = weekStart(now)
  const tasks = project.brief.objectives.flatMap(o => o.tasks)
  const who = (t: TeamTask) => {
    const people = taskAssignees(state, project.id, t.id).map(id => names.get(id)).filter((n): n is string => !!n)
    return people.length ? ` (${people.join(', ')})` : ''
  }
  const record = (t: TeamTask) => state.tasks.find(r => r.projectId === project.id && r.taskId === t.id)
  const done = tasks.filter(t => {
    const r = record(t)
    return r?.status === 'done' && !!r.updatedAt && localDay(new Date(r.updatedAt).getTime()) >= week
  }).map(t => `${taskName(t)}${who(t)}`)

  const upNext = upNextTask(project, state, milestones)
  const nextTasks = tasks.filter(t => taskStatus(state, project.id, t.id) === 'in-progress' && taskBlockers(project, state, t).length === 0)
  if (upNext && !nextTasks.includes(upNext)) nextTasks.push(upNext)
  const next = nextTasks.map(t => {
    const due = taskDueState(t, taskStatus(state, project.id, t.id), milestones, now)
    return `${taskName(t)}${who(t)}${due.milestone ? ` · due ${due.milestone.title}, ${milestoneDate(due.milestone)}` : ''}`
  })

  const blockers: string[] = []
  for (const t of tasks) {
    const st = taskStatus(state, project.id, t.id)
    if (st !== 'not-started' && st !== 'in-progress') continue
    const waits = taskBlockers(project, state, t)
    const due = taskDueState(t, st, milestones, now)
    if (waits.length) blockers.push(`${taskName(t)}: waiting on ${waits.join('; ')}`)
    else if (due.state === 'late' && due.milestone && t.kind === 'core') {
      blockers.push(`${taskName(t)}: ${-due.days === 1 ? '1 day' : `${-due.days} days`} past ${due.milestone.title}`)
    }
  }
  for (const source of project.brief.dataSources) {
    if (dataSourceTone(source, dataRequest(state, project.id, source.id), now) !== 'late') continue
    const line = `${source.name}: needed by ${milestoneDate({ date: source.neededBy! })}, not in yet`
    if (!blockers.some(b => b.includes(source.name))) blockers.push(line)
  }
  return { done: done.join('\n'), next: next.join('\n'), blockers: blockers.join('\n') }
}

/** A member's initials for their face on a task's row: "Ada Lovelace" → "AL". */
export function initials(name: string): string {
  const words = name.trim().split(/\s+/).filter(Boolean)
  if (words.length === 0) return '?'
  const letters = words.length === 1 ? words[0].slice(0, 2) : words[0][0] + words[words.length - 1][0]
  return letters.toUpperCase()
}

export function projectProgress(project: TeamProject, state: TeamState): Progress {
  return objectiveProgress(project, state).reduce((sum, o) => ({ done: sum.done + o.progress.done, total: sum.total + o.progress.total }), { done: 0, total: 0 })
}

/** "2 of 8 tasks". */
export function progressLabel(p: Progress, noun = 'tasks'): string {
  return `${p.done} of ${p.total} ${noun}`
}

export const DELIVERABLE_STATUS_LABEL: Record<DeliverableStatus | 'none', string> = {
  none: 'Not linked',
  draft: 'Draft',
  'mentor-reviewed': 'Mentor reviewed',
  'partner-reviewed': 'Partner reviewed',
  releasable: 'Releasable',
}

export function deliverableState(state: TeamState, projectId: string, deliverableId: string): DeliverableState | null {
  return state.deliverables.find(d => d.projectId === projectId && d.deliverableId === deliverableId) ?? null
}

export const DATA_TIER_LABEL: Record<DataTier, string> = {
  'shared-agreement': 'Shared under agreement',
  city: 'From the City',
  public: 'Public',
  'to-confirm': 'To confirm with the partner',
}

export function dataRequest(state: TeamState, projectId: string, sourceId: string): DataRequest | null {
  return state.dataRequests.find(r => r.projectId === projectId && r.sourceId === sourceId) ?? null
}

/** What a non-public source's row says: where its request stands, or when it is needed by. */
export function dataSourceStatus(source: TeamDataSource, request: DataRequest | null): string {
  if (request?.status === 'deleted') return 'Deleted'
  if (request?.status === 'received') return 'Received'
  if (request?.status === 'requested') return 'Requested'
  if (source.tier === 'to-confirm') return 'Open'
  return source.neededBy ? `Needed by ${milestoneDate({ date: source.neededBy })}` : 'Not requested'
}

// Status colours

/**
 * Where an action stands, as one of five tones every status in a project is
 * drawn in: `todo` (nothing yet, ink), `active` (under way), `review` (waiting
 * on someone to review or send it), `done` and `late` (its date has passed and
 * it isn't done). A dropped task or deleted data is `todo`: nothing to act on.
 */
export type StatusTone = 'todo' | 'active' | 'review' | 'done' | 'late'

export const TASK_TONE: Record<TaskStatus, StatusTone> = {
  'not-started': 'todo',
  'in-progress': 'active',
  done: 'done',
  dropped: 'todo',
}

export const DELIVERABLE_TONE: Record<DeliverableStatus | 'none', StatusTone> = {
  none: 'todo',
  draft: 'active',
  'mentor-reviewed': 'review',
  'partner-reviewed': 'review',
  releasable: 'done',
}

/**
 * A milestone's tone: waiting once the team marks it ready, done once
 * reviewed, and late while still Upcoming after its day (or its week's last
 * day) has passed.
 */
export function milestoneTone(m: Pick<TeamMilestone, 'date' | 'week'>, status: MilestoneStatus, now: number): StatusTone {
  if (status === 'reviewed') return 'done'
  if (status === 'ready') return 'review'
  return daysBetween(m.date, localDay(now)) > (m.week ? 6 : 0) ? 'late' : 'todo'
}

/** A milestone's pill: its status, or Overdue when it is late. */
export function milestonePill(m: Pick<TeamMilestone, 'date' | 'week'>, status: MilestoneStatus, now: number): { label: string; tone: StatusTone } {
  const tone = milestoneTone(m, status, now)
  return { tone, label: tone === 'late' ? 'Overdue' : MILESTONE_STATUS_LABEL[status] }
}

/** A data source's tone: waiting while requested, late once it was needed and isn't in. */
export function dataSourceTone(source: TeamDataSource, request: DataRequest | null, now: number): StatusTone {
  if (request?.status === 'received') return 'done'
  if (request?.status === 'deleted') return 'todo'
  if (source.neededBy && daysBetween(source.neededBy, localDay(now)) > 0) return 'late'
  return request?.status === 'requested' ? 'review' : 'todo'
}

/** Shared data received and not yet deleted: what handover has to clear. */
export function dataToDelete(project: TeamProject, state: TeamState): TeamDataSource[] {
  return project.brief.dataSources.filter(s =>
    (s.tier === 'shared-agreement' || s.tier === 'city') && dataRequest(state, project.id, s.id)?.status === 'received')
}

/** The project's updates, newest first. */
export function updatesNewestFirst(state: TeamState, projectId: string): TeamUpdate[] {
  return state.updates.filter(u => u.projectId === projectId).sort((a, b) => b.weekOf.localeCompare(a.weekOf))
}

// ---------------------------------------------------------------------------
// The brief's status rows: one per part of the project, each saying where it stands there

/** The deliverables that count (none optional), and how many are releasable. */
export function deliverablesTally(project: TeamProject, state: TeamState): Progress {
  const counted = project.brief.deliverables.filter(d => !d.optional)
  const done = counted.filter(d => deliverableState(state, project.id, d.id)?.status === 'releasable').length
  return { done, total: counted.length }
}

export interface OverviewRow {
  /** Where the row opens: another view. */
  view: TeamView
  title: string
  value: string
  body: string
}

/**
 * The Brief's status rows: what stands elsewhere in the project (the newest
 * blocker, the data, the handover). The tasks and deliverables are sections of
 * the Brief itself, so they carry their counts in their own headings
 * (`deliverablesTally`, `projectProgress`) rather than a row pointing down.
 */
export function overviewRows(project: TeamProject, state: TeamState): OverviewRow[] {
  const rows: OverviewRow[] = []
  const latest = updatesNewestFirst(state, project.id)[0]
  if (latest?.blockers.trim()) {
    rows.push({ view: 'team', title: 'Blockers', value: milestoneDate({ date: latest.weekOf, week: true }), body: latest.blockers.trim() })
  }

  const requested = project.brief.dataSources.filter(s => s.tier === 'shared-agreement' || s.tier === 'city')
  if (requested.length) {
    const received = requested.filter(s => {
      const status = dataRequest(state, project.id, s.id)?.status
      return status === 'received' || status === 'deleted'
    })
    const waiting = requested.filter(s => !received.includes(s))
    rows.push({
      view: 'data',
      title: 'Data',
      value: `${received.length} of ${requested.length} in`,
      body: waiting.length
        ? `Waiting on ${waiting.map(s => s.name).join('; ')}.`
        : 'Everything requested has arrived.',
    })
  }

  const toDelete = dataToDelete(project, state)
  if (toDelete.length) {
    rows.push({ view: 'data', title: 'Handover', value: `${toDelete.length} to delete`, body: `Delete working copies of ${toDelete.map(s => s.name).join('; ')}.` })
  }
  return rows
}

/** The Apply card's line under the project: its next milestone, or how the term stands. */
export function nextLine(milestones: TeamMilestone[], now: number): string {
  const next = nextMilestone(milestones, now)
  if (!next) return 'The term is over.'
  return `Next: ${next.milestone.title} · ${milestoneDate(next.milestone)} · ${relativeDays(next.days)}`
}

// ---------------------------------------------------------------------------
// Phase 2: what the viewer may change, mirroring the database's rules
// (supabase/migrations/20261216_team_projects_edits.sql). The database decides;
// these only keep the screens from offering a change it would refuse.

/** The cohort's lead mentor or a program admin: who records a partner's review. */
export function isCohortAdmin(memberships: TeamMembership[], userId: string, cohortId: string): boolean {
  return membershipsIn(memberships, userId, cohortId).some(m => m.role === 'lead-mentor' || m.role === 'program-admin')
}

/** The project's own team mentor, or the cohort's lead mentor or a program admin. */
export function isProjectMentor(memberships: TeamMembership[], userId: string, project: Pick<TeamProject, 'id' | 'cohortId'>): boolean {
  return isCohortAdmin(memberships, userId, project.cohortId)
    || membershipsIn(memberships, userId, project.cohortId).some(m => m.role === 'team-mentor' && m.projectId === project.id)
}

/** The project's team, the people a task can be assigned to. */
export function projectTeam(memberships: TeamMembership[], projectId: string): TeamMembership[] {
  return memberships.filter(m => m.projectId === projectId && (m.role === 'student' || m.role === 'team-mentor'))
}

export const TASK_STATUSES: readonly TaskStatus[] = ['not-started', 'in-progress', 'done', 'dropped']

/** A link the database keeps: https only. Leading and trailing spaces aside. */
export function isLink(url: string): boolean {
  const u = url.trim()
  if (!/^https:\/\//i.test(u)) return false
  try { return !!new URL(u).hostname } catch { return false }
}

// Weekly updates

/** The Monday that starts `now`'s week, as an ISO date: what an update is dated by. */
export function weekStart(now: number): string {
  const d = new Date(now)
  const back = (d.getDay() + 6) % 7
  return localDay(new Date(d.getFullYear(), d.getMonth(), d.getDate() - back, 12).getTime())
}

/** This week's update for the project, if one is posted. */
export function thisWeeksUpdate(state: TeamState, projectId: string, now: number): TeamUpdate | null {
  const week = weekStart(now)
  return state.updates.find(u => u.projectId === projectId && u.weekOf === week) ?? null
}

/** Whether the viewer may edit an update: only the account that posted it. */
export function canEditUpdate(update: TeamUpdate, userId: string): boolean {
  return !!update.authorId && update.authorId === userId
}

/** The cohort card's line for a mentor: this week's update, or that there is none. */
export function updateLine(state: TeamState, projectId: string, now: number): string {
  const update = thisWeeksUpdate(state, projectId, now)
  if (!update) return 'No update this week'
  const blockers = update.blockers.trim() ? ' · Blockers' : ''
  return `Update posted · ${milestoneDate({ date: update.weekOf, week: true })}${blockers}`
}

// Deliverables

/**
 * The statuses the viewer may move a deliverable to from `current`. The lead
 * mentor and program admins: any. The team mentor: Draft and Mentor reviewed,
 * and nothing once the partner has reviewed it. A student: none (a link
 * changes, the status doesn't).
 */
export function deliverableMoves(current: DeliverableStatus, mentor: boolean, admin: boolean): DeliverableStatus[] {
  const all: DeliverableStatus[] = ['draft', 'mentor-reviewed', 'partner-reviewed', 'releasable']
  if (admin) return all.filter(s => s !== current)
  if (!mentor || current === 'partner-reviewed' || current === 'releasable') return []
  return (['draft', 'mentor-reviewed'] as DeliverableStatus[]).filter(s => s !== current)
}

/** Whether a new link sends the deliverable back to Draft (a reviewed one, changed by anyone but the lead mentor). */
export function linkResetsReview(current: DeliverableStatus | undefined, admin: boolean): boolean {
  return !admin && !!current && current !== 'draft'
}

// Data requests

/** What the dates make the request: the database reads its status off them the same way. */
export function requestStatus(dates: { requestedOn: string | null; receivedOn: string | null; deletedOn: string | null }): DataRequestStatus {
  return dates.deletedOn ? 'deleted' : dates.receivedOn ? 'received' : 'requested'
}

/** Why a request's dates can't be saved, or null when they can. */
export function requestDatesError(dates: { requestedOn: string | null; receivedOn: string | null; deletedOn: string | null }): string | null {
  const { requestedOn, receivedOn, deletedOn } = dates
  if (!requestedOn) return receivedOn || deletedOn ? 'Add the date it was requested first.' : 'Add the date it was requested.'
  if (receivedOn && receivedOn < requestedOn) return 'It can\'t arrive before it was requested.'
  if (deletedOn && !receivedOn) return 'Add the date it arrived first.'
  if (deletedOn && receivedOn && deletedOn < receivedOn) return 'It can\'t be deleted before it arrived.'
  return null
}

// Milestones

export const MILESTONE_STATUS_LABEL: Record<MilestoneStatus, string> = {
  upcoming: 'Upcoming',
  ready: 'Ready for review',
  reviewed: 'Reviewed',
}

export function milestoneState(state: TeamState, projectId: string, milestoneId: string): MilestoneState | null {
  return state.milestones.find(m => m.projectId === projectId && m.milestoneId === milestoneId) ?? null
}

/** The milestone's status for the project: Upcoming until the team or the lead mentor moves it. */
export function milestoneStatus(state: TeamState, projectId: string, milestoneId: string): MilestoneStatus {
  return milestoneState(state, projectId, milestoneId)?.status ?? 'upcoming'
}

/**
 * The statuses the viewer may move a milestone to. The team marks one ready
 * (or takes that back); only the lead mentor or a program admin records the
 * partner's review, or takes a review back.
 */
export function milestoneMoves(current: MilestoneStatus, canEdit: boolean, admin: boolean): MilestoneStatus[] {
  if (admin) return (['upcoming', 'ready', 'reviewed'] as MilestoneStatus[]).filter(s => s !== current)
  if (!canEdit || current === 'reviewed') return []
  return current === 'ready' ? ['upcoming'] : ['ready']
}

// ---------------------------------------------------------------------------
// Joining as someone (20261219_team_roles_and_contacts.sql)

/** What a reader may join a cohort as. The code decides whether it is allowed. */
export type JoinRole = 'student' | 'team-mentor' | 'steering-committee'

/** The first choice on the join screen: a student, or a volunteer of one kind or the other. */
export type JoinKind = 'student' | 'volunteer'

export const JOIN_KIND: Record<JoinKind, { label: string; line: string }> = {
  student: { label: 'Student', line: 'You work on a project team for the term.' },
  volunteer: { label: 'Volunteer', line: 'You mentor a team or sit on the steering committee.' },
}

export const VOLUNTEER_ROLES: readonly JoinRole[] = ['team-mentor', 'steering-committee']

export const VOLUNTEER_ROLE: Record<'team-mentor' | 'steering-committee', { label: string; line: string }> = {
  'team-mentor': { label: 'Mentor', line: 'You guide one team through its project and review its work.' },
  'steering-committee': { label: 'Steering committee member', line: 'You follow every project and review it at the steering committee meetings.' },
}

/** The role a join link names (`?as=student`, `?as=mentor`, `?as=steering-committee`), if any. */
export function joinRoleFromParam(value: string | null): JoinRole | null {
  switch ((value ?? '').trim().toLowerCase()) {
    case 'student': return 'student'
    case 'mentor': case 'team-mentor': return 'team-mentor'
    case 'steering-committee': case 'steering': return 'steering-committee'
    default: return null
  }
}

/** The value a join link carries for a role: the inverse of `joinRoleFromParam`. */
export function joinRoleParam(role: JoinRole): string {
  return role === 'team-mentor' ? 'mentor' : role
}

export const joinKindOf = (role: JoinRole): JoinKind => (role === 'student' ? 'student' : 'volunteer')

/** The words for a role someone is joining as. */
export function joinRoleLabel(role: JoinRole): string {
  return role === 'student' ? JOIN_KIND.student.label : VOLUNTEER_ROLE[role].label
}

// ---------------------------------------------------------------------------
// Contact details

export function isEmail(value: string): boolean {
  const v = value.trim()
  return v.length <= 254 && /^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(v)
}

export function isPhone(value: string): boolean {
  const v = value.trim()
  return v.length <= 40 && /^[0-9+().\s-]+$/.test(v) && (v.match(/\d/g)?.length ?? 0) >= 7
}

/** What is wrong with the details a member typed, in a sentence, or null. Blank fields are fine. */
export function contactError(details: ContactDetails): string | null {
  const email = details.email?.trim() ?? ''
  const phone = details.phone?.trim() ?? ''
  const link = details.link?.trim() ?? ''
  if (email && !isEmail(email)) return 'That email address doesn\'t look right.'
  if (phone && !isPhone(phone)) return 'A phone number is digits, spaces and + ( ) - only.'
  if (link && (!isLink(link) || link.length > 300)) return 'A link starts with https://.'
  return null
}

/** The details as the database keeps them: trimmed, a blank left out. */
export function cleanContact(details: ContactDetails): ContactDetails {
  const out: ContactDetails = {}
  const email = details.email?.trim().toLowerCase()
  const phone = details.phone?.trim()
  const link = details.link?.trim()
  if (email) out.email = email
  if (phone) out.phone = phone
  if (link) out.link = link
  return out
}

export const hasContact = (details: ContactDetails | undefined): boolean =>
  !!(details && (details.email || details.phone || details.link))

/** A mailto: link to one address or several, with a subject. */
export function mailtoHref(emails: string[], subject?: string): string {
  const to = [...new Set(emails.map(e => e.trim()).filter(Boolean))].map(encodeURIComponent).join(',')
  return `mailto:${to}${subject ? `?subject=${encodeURIComponent(subject)}` : ''}`
}

/** A tel: link: the digits and a leading +. */
export function telHref(phone: string): string {
  const t = phone.trim()
  return `tel:${t.startsWith('+') ? '+' : ''}${t.replace(/\D/g, '')}`
}

/** A link's name on a row: "LinkedIn" for a LinkedIn profile, else its host. */
export function linkName(url: string): string {
  try {
    const host = new URL(url).hostname.replace(/^www\./, '')
    return /(^|\.)linkedin\.com$/.test(host) ? 'LinkedIn' : host
  } catch { return url }
}

/** The addresses an "Email the team" link writes to: every teammate with an email but the sender. */
export function teamEmails(people: { userId?: string; contact?: ContactDetails }[], senderId?: string): string[] {
  return [...new Set(people.filter(p => !senderId || p.userId !== senderId).map(p => p.contact?.email).filter((e): e is string => !!e))]
}
