import { expect, test } from './test'
import type { Page } from '@playwright/test'
import { PLACEHOLDER, USER_ID, signIn } from './fixtures/signedIn'

// Start always finishes the day: everything answered right, or missed and then
// put right, ends on "You finished today's session". The account's answers here
// never change (the mocked database), so a miss is fixed by today's record alone.

test.use({ viewport: { width: 390, height: 844 } })
test.setTimeout(120_000)

const MISSED = ['p-008', 'p-012']

async function setUp(page: Page) {
  await page.clock.setFixedTime(new Date('2026-11-07T10:00:00'))
  await signIn(page, { pro: false, examProgress: [{ exam_id: 'P', status: 'in_progress', target_date: '2027-01-14' }] })
  await page.addInitScript(() => {
    localStorage.setItem('actuarial_session_length_v1', JSON.stringify({ everyDay: 25 }))
  })
  await page.route(`${PLACEHOLDER}/rest/v1/question_responses*`, route => {
    if (route.request().method() !== 'GET') return route.fulfill({ status: 201, contentType: 'application/json', body: 'null' })
    const rows = MISSED.map((id, i) => ({ user_id: USER_ID, question_id: id, is_correct: false, answered_at: `2026-11-0${i + 1}T15:00:00Z`, time_spent_seconds: 400 }))
    return route.fulfill({ status: 200, contentType: 'application/json', body: JSON.stringify(rows) })
  })
  await page.goto('/dashboard')
  await expect(page.getByTestId('today-session').locator('[data-step="fix"]')).toBeVisible({ timeout: 30_000 })
  await page.getByTestId('today-start').click()
}

/** The quiz on screen, one question at a time; `right` says how to answer each, by its place. */
async function answerAll(page: Page, right: (i: number) => boolean, afterMiss?: 'similar') {
  const startQuiz = page.getByRole('button', { name: 'Start Quiz' })
  const check = page.getByRole('button', { name: 'Check', exact: true })
  await expect(startQuiz.or(check).first()).toBeVisible({ timeout: 30_000 })
  if (await startQuiz.isVisible()) await startQuiz.click()
  for (let i = 0; i < 20; i++) {
    await expect(check).toBeVisible()
    const answer = await page.evaluate(() => {
      const questions = JSON.parse(localStorage.getItem('actuarial_quiz_questions_v1')!) as { answer: string }[]
      const { currentIndex } = JSON.parse(localStorage.getItem('actuarial_quiz_session_v1')!) as { currentIndex: number }
      return questions[currentIndex].answer
    })
    const letter = right(i) ? answer : answer === 'A' ? 'B' : 'A'
    await page.getByRole('button', { name: `Option ${letter}` }).click()
    await check.click()
    if (!right(i) && afterMiss) {
      await page.getByRole('button', { name: 'Try a similar one' }).click()
      continue
    }
    const finish = page.getByRole('button', { name: /Finish Quiz/i })
    const next = page.getByRole('button', { name: /^Next/ })
    await expect(finish.or(next).first()).toBeVisible()
    if (await finish.isVisible()) { await finish.click(); break }
    await next.first().click()
  }
  await expect(page).toHaveURL(/\/review/)
}

async function expectDayDone(page: Page) {
  await page.goto('/dashboard')
  await expect(page.getByRole('dialog', { name: "You finished today's session" })).toBeVisible({ timeout: 30_000 })
  await expect(page.getByTestId('today-start')).toHaveCount(0)
}

test('every question right the first time finishes the day', async ({ page }) => {
  await setUp(page)
  await answerAll(page, () => true)
  await expectDayDone(page)
})

test('every question missed, then put right with Fix these, finishes the day', async ({ page }) => {
  await setUp(page)
  await answerAll(page, () => false)
  await page.goto('/dashboard')
  await expect(page.getByTestId('today-start')).toBeVisible({ timeout: 30_000 })
  await page.screenshot({ path: 'test-results/completes-open.png' })
  await page.goto('/review')
  await page.getByRole('button', { name: /^Fix (this|these) \d+$/ }).click()
  await answerAll(page, () => true)
  await expectDayDone(page)
  await page.screenshot({ path: 'test-results/completes-done.png' })
})

test('every question missed, then Start again and right, finishes the day', async ({ page }) => {
  await setUp(page)
  await answerAll(page, () => false)
  await page.goto('/dashboard')
  await page.getByTestId('today-start').click()
  await answerAll(page, () => true)
  await expectDayDone(page)
})

test('a miss put right with Try a similar one finishes the day', async ({ page }) => {
  await setUp(page)
  await answerAll(page, i => i !== 0, 'similar')
  await expectDayDone(page)
})

test('Start pressed before the questions have loaded still asks the whole session', async ({ page }) => {
  await setUp(page)
  await expect(page).toHaveURL(/\/quiz\?selection=stored/, { timeout: 30_000 })
  const first = await page.evaluate(() => JSON.parse(sessionStorage.getItem('actuarial_selected_ids') ?? '[]') as string[])
  expect(first.length).toBeGreaterThan(MISSED.length)
  await page.evaluate(() => sessionStorage.removeItem('actuarial_selected_ids'))

  // Back on Today with the bank held up: the kept session shows at once.
  let release = () => {}
  const held = new Promise<void>(resolve => { release = resolve })
  await page.route(/question-bank|exam-p[-.]/, async route => { await held; await route.continue() })
  await page.goto('/dashboard')
  await page.getByTestId('today-start').click()
  await expect(page.getByTestId('today-start')).toBeDisabled()
  await page.waitForTimeout(500)
  await expect(page).toHaveURL(/\/dashboard/)
  release()
  await expect(page).toHaveURL(/\/quiz\?selection=stored/, { timeout: 30_000 })
  const ids = await page.evaluate(() => JSON.parse(sessionStorage.getItem('actuarial_selected_ids') ?? '[]') as string[])
  expect(ids).toEqual(first)
})
