import { expect, test } from './test'
import { USER_ID, signIn } from './fixtures/signedIn'

// Back on Today after a quiz, what the quiz did is ticked off as the page
// opens: a concept's mark lands and its line is struck through (lib/doneReveal.ts).
// Today's circle in the week waits for the whole session to be done, so one
// concept right leaves it open. A tick already seen is drawn still.

test.use({ viewport: { width: 390, height: 844 } })

test('a tick new since Today was last open lands once, and is still on the next visit', async ({ page }) => {
  await page.clock.setFixedTime(new Date('2026-11-07T10:00:00'))
  await signIn(page, { pro: false, examProgress: [{ exam_id: 'P', status: 'in_progress', target_date: '2027-01-14' }] })
  await page.addInitScript(() => {
    if (!localStorage.getItem('actuarial_session_length_v1')) {
      localStorage.setItem('actuarial_session_length_v1', JSON.stringify({ everyDay: 25 }))
    }
  })
  await page.goto('/dashboard')
  const card = page.getByTestId('today-session')
  await expect(card.getByTestId('today-start')).toBeVisible({ timeout: 30_000 })
  await expect(page.locator('.done-reveal')).toHaveCount(0)

  // What a quiz leaves in the browser: a Learn concept answered right, and a
  // day of study.
  const concept = await page.evaluate(userId => {
    const key = Object.keys(localStorage).find(k => k.endsWith(`:${userId}:P`) && k.includes('session'))
    const stored = JSON.parse(localStorage.getItem(key!)!) as { learn: string[] }
    const name = stored.learn[0]
    const at = new Date().toISOString()
    localStorage.setItem('actuarial_local_mastery_v1', JSON.stringify({
      [`P::${name}`]: {
        user_id: userId, exam_id: 'P', concept_slug: name, state: 'level1',
        correct_count: 1, incorrect_streak: 0, hard_correct_count: 0,
        last_correct_at: at, last_attempted_at: at,
      },
    }))
    const d = new Date()
    const day = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`
    localStorage.setItem(`actuarial_daily_quiz_stats_${day}`, JSON.stringify({ correct: 1, total: 1, byExam: { Probability: 1 } }))
    return name
  }, USER_ID)

  await page.reload()
  await expect(card.getByTestId('today-start')).toBeVisible({ timeout: 30_000 })
  // The step unfolds so its tick is seen landing.
  await expect(card.locator('[data-step="learn"] button[aria-expanded]')).toHaveAttribute('aria-expanded', 'true')
  const row = card.locator(`[data-study-concept="${concept.toLowerCase()}"]`)
  await expect(row.getByRole('img', { name: 'Done' })).toBeVisible()
  await expect(card.locator('li.done-reveal')).toHaveCount(1)
  await expect(page.getByTestId('today-week').locator('.done-reveal')).toHaveCount(0)
  await expect(page.getByTestId('today-week').getByRole('button', { name: /today, studied/ })).toHaveCount(0)

  // Seen: the next visit draws both still.
  await page.reload()
  await expect(card.getByTestId('today-start')).toBeVisible({ timeout: 30_000 })
  await expect(page.locator('.done-reveal')).toHaveCount(0)
  await expect(page.getByTestId('today-week').getByRole('button', { name: /today, studied/ })).toHaveCount(0)
})

test('the session newly done is celebrated once: confetti, a popup, and no check in the header', async ({ page }) => {
  await page.clock.setFixedTime(new Date('2026-11-07T10:00:00'))
  await signIn(page, { pro: false, examProgress: [{ exam_id: 'P', status: 'in_progress', target_date: '2027-01-14' }] })
  await page.addInitScript(() => {
    if (!localStorage.getItem('actuarial_session_length_v1')) {
      localStorage.setItem('actuarial_session_length_v1', JSON.stringify({ everyDay: 10 }))
    }
  })
  await page.goto('/dashboard')
  const card = page.getByTestId('today-session')
  await expect(card.getByTestId('today-start')).toBeVisible({ timeout: 30_000 })

  // Every concept in today's session got right.
  await page.evaluate(userId => {
    const key = Object.keys(localStorage).find(k => k.endsWith(`:${userId}:P`) && k.includes('session'))
    const stored = JSON.parse(localStorage.getItem(key!)!) as { learn: string[]; review: string[] }
    const at = new Date().toISOString()
    const mastery: Record<string, unknown> = {}
    for (const name of [...stored.learn, ...stored.review]) {
      mastery[`P::${name}`] = {
        user_id: userId, exam_id: 'P', concept_slug: name, state: 'level1',
        correct_count: 1, incorrect_streak: 0, hard_correct_count: 0,
        last_correct_at: at, last_attempted_at: at,
      }
    }
    localStorage.setItem('actuarial_local_mastery_v1', JSON.stringify(mastery))
  }, USER_ID)

  await page.reload()
  const popup = page.getByRole('dialog', { name: "You finished today's session" })
  await expect(popup).toBeVisible({ timeout: 30_000 })
  await expect(page.locator('.today-confetti').first()).toBeAttached()
  await expect(card.getByRole('img', { name: "Today's session is done" })).toHaveCount(0)
  await popup.getByRole('button', { name: 'Done' }).click()
  await expect(popup).toHaveCount(0)

  // Seen: the next visit doesn't celebrate again.
  await page.reload()
  await expect(card).toBeVisible({ timeout: 30_000 })
  await page.waitForTimeout(2_500)
  await expect(page.getByRole('dialog', { name: "You finished today's session" })).toHaveCount(0)
})
