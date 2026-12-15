import { expect, test, type Page, type Route } from './test'
import { PLACEHOLDER, USER_ID, signIn } from './fixtures/signedIn'

// Team projects (docs/team-projects.md), on a made-up cohort: no partner's
// brief is kept in the repository. A student joins with an invite code, finds
// their own project first on the cohort's page, works through its views and
// imports into the team's code workspace, where data must name the public
// source it came from; another team's project is read only, with no code.
// Phase 2: the team moves its tasks, posts the week's update, links a
// deliverable, records a request's dates and marks a milestone ready; only
// the lead mentor records the partner's review. The database's own rules are
// tested in supabase/tests/team_projects.sql; here, what each role is offered.

const COHORT = 'demo-w27'
const term = (offset: number) => new Date(Date.now() + offset * 86_400_000).toISOString().slice(0, 10)

const brief = (title: string) => ({
  context: `${title}: a town has floods.`,
  problem: 'Nobody knows the price.',
  researchQuestions: ['What would cover cost?'],
  success: 'A table of prices.',
  release: 'Every price is labelled indicative.',
  objectives: [
    { id: 'o1', title: 'Price today', tasks: [
      { id: 't1', title: 'Count the floods from the flood-call records', short: 'Count the floods', kind: 'core', concepts: ['Pure Premium'], readings: ['Resources/Reports/Hamilton July 15 Storm November 2024 Update (City of Hamilton - 2024).md'] },
      { id: 't2', title: 'Cost a flood', kind: 'core', concepts: [], dueAt: 'sc1' },
      { id: 't3', title: 'Price the homes', kind: 'core', concepts: [], needs: ['calls'] },
    ] },
  ],
  dataSources: [
    { id: 'calls', name: 'Flood calls', tier: 'shared-agreement' },
    { id: 'census', name: 'Census tables', tier: 'public', url: 'https://census.example' },
  ],
  deliverables: [{ id: 'memo', title: 'Briefing memo', reviewer: 'Partner' }],
})

async function mockTeam(page: Page, as: 'student' | 'lead-mentor' = 'student') {
  let joined = false
  const writes: { table: string; method: string; body: unknown }[] = []
  const tables: Record<string, () => unknown[]> = {
    team_memberships: () => joined ? (as === 'student' ? [
      { user_id: USER_ID, cohort_id: COHORT, project_id: 'flood', role: 'student', is_project_lead: false, is_data_lead: false, display_name: 'Ada' },
      { user_id: 'mentor', cohort_id: COHORT, project_id: null, role: 'lead-mentor', is_project_lead: false, is_data_lead: false, display_name: 'Lea' },
    ] : [
      { user_id: 'ada', cohort_id: COHORT, project_id: 'flood', role: 'student', is_project_lead: false, is_data_lead: false, display_name: 'Ada' },
      { user_id: USER_ID, cohort_id: COHORT, project_id: null, role: 'lead-mentor', is_project_lead: false, is_data_lead: false, display_name: 'Lea' },
    ]) : [],
    team_cohorts: () => [{ id: COHORT, program_id: 'demo', term: 'Winter 2027', starts_on: term(-40), ends_on: term(60), milestones: [
      { id: 'sc1', date: term(-10), title: 'Steering Committee 1' },
      { id: 'sc2', date: term(13), title: 'Steering Committee 2' },
    ] }],
    team_programs: () => [{ id: 'demo', name: 'Demo', full_name: 'Demo program', host: 'A university', description: '' }],
    team_projects: () => [
      { id: 'index', cohort_id: COHORT, title: 'An index', partner: 'A city', release_level: 'restricted', sort: 0, brief: brief('Index') },
      { id: 'flood', cohort_id: COHORT, title: 'Flood prices', partner: 'A town', release_level: 'partner-review', sort: 1, brief: brief('Flood') },
    ],
    team_task_state: () => [{ project_id: 'flood', task_id: 't1', status: 'done', assignees: [USER_ID] }],
    team_deliverables: () => [
      { project_id: 'index', deliverable_id: 'memo', url: 'https://drive.example/memo', status: 'draft' },
      ...(as === 'lead-mentor' ? [{ project_id: 'flood', deliverable_id: 'memo', url: 'https://drive.example/flood-memo', status: 'mentor-reviewed' }] : []),
    ],
    team_milestone_state: () => as === 'lead-mentor' ? [{ project_id: 'flood', milestone_id: 'sc2', status: 'ready', notes_url: null, reviewed_by: null, reviewed_at: null }] : [],
  }
  if (as === 'lead-mentor') joined = true
  await signIn(page, { rpc: { redeem_team_invite: args => (String(args.p_code).trim().toUpperCase() === 'DEMO-1234' ? (joined = true, COHORT) : null) } })
  await page.route(`${PLACEHOLDER}/rest/v1/team_*`, async (route: Route) => {
    const table = new URL(route.request().url()).pathname.slice('/rest/v1/'.length)
    if (route.request().method() === 'GET') {
      return route.fulfill({ status: 200, contentType: 'application/json', body: JSON.stringify(joined ? (tables[table]?.() ?? []) : []) })
    }
    writes.push({ table, method: route.request().method(), body: route.request().postDataJSON() })
    return route.fulfill({ status: 201, contentType: 'application/json', body: 'null' })
  })
  return writes
}

test.describe('team projects', () => {
  test('a student joins, works their project and imports into the team’s code', async ({ page }) => {
    const writes = await mockTeam(page)

    // Not a member: Apply has no team card.
    await page.goto('/apply')
    await expect(page.getByTestId('apply-projects').or(page.getByTestId('apply-projects-soon'))).toBeVisible()
    await expect(page.getByTestId('apply-team')).toHaveCount(0)

    // The invite link fills the code in.
    await page.goto('/apply/team/join?code=demo-1234')
    await expect(page.getByTestId('team-join-code')).toHaveValue('demo-1234')
    await page.getByTestId('team-join-submit').click()
    await expect(page).toHaveURL(new RegExp(`/apply/team/${COHORT}$`))

    // The cohort: the term, the reader's project first, the other read only.
    await expect(page.getByTestId('team-timeline')).toBeVisible()
    const cards = page.getByTestId('team-project-card')
    await expect(cards).toHaveCount(2)
    await expect(cards.first()).toContainText('Flood prices')
    await expect(cards.first()).toContainText('Your project')
    await expect(cards.nth(1)).toContainText('Read only')

    // The project opens on its brief, every part folded; the tasks are a tab of their own.
    await cards.first().click()
    await expect(page.getByTestId('team-brief-view')).toBeVisible()
    await expect(page.getByTestId('team-tasks')).toHaveCount(0)
    await page.getByTestId('team-view-nav').getByRole('button', { name: 'Tasks', exact: true }).click()
    await expect(page).toHaveURL(/\?view=tasks$/)
    await expect(page.getByTestId('team-tasks')).toBeVisible()
    // Each task is one line: its short title, no status word; the next one outlined.
    const rows = page.getByTestId('team-task')
    await expect(rows.first()).toHaveAttribute('data-status', 'done')
    await expect(rows.first().getByTestId('team-task-open')).toHaveText(/^Count the floods/)
    await expect(page.getByTestId('team-pips').first()).toHaveAttribute('aria-label', '1 of 3 done')
    await expect(rows.nth(1)).toHaveAttribute('data-up-next', 'true')
    // A task past its milestone says so; one waiting on the partner's data is blocked and never up next.
    await expect(rows.nth(1).getByTestId('team-task-flag')).toHaveText('Due Steering Committee 1 · 10 days late')
    await expect(rows.nth(2)).toHaveAttribute('data-blocked', 'true')
    await expect(rows.nth(2).getByTestId('team-task-flag')).toHaveText('Waiting on Flood calls')
    await expect(page.getByTestId('team-up-next')).toContainText('Cost a flood')
    // Opened, it says the rest: the full title and the concepts by name.
    await expect(page.getByTestId('team-concept')).toHaveCount(0)
    await rows.first().getByTestId('team-task-open').click()
    await expect(page.getByTestId('team-task-detail')).toContainText('from the flood-call records')
    await expect(page.getByTestId('team-concept').first()).toContainText('Pure Premium')
    // Its readings are rows under the concepts, and one opens in the reader over the project.
    const reading = page.getByTestId('team-task-reading')
    await expect(reading).toHaveCount(1)
    await expect(reading).toContainText('Hamilton July 15 Storm November 2024 Update')
    await reading.click()
    const reader = page.getByRole('complementary', { name: /Hamilton July 15 Storm/ })
    await expect(reader).toBeVisible()
    await page.keyboard.press('Escape')
    await expect(reader).toHaveCount(0)

    // The team's code: a script comes straight in, data needs its public source.
    await page.getByTestId('team-view-nav').getByRole('button', { name: 'Code', exact: true }).click()
    await expect(page.getByTestId('team-code')).toBeVisible()
    const files = page.getByRole('navigation', { name: 'Project files' })
    await expect(files.getByText('README.md')).toBeVisible()
    await page.getByTestId('team-code').locator('input[type=file]').setInputFiles([
      { name: 'fit.R', mimeType: 'text/plain', buffer: Buffer.from('x <- 1\n') },
      { name: 'rates.csv', mimeType: 'text/csv', buffer: Buffer.from('a,b\n1,2\n') },
    ])
    const dialog = page.getByRole('dialog', { name: 'Import 2 files' })
    await expect(dialog.getByTestId('team-import-kept')).toContainText('Flood calls')
    await expect(dialog.getByRole('radio', { name: 'Flood calls' })).toHaveCount(0)
    await expect(page.getByTestId('team-import-confirm')).toBeDisabled()
    await dialog.getByRole('radio', { name: 'Census tables' }).check()
    await expect(dialog.getByText('public/census/rates.csv')).toBeVisible()
    await page.getByTestId('team-import-confirm').click()
    await expect(dialog).toHaveCount(0)
    await expect(files.getByText('fit.R')).toBeVisible()
    await expect(files.getByText('rates.csv')).toBeVisible()
    await expect(files.getByText('SOURCES.md')).toBeVisible()

    // The files go to the team, not the account.
    await expect.poll(() => writes.filter(w => w.table === 'team_files').length, { timeout: 10_000 }).toBeGreaterThan(0)
    const paths = writes.filter(w => w.table === 'team_files').flatMap(w => (w.body as { path: string; project_id: string }[]))
    expect(paths.every(r => r.project_id === 'flood')).toBe(true)
    expect(paths.map(r => r.path)).toEqual(expect.arrayContaining(['code/fit.R', 'public/census/rates.csv', 'public/SOURCES.md']))
  })

  test('another team’s project is read only, with no code and its links kept back', async ({ page }) => {
    await mockTeam(page)
    await page.goto('/apply/team/join?code=DEMO-1234')
    await page.getByTestId('team-join-submit').click()
    await expect(page).toHaveURL(new RegExp(`/apply/team/${COHORT}$`))
    await page.getByTestId('team-project-card').nth(1).click()
    await expect(page.getByText('You\'re reading another team\'s project.')).toBeVisible()
    await expect(page.getByTestId('team-view-nav').getByRole('button', { name: 'Code', exact: true })).toHaveCount(0)
    // The brief opens folded but for its tasks; the outline opens a part.
    await expect(page.getByTestId('team-deliverable')).toHaveCount(0)
    await page.getByTestId('team-brief-chip-deliverables').click()
    await expect(page.getByTestId('team-deliverable')).toContainText('Briefing memo')
    await expect(page.getByTestId('team-deliverable').getByRole('link')).toHaveCount(0)
    await expect(page.getByTestId('team-deliverable-edit')).toHaveCount(0)
    await page.getByTestId('team-view-nav').getByRole('button', { name: 'Tasks', exact: true }).click()
    await page.getByTestId('team-task-open').first().click()
    await expect(page.getByTestId('team-task-detail')).toBeVisible()
    await expect(page.getByTestId('team-task-edit')).toHaveCount(0)
    await expect(page.getByTestId('team-up-next')).toHaveCount(0)
    await page.getByTestId('team-view-nav').getByRole('button', { name: 'Team', exact: true }).click()
    await expect(page.getByTestId('team-update-open')).toHaveCount(0)

    // A link to its code opens the brief instead.
    await page.goto(`/apply/team/${COHORT}/index?view=code`)
    await expect(page.getByTestId('team-brief-view')).toBeVisible()

    // Apply now shows the team card.
    await page.goto('/apply')
    await expect(page.getByTestId('apply-team-project')).toContainText('Flood prices')
  })

  test('a student edits their own project’s records', async ({ page }) => {
    const writes = await mockTeam(page)
    const sent = (table: string) => writes.filter(w => w.table === table).map(w => (Array.isArray(w.body) ? w.body[0] : w.body) as Record<string, unknown>)
    await page.goto('/apply/team/join?code=DEMO-1234')
    await page.getByTestId('team-join-submit').click()
    await page.getByTestId('team-project-card').first().click()
    await expect(page.getByTestId('team-brief-view')).toBeVisible()

    // A task: Start, at the Brief's foot, puts the next one under way with the reader on it, and opens it in Tasks.
    await page.getByTestId('team-view-nav').getByRole('button', { name: 'Brief', exact: true }).click()
    await page.getByTestId('team-start').click()
    await expect(page.getByTestId('team-tasks-view')).toBeVisible()
    await expect(page.getByTestId('team-task-detail')).toBeVisible()
    await expect(page.getByTestId('team-task').nth(1)).toHaveAttribute('data-status', 'in-progress')
    expect(sent('team_task_state').at(-1)).toMatchObject({ project_id: 'flood', task_id: 't2', status: 'in-progress', assignees: [USER_ID] })
    await expect(page.getByTestId('team-start')).toHaveText('Open')

    // Its status and who is on it, edited from the open task.
    await page.getByTestId('team-task').nth(1).getByTestId('team-task-edit').click()
    const task = page.getByTestId('team-task-sheet')
    await task.getByRole('radio', { name: 'Done' }).click()
    await task.getByRole('button', { name: 'Save' }).click()
    await expect(task).toHaveCount(0)
    await expect(page.getByTestId('team-task').nth(1)).toHaveAttribute('data-status', 'done')
    expect(sent('team_task_state').at(-1)).toMatchObject({ project_id: 'flood', task_id: 't2', status: 'done', assignees: [USER_ID] })
    await expect(page.getByTestId('team-up-next')).toHaveCount(0)

    // This week's update: posted once, then edited.
    await page.getByTestId('team-view-nav').getByRole('button', { name: 'Team', exact: true }).click()
    await page.getByTestId('team-update-open').click()
    // A new update starts drafted from the week's record.
    await expect(page.getByTestId('team-update-drafted')).toBeVisible()
    await expect(page.getByTestId('team-update-done')).toHaveValue('Cost a flood (Ada)')
    await expect(page.getByTestId('team-update-blockers')).toHaveValue('Price the homes: waiting on Flood calls')
    await page.getByTestId('team-update-next').fill('')
    await page.getByTestId('team-update-done').fill('Counted the floods.')
    await page.getByTestId('team-update-blockers').fill('Waiting on the flood calls.')
    await page.getByTestId('team-update-save').click()
    await expect(page.getByTestId('team-update')).toContainText('Counted the floods.')
    const posted = sent('team_updates').at(-1)!
    expect(posted).toMatchObject({ project_id: 'flood', author_id: USER_ID, done: 'Counted the floods.' })
    expect(new Date(`${posted.week_of}T12:00:00`).getDay()).toBe(1)
    await expect(page.getByTestId('team-update-open')).toHaveText('Edit this week\'s update')

    // A deliverable: a link, https only, and no status for a student to set.
    await page.getByTestId('team-view-nav').getByRole('button', { name: 'Brief', exact: true }).click()
    await page.getByTestId('team-brief-chip-deliverables').click()
    await page.getByTestId('team-deliverable-edit').click()
    const deliverable = page.getByTestId('team-deliverable-sheet')
    await expect(deliverable.getByRole('radiogroup', { name: 'Status' })).toHaveCount(0)
    await page.getByTestId('team-deliverable-url').fill('http://drive.example/memo')
    await page.getByTestId('team-deliverable-save').click()
    await expect(deliverable.getByTestId('team-edit-error')).toContainText('https://')
    await page.getByTestId('team-deliverable-url').fill('https://drive.example/memo')
    await page.getByTestId('team-deliverable-save').click()
    await expect(deliverable).toHaveCount(0)
    await expect(page.getByTestId('team-deliverable').getByRole('link', { name: /Briefing memo/ })).toHaveAttribute('href', 'https://drive.example/memo')
    expect(sent('team_deliverables').at(-1)).toEqual({ project_id: 'flood', deliverable_id: 'memo', url: 'https://drive.example/memo' })

    // A shared source: the dates it was asked for and arrived, never the data.
    await page.getByTestId('team-view-nav').getByRole('button', { name: 'Data', exact: true }).click()
    await page.getByTestId('team-source-edit').click()
    await expect(page.getByTestId('team-request-received')).toBeDisabled()
    await page.getByTestId('team-request-requested').fill(term(-5))
    await page.getByTestId('team-request-save').click()
    await expect(page.getByTestId('team-source-status').first()).toHaveText('Requested')
    expect(sent('team_data_requests').at(-1)).toMatchObject({ source_id: 'calls', requested_on: term(-5), status: 'requested' })

    // A milestone: the team marks it ready; the review is the lead mentor's.
    await page.getByTestId('team-view-nav').getByRole('button', { name: 'Brief', exact: true }).click()
    await page.getByTestId('team-milestone').filter({ hasText: 'Steering Committee 2' }).getByRole('button').click()
    const milestone = page.getByTestId('team-milestone-sheet')
    await expect(milestone.getByTestId('team-milestone-record')).toHaveCount(0)
    await expect(milestone.getByText('Record partner review')).toHaveCount(0)
    await milestone.getByTestId('team-milestone-ready').click()
    await expect(page.getByTestId('team-milestone').filter({ hasText: 'Steering Committee 2' })).toHaveAttribute('data-status', 'ready')
    expect(sent('team_milestone_state').at(-1)).toMatchObject({ milestone_id: 'sc2', status: 'ready' })
  })

  test('the lead mentor reads the updates and records the partner’s review', async ({ page }) => {
    const writes = await mockTeam(page, 'lead-mentor')
    const sent = (table: string) => writes.filter(w => w.table === table).map(w => (Array.isArray(w.body) ? w.body[0] : w.body) as Record<string, unknown>)
    await page.goto(`/apply/team/${COHORT}`)
    await expect(page.getByTestId('team-project-card').first()).toContainText('No update this week')

    await page.getByTestId('team-project-card').filter({ hasText: 'Flood prices' }).click()
    await page.getByTestId('team-brief-chip-deliverables').click()
    const row = page.getByTestId('team-milestone').filter({ hasText: 'Steering Committee 2' })
    await expect(row).toHaveAttribute('data-status', 'ready')
    await row.getByRole('button').click()
    const sheet = page.getByTestId('team-milestone-sheet')
    await expect(sheet.getByTestId('team-milestone-upcoming')).toHaveText('Send back to the team')
    await page.getByTestId('team-milestone-notes').fill('https://drive.example/minutes')
    await sheet.getByTestId('team-milestone-reviewed').click()
    await expect(row).toHaveAttribute('data-status', 'reviewed')
    expect(sent('team_milestone_state').at(-1)).toMatchObject({ milestone_id: 'sc2', status: 'reviewed', notes_url: 'https://drive.example/minutes' })
    await row.getByRole('button').click()
    await expect(page.getByTestId('team-milestone-sheet')).toContainText('Partner review recorded by Lea')

    // The lead mentor moves a deliverable through review to release.
    await page.keyboard.press('Escape')
    await page.getByTestId('team-view-nav').getByRole('button', { name: 'Brief', exact: true }).click()
    await page.getByTestId('team-deliverable-edit').click()
    const deliverable = page.getByTestId('team-deliverable-sheet')
    await deliverable.getByRole('radio', { name: 'Releasable' }).click()
    await page.getByTestId('team-deliverable-save').click()
    await expect(page.getByTestId('team-deliverable')).toContainText('Releasable')
    expect(sent('team_deliverables').at(-1)).toMatchObject({ deliverable_id: 'memo', status: 'releasable' })
  })
})
