// Team projects' reads (docs/team-projects.md): the viewer's memberships, then
// the cohorts, programs, projects and team state those memberships open.
// Row-level security decides what comes back; an account with no membership
// gets nothing from any table, and so sees no card, no cohort and no project.
//
// Loaded once per account and kept in a small store, so moving between the
// cohort page and a workspace never waits. `refresh` reloads after a join.
//
// Phase 2's writes are at the foot (`teamWrites`): each sends one row, and only
// when the database takes it is the store changed to match. The database's
// policies and triggers decide who may write what; a refusal comes back as a
// sentence for the screen.

import { useEffect } from 'react'
import { create } from 'zustand'
import { useAuth } from '@/hooks/useAuth'
import { TEAM_PROJECTS_ENABLED } from '@/lib/featureFlags'
import { supabase } from '@/lib/supabase'
import {
  EMPTY_TEAM_STATE, cleanContact, linkResetsReview, parseBrief, parseMilestones, requestStatus,
  type ContactDetails, type JoinRole,
  type DataRequest, type DeliverableStatus, type MilestoneStatus, type TaskStatus,
  type TeamCohort, type TeamMembership, type TeamProgram, type TeamProject, type TeamRole, type TeamState, type TeamUpdate,
} from '@/lib/teamProjects'

type Row = Record<string, unknown>
const s = (v: unknown) => (typeof v === 'string' ? v : '')
const day = (v: unknown) => (typeof v === 'string' ? v.slice(0, 10) : null)

export interface TeamData {
  memberships: TeamMembership[]
  programs: TeamProgram[]
  cohorts: TeamCohort[]
  projects: TeamProject[]
  state: TeamState
}

const EMPTY: TeamData = { memberships: [], programs: [], cohorts: [], projects: [], state: EMPTY_TEAM_STATE }

interface TeamStore {
  userId: string | null
  status: 'idle' | 'loading' | 'ready'
  data: TeamData
  load: (userId: string | null, force?: boolean) => Promise<void>
  /** Reads the data again without a loading state, for a tab the reader returns to. */
  sync: () => Promise<void>
}

async function rows(table: string, column: string, values: string[]): Promise<Row[]> {
  if (values.length === 0) return []
  const { data, error } = await supabase.from(table).select('*').in(column, values)
  return error || !Array.isArray(data) ? [] : (data as Row[])
}

async function fetchTeamData(userId: string): Promise<TeamData> {
  // A Community Projects admin is made a program admin in every cohort
  // (20261217_community_projects_admins.sql); for anyone else this does nothing.
  try { await supabase.rpc('claim_team_admin') } catch { /* offline: memberships as they are */ }
  const { data: mine, error } = await supabase.from('team_memberships').select('cohort_id').eq('user_id', userId)
  if (error || !Array.isArray(mine) || mine.length === 0) return EMPTY
  const cohortIds = [...new Set((mine as Row[]).map(r => s(r.cohort_id)).filter(Boolean))]

  const [membershipRows, cohortRows, projectRows] = await Promise.all([
    rows('team_memberships', 'cohort_id', cohortIds),
    rows('team_cohorts', 'id', cohortIds),
    rows('team_projects', 'cohort_id', cohortIds),
  ])
  const programIds = [...new Set(cohortRows.map(r => s(r.program_id)).filter(Boolean))]
  const projectIds = projectRows.map(r => s(r.id)).filter(Boolean)
  const [programRows, tasks, milestones, updates, deliverables, requests] = await Promise.all([
    rows('team_programs', 'id', programIds),
    rows('team_task_state', 'project_id', projectIds),
    rows('team_milestone_state', 'project_id', projectIds),
    rows('team_updates', 'project_id', projectIds),
    rows('team_deliverables', 'project_id', projectIds),
    rows('team_data_requests', 'project_id', projectIds),
  ])

  const projects: TeamProject[] = []
  for (const r of projectRows) {
    const brief = parseBrief(r.brief)
    if (!brief) continue
    projects.push({
      id: s(r.id),
      cohortId: s(r.cohort_id),
      title: s(r.title),
      partner: s(r.partner),
      releaseLevel: r.release_level === 'restricted' ? 'restricted' : 'partner-review',
      sort: typeof r.sort === 'number' ? r.sort : 0,
      brief,
    })
  }

  return {
    memberships: membershipRows.map(r => ({
      userId: s(r.user_id),
      cohortId: s(r.cohort_id),
      projectId: s(r.project_id) || null,
      role: s(r.role) as TeamRole,
      isProjectLead: r.is_project_lead === true,
      isDataLead: r.is_data_lead === true,
      displayName: s(r.display_name),
      contact: cleanContact({ email: s(r.contact_email), phone: s(r.contact_phone), link: s(r.contact_link) }),
    })),
    programs: programRows.map(r => ({ id: s(r.id), name: s(r.name), fullName: s(r.full_name), host: s(r.host), description: s(r.description) })),
    cohorts: cohortRows.map(r => ({
      id: s(r.id),
      programId: s(r.program_id),
      term: s(r.term),
      startsOn: day(r.starts_on) ?? '',
      endsOn: day(r.ends_on) ?? '',
      teamSize: s(r.team_size) || undefined,
      hoursPerStudent: typeof r.hours_per_student === 'number' ? r.hours_per_student : undefined,
      milestones: parseMilestones(r.milestones),
    })),
    projects,
    state: {
      tasks: tasks.map(r => ({ projectId: s(r.project_id), taskId: s(r.task_id), status: s(r.status) as TeamState['tasks'][number]['status'], assignees: Array.isArray(r.assignees) ? r.assignees.filter((a): a is string => typeof a === 'string') : [], updatedAt: s(r.updated_at) || undefined })),
      milestones: milestones.map(r => ({ projectId: s(r.project_id), milestoneId: s(r.milestone_id), status: s(r.status) as TeamState['milestones'][number]['status'], notesUrl: s(r.notes_url) || null, reviewedBy: s(r.reviewed_by) || null, reviewedAt: s(r.reviewed_at) || null })),
      updates: updates.map(r => ({ id: s(r.id), projectId: s(r.project_id), authorId: s(r.author_id) || null, author: s(r.author), weekOf: day(r.week_of) ?? '', done: s(r.done), next: s(r.next), blockers: s(r.blockers) })),
      deliverables: deliverables.map(r => ({ projectId: s(r.project_id), deliverableId: s(r.deliverable_id), url: s(r.url) || null, status: s(r.status) as TeamState['deliverables'][number]['status'] })),
      dataRequests: requests.map(r => ({ projectId: s(r.project_id), sourceId: s(r.source_id), status: s(r.status) as TeamState['dataRequests'][number]['status'], requestedOn: day(r.requested_on), receivedOn: day(r.received_on), deletedOn: day(r.deleted_on) })),
    },
  }
}

export const useTeamStore = create<TeamStore>((set, get) => ({
  userId: null,
  status: 'idle',
  data: EMPTY,
  load: async (userId, force = false) => {
    if (!TEAM_PROJECTS_ENABLED || !userId) {
      set({ userId, status: 'ready', data: EMPTY })
      return
    }
    const current = get()
    if (!force && current.userId === userId && current.status !== 'idle') return
    set({ userId, status: 'loading', data: current.userId === userId ? current.data : EMPTY })
    let data = EMPTY
    try { data = await fetchTeamData(userId) } catch { /* offline: nothing to show */ }
    if (get().userId === userId) set({ status: 'ready', data })
  },
  sync: async () => {
    const { userId, status } = get()
    if (!TEAM_PROJECTS_ENABLED || !userId || status !== 'ready') return
    try {
      const data = await fetchTeamData(userId)
      if (get().userId === userId) set({ data })
    } catch { /* offline: keep what is shown */ }
  },
}))

/** The viewer's team projects, loaded on first use. */
export function useTeamProjects() {
  const { user, loading: authLoading } = useAuth()
  const userId = user?.id ?? null
  const store = useTeamStore()
  useEffect(() => {
    if (!authLoading) void useTeamStore.getState().load(userId)
  }, [userId, authLoading])
  // A teammate's changes: read again when the reader comes back to the tab.
  useEffect(() => {
    const onShow = () => { if (document.visibilityState === 'visible') void useTeamStore.getState().sync() }
    document.addEventListener('visibilitychange', onShow)
    return () => document.removeEventListener('visibilitychange', onShow)
  }, [])
  const stale = store.userId !== userId
  return {
    userId,
    ready: !authLoading && !stale && store.status === 'ready',
    data: stale ? EMPTY : store.data,
    refresh: () => useTeamStore.getState().load(userId, true),
  }
}

/**
 * Join a cohort with an invite code, as the role the reader chose: the cohort's
 * id, or the reason it didn't work in a sentence (a code is for students or for
 * volunteers, and the database says which when the choice doesn't match).
 */
export async function redeemTeamInvite(code: string, role: JoinRole): Promise<{ cohortId: string } | { error: string }> {
  try {
    const { data, error } = await supabase.rpc('redeem_team_invite', { p_code: code, p_role: role })
    if (!error && typeof data === 'string' && data) return { cohortId: data }
    if (error?.code === 'P0001' && error.message) return { error: error.message }
    if (error) return { error: 'That didn\'t go through. Check your connection and try again.' }
  } catch {
    return { error: 'That didn\'t go through. Check your connection and try again.' }
  }
  return { error: 'That code didn\'t work. Check it with your lead mentor.' }
}

// ---------------------------------------------------------------------------
// Phase 2: the team's edits

type Saved = string | null

function patchState(patch: (state: TeamState) => TeamState) {
  useTeamStore.setState(st => ({ data: { ...st.data, state: patch(st.data.state) } }))
}

/** The database's answer, as a sentence: null when it saved. */
function refusal(error: { code?: string; message?: string } | null): Saved {
  if (!error) return null
  // A trigger's own words are written for the reader (20261216_team_projects_edits.sql).
  if (error.code === 'P0001' && error.message) return error.message
  if (error.code === '42501') return 'Only this project\'s team can change that.'
  if (error.code === '23505') return 'This week\'s update is already posted. Edit it instead.'
  if (error.code === '23514') return 'That wasn\'t saved: check the dates and the link.'
  return 'That wasn\'t saved. Check your connection and try again.'
}

async function send(op: PromiseLike<{ error: { code?: string; message?: string } | null }>, onSaved: () => void): Promise<Saved> {
  let result: Saved
  try { result = refusal((await op).error) } catch { result = refusal({}) }
  if (result === null) onSaved()
  return result
}

const replaceWhere = <T,>(list: T[], match: (item: T) => boolean, next: T): T[] =>
  list.some(match) ? list.map(item => (match(item) ? next : item)) : [...list, next]

export const teamWrites = {
  /** The reader's own contact details in a cohort, on every membership they hold there. */
  async saveContact(cohortId: string, userId: string, details: ContactDetails): Promise<Saved> {
    const clean = cleanContact(details)
    return send(
      supabase.rpc('set_team_contact', { p_cohort: cohortId, p_email: clean.email ?? '', p_phone: clean.phone ?? '', p_link: clean.link ?? '' }),
      () => useTeamStore.setState(st => ({
        data: { ...st.data, memberships: st.data.memberships.map(m => (m.userId === userId && m.cohortId === cohortId ? { ...m, contact: clean } : m)) },
      })),
    )
  },

  /** A task's status and who is on it. */
  saveTask(projectId: string, taskId: string, status: TaskStatus, assignees: string[]): Promise<Saved> {
    return send(
      supabase.from('team_task_state').upsert({ project_id: projectId, task_id: taskId, status, assignees }, { onConflict: 'project_id,task_id' }),
      () => patchState(st => ({ ...st, tasks: replaceWhere(st.tasks, t => t.projectId === projectId && t.taskId === taskId, { projectId, taskId, status, assignees, updatedAt: new Date().toISOString() }) })),
    )
  },

  /** Posts this week's update, or saves its author's edit of it. */
  saveUpdate(update: Omit<TeamUpdate, 'id'> & { id?: string }, authorId: string): Promise<Saved> {
    const body = { done: update.done.trim(), next: update.next.trim(), blockers: update.blockers.trim() }
    if (update.id) {
      const id = update.id
      return send(
        supabase.from('team_updates').update(body).eq('id', id),
        () => patchState(st => ({ ...st, updates: st.updates.map(u => (u.id === id ? { ...u, ...body } : u)) })),
      )
    }
    const id = crypto.randomUUID()
    return send(
      supabase.from('team_updates').insert({ id, project_id: update.projectId, author_id: authorId, author: update.author, week_of: update.weekOf, ...body }),
      () => patchState(st => ({ ...st, updates: [...st.updates, { id, projectId: update.projectId, authorId, author: update.author, weekOf: update.weekOf, ...body }] })),
    )
  },

  /** A deliverable's link (empty clears it). A new link on a reviewed one goes back to Draft unless the lead mentor sets it. */
  saveDeliverableLink(projectId: string, deliverableId: string, url: string, current: DeliverableStatus | undefined, admin: boolean): Promise<Saved> {
    const link = url.trim() || null
    const status: DeliverableStatus = linkResetsReview(current, admin) ? 'draft' : current ?? 'draft'
    return send(
      supabase.from('team_deliverables').upsert({ project_id: projectId, deliverable_id: deliverableId, url: link }, { onConflict: 'project_id,deliverable_id' }),
      () => patchState(st => ({ ...st, deliverables: replaceWhere(st.deliverables, d => d.projectId === projectId && d.deliverableId === deliverableId, { projectId, deliverableId, url: link, status }) })),
    )
  },

  /** A deliverable's status: a mentor's or the lead mentor's step. */
  setDeliverableStatus(projectId: string, deliverableId: string, url: string | null, status: DeliverableStatus): Promise<Saved> {
    return send(
      supabase.from('team_deliverables').upsert({ project_id: projectId, deliverable_id: deliverableId, status }, { onConflict: 'project_id,deliverable_id' }),
      () => patchState(st => ({ ...st, deliverables: replaceWhere(st.deliverables, d => d.projectId === projectId && d.deliverableId === deliverableId, { projectId, deliverableId, url, status }) })),
    )
  },

  /** A shared source's request dates: the status is read off them. */
  saveDataRequest(projectId: string, sourceId: string, dates: Pick<DataRequest, 'requestedOn' | 'receivedOn' | 'deletedOn'>): Promise<Saved> {
    const status = requestStatus(dates)
    return send(
      supabase.from('team_data_requests').upsert({
        project_id: projectId, source_id: sourceId, status,
        requested_on: dates.requestedOn, received_on: dates.receivedOn, deleted_on: dates.deletedOn,
      }, { onConflict: 'project_id,source_id' }),
      () => patchState(st => ({ ...st, dataRequests: replaceWhere(st.dataRequests, r => r.projectId === projectId && r.sourceId === sourceId, { projectId, sourceId, status, ...dates }) })),
    )
  },

  /** A milestone's status for the project: ready from the team, reviewed only from the lead mentor. */
  setMilestone(projectId: string, milestoneId: string, status: MilestoneStatus, notesUrl: string | null, by: string): Promise<Saved> {
    const notes = status === 'reviewed' ? notesUrl?.trim() || null : null
    return send(
      supabase.from('team_milestone_state').upsert({ project_id: projectId, milestone_id: milestoneId, status, notes_url: notes }, { onConflict: 'project_id,milestone_id' }),
      () => patchState(st => ({
        ...st,
        milestones: replaceWhere(st.milestones, m => m.projectId === projectId && m.milestoneId === milestoneId, {
          projectId, milestoneId, status, notesUrl: notes,
          reviewedBy: status === 'reviewed' ? by : null,
          reviewedAt: status === 'reviewed' ? new Date().toISOString() : null,
        }),
      })),
    )
  },
}
