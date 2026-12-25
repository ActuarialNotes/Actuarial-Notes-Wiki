import { test, expect } from './test'
import { signIn } from './fixtures/signedIn'

/**
 * A MAS-I project (docs/pcpa-project.md, "MAS-I projects"): a figures brief
 * whose figures are plain numbers (relativities), started from the Projects
 * tab's +, handed back and graded figure by figure against the attempt's own
 * data. The workspace's runtimes come from CDNs, so nothing is run here.
 */

const BRIEF = 'Auto Rating Plan'

test('a MAS-I brief is started, handed back and graded', async ({ page }) => {
  await signIn(page, { pro: true, examProgress: [{ exam_id: 'MAS-I', status: 'in_progress', target_date: '2027-05-01' }] })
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
  await expect(page.getByRole('link', { name: 'Offset Variable' })).toBeVisible()

  await page.goto(page.url().replace('view=brief', 'view=submit'))
  await expect(page.getByPlaceholder('A number, like 1.42').first()).toBeVisible()
  await page.getByLabel('1. Relativity for a driver under 25').fill('1')
  await page.getByLabel('2. Relativity for urban territory').fill('1')
  await page.getByLabel('3. Relativity for a sports car').fill('1')
  await page.getByLabel(/Your note to Priya/).fill('Nothing differs.')
  await page.getByRole('button', { name: 'Hand back' }).click()
  await page.getByRole('dialog', { name: 'Hand back your figures?' }).getByRole('button', { name: 'Hand back' }).click()

  await expect(page.getByRole('heading', { name: 'Results', level: 1 })).toBeVisible()
  await expect(page.getByText('0 of 3 figures right.')).toBeVisible()
  await expect(page.getByText('The data give')).toHaveCount(3)
})
