import { expect, test } from './test'

// Exam credits (roadmap L36): the credit checker, opened from the Credential
// Path page, a VEE's page, Settings and Add an exam; the ways to get credit at
// the foot of a VEE's page; Your credits in Settings; By credit on the route.
// Signed out, so the record and the exams are the browser's.

test.describe('Exam credits', () => {
  test.use({ viewport: { width: 390, height: 844 } })

  test('an ACAS sees Pathway 2 pinned, saves once and finds the credit everywhere', async ({ page }) => {
    await page.goto('/wiki/concept/Credential+Path')
    await page.getByTestId('open-credit-checker').click({ timeout: 30_000 })
    const checker = page.getByRole('dialog')
    const summary = checker.getByTestId('credit-summary')
    await expect(summary).toHaveText('Answer below to see your CIA pathway')

    await checker.getByRole('button', { name: 'ACAS', exact: true }).click()
    await expect(summary).toHaveText('Pathway 2: 2 steps left to the ACIA')
    // With a designation, the candidate's questions aren't asked.
    await expect(checker.getByText('Whose exams are you taking?')).toHaveCount(0)
    const card = checker.getByTestId('pathway-match').first()
    await expect(card).toContainText('Skips ACIA Module 1 and ACIA Capstone Exam')

    await checker.getByTestId('save-credits').click()
    await expect(page.getByRole('dialog')).toHaveCount(0)

    // Settings lists the credit the pathway gave, and opens the checker again.
    await page.goto('/settings')
    await page.getByTestId('settings-credits').click({ timeout: 30_000 })
    const list = page.getByTestId('credits-list')
    await expect(list).toContainText('CIA Pathway 2')
    await expect(list.getByRole('button', { name: 'Remove' })).toHaveCount(2)
    await page.getByTestId('add-credit').click()
    await expect(page.getByTestId('credit-summary')).toHaveText('Pathway 2: 2 steps left to the ACIA')

    // The ACIA's route marks the credited module, and says by what.
    await page.goto('/wiki/concept/Associate+of+the+Canadian+Institute+of+Actuaries+(ACIA)')
    const byCredit = page.getByTestId('by-credit').first()
    await byCredit.click({ timeout: 30_000 })
    await expect(page.getByTestId('by-credit-rule').first()).toContainText('CIA Pathway 2')
  })

  test('a CAS candidate answers the questions that matter to them', async ({ page }) => {
    await page.goto('/wiki/concept/Credential+Path')
    await page.getByTestId('open-credit-checker').click({ timeout: 30_000 })
    const checker = page.getByRole('dialog')
    await checker.getByRole('button', { name: 'The CAS\'s' }).click()
    // Only what the CIA lists for CAS candidates.
    await expect(checker.getByTestId('held-MAS-I')).toBeVisible()
    await expect(checker.getByTestId('held-FAM')).toHaveCount(0)
    await expect(checker.getByTestId('no-pathway')).toBeVisible()
    // VEE Mathematical Statistics isn't one the CAS asks for.
    await expect(checker.getByTestId('vee-VEE-MS')).toHaveCount(0)
    await checker.getByTestId('vee-VEE-ECON').getByRole('button').click()
    await expect(checker.getByTestId('credit-route').first()).toBeVisible()

    // A student of an accredited program is on Pathway 1, and ticks courses.
    await checker.getByRole('button', { name: 'Yes', exact: true }).click()
    await checker.getByTestId('university-list').getByRole('button', { name: 'University of Toronto' }).click()
    await checker.getByTestId('course-checklist').getByRole('checkbox').first().click()
    await expect(checker.getByTestId('course-tally')).toContainText(/^1 of \d+ mandatory courses ticked$/)
    await expect(checker.getByTestId('credit-summary')).toHaveText(/^Pathway 1: \d+ steps left to the ACIA$/)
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
    await expect(page.getByTestId('credit-summary')).toBeVisible()
  })

  test('Add an exam asks about credit', async ({ page }) => {
    await page.goto('/dashboard')
    await page.getByRole('button', { name: 'Add an exam' }).first().click({ timeout: 30_000 })
    await page.getByTestId('add-exam-credit').click()
    await expect(page.getByTestId('credit-summary')).toBeVisible()
  })
})
