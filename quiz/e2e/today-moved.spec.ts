import { expect, test } from './test'
import { USER_ID, signIn } from './fixtures/signedIn'

// Under the session's bar, a level square for each concept that levelled up or
// earned points today (`conceptsMovedToday` in lib/syllabusObjectives.ts).

test.use({ viewport: { width: 390, height: 844 } })

test('a square for each concept that moved today, part filled when it only earned points', async ({ page }) => {
  await page.clock.setFixedTime(new Date('2026-11-07T10:00:00'))
  await signIn(page, { pro: false, examProgress: [{ exam_id: 'P', status: 'in_progress', target_date: '2027-01-14' }] })
  await page.goto('/dashboard')
  await expect(page.getByTestId('today-start')).toBeVisible({ timeout: 30_000 })
  const moved = page.getByTestId('today-moved')
  await expect(moved).toHaveCount(0)

  const names = await page.evaluate(userId => {
    const key = Object.keys(localStorage).find(k => k.endsWith(`:${userId}:P`) && k.includes('session'))
    const stored = JSON.parse(localStorage.getItem(key!)!) as { learn: string[] }
    const at = new Date().toISOString()
    const concepts = stored.learn.slice(0, 2)
    localStorage.setItem('actuarial_local_mastery_v1', JSON.stringify(Object.fromEntries(concepts.map((name, i) => [`P::${name}`, {
      user_id: userId, exam_id: 'P', concept_slug: name, state: i === 0 ? 'level1' : 'new',
      correct_count: 1, incorrect_streak: 0, hard_correct_count: 0,
      last_correct_at: at, last_attempted_at: at, points: i === 0 ? 1 : 0.5, level_up_at: i === 0 ? at : null,
    }]))))
    return concepts
  }, USER_ID)
  expect(names).toHaveLength(2)

  await page.reload()
  await expect(moved.getByRole('button')).toHaveCount(2, { timeout: 30_000 })
  await expect(moved.getByRole('button', { name: `${names[0]}, Level 1`, exact: true })).toBeVisible()
  const partly = moved.getByRole('button', { name: `${names[1]}, New, ½ point toward the next level`, exact: true })
  await expect(partly.locator('[data-toward="0.5"]')).toBeVisible()
  if (process.env.TODAY_SHOTS) {
    for (const theme of ['dark', 'light']) {
      await page.evaluate(t => document.documentElement.classList.toggle('dark', t === 'dark'), theme)
      await page.waitForTimeout(2000)
      await page.screenshot({ path: `${process.env.TODAY_SHOTS}/moved-${theme}.png` })
    }
  }

  await partly.click()
  await expect(partly).toHaveAttribute('aria-current', 'true')
})
