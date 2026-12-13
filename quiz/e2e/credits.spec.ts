import { expect, test } from './test'

// Exam credits (roadmap L36): the route finder, opened from the Credential
// Path page, a VEE's page, Settings, You and Add an exam; the ways to get credit at
// the foot of a VEE's page; Completed in Settings; By credit on the route.
// Signed out, so the record and the exams are the browser's.

test.describe('Exam credits', () => {
  test.use({ viewport: { width: 390, height: 844 } })

  test('an ACAS in Canada is shown Pathway 2, saves once and finds the credit everywhere', async ({ page }) => {
    await page.goto('/wiki/concept/Credential+Path')
    await page.getByTestId('open-credit-checker').click({ timeout: 30_000 })
    const checker = page.getByRole('dialog')
    await checker.getByTestId('start-designation').click()
    await checker.getByRole('button', { name: 'ACAS', exact: true }).click()
    await checker.getByTestId('finder-next').click()
    await checker.getByTestId('region-canada').click()
    await checker.getByTestId('finder-next').click()
    await expect(checker.getByTestId('route-best-title')).toHaveText('ACIA by CIA Pathway 2')
    await expect(checker.getByTestId('route-best-left')).toHaveText('2 steps left')
    // The next designation of the reader's own society is the second option.
    await expect(checker.getByTestId('route-second-title')).toHaveText('FCAS')

    await checker.getByTestId('save-credits').click()
    await expect(page.getByRole('dialog')).toHaveCount(0)

    // Completed, in Settings, lists the credits the pathway gave beside what was
    // passed, and Add → By credit opens the checker on the route.
    await page.goto('/settings')
    await page.getByTestId('settings-completed').click({ timeout: 30_000 })
    const list = page.getByTestId('completed-list')
    await expect(list).toContainText('CIA Pathway 2')
    await expect(list.getByRole('button', { name: /by credit$/ })).toHaveCount(2)
    await page.getByTestId('completed-add').click()
    await page.getByRole('dialog').getByRole('button', { name: 'Exam SRM', exact: true }).click()
    await page.getByTestId('completed-how-credit').click()
    await page.getByTestId('completed-save').click()
    await expect(page.getByTestId('route-best-title')).toHaveText('ACIA by CIA Pathway 2')

    // You shows the route, and opens the checker on it.
    await page.goto('/you')
    const row = page.getByTestId('you-route')
    await expect(row).toContainText('ACIA · 2 steps left', { timeout: 30_000 })

    // The ACIA's route marks the credited module, and says by what.
    await page.goto('/wiki/concept/Associate+of+the+Canadian+Institute+of+Actuaries+(ACIA)')
    const byCredit = page.getByTestId('by-credit').first()
    await byCredit.click({ timeout: 30_000 })
    await expect(page.getByTestId('by-credit-rule').first()).toContainText('CIA Pathway 2')
  })

  test('a reader with exams from both societies, retired ones too, is walked to a route', async ({ page }) => {
    await page.goto('/wiki/concept/Credential+Path')
    await page.getByTestId('open-credit-checker').click({ timeout: 30_000 })
    const checker = page.getByRole('dialog')
    await checker.getByTestId('start-passed').click()
    await checker.getByTestId('society-SOA').click()
    await checker.getByTestId('society-CAS').click()
    await checker.getByTestId('finder-next').click()
    // Both societies' exams are offered.
    await expect(checker.getByTestId('held-MAS-I')).toBeVisible()
    await expect(checker.getByTestId('held-FAM')).toBeVisible()
    await checker.getByTestId('held-P').click()
    await checker.getByTestId('held-FM').click()

    // A retired exam says what it counts for today.
    await checker.getByTestId('open-retired').click()
    await checker.getByTestId('retired-cas-exam-s').click()
    await expect(checker.getByTestId('retired-cas-exam-s')).toContainText('MAS-I')
    await checker.getByTestId('finder-next').click()
    await expect(checker.getByTestId('open-retired')).toContainText('Exam S')

    await checker.getByTestId('finder-next').click()
    await checker.getByTestId('field-pc').click()
    await checker.getByTestId('finder-next').click()
    // Outside Canada no CIA pathway is suggested, and the accredited question isn't asked.
    await checker.getByTestId('region-us').click()
    await checker.getByTestId('finder-next').click()
    await expect(checker.getByTestId('route-best-title')).toHaveText('ACAS')
    await expect(checker.getByTestId('route-second-title')).toHaveText('ASA')
    await expect(checker.getByText(/CIA Pathway/)).toHaveCount(0)
    await checker.getByTestId('vee-VEE-ECON').getByRole('button').click()
    await expect(checker.getByTestId('credit-route').first()).toBeVisible()

    // Back to Where, Canada: a student of an accredited program is on Pathway 1, and ticks courses.
    await checker.getByTestId('finder-back').click()
    await checker.getByTestId('region-canada').click()
    await checker.getByTestId('finder-next').click()
    await checker.getByRole('button', { name: 'Yes', exact: true }).click()
    await checker.getByTestId('university-list').getByRole('button', { name: 'University of Toronto' }).click()
    await checker.getByTestId('course-checklist').getByRole('checkbox').first().click()
    await checker.getByTestId('finder-next').click()
    await expect(checker.getByTestId('route-best-title')).toHaveText('ACIA by CIA Pathway 1')
    // The route's degree step counts the courses ticked.
    await expect(checker.getByTestId('course-tally')).toContainText(/^1 of \d+ mandatory courses ticked$/)
  })

  test('every pathway can be browsed without answering', async ({ page }) => {
    await page.goto('/wiki/concept/Credential+Path')
    await page.getByTestId('open-credit-checker').click({ timeout: 30_000 })
    const checker = page.getByRole('dialog')
    await checker.getByTestId('browse-pathways').click()
    await checker.getByRole('button', { name: 'CIA', exact: true }).click()
    await expect(checker.getByTestId('pathway-listing').first()).toBeVisible()
  })

  test('a VEE’s page lists the ways to get its credit and opens the checker', async ({ page }) => {
    await page.goto('/wiki/exam/VEE-ECON+(SOA)')
    await page.getByRole('button', { name: 'Ways to get credit' }).click({ timeout: 30_000 })
    const ways = page.getByTestId('credit-ways')
    const route = ways.getByTestId('credit-route').first()
    await expect(route).toContainText('A university course, through the SOA')
    await route.getByRole('button').click()
    await expect(route).toContainText('VEE Directory')
    await ways.getByTestId('check-what-you-hold').click()
    await expect(page.getByTestId('finder-start')).toBeVisible()
  })

  test('Add an exam asks about credit', async ({ page }) => {
    await page.goto('/dashboard')
    await page.getByRole('button', { name: 'Add an exam' }).first().click({ timeout: 30_000 })
    await page.getByTestId('add-exam-credit').click()
    await expect(page.getByTestId('finder-start')).toBeVisible()
  })
})
