import { test, expect } from './test'
import { signIn } from './fixtures/signedIn'

/**
 * An Exam FM project (docs/pcpa-project.md, "Exam FM projects"): a figures
 * brief like Exam P's, its figures in dollars, rates and years, graded against
 * the attempt's own files. Nothing is sampled, so the results show no model.
 */

const BRIEF = 'The Serial Bond Issue'

test('an Exam FM brief is started, handed back and graded', async ({ page }) => {
  await signIn(page, { pro: true, examProgress: [{ exam_id: 'FM', status: 'in_progress', target_date: '2027-05-01' }] })
  await page.goto('/project')
  await page.getByRole('button', { name: 'New project' }).first().click()
  await page.getByRole('dialog', { name: 'New project' }).getByRole('button', { name: new RegExp(BRIEF) }).click()
  const sheet = page.getByRole('dialog', { name: BRIEF })
  await expect(sheet).toContainText('No deadline')
  await sheet.getByRole('button', { name: 'Start project' }).click()

  await expect(page.getByTestId('attempt-overview')).toBeVisible()
  await page.getByTestId('overview-continue').click()
  await expect(page).toHaveURL(/view=brief/)
  await page.getByRole('heading', { name: 'On the syllabus' }).scrollIntoViewIfNeeded()
  await expect(page.getByRole('link', { name: 'Spot Rate' })).toBeVisible()

  await page.goto(page.url().replace('view=brief', 'view=submit'))
  await expect(page.getByLabel('1. Five-year spot rate')).toHaveAttribute('placeholder', 'A rate, like 5.812%')
  await page.getByLabel('1. Five-year spot rate').fill('1%')
  await page.getByLabel('2. One-year forward rate from year 4 to year 5').fill('1%')
  await page.getByLabel(/3\. Most a buyer/).fill('50')
  await page.getByLabel(/Your note to Marcus/).fill('Price the bonds to the call.')
  await page.getByRole('button', { name: 'Hand back' }).click()
  await page.getByRole('dialog', { name: 'Hand back your figures?' }).getByRole('button', { name: 'Hand back' }).click()

  await expect(page.getByRole('heading', { name: 'Results', level: 1 })).toBeVisible()
  await expect(page.getByText('0 of 3 figures right.')).toBeVisible()
  await expect(page.getByText('The data give')).toHaveCount(3)
  await expect(page.getByRole('heading', { name: 'Along the way' })).toBeVisible()
  await expect(page.getByText('Price the bonds to the call.')).toBeVisible()
})
