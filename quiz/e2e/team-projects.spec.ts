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
      { id: 't1', title: 'Count the floods from the flood-call records', short: 'Count the floods', kind: 'core', concepts: ['Pure Premium'] },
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
  const contact: Record<string, string | null> = { contact_email: null, contact_phone: null, contact_link: null }
  const writes: { table: string; method: string; body: unknown }[] = []
  const tables: Record<string, () => unknown[]> = {
    team_memberships: () => joined ? (as === 'student' ? [
      { user_id: USER_ID, cohort_id: COHORT, project_id: 'flood', role: 'student', is_project_lead: false, is_data_lead: false, display_name: 'Ada', ...contact },
      { user_id: 'bo', cohort_id: COHORT, project_id: 'flood', role: 'student', is_project_lead: true, is_data_lead: false, display_name: 'Bo Chen', contact_email: 'bo@example.com', contact_phone: '+1 905 555 0100' },
      { user_id: 'mentor', cohort_id: COHORT, project_id: null, role: 'lead-mentor', is_project_lead: false, is_data_lead: false, display_name: 'Lea', contact_email: 'lea@example.com' },
      { user_id: 'sam', cohort_id: COHORT, project_id: null, role: 'steering-committee', is_project_lead: false, is_data_lead: false, display_name: 'Sam Ito', contact_link: 'https://www.linkedin.com/in/sam' },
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
  await signIn(page, { rpc: { set_team_contact: args => {
    contact.contact_email = String(args.p_email) || null
    contact.contact_phone = String(args.p_phone) || null
    contact.contact_link = String(args.p_link) || null
    return true
  } } })
  // DEMO-1234 is a student's code: chosen as a volunteer, the database refuses it in words.
  await page.route(`${PLACEHOLDER}/rest/v1/rpc/redeem_team_invite`, async route => {
    const args = route.request().postDataJSON() as { p_code: string; p_role: string }
    if (String(args.p_code).trim().toUpperCase() !== 'DEMO-1234') return route.fulfill({ status: 200, contentType: 'application/json', body: 'null' })
    if (args.p_role !== 'student') {
      return route.fulfill({ status: 400, contentType: 'application/json', body: JSON.stringify({ code: 'P0001', message: 'This code is for students. Choose Student, or ask your lead mentor for a volunteer\'s code.' }) })
    }
    joined = true
    return route.fulfill({ status: 200, contentType: 'application/json', body: JSON.stringify(COHORT) })
  })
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

    // Not a member: no cohort row on Apply.
    await page.goto('/apply')
    await expect(page.getByTestId('apply-projects').or(page.getByTestId('apply-projects-soon'))).toBeVisible()
    await expect(page.getByTestId('apply-team')).toHaveCount(0)

    // The invite link fills the code in; the reader says who they are joining as first.
    await page.goto('/apply/team/join?code=demo-1234')
    await expect(page.getByTestId('team-join')).toHaveAttribute('data-step', 'role')
    await expect(page.getByTestId('team-join-next')).toBeDisabled()
    // A volunteer picks how: a mentor here. The student's code refuses it, and the screen goes back to the choice.
    await page.getByTestId('team-join-as-volunteer').click()
    await expect(page.getByTestId('team-join-next')).toBeDisabled()
    await page.getByTestId('team-join-role-team-mentor').click()
    await page.getByTestId('team-join-next').click()
    await expect(page.getByTestId('team-join-code')).toHaveValue('demo-1234')
    await page.getByTestId('team-join-next').click()
    // The contact step starts on the account's email.
    await expect(page.getByTestId('team-contact-email')).toHaveValue('ada@example.com')
    await page.getByTestId('team-join-submit').click()
    await expect(page.getByTestId('team-join-error')).toContainText('This code is for students')
    await expect(page.getByTestId('team-join')).toHaveAttribute('data-step', 'role')
    await page.getByTestId('team-join-as-student').click()
    await page.getByTestId('team-join-next').click()
    await page.getByTestId('team-join-next').click()
    await page.getByTestId('team-contact-phone').fill('not a number')
    await expect(page.getByTestId('team-join-submit')).toBeDisabled()
    await page.getByTestId('team-contact-phone').fill('+1 905 555 0199')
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
    // Each task is one row: its ring and its short title. Nothing is suggested.
    const rows = page.getByTestId('team-task')
    await expect(rows.first()).toHaveAttribute('data-status', 'done')
    await expect(rows.first().getByTestId('team-task-open')).toHaveText(/^Count the floods/)
    await expect(page.getByTestId('team-objective-count').first()).toContainText('1 of 3 done')
    await expect(page.getByTestId('team-up-next')).toHaveCount(0)
    // A task past its milestone says so; one waiting on the partner's data says what it waits on.
    await expect(rows.nth(1).getByTestId('team-task-flag')).toHaveText('Due Steering Committee 1 · 10 days late')
    await expect(rows.nth(2)).toHaveAttribute('data-blocked', 'true')
    await expect(rows.nth(2).getByTestId('team-task-flag')).toHaveText('Waiting on Flood calls')
    // The filters: the reader's own task, then the open ones no one is on.
    const filters = page.getByTestId('team-task-filters')
    await filters.getByRole('radio', { name: 'Mine' }).click()
    await expect(rows).toHaveCount(1)
    await expect(rows.first().getByTestId('team-task-open')).toHaveText(/^Count the floods/)
    await filters.getByRole('radio', { name: 'No one on it' }).click()
    await expect(rows.first().getByTestId('team-task-open')).toHaveText(/^Cost a flood/)
    await filters.getByRole('radio', { name: 'All' }).click()
    // Opened, it says the rest: the full title and the concepts by name.
    await expect(page.getByTestId('team-concept')).toHaveCount(0)
    await rows.first().getByTestId('team-task-open').click()
    await expect(page.getByTestId('team-task-sheet')).toContainText('from the flood-call records')
    await expect(page.getByTestId('team-concept').first()).toContainText('Pure Premium')
    await page.keyboard.press('Escape')
    await expect(page.getByTestId('team-task-sheet')).toHaveCount(0)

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
    await page.goto('/apply/team/join?code=DEMO-1234&as=student')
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
    await expect(page.getByTestId('team-task-ring')).toHaveCount(0)
    await page.getByTestId('team-task-open').first().click()
    await expect(page.getByTestId('team-task-sheet')).toBeVisible()
    await expect(page.getByTestId('team-task-sheet').getByRole('radio')).toHaveCount(0)
    await page.keyboard.press('Escape')
    await page.getByTestId('team-view-nav').getByRole('button', { name: 'Team', exact: true }).click()
    await expect(page.getByTestId('team-update-open')).toHaveCount(0)

    // A link to its code opens the brief instead.
    await page.goto(`/apply/team/${COHORT}/index?view=code`)
    await expect(page.getByTestId('team-brief-view')).toBeVisible()

    // Apply now shows the cohort and the team project, inside the Projects card.
    await page.goto('/apply')
    const projectsCard = page.getByTestId('apply-projects').or(page.getByTestId('apply-projects-soon'))
    await expect(projectsCard.getByTestId('apply-team-project')).toContainText('Flood prices')
    await expect(page.getByRole('main').getByRole('heading', { level: 2 })).toHaveText(['Projects', 'Workflows', 'Tools', 'Jobs'])
  })

  test('the Team tab says how to reach everyone', async ({ page }) => {
    await mockTeam(page)
    await page.goto('/apply/team/join?code=DEMO-1234&as=student')
    // A link naming the role and the code opens on the contact step.
    await expect(page.getByTestId('team-join')).toHaveAttribute('data-step', 'contact')
    await page.getByTestId('team-contact-email').fill('')
    await page.getByTestId('team-join-submit').click()
    await page.getByTestId('team-project-card').first().click()
    await page.getByTestId('team-view-nav').getByRole('button', { name: 'Team', exact: true }).click()

    // Email the team: every teammate with an email but the reader; with the mentors, theirs too.
    await expect(page.getByTestId('team-email-team')).toHaveAttribute('href', 'mailto:bo%40example.com?subject=Flood%20prices')
    await expect(page.getByTestId('team-email-mentors')).toHaveAttribute('href', 'mailto:bo%40example.com,lea%40example.com?subject=Flood%20prices')
    // The steering committee has a group of its own.
    await expect(page.getByRole('heading', { name: 'Steering committee' })).toBeVisible()

    // A teammate opens with every way to reach them.
    await page.getByTestId('team-person').filter({ hasText: 'Bo Chen' }).click()
    const sheet = page.getByTestId('team-person-sheet')
    await expect(sheet.getByTestId('team-person-email')).toHaveAttribute('href', 'mailto:bo%40example.com?subject=Flood%20prices')
    await expect(sheet.getByTestId('team-person-phone')).toHaveAttribute('href', 'tel:+19055550100')
    await page.keyboard.press('Escape')
    await page.getByTestId('team-person').filter({ hasText: 'Sam Ito' }).click()
    await expect(page.getByTestId('team-person-link')).toContainText('LinkedIn')
    await page.keyboard.press('Escape')

    // The reader gave nothing: they're asked for it, and their details are saved for the cohort.
    await page.getByTestId('team-contact-add').click()
    await page.getByTestId('team-contact-link').fill('http://example.com')
    await expect(page.getByTestId('team-contact-save')).toBeDisabled()
    await page.getByTestId('team-contact-link').fill('')
    await page.getByTestId('team-contact-email').fill('ada@example.com')
    await page.getByTestId('team-contact-save').click()
    await expect(page.getByTestId('team-contact-sheet')).toHaveCount(0)
    await expect(page.getByTestId('team-contact-add')).toHaveCount(0)
    await expect(page.getByTestId('team-person').filter({ hasText: '(you)' })).toHaveAttribute('data-reachable', 'true')
  })

  test('a student edits their own project’s records', async ({ page }) => {
    const writes = await mockTeam(page)
    const sent = (table: string) => writes.filter(w => w.table === table).map(w => (Array.isArray(w.body) ? w.body[0] : w.body) as Record<string, unknown>)
    await page.goto('/apply/team/join?code=DEMO-1234&as=student')
    await page.getByTestId('team-join-submit').click()
    await page.getByTestId('team-project-card').first().click()
    await expect(page.getByTestId('team-brief-view')).toBeVisible()

    // The Brief's standing card names the task up next; tapped, it opens in Tasks.
    await expect(page.getByTestId('team-next-action')).toContainText('Cost a flood')
    await page.getByTestId('team-next-action').click()
    await expect(page.getByTestId('team-tasks-view')).toBeVisible()
    await expect(page.getByTestId('team-task-sheet')).toContainText('Cost a flood')
    await page.keyboard.press('Escape')
    // A task: its ring puts it under way, with the reader on a task no one had.
    await page.getByTestId('team-task').nth(1).getByTestId('team-task-ring').click()
    await expect(page.getByTestId('team-task').nth(1)).toHaveAttribute('data-status', 'in-progress')
    await expect.poll(() => sent('team_task_state').at(-1)).toMatchObject({ project_id: 'flood', task_id: 't2', status: 'in-progress', assignees: [USER_ID] })

    // Its status and who is on it, changed in the task's popup: each tap is saved.
    await page.getByTestId('team-task').nth(1).getByTestId('team-task-open').click()
    const task = page.getByTestId('team-task-sheet')
    await expect(task.getByTestId('team-task-people').getByRole('button', { name: 'Me' })).toHaveAttribute('aria-pressed', 'true')
    await task.getByRole('radio', { name: 'Done' }).click()
    await expect(task.getByRole('radio', { name: 'Done' })).toHaveAttribute('aria-checked', 'true')
    await expect(page.getByTestId('team-task').nth(1)).toHaveAttribute('data-status', 'done')
    await expect.poll(() => sent('team_task_state').at(-1)).toMatchObject({ project_id: 'flood', task_id: 't2', status: 'done', assignees: [USER_ID] })
    await page.keyboard.press('Escape')
    await expect(task).toHaveCount(0)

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
