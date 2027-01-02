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

// The study guide's own panel, over the quiz builder, on the notice's sitting
// even when the reader's exam date is a later one.
test('Dates and fees on the notice opens the study guide\'s panel on the sitting it is about', async ({ page }) => {
  await signIn(page, { pro: true, examProgress: [{ exam_id: 'FM', status: 'in_progress', target_date: '2027-02-15' }] })
  await page.setViewportSize({ width: 390, height: 844 })
  await page.goto('/?topic=Financial%20Mathematics')
  const button = page.getByTestId('registration-nudge').getByRole('button', { name: 'Dates and fees' })
  await button.click({ timeout: 20_000 })
  const panel = page.getByRole('dialog', { name: 'Exam FM-2' })
  await expect(panel.getByText('December 2026 sitting')).toBeVisible()
  await expect(panel.getByText('The exam', { exact: true })).toBeVisible()
  await expect(page).not.toHaveURL(/\/store/)
  await page.screenshot({ path: 'test-results/registration-dates.png' })

  // Another sitting, chosen in the panel, is the one it then shows.
  await panel.getByRole('button', { name: 'Exam version: Dec 2026 sitting' }).click()
  await page.getByRole('option', { name: /Feb.*CBT/ }).click()
  await expect(panel.getByText('February 2027 sitting')).toBeVisible()

  await page.keyboard.press('Escape')
  await expect(panel).toBeHidden()
  await expect(button).toBeFocused()
})

test('a sitting undone in the notice\'s panel leaves it on the notice\'s sitting, and a new one plays the new plan', async ({ page }) => {
  await signIn(page, { pro: true, examProgress: [{ exam_id: 'FM', status: 'in_progress', target_date: '2027-02-15' }] })
  await page.goto('/?topic=Financial%20Mathematics')
  await page.getByTestId('registration-nudge').getByRole('button', { name: 'Dates and fees' }).click({ timeout: 20_000 })
  const panel = page.getByRole('dialog', { name: 'Exam FM-2' })
  const pickLast = async () => {
    await panel.getByRole('button', { name: /^Exam version: / }).click()
    await page.getByRole('option').last().click()
  }
  await pickLast()
  await page.getByRole('button', { name: 'Undo change' }).click()
  await expect(panel.getByText('December 2026 sitting')).toBeVisible()

  await pickLast()
  await page.getByRole('button', { name: 'Regenerate study plan' }).click()
  await expect(page.getByRole('dialog', { name: 'Your study plan' })).toBeVisible()
  await expect(panel).toBeHidden()
})

test('Analytics opens over Today and reads the span: a fraction until 20 answers, then the percentage and pace', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 })
  await page.goto('/dashboard/analytics')
  const overlay = page.getByRole('dialog', { name: 'Analytics' })
  const days = overlay.getByRole('radiogroup', { name: 'Days' })
  await expect(days).toBeVisible({ timeout: 30_000 })
  await days.getByRole('radio', { name: '7 days', exact: true }).click()
  await expect(days.getByRole('radio', { name: '7 days', exact: true })).toBeChecked()
  // Ten answers in the week: the fraction, and the way to the rest.
  const headline = overlay.getByTestId('analytics-headline')
  await expect(headline.getByText('7 of 10')).toBeVisible({ timeout: 30_000 })
  await expect(overlay.getByTestId('analytics-gate')).toContainText('10 more answers')
  await expect(overlay.getByRole('heading', { name: 'Pace' })).toHaveCount(0)

  // Twenty in the month: the percentage, the sections and the pace.
  await days.getByRole('radio', { name: '30 days', exact: true }).click()
  await expect(headline.getByText('50%')).toBeVisible()
  await expect(overlay.getByTestId('analytics-gate')).toHaveCount(0)
  await expect(overlay.getByText('Exam 5:00 a question')).toBeVisible()
  await expect(overlay.getByRole('heading', { name: 'By section' })).toBeVisible()
  // The arrow keys read one day off the chart; leaving it goes back to the span.
  const chart = overlay.getByRole('slider', { name: 'Answers by day' })
  await chart.focus()
  await page.keyboard.press('ArrowLeft')
  await expect(chart).toHaveAttribute('aria-valuetext', 'Fri, Oct 30: 4 of 5 right')
  await expect(headline.getByText('4 of 5')).toBeVisible()
  await chart.blur()
  await expect(headline.getByText('50%')).toBeVisible()
  // The calendar is its own overlay now, opened from the debrief's circles.
  await expect(overlay.getByRole('heading', { name: 'Days practised' })).toHaveCount(0)
  await expect(page).toHaveURL(/\/dashboard$/)
  await page.screenshot({ path: 'test-results/analytics-screen.png', fullPage: true })

  await overlay.getByRole('button', { name: 'Close' }).click()
  await expect(overlay).toBeHidden()
  await expect(page.getByTestId('today-session')).toBeVisible()
})

test('Analytics leads with one question, and every figure opens what is behind it', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 })
  await page.goto('/dashboard/analytics')
  const overlay = page.getByRole('dialog', { name: 'Analytics' })
  const days = overlay.getByRole('radiogroup', { name: 'Days' })
  await expect(days).toBeVisible({ timeout: 30_000 })
  await days.getByRole('radio', { name: '30 days', exact: true }).click()

  // One question leads, above the figures, which are all still here.
  const focus = overlay.getByTestId('focus-question')
  await expect(focus.getByRole('button', { name: 'Start' })).toBeVisible()
  await expect(focus.getByText(/^You missed .*answers?\.$/)).toBeVisible()
  await expect(overlay.getByTestId('analytics-headline')).toBeVisible()
  await expect(overlay.getByRole('heading', { name: 'Pace' })).toBeVisible()
  await page.screenshot({ path: 'test-results/analytics-focus.png' })

  // The foot's row opens the questions missed more than once.
  await overlay.getByRole('button', { name: /^Missed more than once/ }).click()
  await expect(overlay.getByRole('button', { name: /^Fix (this|the first) one$/ })).toBeVisible()
  await overlay.getByRole('button', { name: 'Back to Analytics' }).click()

  // A section opens its learning objectives.
  await overlay.getByRole('button', { name: /^Bonds/ }).click()
  const section = overlay.getByTestId('analytics-section')
  await expect(section.getByRole('heading', { name: 'Learning Objectives' })).toBeVisible()
  // It opens at its top, however far down the row was.
  await expect(section.getByRole('button', { name: 'Back to Analytics' })).toBeInViewport()
  await expect(section.getByRole('button', { name: /^Bonds: \d+ of \d+ right/ }).first()).toBeVisible()
  await expect(section.getByRole('button', { name: 'Practice 1 question' })).toBeVisible()
  await page.screenshot({ path: 'test-results/analytics-section.png', fullPage: true })
  await section.getByRole('button', { name: 'Back to Analytics' }).click()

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
  await expect(page.getByRole('dialog', { name: 'Analytics' }).getByTestId('analytics-headline')).toBeVisible({ timeout: 30_000 })
  await expect(page).toHaveURL(/\/dashboard$/)
  await page.screenshot({ path: 'test-results/analytics-overlay-phone.png' })
})
