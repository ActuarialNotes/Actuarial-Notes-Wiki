import { describe, expect, it } from 'vitest'
import {
  EMPTY_TEAM_STATE, canEditProject, cohortRoute, dataSourceStatus, dataToDelete, daysBetween, homeCohort,
  isOwnProject, memberRole, milestoneDate, nextLine, nextMilestone, objectiveProgress, orderProjects,
  overviewRows, ownProjectId, parseBrief, projectMilestones, projectProgress, resolveTeamView,
  teamProjectRoute, termTimeline,
  type TeamCohort, type TeamMembership, type TeamProject, type TeamState,
} from './teamProjects'

// A made-up cohort and project: no partner's brief is kept in the repository.
const COHORT: TeamCohort = {
  id: 'demo-w27',
  programId: 'demo',
  term: 'Winter 2027',
  startsOn: '2027-01-11',
  endsOn: '2027-04-26',
  milestones: [
    { id: 'kickoff', date: '2027-01-18', title: 'Kick-off', week: true },
    { id: 'sc1', date: '2027-02-05', title: 'Steering Committee 1' },
    { id: 'sc2', date: '2027-03-05', title: 'Steering Committee 2' },
    { id: 'showcase', date: '2027-04-26', title: 'Showcase', week: true, tentative: true },
  ],
}

const RAW_BRIEF = {
  context: 'A town has floods.',
  problem: 'Nobody knows the price.',
  researchQuestions: ['What would it cost?'],
  success: 'A table of prices.',
  useOfResults: 'Planning.',
  inScope: 'Two homes.',
  outOfScope: 'Maps.',
  release: 'Prices are indicative.',
  wording: ['Every price is labelled indicative.'],
  objectives: [
    { id: 'o1', title: 'Price today', tasks: [
      { id: 't1', title: 'Count floods', kind: 'core', concepts: ['Pure Premium'] },
      { id: 't2', title: 'Cost a flood', kind: 'core', concepts: [] },
    ] },
    { id: 'o2', title: 'Price tomorrow', tasks: [
      { id: 't3', title: 'Scale the rain', kind: 'stretch', gate: 'Only if on track at SC1.' },
      { id: 't4', title: 'A valve', kind: 'cut-first' },
    ] },
    { id: 'bad' },
  ],
  dataSources: [
    { id: 'd1', name: 'Flood calls', tier: 'shared-agreement', neededBy: '2027-02-01', url: 'https://leak.example' },
    { id: 'd2', name: 'Census', tier: 'public', url: 'https://census.example' },
    { id: 'd3', name: 'Exposure', tier: 'to-confirm' },
  ],
  deliverables: [
    { id: 'v1', title: 'Price table', reviewer: 'Partner' },
    { id: 'v2', title: 'Report', reviewer: 'Partner' },
    { id: 'v3', title: 'Workshop', optional: true },
  ],
  milestones: [{ id: 'extract', date: '2027-02-01', title: 'Data due' }],
}

const brief = parseBrief(RAW_BRIEF)!
const PROJECT: TeamProject = { id: 'flood', cohortId: COHORT.id, title: 'Flood prices', partner: 'Town', releaseLevel: 'partner-review', sort: 1, brief }
const OTHER: TeamProject = { ...PROJECT, id: 'index', title: 'An index', sort: 0, releaseLevel: 'restricted' }

const member = (over: Partial<TeamMembership>): TeamMembership => ({
  userId: 'u1', cohortId: COHORT.id, projectId: null, role: 'student', isProjectLead: false, isDataLead: false, displayName: 'Ada', ...over,
})

const at = (iso: string) => new Date(`${iso}T12:00:00`).getTime()

describe('routes', () => {
  it('places the cohort and the workspace under Apply', () => {
    expect(cohortRoute('demo-w27')).toBe('/apply/team/demo-w27')
    expect(teamProjectRoute('demo-w27', 'flood')).toBe('/apply/team/demo-w27/flood')
    expect(teamProjectRoute('demo-w27', 'flood', 'overview')).toBe('/apply/team/demo-w27/flood')
    expect(teamProjectRoute('demo-w27', 'flood', 'tasks')).toBe('/apply/team/demo-w27/flood?view=tasks')
  })

  it('opens the overview for a missing or unknown view', () => {
    expect(resolveTeamView(null)).toBe('overview')
    expect(resolveTeamView('nonsense')).toBe('overview')
    expect(resolveTeamView('data')).toBe('data')
    expect(resolveTeamView('code')).toBe('code')
    expect(resolveTeamView('code', false)).toBe('overview')
  })
})

describe('parseBrief', () => {
  it('keeps what is well formed and drops the rest', () => {
    expect(brief.objectives.map(o => o.id)).toEqual(['o1', 'o2'])
    expect(brief.objectives[1].tasks.map(t => t.kind)).toEqual(['stretch', 'cut-first'])
    expect(brief.objectives[1].tasks[0].gate).toBe('Only if on track at SC1.')
  })

  it('never links shared data, whatever the file says', () => {
    expect(brief.dataSources.find(d => d.id === 'd1')?.url).toBeUndefined()
    expect(brief.dataSources.find(d => d.id === 'd2')?.url).toBe('https://census.example')
  })

  it('refuses a brief with nothing to work', () => {
    expect(parseBrief({ context: 'x' })).toBeNull()
    expect(parseBrief(null)).toBeNull()
  })
})

describe('the term', () => {
  const milestones = projectMilestones(COHORT, PROJECT)

  it("merges the project's milestones into the cohort's, in date order", () => {
    expect(milestones.map(m => m.id)).toEqual(['kickoff', 'extract', 'sc1', 'sc2', 'showcase'])
  })

  it('marks today and what has passed', () => {
    const t = termTimeline(COHORT, milestones, at('2027-02-20'))
    expect(t.phase).toBe('during')
    expect(t.week).toBe(6)
    expect(t.points.filter(p => p.passed).map(p => p.milestone.id)).toEqual(['kickoff', 'extract', 'sc1'])
    expect(t.todayPct).toBeGreaterThan(t.points[2].pct)
    expect(t.todayPct).toBeLessThan(t.points[3].pct)
  })

  it('puts today at the start before the term begins', () => {
    const t = termTimeline(COHORT, milestones, at('2026-12-14'))
    expect(t).toMatchObject({ phase: 'before', week: 0, todayPct: 0 })
  })

  it('finds the next milestone, today included', () => {
    expect(nextMilestone(milestones, at('2027-02-20'))).toMatchObject({ milestone: { id: 'sc2' }, days: 13 })
    expect(nextMilestone(milestones, at('2027-03-05'))?.days).toBe(0)
    expect(nextMilestone(milestones, at('2027-05-01'))).toBeNull()
    expect(nextLine(milestones, at('2027-02-20'))).toBe('Next: Steering Committee 2 · Mar 5 · in 13 days')
  })

  it('writes dates the way the agreements do', () => {
    expect(milestoneDate({ date: '2027-03-05' })).toBe('Mar 5')
    expect(milestoneDate({ date: '2027-04-05', week: true })).toBe('Week of Apr 5')
    expect(daysBetween('2027-02-28', '2027-03-01')).toBe(1)
  })
})

describe('who the viewer is', () => {
  const memberships = [
    member({ projectId: 'flood', isProjectLead: true }),
    member({ userId: 'u2', projectId: 'index', displayName: 'Bo' }),
    member({ userId: 'u3', role: 'lead-mentor' }),
    member({ userId: 'u4', role: 'faculty-lead' }),
    member({ userId: 'u5', role: 'team-mentor', projectId: 'flood' }),
  ]

  it("finds the viewer's cohort and project", () => {
    expect(homeCohort(memberships, 'u1')).toBe(COHORT.id)
    expect(homeCohort(memberships, 'nobody')).toBeNull()
    expect(ownProjectId(memberships, 'u1', COHORT.id)).toBe('flood')
    expect(ownProjectId(memberships, 'u3', COHORT.id)).toBeNull()
  })

  it("lets a team change its own project, and the lead mentor any, but not another team or the faculty lead", () => {
    expect(canEditProject(memberships, 'u1', PROJECT)).toBe(true)
    expect(canEditProject(memberships, 'u5', PROJECT)).toBe(true)
    expect(canEditProject(memberships, 'u2', PROJECT)).toBe(false)
    expect(canEditProject(memberships, 'u3', PROJECT)).toBe(true)
    expect(canEditProject(memberships, 'u4', PROJECT)).toBe(false)
    expect(isOwnProject(memberships, 'u2', PROJECT)).toBe(false)
  })

  it("lists the viewer's project first", () => {
    expect(orderProjects([OTHER, PROJECT], 'flood').map(p => p.id)).toEqual(['flood', 'index'])
    expect(orderProjects([PROJECT, OTHER], null).map(p => p.id)).toEqual(['index', 'flood'])
  })

  it('names a lead by the lead, and anyone else by the role', () => {
    expect(memberRole(memberships[0])).toBe('Project lead')
    expect(memberRole(memberships[2])).toBe('Lead mentor')
  })
})

describe('progress and the overview', () => {
  const state: TeamState = {
    ...EMPTY_TEAM_STATE,
    tasks: [
      { projectId: 'flood', taskId: 't1', status: 'done', assignees: [] },
      { projectId: 'flood', taskId: 't4', status: 'dropped', assignees: [] },
      { projectId: 'index', taskId: 't2', status: 'done', assignees: [] },
    ],
    updates: [
      { id: 'a', projectId: 'flood', author: 'Ada', weekOf: '2027-02-08', done: '', next: '', blockers: 'Old blocker' },
      { id: 'b', projectId: 'flood', author: 'Ada', weekOf: '2027-02-15', done: '', next: '', blockers: 'Waiting on valve figures' },
    ],
    dataRequests: [{ projectId: 'flood', sourceId: 'd1', status: 'received', requestedOn: null, receivedOn: '2027-01-29', deletedOn: null }],
    deliverables: [{ projectId: 'flood', deliverableId: 'v1', url: 'https://github.com/x', status: 'draft' }],
  }

  it("counts this project's tasks, leaving a dropped one out", () => {
    expect(projectProgress(PROJECT, state)).toEqual({ done: 1, total: 3 })
    expect(objectiveProgress(PROJECT, state).map(o => o.progress)).toEqual([{ done: 1, total: 2 }, { done: 0, total: 1 }])
  })

  it('says where each view stands, the newest blocker first and handover once data is in', () => {
    const rows = overviewRows(PROJECT, state)
    expect(rows.map(r => r.title)).toEqual(['Tasks', 'Blockers', 'Data', 'Deliverables', 'Handover'])
    expect(rows[0]).toMatchObject({ value: '1 of 3', body: 'Next: Price today.' })
    expect(rows[1].body).toBe('Waiting on valve figures')
    expect(rows[2]).toMatchObject({ value: '1 of 1 in', view: 'data' })
    expect(rows[3]).toMatchObject({ value: '0 of 2', body: '1 linked, 0 releasable.' })
    expect(dataToDelete(PROJECT, state).map(s => s.id)).toEqual(['d1'])
  })

  it('has no handover row once the data is deleted', () => {
    const deleted: TeamState = { ...state, dataRequests: [{ ...state.dataRequests[0], status: 'deleted', deletedOn: '2027-04-12' }] }
    expect(overviewRows(PROJECT, deleted).map(r => r.title)).not.toContain('Handover')
  })

  it("says what a source's row says", () => {
    const [shared, , open] = brief.dataSources
    expect(dataSourceStatus(shared, null)).toBe('Needed by Feb 1')
    expect(dataSourceStatus(open, null)).toBe('Open')
    expect(dataSourceStatus(shared, state.dataRequests[0])).toBe('Received')
  })
})
