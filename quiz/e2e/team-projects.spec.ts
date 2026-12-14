import { expect, test, type Page, type Route } from './test'
import { PLACEHOLDER, USER_ID, signIn } from './fixtures/signedIn'

// Team projects (docs/team-projects.md), on a made-up cohort: no partner's
// brief is kept in the repository. A student joins with an invite code, finds
// their own project first on the cohort's page, works through its views and
// imports into the team's code workspace, where data must name the public
// source it came from; another team's project is read only, with no code.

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
      { id: 't1', title: 'Count the floods', kind: 'core', concepts: ['Pure Premium'] },
      { id: 't2', title: 'Cost a flood', kind: 'core', concepts: [] },
    ] },
  ],
  dataSources: [
    { id: 'calls', name: 'Flood calls', tier: 'shared-agreement' },
    { id: 'census', name: 'Census tables', tier: 'public', url: 'https://census.example' },
  ],
  deliverables: [{ id: 'memo', title: 'Briefing memo', reviewer: 'Partner' }],
})

async function mockTeam(page: Page) {
  let joined = false
  const writes: { table: string; body: unknown }[] = []
  const tables: Record<string, () => unknown[]> = {
    team_memberships: () => joined ? [
      { user_id: USER_ID, cohort_id: COHORT, project_id: 'flood', role: 'student', is_project_lead: false, is_data_lead: false, display_name: 'Ada' },
      { user_id: 'mentor', cohort_id: COHORT, project_id: null, role: 'lead-mentor', is_project_lead: false, is_data_lead: false, display_name: 'Lea' },
    ] : [],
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
    team_deliverables: () => [{ project_id: 'index', deliverable_id: 'memo', url: 'https://drive.example/memo', status: 'draft' }],
  }
  await signIn(page, { rpc: { redeem_team_invite: args => (String(args.p_code).trim().toUpperCase() === 'DEMO-1234' ? (joined = true, COHORT) : null) } })
  await page.route(`${PLACEHOLDER}/rest/v1/team_*`, async (route: Route) => {
    const table = new URL(route.request().url()).pathname.slice('/rest/v1/'.length)
    if (route.request().method() === 'GET') {
      return route.fulfill({ status: 200, contentType: 'application/json', body: JSON.stringify(joined ? (tables[table]?.() ?? []) : []) })
    }
    writes.push({ table, body: route.request().postDataJSON() })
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

    // The project: overview, then tasks with their concepts.
    await cards.first().click()
    await expect(page.getByTestId('team-overview')).toBeVisible()
    await page.getByRole('radio', { name: 'Tasks' }).click()
    await expect(page).toHaveURL(/view=tasks/)
    await expect(page.getByTestId('team-task').first()).toHaveAttribute('data-status', 'done')
    await expect(page.getByTestId('team-concept').first()).toContainText('Pure Premium')

    // The team's code: a script comes straight in, data needs its public source.
    await page.getByRole('radio', { name: 'Code' }).click()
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
    await expect(page.getByRole('radio', { name: 'Code' })).toHaveCount(0)
    await page.getByRole('radio', { name: 'Deliverables' }).click()
    await expect(page.getByTestId('team-deliverable')).toContainText('Briefing memo')
    await expect(page.getByTestId('team-deliverable').getByRole('link')).toHaveCount(0)

    // A link to its code opens the overview instead.
    await page.goto(`/apply/team/${COHORT}/index?view=code`)
    await expect(page.getByTestId('team-overview')).toBeVisible()

    // Apply now shows the team card.
    await page.goto('/apply')
    await expect(page.getByTestId('apply-team-project')).toContainText('Flood prices')
  })
})
