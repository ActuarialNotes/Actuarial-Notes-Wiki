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
  await expect(nudge.getByText('Exam FM registration closes in 4 days')).toBeVisible({ timeout: 20_000 })
  await expect(nudge.getByText(/For the December 3 sitting/)).toBeVisible()
})

test('Analytics opens over Today and reads the span: a fraction until 20 answers, then the percentage and pace', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 })
  await page.goto('/dashboard/analytics')
  const overlay = page.getByRole('dialog', { name: 'Analytics' })
  const days = overlay.getByRole('group', { name: 'Days' })
  await expect(days).toBeVisible({ timeout: 30_000 })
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

test('every figure opens what is behind it: the biggest win, a section, repeat misses', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 })
  await page.goto('/dashboard/analytics')
  const overlay = page.getByRole('dialog', { name: 'Analytics' })
  const days = overlay.getByRole('group', { name: 'Days' })
  await expect(days).toBeVisible({ timeout: 30_000 })
  await days.getByRole('button', { name: '30 days', exact: true }).click()

  // Over 30 days the spot-rate question was missed four times: that concept leads.
  const win = overlay.getByTestId('analytics-fix-next')
  await expect(win.getByText(/You missed \d+ of \d+ on it in the past 30 days/)).toBeVisible({ timeout: 30_000 })
  await expect(win.getByRole('button', { name: /^Practice \d+$/ })).toBeVisible()
  await page.screenshot({ path: 'test-results/analytics-insights.png', fullPage: true })

  // The foot's row opens the questions missed more than once.
  await overlay.getByRole('button', { name: /^Missed more than once/ }).click()
  await expect(overlay.getByRole('button', { name: /^Fix (this one|these \d+)$/ })).toBeVisible()
  await overlay.getByRole('button', { name: 'Back to Analytics' }).click()

  // A section opens its learning objectives.
  await overlay.getByRole('button', { name: /^Bonds/ }).click()
  const section = overlay.getByTestId('analytics-section')
  await expect(section.getByRole('heading', { name: 'Learning Objectives' })).toBeVisible()
  await expect(section.getByRole('button', { name: /^Bonds: \d+ of \d+ right/ }).first()).toBeVisible()
  await page.screenshot({ path: 'test-results/analytics-section.png', fullPage: true })
  await section.getByRole('button', { name: 'Back to Analytics' }).click()
  await expect(overlay.getByTestId('analytics-fix-next')).toBeVisible()
})

test('Today\'s Analytics tile carries the accuracy and opens the overlay', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 })
  await page.goto('/dashboard')
  const tile = page.getByTestId('today-analytics')
  await expect(tile).toHaveAccessibleName(/Analytics: \d+% accuracy over 30 days/, { timeout: 30_000 })
  await tile.click()
  await expect(page.getByRole('dialog', { name: 'Analytics' }).getByTestId('analytics-headline')).toBeVisible({ timeout: 30_000 })
  await expect(page).toHaveURL(/\/dashboard$/)
  await page.screenshot({ path: 'test-results/analytics-overlay-phone.png' })
})

test('the debrief opens what is behind each part: Analytics, Days practised and a day\'s questions', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 })
  await page.goto('/dashboard')
  const debrief = page.getByTestId('today-debrief')

  // The accuracy opens Analytics.
  await debrief.getByTestId('today-debrief-accuracy').click({ timeout: 30_000 })
  const analytics = page.getByRole('dialog', { name: 'Analytics' })
  await expect(analytics.getByTestId('analytics-headline')).toBeVisible({ timeout: 30_000 })
  await analytics.getByRole('button', { name: 'Close' }).click()
  await expect(analytics).toBeHidden()

  // The circles open Days practised, on the week: two days studied.
  const days = debrief.getByTestId('today-debrief-days')
  await expect(days).toHaveAccessibleName('Days practised: 2 of the past 7 days')
  await days.click()
  const overlay = page.getByRole('dialog', { name: 'Days practised' })
  await expect(overlay.getByRole('group', { name: 'Days' }).getByRole('button', { name: '7 days', exact: true })).toHaveAttribute('aria-pressed', 'true')
  const oct30 = overlay.getByRole('button', { name: /Oct 30: 4 of 5 right/ })
  await expect(oct30).toBeInViewport()
  await page.waitForTimeout(400)
  await page.screenshot({ path: 'test-results/days-overlay.png' })

  // A day opens its questions, and Back returns to the calendar.
  await oct30.click()
  const day = overlay.getByTestId('analytics-day')
  await expect(day.getByText('4 of 5')).toBeVisible()
  await expect(day.getByRole('button', { name: 'Retry the miss' })).toBeVisible()
  await day.getByRole('button', { name: 'Missed 1' }).click()
  await expect(day.getByRole('listitem')).toHaveCount(1)
  await day.getByRole('button', { name: 'Back to Days practised' }).click()

  // A longer span reaches the older days.
  await overlay.getByRole('button', { name: '30 days', exact: true }).click()
  await expect(overlay.getByRole('button', { name: /Oct 21: 1 of 5 right/ })).toBeVisible()
  await overlay.getByRole('button', { name: 'Close' }).click()
  await expect(overlay).toBeHidden()
})
