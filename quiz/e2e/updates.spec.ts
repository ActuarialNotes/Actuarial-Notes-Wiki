import { expect, test } from './test'
import { studying } from './fixtures/visitor'

// Updates (docs/updates.md): the weekly posts. The suite's build isn't a
// production one, so drafts are in it, whatever has been published.

const WEEK = '/updates/2026-12-21'

test.describe('Updates', () => {
  test.use({ viewport: { width: 390, height: 844 } })

  test('the account menu leads to the list, and a card to its post', async ({ page }) => {
    await page.goto('/wiki')
    await page.getByTestId('profile-button').click()
    await page.getByTestId('profile-menu-updates').click()
    await expect(page).toHaveURL(/\/updates$/)
    await expect(page.getByRole('heading', { level: 1, name: 'Updates' })).toBeVisible()
    await expect(page.getByTestId('place-bar')).toHaveCount(0)

    const card = page.getByTestId('update-card').filter({ hasText: 'You can now study from 25 more exams' })
    await expect(card).toContainText(/\d+ corrected · [\d,]+ added · [\d,]+ fact checked/)
    await card.click()
    await expect(page).toHaveURL(new RegExp(`${WEEK}$`))
    await expect(page.getByRole('heading', { level: 1 })).toHaveText('You can now study from 25 more exams')
    await page.getByRole('link', { name: 'Back to Updates' }).click()
    await expect(page).toHaveURL(/\/updates$/)
  })

  test('a correction opens in the reader over the post, and the opened list is kept', async ({ page }) => {
    await page.goto(WEEK)
    const corrected = page.getByTestId('update-corrected')
    await expect(corrected).toContainText('Before')
    const shown = await corrected.getByTestId('correction').count()
    await corrected.getByRole('button', { name: /^Show \d+ more$/ }).click()
    await expect(page).toHaveURL(/open=corrected/)
    expect(await corrected.getByTestId('correction').count()).toBeGreaterThan(shown)

    await corrected.getByRole('link', { name: /Daily Settlement/ }).click()
    await expect(page.locator('.concept-popup-aside')).toContainText('Daily Settlement')
    await expect(page).toHaveURL(/\/updates\//)
  })

  test('the notes narrow to the exam in focus', async ({ page }) => {
    await studying(page, [{ exam_id: 'CAS-5' }])
    await page.goto(WEEK)
    const all = await page.getByTestId('correction').count()
    await page.getByTestId('exam-scope').getByRole('button', { name: 'Exam 5' }).click()
    await expect(page).toHaveURL(/exams=yours/)
    await expect(page.getByTestId('update-corrected')).toContainText('Insurance Premium')
    expect(await page.getByTestId('correction').count()).toBeLessThanOrEqual(all)
  })

  test('a reader with no exam sees no switch, and a week with no post goes to the list', async ({ page }) => {
    await page.goto(WEEK)
    await expect(page.getByTestId('update-fact-checked')).toBeVisible()
    await expect(page.getByTestId('exam-scope')).toHaveCount(0)
    await page.goto('/updates/2020-01-06')
    await expect(page).toHaveURL(/\/updates$/)
  })
})
