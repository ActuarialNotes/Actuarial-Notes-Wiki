import { test, expect, type Page } from './test'
import { signIn } from './fixtures/signedIn'

/**
 * Apply's home (docs/redesign-spec.md §7c.1): Projects, Tools and Workflows as
 * cards, in that order, each tapped into, each with one count and what the
 * reader last touched. It is the fourth of the places. An exam with no project
 * yet has a Projects card marked Coming soon, which opens a preview.
 */

const BRIEF = 'Collision Claim Severity'

async function startAttempt(page: Page) {
  await page.goto('/project')
  await page.getByRole('button', { name: 'New project' }).first().click()
  await page.getByRole('dialog', { name: 'New project' }).getByRole('button', { name: new RegExp(BRIEF) }).click()
  const sheet = page.getByRole('dialog', { name: BRIEF })
  await sheet.getByRole('radio', { name: /^Practice/ }).click()
  await sheet.getByRole('button', { name: 'Start project' }).click()
  await expect(page.getByTestId('attempt-overview')).toBeVisible()
}

test.describe('apply', () => {
  test('Jobs lists the places to look, each going out from its popup', async ({ page }) => {
    await page.goto('/apply')
    await expect(page.getByTestId('apply-jobs-count')).toHaveText(/^\d+ places to look$/)
    await page.getByTestId('apply-jobs-open').click()
    await expect(page).toHaveURL(/\/apply\/jobs$/)
    await expect(page.getByRole('heading', { name: 'Jobs', level: 1 })).toBeVisible()
    await expect(page.getByRole('heading', { level: 2 })).toHaveText(['Career centres', 'Job boards', 'Recruiters'])
    const all = await page.getByTestId('job-place').count()
    await page.getByTestId('jobs-students').click()
    expect(await page.getByTestId('job-place').count()).toBeLessThan(all)

    await page.getByTestId('job-place').first().click()
    const open = page.getByRole('dialog').getByTestId('job-place-open')
    await expect(open).toHaveAttribute('target', '_blank')
    await expect(open).toHaveAttribute('href', /^https:\/\//)
    await page.keyboard.press('Escape')
    await page.getByTestId('jobs-back').click()
    await expect(page).toHaveURL(/\/apply$/)
  })

  test('opens from the places on its cards, in order, each tapped into', async ({ page }) => {
    await page.goto('/dashboard')
    await page.getByRole('navigation', { name: 'Places' }).getByRole('link', { name: 'Apply' }).click()
    await expect(page).toHaveURL(/\/apply$/)
    await expect(page.getByRole('heading', { name: 'Apply', level: 1 })).toBeVisible()
    await expect(page.getByRole('main').getByRole('heading', { level: 2 })).toHaveText(['Projects', 'Tools', 'Workflows', 'Jobs'])

    // With no exam in focus and nothing started: every tool, and no count of workflows.
    await expect(page.getByTestId('apply-tools-count')).toHaveText(/^\d+ tools$/)
    await expect(page.getByTestId('apply-workflows-count')).toHaveCount(0)
    await expect(page.getByTestId('apply-recent-tool')).toHaveCount(0)
    await expect(page.getByTestId('apply-projects-soon')).toContainText('Coming soon')

    await page.getByTestId('apply-tools-open').click()
    await expect(page).toHaveURL(/\/tools$/)
    await page.goBack()
    await page.getByTestId('apply-workflows-open').click()
    await expect(page).toHaveURL(/\/workflows$/)
    await expect(page.getByText('Something went wrong')).toHaveCount(0)
  })

  test('counts the tools of the exam in focus, and lists the tools used last with their level', async ({ page }) => {
    await signIn(page, { examProgress: [{ exam_id: 'FM', status: 'in_progress', target_date: '2026-12-03' }] })
    await page.goto('/tools/bond-price')
    await expect(page.getByTestId('tool-tile').first()).toHaveText('1,077.95')
    await page.goto('/apply')
    await expect(page.getByTestId('apply-tools-count')).toHaveText(/^\d+ for Exam FM$/)
    const recent = page.getByTestId('apply-recent-tool')
    await expect(recent).toHaveCount(1)
    await expect(recent).toContainText('Bond Price')
    await expect(recent.getByRole('img', { name: 'New' })).toBeVisible()
    await recent.click()
    await expect(page).toHaveURL(/\/tools\/bond-price$/)
  })

})

const PCPA = [{ exam_id: 'CAS-PCPA', status: 'in_progress', target_date: '2027-06-01' }]

test.describe('projects, on Apply', () => {
  test('is Coming soon on an exam with no project, previewing it with the way to Pro', async ({ page }) => {
    await signIn(page, { examProgress: [{ exam_id: 'SRM', status: 'in_progress', target_date: '2026-12-03' }] })
    await page.goto('/')
    await expect(page.getByTestId('practice-quiz')).toBeVisible()
    await expect(page.getByText('Projects', { exact: true })).toHaveCount(0)
    await page.goto('/apply')
    await expect(page.getByTestId('apply-projects')).toHaveCount(0)
    await expect(page.getByTestId('apply-projects-soon')).toContainText('Coming soon')
    await page.getByTestId('apply-projects-soon-open').click()
    await expect(page.getByTestId('project-preview-exam')).toContainText('Notebook')
    await page.getByTestId('project-preview-upgrade').click()
    await expect(page).toHaveURL(/\/upgrade\?for=project$/)
  })

  test('plays a demo case through the four steps, and a step plays when pressed', async ({ page }) => {
    await signIn(page, { examProgress: [{ exam_id: 'CAS-5', status: 'in_progress', target_date: '2027-05-01' }] })
    await page.goto('/apply')
    await page.getByTestId('apply-projects-soon-open').click()
    const scene = page.getByTestId('project-demo-scene')
    await expect(scene).toHaveAttribute('data-step', 'Brief')
    await expect(page.getByTestId('project-demo-step-1')).toHaveAttribute('aria-current', 'step')
    await expect(scene).toHaveAttribute('data-step', 'Work', { timeout: 5000 })
    await page.getByTestId('project-demo-step-4').click()
    await expect(scene).toHaveAttribute('data-step', 'Results')
    await expect(page.getByTestId('project-demo-step-4')).toHaveAttribute('aria-current', 'step')
    await page.getByTestId('project-demo-step-2').click()
    await expect(scene).toContainText('=PRODUCT(B6:F6) → 2.51')
  })

  test('plays the case for the exam in focus', async ({ page }) => {
    await signIn(page, { examProgress: [{ exam_id: 'MAS-I', status: 'in_progress', target_date: '2027-05-01' }] })
    await page.goto('/apply')
    await page.getByTestId('apply-projects-soon-open').click()
    const scene = page.getByTestId('project-demo-scene')
    await expect(scene).toContainText('auto_policies.csv')
    await page.getByTestId('project-demo-step-2').click()
    await expect(scene).toContainText('Young and urban: 1.52 × 1.20 → 1.82')
  })

  test('tells a Pro reader the preview is theirs when it opens', async ({ page }) => {
    await signIn(page, { pro: true, examProgress: [{ exam_id: 'CAS-5', status: 'in_progress', target_date: '2027-05-01' }] })
    await page.goto('/apply')
    await page.getByTestId('apply-projects-soon-open').click()
    await expect(page.getByTestId('project-preview-pro')).toBeVisible()
    await expect(page.getByTestId('project-preview-upgrade')).toHaveCount(0)
    await expect(page.getByTestId('project-preview-exam')).toContainText('Triangle workbench')
  })

  test('shows the attempt in progress with its four steps, and opens its overview', async ({ page }) => {
    await signIn(page, { pro: true, examProgress: PCPA })
    await startAttempt(page)
    await page.goto('/apply')
    await expect(page.getByTestId('apply-projects-count')).toHaveText('1 in progress')
    const attempt = page.getByTestId('apply-attempt')
    await expect(attempt).toContainText(BRIEF)
    await expect(attempt.getByTestId('step-bar')).toHaveAttribute('aria-label', 'Step 1 of 4: Brief')
    await attempt.click()
    await expect(page.getByTestId('attempt-overview')).toBeVisible()
  })

  test('shows Exam P\'s briefs, not Coming soon', async ({ page }) => {
    await signIn(page, { examProgress: [{ exam_id: 'P', status: 'in_progress', target_date: '2027-05-01' }] })
    await page.goto('/apply')
    await expect(page.getByTestId('apply-projects-soon')).toHaveCount(0)
    await expect(page.getByTestId('apply-projects-count')).toHaveText('3 briefs')
  })

  test('shows Exam FM\'s briefs, not Coming soon', async ({ page }) => {
    await signIn(page, { examProgress: [{ exam_id: 'FM', status: 'in_progress', target_date: '2027-05-01' }] })
    await page.goto('/apply')
    await expect(page.getByTestId('apply-projects-soon')).toHaveCount(0)
    await expect(page.getByTestId('apply-projects-count')).toHaveText('3 briefs')
  })

  test('keeps a reader without Pro to the briefs', async ({ page }) => {
    await signIn(page, { examProgress: PCPA })
    await page.goto('/apply')
    await expect(page.getByTestId('apply-projects-count')).toHaveText('3 briefs')
    await page.getByTestId('apply-projects-open').click()
    await expect(page.getByTestId('briefs-catalogue')).toBeVisible()
  })
})
