import { expect, test } from './test'
import { PLACEHOLDER, USER_ID, signIn } from './fixtures/signedIn'

// Quiz history (Pro, docs/quiz-history.md): the list of an Exam 5 candidate's
// quizzes, and one of them read back into its results screen.

const SESSIONS = [
  {
    id: 'sess-quiz', mode: 'quiz', kind: 'quiz', sitting: null, exam: 'Exam 5', topic: 'Close Year',
    total_questions: 3, correct_count: 1, time_taken_seconds: 660, completed_at: '2026-12-09T15:40:00Z',
    points_earned: 1, points_possible: 3,
  },
  {
    id: 'sess-today', mode: 'quiz', kind: 'session', sitting: null, exam: 'Exam 5', topic: null,
    total_questions: 12, correct_count: 9, time_taken_seconds: 840, completed_at: '2026-12-07T20:14:00Z',
    points_earned: 9.5, points_possible: 12,
  },
]

const RESPONSES = [
  { session_id: 'sess-quiz', question_id: 'cas5-an-002', chosen_answer: 'X', is_correct: false, credit: 0, points: 1, position: 1, time_spent_seconds: 200 },
  { session_id: 'sess-quiz', question_id: 'cas5-an-001', chosen_answer: 'D', is_correct: true, credit: 1, points: 1, position: 0, time_spent_seconds: 300 },
  { session_id: 'sess-quiz', question_id: 'cas5-gone', chosen_answer: 'A', is_correct: false, credit: 0, points: 1, position: 2, time_spent_seconds: 100 },
]

const json = (body: unknown) => ({ status: 200, contentType: 'application/json', body: JSON.stringify(body) })

test.beforeEach(async ({ page }) => {
  await page.clock.setFixedTime(new Date('2026-12-09T20:00:00'))
  await signIn(page, { pro: true, examProgress: [{ exam_id: 'CAS-5', status: 'in_progress', target_date: '2027-05-01' }] })
  await page.route(`${PLACEHOLDER}/rest/v1/quiz_sessions*`, route => {
    const idParam = new URL(route.request().url()).searchParams.get('id')
    if (idParam) {
      const id = idParam.replace('eq.', '')
      const row = SESSIONS.find(s => s.id === id)
      return row ? route.fulfill(json(row)) : route.fulfill({ status: 406, contentType: 'application/json', body: '{}' })
    }
    return route.fulfill(json(SESSIONS))
  })
  await page.route(`${PLACEHOLDER}/rest/v1/question_responses*`, route => {
    const url = route.request().url()
    const rows = url.includes('session_id=eq.sess-quiz') || url.includes('sess-quiz') ? RESPONSES : []
    return route.fulfill(json(rows.map(r => ({ user_id: USER_ID, ...r }))))
  })
  await page.route(`${PLACEHOLDER}/rest/v1/concept_level_events*`, route => route.fulfill(json([
    { exam_id: 'CAS-5', concept_slug: 'Close Year', from_state: 'new', to_state: 'level1', at: '2026-12-09T15:40:00Z' },
  ])))
})

test('the history lists each quiz, and a row opens its results again', async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 900 })
  await page.goto('/practice/history')
  const history = page.getByTestId('quiz-history')
  await expect(history.getByRole('heading', { name: 'Quiz history' })).toBeVisible({ timeout: 30_000 })

  const table = history.getByTestId('quiz-history-table')
  await expect(table.getByTestId('quiz-history-entry')).toHaveCount(2)
  await expect(table.getByText('1 of 3')).toBeVisible()
  await expect(table.getByText("Today's session")).toBeVisible()
  // The figures cover the rows shown: 10.5 of 15 points.
  await expect(history.getByText('70%')).toBeVisible()
  await page.screenshot({ path: 'test-results/quiz-history.png' })

  // The kind narrows the rows, and rides the address.
  await history.getByRole('group', { name: 'Kind' }).getByRole('button', { name: 'Quiz', exact: true }).click()
  await expect(page).toHaveURL(/kind=quiz/)
  await expect(table.getByTestId('quiz-history-entry')).toHaveCount(1)

  await table.getByRole('link', { name: /Quiz\s*Close Year/ }).click()
  await expect(page).toHaveURL(/\/practice\/history\/sess-quiz/)
  await expect(page.getByTestId('past-results-heading')).toContainText('Quiz · Close Year')
  await expect(page.getByTestId('past-results-heading')).toContainText('1 question from this quiz is no longer in the question bank')
  await expect(page.getByRole('heading', { name: '1 of 2' })).toBeVisible()
  await expect(page.getByRole('heading', { name: 'To fix' })).toBeVisible()
  await expect(page.getByRole('heading', { name: 'Levelled up' })).toBeVisible()
  await page.screenshot({ path: 'test-results/quiz-history-result.png' })

  // Back returns to the history, its filter kept.
  await page.getByRole('button', { name: 'Back to Quiz history' }).last().click()
  await expect(page).toHaveURL(/\/practice\/history\?kind=quiz/)
})

test("a free reader's row opens the Pro popup", async ({ page }) => {
  await page.unrouteAll({ behavior: 'ignoreErrors' })
  await signIn(page, { examProgress: [{ exam_id: 'CAS-5', status: 'in_progress', target_date: '2027-05-01' }] })
  await page.goto('/you')
  await page.getByTestId('you-quiz-history').click({ timeout: 30_000 })
  await expect(page.getByTestId('quiz-history-pro')).toBeVisible()
  await expect(page.getByTestId('quiz-history-upgrade')).toHaveAttribute('href', '/upgrade?for=history')
})

test('Today has a Quiz history card', async ({ page }) => {
  // A phone: a tile under Syllabus and Analytics, opening the history.
  await page.setViewportSize({ width: 400, height: 900 })
  await page.goto('/dashboard')
  const tile = page.getByTestId('today-quiz-history')
  await expect(tile).toHaveAttribute('aria-label', 'Quiz history: 2 quizzes in 30 days, 70% of points kept', { timeout: 30_000 })
  await tile.scrollIntoViewIfNeeded()
  await page.screenshot({ path: 'test-results/today-quiz-history.png' })
  await tile.click()
  // It opens over Today, as Analytics does, and a row opens its results in place.
  const overlay = page.getByTestId('quiz-history-overlay')
  await expect(overlay.locator('[data-testid="quiz-history-entry"]:visible')).toHaveCount(2, { timeout: 30_000 })
  await expect(page).toHaveURL(/\/dashboard$/)
  await page.screenshot({ path: 'test-results/today-quiz-history-overlay.png' })
  await overlay.locator('[data-testid="quiz-history-entry"]:visible').first().click()
  await expect(overlay.getByTestId('past-results-heading')).toBeVisible({ timeout: 30_000 })
  await page.screenshot({ path: 'test-results/today-quiz-history-result.png' })
  await overlay.getByRole('button', { name: 'Back to Quiz history' }).first().click()
  await expect(overlay.locator('[data-testid="quiz-history-entry"]:visible')).toHaveCount(2)
  await page.keyboard.press('Escape')
  await expect(overlay).toHaveCount(0)

  // A wide screen draws the same tile, opening the history over Today.
  await page.setViewportSize({ width: 1280, height: 900 })
  await page.goto('/dashboard')
  const wide = page.getByTestId('today-quiz-history')
  await expect(wide).toHaveAttribute('aria-label', 'Quiz history: 2 quizzes in 30 days, 70% of points kept', { timeout: 30_000 })
  await wide.scrollIntoViewIfNeeded()
  await page.screenshot({ path: 'test-results/today-quiz-history-wide.png' })
  await wide.click()
  const wideOverlay = page.getByTestId('quiz-history-overlay')
  await expect(wideOverlay.locator('[data-testid="quiz-history-entry"]:visible')).toHaveCount(2, { timeout: 30_000 })
  // A wide screen's history is a table; a row's own button opens its results.
  await wideOverlay.getByRole('button', { name: /^Open the results of / }).first().click()
  await expect(wideOverlay.getByTestId('past-results-heading')).toBeVisible({ timeout: 30_000 })
  await expect(page).toHaveURL(/\/dashboard$/)
  await page.screenshot({ path: 'test-results/today-quiz-history-wide-result.png' })
})

test("a free reader's Today row goes to Upgrade", async ({ page }) => {
  await page.unrouteAll({ behavior: 'ignoreErrors' })
  await signIn(page, { examProgress: [{ exam_id: 'CAS-5', status: 'in_progress', target_date: '2027-05-01' }] })
  await page.setViewportSize({ width: 400, height: 900 })
  await page.goto('/dashboard')
  await expect(page.getByTestId('today-quiz-history')).toHaveAttribute('href', '/upgrade?for=history', { timeout: 30_000 })
})
