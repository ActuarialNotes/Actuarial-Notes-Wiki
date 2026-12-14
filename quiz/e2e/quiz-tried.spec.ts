import { test, expect } from './test'
import { PLACEHOLDER, USER_ID, signIn } from './fixtures/signedIn'

// The All / Not tried / Tried box in the quiz card's Settings popup
// (components/practice/QuizCard.tsx, pages/Landing.tsx): it narrows the pool
// by the reader's own record, and Start draws from what is left.

const TRIED = ['cas5-2013f-q1', 'cas5-2013f-q2', 'cas5-2013f-q3', 'cas5-2013f-q4']

test.beforeEach(async ({ page }) => {
  await signIn(page)
  await page.route(`${PLACEHOLDER}/rest/v1/question_responses*`, route => route.fulfill({
    status: 200,
    contentType: 'application/json',
    body: JSON.stringify(TRIED.map((id, i) => ({
      user_id: USER_ID, question_id: id, is_correct: i % 2 === 0, answered_at: `2026-10-0${i + 1}T10:00:00Z`,
    }))),
  }))
})

test('Tried narrows the pool to the questions answered', async ({ page }) => {
  await page.goto('/practice/quiz?topic=Exam%205')
  const card = page.getByRole('region', { name: 'Your quiz' })
  await page.getByTestId('quiz-pill-settings').click()
  const settings = page.getByRole('dialog', { name: 'Settings' })
  const box = settings.getByRole('radiogroup', { name: 'Questions you have tried' })
  await expect(box.getByRole('radio', { name: /^Tried/ })).toContainText('4')

  await box.getByRole('radio', { name: /^Tried/ }).click()
  await expect(box.getByRole('radio', { name: /^Tried/ })).toHaveAttribute('aria-checked', 'true')
  await settings.getByRole('button', { name: 'Close' }).click()
  await expect(page.getByTestId('quiz-pill-settings')).toContainText('1')

  await card.getByRole('button', { name: 'One question more' }).click()
  await card.getByRole('button', { name: 'Start', exact: true }).click()
  await expect(page).toHaveURL(/selection=stored/)
  const ids = await page.evaluate(() => JSON.parse(sessionStorage.getItem('actuarial_selected_ids') ?? '[]'))
  expect([...ids].sort()).toEqual([...TRIED].sort())
})

test('Not tried leaves the answered questions out of the draw', async ({ page }) => {
  await page.goto('/practice/quiz?topic=Exam%205')
  const card = page.getByRole('region', { name: 'Your quiz' })
  await page.getByTestId('quiz-pill-settings').click()
  const settings = page.getByRole('dialog', { name: 'Settings' })
  await settings.getByRole('radio', { name: /^Not tried/ }).click()
  await settings.getByRole('button', { name: 'Close' }).click()
  await card.getByRole('button', { name: 'Start', exact: true }).click()
  await expect(page).toHaveURL(/selection=stored/)
  const ids: string[] = await page.evaluate(() => JSON.parse(sessionStorage.getItem('actuarial_selected_ids') ?? '[]'))
  expect(ids).toHaveLength(3)
  for (const id of ids) expect(TRIED).not.toContain(id)
})
