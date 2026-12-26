import { test, expect } from './test'
import { signIn } from './fixtures/signedIn'

/**
 * An Exam P project (docs/pcpa-project.md, "Exam P projects"): a figures brief,
 * started from the Projects tab's +, worked in three views, handed back as a
 * few figures and a note, and graded figure by figure against the attempt's
 * own data. The workspace's runtimes come from CDNs, so nothing is run here.
 */

const BRIEF = 'The Fraud Flag'

test('an Exam P brief is started, handed back and graded', async ({ page }) => {
  await signIn(page, { pro: true, examProgress: [{ exam_id: 'P', status: 'in_progress', target_date: '2027-05-01' }] })
  await page.goto('/project')
  await page.getByRole('button', { name: 'New project' }).first().click()
  await page.getByRole('dialog', { name: 'New project' }).getByRole('button', { name: new RegExp(BRIEF) }).click()
  const sheet = page.getByRole('dialog', { name: BRIEF })
  // No window to rehearse: the mode choice isn't offered.
  await expect(sheet.getByRole('radio', { name: /^Rehearsal/ })).toHaveCount(0)
  await expect(sheet).toContainText('No deadline')
  await sheet.getByRole('button', { name: 'Start project' }).click()

  await expect(page.getByTestId('attempt-overview')).toBeVisible()
  await expect(page.getByTestId('step-bar').first()).toHaveAttribute('aria-label', 'Step 1 of 3: Brief')

  await page.getByTestId('overview-continue').click()
  await expect(page).toHaveURL(/view=brief/)
  await page.getByRole('heading', { name: 'On the syllabus' }).scrollIntoViewIfNeeded()
  await expect(page.getByRole('link', { name: 'Bayes Theorem' })).toBeVisible()
  await expect(page.getByRole('button', { name: /Candidate attestation/ })).toHaveCount(0)

  await page.goto(page.url().replace('view=brief', 'view=submit'))
  const handBack = page.getByRole('button', { name: 'Hand back' })
  await expect(handBack).toBeDisabled()
  await page.getByLabel('1. P(fraud | flagged by the model)').fill('0.9')
  await page.getByLabel('2. P(fraud | not flagged by the model)').fill('50%')
  await page.getByLabel('3. P(fraud | flagged by both the model and the checklist)').fill('0.99')
  await page.getByLabel(/Your note to Priya/).fill('Most flagged claims are honest.')
  await handBack.click()
  await page.getByRole('dialog', { name: 'Hand back your figures?' }).getByRole('button', { name: 'Hand back' }).click()

  await expect(page.getByRole('heading', { name: 'Results', level: 1 })).toBeVisible()
  await expect(page.getByText('0 of 3 figures right.')).toBeVisible()
  await expect(page.getByText('The data give')).toHaveCount(3)
  await expect(page.getByText('Most flagged claims are honest.')).toBeVisible()
  await expect(page.getByRole('heading', { name: "Examiner's notes" })).toBeVisible()
})
