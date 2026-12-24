import { expect, test, type Page } from './test'
import { PLACEHOLDER, USER_ID, signIn } from './fixtures/signedIn'

// Today's Analytics tile and screen (lib/todayAnalytics.ts) and the registration
// deadline nudge (lib/registrationNudge.ts), for an FM candidate four days
// before the December 2026 sitting's registration closes.

const HARD = ['fm-002', 'fm-004', 'fm-005']
const EASY = ['fm-028', 'fm-055']

function answers(day: string, right: number, wrong: number, ids: string[]) {
  return Array.from({ length: right + wrong }, (_, i) => ({
    question_id: ids[i % ids.length],
    is_correct: i < right,
    answered_at: `${day}T15:00:00Z`,
    time_spent_seconds: 200,
  }))
}

/** Answers the window holds; the read of what came before it (`answered_at=lt.`) finds nothing. */
async function serveAnswers(page: Page, rows: ReturnType<typeof answers>) {
  await page.route(`${PLACEHOLDER}/rest/v1/question_responses*`, route => {
    const before = route.request().url().includes('answered_at=lt.')
    const body = before ? [] : rows.map(r => ({ user_id: USER_ID, ...r }))
    return route.fulfill({ status: 200, contentType: 'application/json', body: JSON.stringify(body) })
  })
}

test.beforeEach(async ({ page }) => {
  await page.clock.setFixedTime(new Date('2026-10-31T10:00:00'))
  // Analytics is Pro (e2e/analytics-locked.spec.ts has the free account's view).
  await signIn(page, { pro: true, examProgress: [{ exam_id: 'FM', status: 'in_progress', target_date: '2026-12-03' }] })
  const rows = [
    ...answers('2026-10-21', 1, 4, EASY),
    ...answers('2026-10-23', 2, 3, HARD),
    ...answers('2026-10-28', 3, 2, EASY),
    ...answers('2026-10-30', 4, 1, HARD),
  ]
  await serveAnswers(page, rows)
})

test('the quiz builder carries the same deadline', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 })
  await page.goto('/?topic=Financial%20Mathematics')
  const nudge = page.getByTestId('registration-nudge')
  await expect(nudge.getByText('You have 4 days to register for Exam FM')).toBeVisible({ timeout: 20_000 })
  await expect(nudge.getByText(/for the December 3 sitting/)).toBeVisible()
})

test('Analytics opens over Today and reads the span: a fraction until 20 answers, then the percentage and pace', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 })
  await page.goto('/dashboard/analytics')
  const overlay = page.getByRole('dialog', { name: /^(Analytics|Your next question)$/ })
  await overlay.getByRole('button', { name: "How you're doing" }).click({ timeout: 30_000 })
  const days = overlay.getByRole('group', { name: 'Days' })
  await expect(days).toBeVisible()
  await days.getByRole('button', { name: '7 days', exact: true }).click()
  await expect(days.getByRole('button', { name: '7 days', exact: true })).toHaveAttribute('aria-pressed', 'true')
  // Ten answers in the week: the fraction, and the way to the rest.
  const headline = overlay.getByTestId('analytics-headline')
  await expect(headline.getByText('7 of 10')).toBeVisible({ timeout: 30_000 })
  await expect(overlay.getByTestId('analytics-gate')).toContainText('Answer 10 more')
  await expect(overlay.getByText(/The exam allows/)).toHaveCount(0)

  // Twenty in the month: the percentage, the sections and the pace.
  await days.getByRole('button', { name: '30 days', exact: true }).click()
  await expect(headline.getByText('50%')).toBeVisible()
  await expect(overlay.getByTestId('analytics-gate')).toHaveCount(0)
  await expect(overlay.getByText('3:20 a question. The exam allows 5:00.')).toBeVisible()
  await expect(overlay.getByRole('heading', { name: 'By section' })).toBeVisible()
  // The calendar is its own overlay now, opened from the debrief's circles.
  await expect(overlay.getByRole('heading', { name: 'Days practised' })).toHaveCount(0)
  await expect(page).toHaveURL(/\/dashboard$/)
  await page.screenshot({ path: 'test-results/analytics-screen.png', fullPage: true })

  await overlay.getByRole('button', { name: 'Close' }).click()
  await expect(overlay).toBeHidden()
  await expect(page.getByTestId('today-session')).toBeVisible()
})

test('Analytics opens on one question, and every figure opens what is behind it', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 })
  await page.goto('/dashboard/analytics')
  const overlay = page.getByRole('dialog', { name: /^(Analytics|Your next question)$/ })
  // One question, and none of the figures until they are asked for.
  const focus = overlay.getByTestId('focus-question')
  await expect(focus.getByText(/^1 question · ~\d+ min$/)).toBeVisible({ timeout: 30_000 })
  await expect(focus.getByText(/is costing you the most marks right now/)).toBeVisible()
  await expect(overlay.getByTestId('analytics-headline')).toHaveCount(0)
  await page.screenshot({ path: 'test-results/analytics-focus.png' })
  await overlay.getByRole('button', { name: "How you're doing" }).click({ timeout: 30_000 })
  const days = overlay.getByRole('group', { name: 'Days' })
  await expect(days).toBeVisible()
  await days.getByRole('button', { name: '30 days', exact: true }).click()

  // The foot's row opens the questions missed more than once.
  await overlay.getByRole('button', { name: /^Missed more than once/ }).click()
  await expect(overlay.getByRole('button', { name: /^Fix (this one|these \d+)$/ })).toBeVisible()
  await overlay.getByRole('button', { name: "Back to How you're doing" }).click()

  // A section opens its learning objectives.
  await overlay.getByRole('button', { name: /^Bonds/ }).click()
  const section = overlay.getByTestId('analytics-section')
  await expect(section.getByRole('heading', { name: 'Learning Objectives' })).toBeVisible()
  await expect(section.getByRole('button', { name: /^Bonds: \d+ of \d+ right/ }).first()).toBeVisible()
  await page.screenshot({ path: 'test-results/analytics-section.png', fullPage: true })
  await section.getByRole('button', { name: "Back to How you're doing" }).click()
  await overlay.getByRole('button', { name: 'Back to your next question' }).click()

  // Start opens that question on its own.
  await focus.getByRole('button', { name: 'Start' }).click()
  await expect(page).toHaveURL(/\/quiz\?.*count=1&.*practise=/)
})

test('Today\'s Analytics tile carries the accuracy and opens the overlay', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 })
  await page.goto('/dashboard')
  const tile = page.getByTestId('today-analytics')
  await expect(tile).toHaveAccessibleName(/Analytics: \d+% accuracy over 7 days/, { timeout: 30_000 })
  await tile.click()
  await expect(page.getByRole('dialog', { name: 'Your next question' }).getByTestId('focus-question')).toBeVisible({ timeout: 30_000 })
  await expect(page).toHaveURL(/\/dashboard$/)
  await page.screenshot({ path: 'test-results/analytics-overlay-phone.png' })
})
