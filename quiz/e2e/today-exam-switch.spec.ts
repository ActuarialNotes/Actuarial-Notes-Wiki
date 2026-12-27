import { expect, test } from './test'
import { PLACEHOLDER, USER_ID, signIn } from './fixtures/signedIn'

// Today's session belongs to one exam. Switching away and back before the
// other exam's questions have arrived used to save that exam's session, its
// misses included, under the exam returned to: the card counted misses that
// weren't on it, and Start left them out.

test.use({ viewport: { width: 390, height: 844 } })

const MISSED = ['p-008', 'p-012', 'p-020', 'p-031', 'p-044']
const NOW = '2026-11-07T10:00:00'
const F1PC_KEY = `actuarial_today_session_v1:${USER_ID}:CIA-F1PC`
const P_KEY = `actuarial_today_session_v1:${USER_ID}:P`
const P_SESSION = { day: '2026-11-07', choice: 25, minutes: 25, fix: MISSED.slice(0, 3), fixOf: 5, learn: [], review: ['Variance'] }

async function setUp(page: import('@playwright/test').Page, kept: Record<string, unknown>) {
  await page.clock.setFixedTime(new Date(NOW))
  await signIn(page, {
    metadata: { exam_in_focus: 'F1PC' },
    examProgress: [
      { exam_id: 'P', status: 'in_progress', target_date: null },
      { exam_id: 'CIA-F1PC', status: 'in_progress', target_date: null },
    ],
  })
  await page.addInitScript(sessions => {
    localStorage.setItem('actuarial_session_length_v1', JSON.stringify({ everyDay: 25 }))
    for (const [key, session] of Object.entries(sessions)) {
      if (!localStorage.getItem(key)) localStorage.setItem(key, JSON.stringify(session))
    }
  }, kept)
  await page.route(`${PLACEHOLDER}/rest/v1/question_responses*`, route => {
    const before = route.request().url().includes('answered_at=lt.')
    const rows = MISSED.map((id, i) => ({
      user_id: USER_ID, question_id: id, is_correct: false, answered_at: `2026-11-0${i + 1}T15:00:00Z`, time_spent_seconds: 400,
    }))
    return route.fulfill({ status: 200, contentType: 'application/json', body: JSON.stringify(before ? [] : rows) })
  })
}

const keptFix = (page: import('@playwright/test').Page, key: string) =>
  page.evaluate(k => (JSON.parse(localStorage.getItem(k) ?? 'null') as { fix: string[] } | null)?.fix ?? null, key)

test("switching away and back never carries the other exam's misses over", async ({ page }) => {
  await setUp(page, { [P_KEY]: P_SESSION })
  // Exam P's bank never arrives, as on a slow line.
  await page.route(/\/assets\/.*exam-p-.*\.js/, () => {})
  await page.goto('/dashboard')
  const control = page.getByTestId('today-exam')
  await expect(control).toHaveAccessibleName('Switch exam, Exam F1PC', { timeout: 30_000 })
  const card = page.getByRole('region', { name: "Today's session" })
  await expect(card.locator('[data-step]').first()).toBeVisible({ timeout: 30_000 })
  await expect(card.locator('[data-step="fix"]')).toHaveCount(0)

  const pick = async (exam: string) => {
    await control.click()
    await page.getByRole('dialog', { name: 'Your exams' }).getByRole('radio', { name: new RegExp(`^${exam}`) }).click()
    await expect(control).toHaveAccessibleName(`Switch exam, ${exam}`)
  }
  await pick('Exam P')
  await expect(card.locator('[data-step="fix"]')).toBeVisible()
  await pick('Exam F1PC')

  await expect(card.locator('[data-step]').first()).toBeVisible()
  await expect(card.locator('[data-step="fix"]')).toHaveCount(0)
  expect(await keptFix(page, F1PC_KEY)).toEqual([])
  expect(await keptFix(page, P_KEY)).toEqual(P_SESSION.fix)
})

test("a session already holding another exam's misses is built again", async ({ page }) => {
  await setUp(page, { [F1PC_KEY]: P_SESSION })
  await page.goto('/dashboard')
  const card = page.getByRole('region', { name: "Today's session" })
  await expect.poll(() => keptFix(page, F1PC_KEY), { timeout: 30_000 }).toEqual([])
  await expect(card.locator('[data-step]').first()).toBeVisible()
  await expect(card.locator('[data-step="fix"]')).toHaveCount(0)
})
