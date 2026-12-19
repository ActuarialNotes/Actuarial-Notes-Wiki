import { test, expect } from './test'
import { signIn } from './fixtures/signedIn'

/**
 * An Exam P project (docs/pcpa-project.md, "Exam P projects"): a figures brief,
 * started from the Projects tab's +, worked in three views, handed back as a
 * few figures and a note, and graded figure by figure against the attempt's
 * own data. The workspace's runtimes come from CDNs, so nothing is run here.
 */

const BRIEF = 'The Fraud Flag'

test('an Exam P brief is started, delivered and graded', async ({ page }) => {
  await signIn(page, { pro: true, examProgress: [{ exam_id: 'P', status: 'in_progress', target_date: '2027-05-01' }] })
  await page.goto('/project')
  await page.getByRole('button', { name: 'New project' }).first().click()
  await page.getByRole('dialog', { name: 'New project' }).getByRole('button', { name: new RegExp(BRIEF) }).click()
  const sheet = page.getByRole('dialog', { name: BRIEF })
  // No window to rehearse: the mode choice isn't offered.
  await expect(sheet.getByRole('radio', { name: /^Rehearsal/ })).toHaveCount(0)
  await expect(sheet).toContainText('No deadline')
  await sheet.getByRole('button', { name: 'Start project' }).click()

  await expect(page.getByRole('radio', { name: 'Brief' })).toBeChecked()

  await page.getByRole('button', { name: /On the syllabus/ }).click()
  await expect(page.getByRole('link', { name: 'Bayes Theorem' })).toBeVisible()
  await expect(page.getByRole('button', { name: /Candidate attestation/ })).toHaveCount(0)

  // A figure goes in from the Work view, without leaving it.
  await expect(page.getByTestId('brief-continue')).toHaveText('Start work')
  await page.getByTestId('brief-continue').click()
  await expect(page.getByRole('radio', { name: 'Work' })).toBeChecked()
  await expect(page.getByTestId('answers-dock')).toContainText('0 of 3 figures')
  await page.getByTestId('answers-dock').click()
  const answers = page.getByRole('dialog', { name: 'Answers' })
  await answers.getByLabel('1. P(fraud | flagged by the model)').fill('0.5')
  await answers.getByRole('button', { name: 'Done' }).click()
  // The popup's closing is drawn for a moment after it is gone from the page's tree.
  await expect(page.locator('#dock-figure-ppv-model')).toHaveCount(0)
  await expect(page.getByTestId('deliver-count')).toHaveText('1/3')

  await page.getByRole('radio', { name: 'Deliver' }).click()
  await expect(page.getByTestId('deliver-status')).toHaveText('1 of 3 figures · Note not written')
  const deliver = page.getByRole('button', { name: 'Deliver', exact: true })
  await expect(deliver).toBeDisabled()
  await page.getByLabel('1. P(fraud | flagged by the model)').fill('0.9')
  await page.getByLabel('2. P(fraud | not flagged by the model)').fill('50%')
  await page.getByLabel('3. P(fraud | flagged by both the model and the checklist)').fill('0.99')
  await page.getByLabel(/Your note to Priya/).fill('Most flagged claims are honest.')
  await deliver.click()
  await page.getByRole('dialog', { name: 'Deliver your figures?' }).getByRole('button', { name: 'Deliver', exact: true }).click()

  await expect(page.getByRole('heading', { name: 'Results', level: 1 })).toBeVisible()
  await expect(page.getByText('0 of 3 figures right.')).toBeVisible()
  await expect(page.getByText('The data give')).toHaveCount(3)
  await expect(page.getByText('Most flagged claims are honest.')).toBeVisible()
  await expect(page.getByRole('heading', { name: "Examiner's notes" })).toBeVisible()
})
