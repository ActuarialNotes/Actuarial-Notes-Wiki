import { expect, test } from './test'

// Exam credits (roadmap L36): the credit checker on the Credential Path page,
// the ways to get credit at the foot of a VEE's page, and Your credits in
// Settings. Signed out, so the record and the exams are the browser's.

test.describe('Exam credits', () => {
  test.use({ viewport: { width: 390, height: 844 } })

  test('an ACAS sees Pathway 2, records its credit and finds it in Settings', async ({ page }) => {
    await page.goto('/wiki/concept/Credential+Path')
    const checker = page.getByTestId('credit-checker')
    await expect(checker).toBeVisible({ timeout: 30_000 })
    await expect(checker.getByTestId('no-pathway')).toBeVisible()

    await checker.getByRole('button', { name: 'ACAS', exact: true }).click()
    const match = checker.getByTestId('pathway-match').first()
    await expect(match).toContainText('CIA Pathway 2 to the ACIA')
    await expect(match).toContainText('ACIA Module 2')

    await match.getByTestId('record-pathway-credit').click()
    await expect(match.getByTestId('record-pathway-credit')).toHaveCount(0)

    // The course search reads the CIA's accredited programs.
    await checker.getByTestId('cia-course-search').fill('Waterloo')
    await expect(checker.getByTestId('cia-course-results')).toContainText('University of Waterloo')

    await page.goto('/settings')
    await page.getByTestId('settings-credits').click({ timeout: 30_000 })
    const list = page.getByTestId('credits-list')
    await expect(list).toContainText('CIA Pathway 2')
    await expect(list.getByRole('button', { name: 'Remove' })).toHaveCount(2)
    await list.getByRole('button', { name: 'Remove' }).first().click()
    await expect(list.getByRole('button', { name: 'Remove' })).toHaveCount(1)
  })

  test('a VEE’s page lists the ways to get its credit', async ({ page }) => {
    await page.goto('/wiki/exam/VEE-ECON+(SOA)')
    await page.getByRole('button', { name: 'Ways to get credit' }).click({ timeout: 30_000 })
    const ways = page.getByTestId('credit-ways')
    await expect(ways.getByTestId('credit-route').first()).toContainText('University course (SOA)')
    await expect(ways.getByRole('link', { name: 'Check what you hold' })).toHaveAttribute('href', /credit-you-already-have/)
  })
})
