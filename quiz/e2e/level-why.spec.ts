import { expect, test } from './test'
import { USER_ID, signIn } from './fixtures/signedIn'

// A concept that won't level up carries no explanation on its row, before the
// quiz or on the results: an info button at the row's end says why and leads
// to how levels work (components/session/LevelWhyButton.tsx).

test.use({ viewport: { width: 390, height: 844 } })

test('the info button says why a concept stays at its level, before and after a quiz', async ({ page }) => {
  await signIn(page, { pro: false, examProgress: [{ exam_id: 'P', status: 'in_progress', target_date: '2027-01-14' }] })
  // Level 1 reached earlier today: another right answer can't move it until tomorrow.
  await page.addInitScript(userId => {
    const at = new Date().toISOString()
    localStorage.setItem('actuarial_local_mastery_v1', JSON.stringify({
      'P::Exponential Distribution': {
        user_id: userId, exam_id: 'P', concept_slug: 'Exponential Distribution', state: 'level1',
        correct_count: 1, incorrect_streak: 0, hard_correct_count: 0, points: 1, level_up_at: at,
        last_correct_at: at, last_attempted_at: at,
      },
    }))
  }, USER_ID)
  await page.goto('/quiz?ids=p-901&mode=quiz&reveal=during')

  const why = page.getByRole('button', { name: 'About Exponential Distribution’s level' })
  await expect(why).toBeVisible({ timeout: 30_000 })
  await expect(page.getByText('one level a day')).toHaveCount(0)
  await why.click()
  const popup = page.getByRole('dialog', { name: 'Exponential Distribution can reach Level 2 tomorrow' })
  await expect(popup).toContainText('You can only go up one level a day')
  await popup.getByRole('link', { name: 'How levels work' }).click()
  await expect(page).toHaveURL(/how-it-works#levels$/)
  await expect(page.locator('#levels')).toBeInViewport()

  // Back is the same list, and the quiz goes on from it.
  await page.goBack()
  await page.getByRole('button', { name: 'Start Quiz' }).click()
  await page.getByRole('button', { name: 'Option B' }).click()
  await page.getByRole('button', { name: 'Check' }).click()
  await page.getByRole('button', { name: /Finish Quiz/i }).click()
  await expect(page).toHaveURL(/\/review/)
  const row = page.getByTestId('your-concepts').getByRole('listitem').filter({ hasText: 'Exponential Distribution' })
  await expect(row).toHaveText(/^Exponential Distribution(\+1)?$/)
  // The streak and the rewards come up over the results first.
  const over = page.getByRole('dialog').getByRole('button', { name: /^(Continue|Collect|Done)$/ })
  for (let i = 0; i < 3; i++) {
    await over.first().click({ timeout: 3000 }).catch(() => {})
  }
  await row.getByRole('button', { name: 'About Exponential Distribution’s level' }).click()
  await expect(page.getByRole('dialog').getByRole('link', { name: 'How levels work' })).toBeVisible()
})
