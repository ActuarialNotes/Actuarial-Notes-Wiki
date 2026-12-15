import { describe, expect, it } from 'vitest'
import {
  EMPTY_TEAM_STATE, canEditProject, canEditUpdate, deliverableMoves, isCohortAdmin, isLink, isProjectMentor,
  linkResetsReview, milestoneMoves, milestoneStatus, projectTeam, requestDatesError, requestStatus,
  thisWeeksUpdate, updateLine, weekStart, cohortRoute, dataSourceStatus, dataToDelete, daysBetween, homeCohort,
  initials, isOwnProject, objectivePips, taskName, upNextTask, memberRole, milestoneDate, nextLine, nextMilestone, objectiveProgress, orderProjects,
  blockedLine, draftUpdate, dueLine, taskBlockers, taskDue, taskDueState, briefGroups, briefSections, briefLead, askParts, nextTaskStatus, taskMatchesFilter, deliverablesTally, overviewRows, ownProjectId, parseBrief, projectMilestones, projectProgress, resolveTeamView, TEAM_VIEWS, teamSection, teamViewsFor,
  teamProjectRoute, termTimeline, termHeadline, cohortName, parsePhoto, parsePhotos, overviewPhoto, DELIVERABLE_TONE, TASK_TONE, dataSourceTone, milestonePill, milestoneTone,
  isCohortWide, joinRoleFromParam, joinRoleParam, joinKindOf, joinRoleLabel, contactError, cleanContact, hasContact, mailtoHref, telHref, linkName, teamEmails,
  type DataRequest, type TeamDataSource, type TeamCohort, type TeamMembership, type TeamProject, type TeamState,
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
    { id: 'o1', title: 'Price today', dueAt: 'sc1', tasks: [
      { id: 't1', title: 'Count floods from the flood-call records', short: 'Count floods', kind: 'core', concepts: ['Pure Premium'] },
      { id: 't2', title: 'Cost a flood', kind: 'core', concepts: [], dueAt: 'extract' },
    ] },
    { id: 'o2', title: 'Price tomorrow', tasks: [
      { id: 't3', title: 'Scale the rain', kind: 'stretch', gate: 'Only if on track at SC1.' },
      { id: 't4', title: 'A valve', kind: 'cut-first' },
    ] },
    { id: 'bad' },
  ],
  dataSources: [
    { id: 'd1', name: 'Flood calls', tier: 'shared-agreement', neededBy: '2027-02-01', url: 'https://leak.example', page: 'Resources/Data/Leak.md' },
    { id: 'd2', name: 'Census', tier: 'public', url: 'https://census.example', page: 'Resources/Data/Census Profile, 2021 Census of Population (Statistics Canada - 2022).md' },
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
  userId: 'u1', cohortId: COHORT.id, projectId: null, role: 'student', isProjectLead: false, isDataLead: false, displayName: 'Ada', contact: {}, ...over,
})

const at = (iso: string) => new Date(`${iso}T12:00:00`).getTime()

describe('routes', () => {
  it('places the cohort and the workspace under Apply', () => {
    expect(cohortRoute('demo-w27')).toBe('/apply/team/demo-w27')
    expect(teamProjectRoute('demo-w27', 'flood')).toBe('/apply/team/demo-w27/flood')
    expect(teamProjectRoute('demo-w27', 'flood', 'brief')).toBe('/apply/team/demo-w27/flood')
    expect(teamProjectRoute('demo-w27', 'flood', 'tasks')).toBe('/apply/team/demo-w27/flood?view=tasks')
  })

  it('opens the brief for a missing or unknown view', () => {
    expect(resolveTeamView(null)).toBe('brief')
    expect(resolveTeamView('nonsense')).toBe('brief')
    expect(resolveTeamView('data')).toBe('data')
    expect(resolveTeamView('code')).toBe('code')
    expect(resolveTeamView('code', false)).toBe('brief')
  })

  it('has five views in the order of the work, Code only for the team', () => {
    expect([...TEAM_VIEWS]).toEqual(['brief', 'tasks', 'data', 'code', 'team'])
    expect(teamViewsFor(false)).toEqual(['brief', 'tasks', 'data', 'team'])
  })

  it('lands the old Overview and Deliverables links on the brief, and Tasks on its tab', () => {
    expect(resolveTeamView('overview')).toBe('brief')
    expect(resolveTeamView('tasks')).toBe('tasks')
    expect(resolveTeamView('deliverables', false)).toBe('brief')
    expect(teamSection('tasks')).toBeNull()
    expect(teamSection('deliverables')).toBe('deliverables')
    expect(teamSection('overview')).toBeNull()
    expect(teamSection(null)).toBeNull()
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

  it('keeps a vault page only for a public source, and only a vault path', () => {
    expect(brief.dataSources.find(d => d.id === 'd1')?.page).toBeUndefined()
    expect(brief.dataSources.find(d => d.id === 'd2')?.page).toBe('Resources/Data/Census Profile, 2021 Census of Population (Statistics Canada - 2022).md')
    const odd = (page: string) => parseBrief({ ...RAW_BRIEF, dataSources: [{ id: 'p', name: 'P', tier: 'public', page }] })?.dataSources[0].page
    expect(odd('https://example.com/x.md')).toBeUndefined()
    expect(odd('Resources/../secret.md')).toBeUndefined()
    expect(odd('Concepts/Stage-Damage Curve.md')).toBe('Concepts/Stage-Damage Curve.md')
  })

  it("names a task on its row by its short title, else its title", () => {
    expect(taskName(brief.objectives[0].tasks[0])).toBe('Count floods')
    expect(brief.objectives[0].tasks[0].title).toBe('Count floods from the flood-call records')
    expect(taskName(brief.objectives[0].tasks[1])).toBe('Cost a flood')
  })

  it("cuts a member's name to initials", () => {
    expect(initials('Ada Lovelace')).toBe('AL')
    expect(initials('Grace Brewster Hopper')).toBe('GH')
    expect(initials('ada')).toBe('AD')
    expect(initials('  ')).toBe('?')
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

  it('says where the term stands in one line', () => {
    expect(termHeadline(termTimeline(COHORT, milestones, at('2026-12-15')), COHORT, at('2026-12-15'))).toBe('Starts in 27 days')
    expect(termHeadline(termTimeline(COHORT, milestones, at('2027-02-20')), COHORT, at('2027-02-20'))).toMatch(/^Week 6 of \d+$/)
    expect(termHeadline(termTimeline(COHORT, milestones, at('2027-06-01')), COHORT, at('2027-06-01'))).toBe('The term is over')
  })

  it('takes a photo only with an https address and a credit', () => {
    expect(parsePhoto({ url: 'https://img.example/a.jpg', alt: 'A street', credit: 'Photo: A. Person, CC BY 4.0', source: 'https://commons.example/a' }))
      .toEqual({ url: 'https://img.example/a.jpg', alt: 'A street', credit: 'Photo: A. Person, CC BY 4.0', source: 'https://commons.example/a' })
    expect(parsePhoto({ url: 'http://img.example/a.jpg', credit: 'x' })).toBeUndefined()
    expect(parsePhoto({ url: 'https://img.example/a.jpg' })).toBeUndefined()
    expect(parsePhoto({ url: 'https://img.example/a.jpg', credit: 'x', source: 'javascript:1' })?.source).toBeUndefined()
  })

  it('reads a brief\'s photos in order, a single photo first', () => {
    const a = { url: 'https://img.example/a.jpg', alt: 'A', credit: 'Photo: A' }
    const b = { url: 'https://img.example/b.jpg', alt: 'B', credit: 'Photo: B' }
    const photos = parsePhotos({ photo: a, photos: [b, { url: 'http://bad' }] })
    expect(photos.map(x => x.alt)).toEqual(['A', 'B'])
    expect(overviewPhoto(photos)?.alt).toBe('B')
    expect(overviewPhoto(photos.slice(0, 1))?.alt).toBe('A')
    expect(overviewPhoto([])).toBeUndefined()
    expect(parseBrief({ ...RAW_BRIEF })?.photos).toEqual([])
  })

  it('names a cohort by its program and term', () => {
    expect(cohortName(COHORT, { name: 'CARE' })).toBe('CARE Winter 2027')
    expect(cohortName(COHORT)).toBe('Winter 2027')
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

  it("draws a section's tasks as pips, a dropped one left out", () => {
    expect(objectivePips(PROJECT, state, brief.objectives[0])).toEqual(['done', 'not-started'])
    expect(objectivePips(PROJECT, state, brief.objectives[1])).toEqual(['not-started'])
  })

  it('says what is next: core tasks first, one under way before one not started', () => {
    expect(upNextTask(PROJECT, state)?.id).toBe('t2')
    const going = { ...state, tasks: [...state.tasks, { projectId: 'flood', taskId: 't3', status: 'in-progress' as const, assignees: [] }] }
    expect(upNextTask(PROJECT, going)?.id).toBe('t2')
    const coreDone = { ...state, tasks: [...state.tasks, { projectId: 'flood', taskId: 't2', status: 'done' as const, assignees: [] }] }
    expect(upNextTask(PROJECT, coreDone)?.id).toBe('t3')
    const allDone = { ...coreDone, tasks: [...coreDone.tasks, { projectId: 'flood', taskId: 't3', status: 'dropped' as const, assignees: [] }] }
    expect(upNextTask(PROJECT, allDone)).toBeNull()
  })

  describe('due dates and blockers', () => {
    const ms = projectMilestones(COHORT, PROJECT)
    const [t1, t2] = brief.objectives[0].tasks
    const t3 = brief.objectives[1].tasks[0]

    it('reads a due milestone off the task, else its objective', () => {
      expect(t1.dueAt).toBe('sc1')
      expect(t2.dueAt).toBe('extract')
      expect(t3.dueAt).toBeUndefined()
      expect(taskDue(t1, ms)?.title).toBe('Steering Committee 1')
      expect(taskDue({ ...t1, dueAt: 'nowhere' }, ms)).toBeNull()
    })

    it('flags an open task due within a week, and late once its day has passed', () => {
      expect(taskDueState(t1, 'not-started', ms, at('2027-01-20')).state).toBe('upcoming')
      expect(taskDueState(t1, 'not-started', ms, at('2027-02-01'))).toMatchObject({ state: 'soon', days: 4 })
      expect(dueLine(taskDueState(t1, 'in-progress', ms, at('2027-02-01')))).toBe('Due Steering Committee 1 · in 4 days')
      expect(dueLine(taskDueState(t1, 'in-progress', ms, at('2027-02-07')))).toBe('Due Steering Committee 1 · 2 days late')
      expect(taskDueState(t1, 'done', ms, at('2027-02-07')).state).toBe('none')
      expect(taskDueState(t3, 'not-started', ms, at('2027-02-07')).state).toBe('none')
    })

    it('counts a week milestone late only once its week is over', () => {
      const kick = { ...t1, dueAt: 'kickoff' }
      expect(taskDueState(kick, 'not-started', ms, at('2027-01-24')).state).toBe('soon')
      expect(taskDueState(kick, 'not-started', ms, at('2027-01-25'))).toMatchObject({ state: 'late', days: -1 })
    })

    const needy: TeamProject = { ...PROJECT, brief: { ...brief, objectives: [
      { ...brief.objectives[0], tasks: [t1, { ...t2, needs: ['t1', 'd1', 'd2', 'ghost'] }] },
      brief.objectives[1],
    ] } }

    it('blocks a task on unfinished tasks and on shared data not yet in, never on public data', () => {
      const none: TeamState = { ...EMPTY_TEAM_STATE }
      expect(taskBlockers(needy, none, needy.brief.objectives[0].tasks[1])).toEqual(['Count floods', 'Flood calls (needed by Feb 1)'])
      const ready: TeamState = { ...none,
        tasks: [{ projectId: 'flood', taskId: 't1', status: 'done', assignees: [] }],
        dataRequests: [{ projectId: 'flood', sourceId: 'd1', status: 'received', requestedOn: null, receivedOn: '2027-01-29', deletedOn: null }] }
      expect(taskBlockers(needy, ready, needy.brief.objectives[0].tasks[1])).toEqual([])
      expect(blockedLine(['Flood calls'])).toBe('Waiting on Flood calls')
    })

    it('skips a blocked task for up next, and puts the earliest due first', () => {
      const none: TeamState = { ...EMPTY_TEAM_STATE }
      expect(upNextTask(needy, none, ms)?.id).toBe('t1')
      const t1Done: TeamState = { ...none, tasks: [{ projectId: 'flood', taskId: 't1', status: 'done', assignees: [] }] }
      // t2 still waits on the flood calls, so the stretch task is next.
      expect(upNextTask(needy, t1Done, ms)?.id).toBe('t3')
      // Both open, t2 (due Feb 1) comes before t1 (due Feb 5).
      expect(upNextTask(PROJECT, none, ms)?.id).toBe('t2')
    })

    it('drafts the weekly update from the record', () => {
      const now = at('2027-02-03')
      const st: TeamState = { ...EMPTY_TEAM_STATE,
        tasks: [
          { projectId: 'flood', taskId: 't1', status: 'done', assignees: ['u1'], updatedAt: '2027-02-02T15:00:00Z' },
          { projectId: 'flood', taskId: 't3', status: 'done', assignees: [], updatedAt: '2027-01-20T15:00:00Z' },
        ] }
      const draft = draftUpdate(needy, st, ms, new Map([['u1', 'Ada']]), now)
      expect(draft.done).toBe('Count floods (Ada)')
      expect(draft.next).toBe('A valve')
      expect(draft.blockers).toBe('Cost a flood: waiting on Flood calls (needed by Feb 1)')
    })

    it('names a late core task and late data in the draft', () => {
      const now = at('2027-02-08')
      const draft = draftUpdate(PROJECT, EMPTY_TEAM_STATE, ms, new Map(), now)
      expect(draft.blockers.split('\n')).toEqual([
        'Count floods: 3 days past Steering Committee 1',
        'Cost a flood: 7 days past Data due',
        'Flood calls: needed by Feb 1, not in yet',
      ])
    })
  })

  it('says where each view stands, the newest blocker first and handover once data is in', () => {
    const rows = overviewRows(PROJECT, state)
    expect(rows.map(r => r.title)).toEqual(['Blockers', 'Data', 'Handover'])
    expect(rows[0].body).toBe('Waiting on valve figures')
    expect(rows[1]).toMatchObject({ value: '1 of 1 in', view: 'data' })
    expect(deliverablesTally(PROJECT, state)).toEqual({ done: 0, total: 2 })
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

describe('what the viewer may change (Phase 2)', () => {
  const memberships = [
    member({ projectId: 'flood' }),
    member({ userId: 'u2', projectId: 'index', displayName: 'Bo' }),
    member({ userId: 'u3', role: 'lead-mentor', displayName: 'Lea' }),
    member({ userId: 'u5', role: 'team-mentor', projectId: 'flood', displayName: 'Tim' }),
  ]

  it('knows the lead mentor and the project\'s mentors', () => {
    expect(isCohortAdmin(memberships, 'u3', COHORT.id)).toBe(true)
    expect(isCohortAdmin(memberships, 'u5', COHORT.id)).toBe(false)
    expect(isProjectMentor(memberships, 'u5', PROJECT)).toBe(true)
    expect(isProjectMentor(memberships, 'u5', OTHER)).toBe(false)
    expect(isProjectMentor(memberships, 'u3', OTHER)).toBe(true)
    expect(isProjectMentor(memberships, 'u1', PROJECT)).toBe(false)
    expect(projectTeam(memberships, 'flood').map(m => m.userId)).toEqual(['u1', 'u5'])
  })

  it('keeps https links only', () => {
    expect(isLink(' https://drive.example/memo ')).toBe(true)
    expect(isLink('http://drive.example/memo')).toBe(false)
    expect(isLink('https://')).toBe(false)
    expect(isLink('drive.example')).toBe(false)
  })

  it('dates an update by the Monday its week starts', () => {
    expect(weekStart(at('2027-01-18'))).toBe('2027-01-18')
    expect(weekStart(at('2027-01-24'))).toBe('2027-01-18')
    expect(weekStart(at('2027-01-20'))).toBe('2027-01-18')
    const state: TeamState = { ...EMPTY_TEAM_STATE, updates: [{ id: 'a', projectId: 'flood', authorId: 'u1', author: 'Ada', weekOf: '2027-01-18', done: 'x', next: '', blockers: 'Waiting' }] }
    expect(thisWeeksUpdate(state, 'flood', at('2027-01-22'))?.id).toBe('a')
    expect(thisWeeksUpdate(state, 'flood', at('2027-01-25'))).toBeNull()
    expect(canEditUpdate(state.updates[0], 'u1')).toBe(true)
    expect(canEditUpdate(state.updates[0], 'u5')).toBe(false)
    expect(updateLine(state, 'flood', at('2027-01-22'))).toBe('Update posted · Week of Jan 18 · Blockers')
    expect(updateLine(state, 'flood', at('2027-01-25'))).toBe('No update this week')
  })

  it('offers each role the deliverable statuses the database allows it', () => {
    expect(deliverableMoves('draft', false, false)).toEqual([])
    expect(deliverableMoves('draft', true, false)).toEqual(['mentor-reviewed'])
    expect(deliverableMoves('partner-reviewed', true, false)).toEqual([])
    expect(deliverableMoves('mentor-reviewed', true, true)).toEqual(['draft', 'partner-reviewed', 'releasable'])
    expect(linkResetsReview('partner-reviewed', false)).toBe(true)
    expect(linkResetsReview('partner-reviewed', true)).toBe(false)
    expect(linkResetsReview('draft', false)).toBe(false)
    expect(linkResetsReview(undefined, false)).toBe(false)
  })

  it('reads a request\'s status off its dates, and refuses them out of order', () => {
    const d = (requestedOn: string | null, receivedOn: string | null = null, deletedOn: string | null = null) => ({ requestedOn, receivedOn, deletedOn })
    expect(requestStatus(d('2027-01-11'))).toBe('requested')
    expect(requestStatus(d('2027-01-11', '2027-01-20'))).toBe('received')
    expect(requestStatus(d('2027-01-11', '2027-01-20', '2027-04-30'))).toBe('deleted')
    expect(requestDatesError(d('2027-01-11', '2027-01-20'))).toBeNull()
    expect(requestDatesError(d(null))).toBe('Add the date it was requested.')
    expect(requestDatesError(d('2027-01-11', '2027-01-01'))).toMatch(/before it was requested/)
    expect(requestDatesError(d('2027-01-11', null, '2027-04-30'))).toMatch(/arrived first/)
    expect(requestDatesError(d('2027-01-11', '2027-01-20', '2027-01-19'))).toMatch(/before it arrived/)
  })

  it('lets the team mark a milestone ready and only the lead mentor record the review', () => {
    const state: TeamState = { ...EMPTY_TEAM_STATE, milestones: [{ projectId: 'flood', milestoneId: 'sc1', status: 'reviewed' }] }
    expect(milestoneStatus(state, 'flood', 'sc1')).toBe('reviewed')
    expect(milestoneStatus(state, 'flood', 'sc2')).toBe('upcoming')
    expect(milestoneMoves('upcoming', true, false)).toEqual(['ready'])
    expect(milestoneMoves('ready', true, false)).toEqual(['upcoming'])
    expect(milestoneMoves('reviewed', true, false)).toEqual([])
    expect(milestoneMoves('upcoming', false, false)).toEqual([])
    expect(milestoneMoves('ready', true, true)).toEqual(['upcoming', 'reviewed'])
  })
})

describe('status tones', () => {
  const at = (day: string) => new Date(`${day}T12:00:00`).getTime()
  const m = { date: '2027-03-05' }
  const week = { date: '2027-01-11', week: true }

  it('colours a milestone by where it stands', () => {
    expect(milestonePill(m, 'upcoming', at('2027-03-05'))).toEqual({ tone: 'todo', label: 'Upcoming' })
    expect(milestonePill(m, 'upcoming', at('2027-03-06'))).toEqual({ tone: 'late', label: 'Overdue' })
    expect(milestonePill(m, 'ready', at('2027-04-01'))).toEqual({ tone: 'review', label: 'Ready for review' })
    expect(milestonePill(m, 'reviewed', at('2027-04-01')).tone).toBe('done')
  })

  it('gives a week milestone until the end of its week', () => {
    expect(milestoneTone(week, 'upcoming', at('2027-01-17'))).toBe('todo')
    expect(milestoneTone(week, 'upcoming', at('2027-01-18'))).toBe('late')
  })

  it('colours tasks, deliverables and data', () => {
    expect(TASK_TONE['in-progress']).toBe('active')
    expect(TASK_TONE.done).toBe('done')
    expect(DELIVERABLE_TONE['mentor-reviewed']).toBe('review')
    expect(DELIVERABLE_TONE.releasable).toBe('done')
    const source = { id: 's', name: 'S', tier: 'city', neededBy: '2027-02-01' } as TeamDataSource
    const req = (status: 'requested' | 'received' | 'deleted') => ({ status }) as DataRequest
    expect(dataSourceTone(source, null, at('2027-01-20'))).toBe('todo')
    expect(dataSourceTone(source, req('requested'), at('2027-01-20'))).toBe('review')
    expect(dataSourceTone(source, req('requested'), at('2027-02-02'))).toBe('late')
    expect(dataSourceTone(source, req('received'), at('2027-02-02'))).toBe('done')
  })
})

describe('briefGroups', () => {
  it('orders the brief as a student needs it: the ask, the background, the boundaries, the risks', () => {
    const full = parseBrief({
      ...RAW_BRIEF,
      problem: 'P', success: 'S', context: 'C', useOfResults: 'U', inScope: 'I', outOfScope: 'O', release: 'R',
      extra: [{ title: 'Representative homes', body: 'H' }],
      risks: [{ id: 'r', risk: 'Late data', owner: 'Lead', mitigation: 'Ask early' }],
    })!
    const groups = briefGroups(full)
    expect(groups.map(g => g.id)).toEqual(['ask', 'background', 'boundaries', 'risks'])
    expect(groups[0].parts.map(p => p.title)).toEqual(['Problem', 'Objectives', 'What success looks like'])
    expect(groups[1].parts.map(p => p.title)).toEqual(['Context', 'Who uses the results', 'Representative homes'])
    expect(groups[2].parts[0]).toEqual({ kind: 'scope', title: 'Scope', inScope: 'I', outOfScope: 'O' })
  })

  it('leaves out an empty part and an empty group', () => {
    const bare = parseBrief({ ...RAW_BRIEF, problem: '', success: '', context: '', useOfResults: '', inScope: '', outOfScope: '', release: '', extra: [], risks: [] })!
    expect(briefGroups(bare).map(g => g.id)).toEqual(['ask'])
    expect(briefGroups(bare)[0].parts.map(p => p.kind)).toEqual(['objectives'])
  })
})

describe('briefSections', () => {
  it('follows PCPA\'s order and leaves out an empty section', () => {
    const full = parseBrief({
      ...RAW_BRIEF,
      problem: 'Floods cost more. Then more.', success: 'S', context: 'C', useOfResults: 'U', inScope: 'I', outOfScope: 'O', release: 'R',
      risks: [{ id: 'r', risk: 'Late data', owner: 'Lead', mitigation: 'Ask early' }],
    })!
    const project = { ...PROJECT, brief: full }
    const ids = briefSections(project, EMPTY_TEAM_STATE).map(s => s.id)
    expect(ids.indexOf('problem')).toBe(0)
    expect(ids).toEqual([...ids].sort((a, b) => ORDER.indexOf(a) - ORDER.indexOf(b)))
    expect(briefSections(project, EMPTY_TEAM_STATE).find(s => s.id === 'scope')!.summary).toMatch(/released/)
    expect(briefSections(project, EMPTY_TEAM_STATE)[0].summary).toMatch(/^Problem · \d+ objectives? · What success looks like$/)
    const bare = parseBrief({ ...RAW_BRIEF, context: '', useOfResults: '', extra: [], inScope: '', outOfScope: '', release: '', risks: [] })!
    const bareIds = briefSections({ ...PROJECT, brief: bare }, EMPTY_TEAM_STATE).map(s => s.id)
    expect(bareIds).not.toContain('background')
    expect(bareIds).not.toContain('scope')
    expect(bareIds).not.toContain('risks')
  })

  it('leads with the research question, else the first sentence of the problem', () => {
    expect(briefLead(PROJECT.brief)).toEqual({ label: 'Research question', lines: ['What would it cost?'] })
    const two = parseBrief({ ...RAW_BRIEF, researchQuestions: [], problem: 'Floods cost more. Then more.' })!
    expect(briefLead(two)).toEqual({ label: 'The problem', lines: ['Floods cost more.'] })
    expect(askParts(two).some(p => p.title === 'Problem')).toBe(true)
    // A problem the lead printed whole is not repeated under the fold.
    const one = parseBrief({ ...RAW_BRIEF, researchQuestions: [], problem: 'Nobody knows the price.' })!
    expect(askParts(one).some(p => p.title === 'Problem')).toBe(false)
    expect(briefLead(parseBrief({ ...RAW_BRIEF, researchQuestions: [], problem: '' })!)).toBeNull()
  })

  it('cycles a task\'s status on its ring, and filters the tasks', () => {
    expect(nextTaskStatus('not-started')).toBe('in-progress')
    expect(nextTaskStatus('in-progress')).toBe('done')
    expect(nextTaskStatus('done')).toBe('not-started')
    expect(nextTaskStatus('dropped')).toBe('not-started')
    const [a, b] = PROJECT.brief.objectives[0].tasks
    const state = { ...EMPTY_TEAM_STATE, tasks: [
      { projectId: PROJECT.id, taskId: a.id, status: 'in-progress' as const, assignees: ['u1'] },
      { projectId: PROJECT.id, taskId: 'gone', status: 'done' as const, assignees: [] },
    ] }
    expect(taskMatchesFilter(state, PROJECT.id, a.id, 'all', null)).toBe(true)
    expect(taskMatchesFilter(state, PROJECT.id, a.id, 'mine', 'u1')).toBe(true)
    expect(taskMatchesFilter(state, PROJECT.id, a.id, 'mine', 'u2')).toBe(false)
    expect(taskMatchesFilter(state, PROJECT.id, a.id, 'mine', null)).toBe(false)
    expect(taskMatchesFilter(state, PROJECT.id, a.id, 'open', 'u2')).toBe(false)
    expect(taskMatchesFilter(state, PROJECT.id, b.id, 'open', 'u2')).toBe(true)
    // A finished task no one is on isn't open.
    expect(taskMatchesFilter(state, PROJECT.id, 'gone', 'open', 'u2')).toBe(false)
  })
})

const ORDER = ['problem', 'background', 'scope', 'data', 'deliverables', 'risks']

describe('joining as someone', () => {
  it('reads the role a join link names', () => {
    expect(joinRoleFromParam('student')).toBe('student')
    expect(joinRoleFromParam('Mentor')).toBe('team-mentor')
    expect(joinRoleFromParam('steering-committee')).toBe('steering-committee')
    expect(joinRoleFromParam('lead-mentor')).toBeNull()
    expect(joinRoleFromParam(null)).toBeNull()
    for (const r of ['student', 'team-mentor', 'steering-committee'] as const) expect(joinRoleFromParam(joinRoleParam(r))).toBe(r)
  })

  it('files a volunteer under volunteering and names each role', () => {
    expect(joinKindOf('student')).toBe('student')
    expect(joinKindOf('steering-committee')).toBe('volunteer')
    expect(joinRoleLabel('team-mentor')).toBe('Mentor')
    expect(joinRoleLabel('steering-committee')).toBe('Steering committee member')
  })

  it('counts the steering committee as cohort-wide, with no edits', () => {
    const sc = [member({ userId: 'u9', role: 'steering-committee' })]
    expect(isCohortWide(sc, 'u9', COHORT.id)).toBe(true)
    expect(canEditProject(sc, 'u9', { id: 'flood', cohortId: COHORT.id })).toBe(false)
    expect(memberRole(sc[0]!)).toBe('Steering committee')
  })
})

describe('contact details', () => {
  it('accepts blanks and refuses what the database would', () => {
    expect(contactError({})).toBeNull()
    expect(contactError({ email: ' ada@example.com ', phone: '+1 (905) 555-0100', link: 'https://www.linkedin.com/in/ada' })).toBeNull()
    expect(contactError({ email: 'ada@' })).toMatch(/email/)
    expect(contactError({ phone: '555' })).toMatch(/phone/)
    expect(contactError({ phone: 'call me' })).toMatch(/phone/)
    expect(contactError({ link: 'http://example.com' })).toMatch(/https/)
  })

  it('keeps what was given, trimmed', () => {
    expect(cleanContact({ email: ' Ada@Example.com ', phone: '', link: '  ' })).toEqual({ email: 'ada@example.com' })
    expect(hasContact({})).toBe(false)
    expect(hasContact({ link: 'https://a.example' })).toBe(true)
  })

  it('writes the links a row opens', () => {
    expect(mailtoHref(['a@x.org', 'b@x.org', 'a@x.org'], 'Flood prices')).toBe('mailto:a%40x.org,b%40x.org?subject=Flood%20prices')
    expect(telHref('+1 (905) 555-0100')).toBe('tel:+19055550100')
    expect(telHref('905 555 0100')).toBe('tel:9055550100')
    expect(linkName('https://www.linkedin.com/in/ada')).toBe('LinkedIn')
    expect(linkName('https://ada.example.org/me')).toBe('ada.example.org')
  })

  it('emails the team but the sender', () => {
    const people = [member({ userId: 'u1', contact: { email: 'a@x.org' } }), member({ userId: 'u2', contact: { email: 'b@x.org' } }), member({ userId: 'u3' })]
    expect(teamEmails(people, 'u1')).toEqual(['b@x.org'])
  })

  it('reads a partner contact\'s email and phone off the brief, and drops a bad one', () => {
    const brief = parseBrief({ objectives: [{ id: 'o', title: 'O', tasks: [] }], contacts: [
      { name: 'Pat', role: 'Lead', org: 'City', email: 'pat@city.example', phone: '905 555 0100' },
      { name: 'Ray', role: 'Lead', org: 'City', email: 'not an email' },
    ] })!
    expect(brief.contacts[0]).toMatchObject({ email: 'pat@city.example', phone: '905 555 0100' })
    expect(brief.contacts[1]!.email).toBeUndefined()
  })
})
