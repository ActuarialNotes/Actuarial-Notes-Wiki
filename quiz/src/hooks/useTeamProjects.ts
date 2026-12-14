// Team projects' reads (docs/team-projects.md): the viewer's memberships, then
// the cohorts, programs, projects and team state those memberships open.
// Row-level security decides what comes back; an account with no membership
// gets nothing from any table, and so sees no card, no cohort and no project.
//
// Loaded once per account and kept in a small store, so moving between the
// cohort page and a workspace never waits. `refresh` reloads after a join.

import { useEffect } from 'react'
import { create } from 'zustand'
import { useAuth } from '@/hooks/useAuth'
import { TEAM_PROJECTS_ENABLED } from '@/lib/featureFlags'
import { supabase } from '@/lib/supabase'
import {
  EMPTY_TEAM_STATE, parseBrief, parseMilestones,
  type TeamCohort, type TeamMembership, type TeamProgram, type TeamProject, type TeamRole, type TeamState,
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
}

async function rows(table: string, column: string, values: string[]): Promise<Row[]> {
  if (values.length === 0) return []
  const { data, error } = await supabase.from(table).select('*').in(column, values)
  return error || !Array.isArray(data) ? [] : (data as Row[])
}

async function fetchTeamData(userId: string): Promise<TeamData> {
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
      tasks: tasks.map(r => ({ projectId: s(r.project_id), taskId: s(r.task_id), status: s(r.status) as TeamState['tasks'][number]['status'], assignees: Array.isArray(r.assignees) ? r.assignees.filter((a): a is string => typeof a === 'string') : [] })),
      milestones: milestones.map(r => ({ projectId: s(r.project_id), milestoneId: s(r.milestone_id), status: s(r.status) as TeamState['milestones'][number]['status'] })),
      updates: updates.map(r => ({ id: s(r.id), projectId: s(r.project_id), author: s(r.author), weekOf: day(r.week_of) ?? '', done: s(r.done), next: s(r.next), blockers: s(r.blockers) })),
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
}))

/** The viewer's team projects, loaded on first use. */
export function useTeamProjects() {
  const { user, loading: authLoading } = useAuth()
  const userId = user?.id ?? null
  const store = useTeamStore()
  useEffect(() => {
    if (!authLoading) void useTeamStore.getState().load(userId)
  }, [userId, authLoading])
  const stale = store.userId !== userId
  return {
    userId,
    ready: !authLoading && !stale && store.status === 'ready',
    data: stale ? EMPTY : store.data,
    refresh: () => useTeamStore.getState().load(userId, true),
  }
}

/** Join a cohort with an invite code: the cohort's id, or null for a code that doesn't work. */
export async function redeemTeamInvite(code: string): Promise<string | null> {
  const { data, error } = await supabase.rpc('redeem_team_invite', { p_code: code })
  return !error && typeof data === 'string' && data ? data : null
}
