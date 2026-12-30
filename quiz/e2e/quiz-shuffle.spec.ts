import { test, expect } from './test'
import { PLACEHOLDER, USER_ID, signIn } from './fixtures/signedIn'

// The quiz card's Shuffle, and the All / Not tried / Tried box in its Settings
// popup (components/practice/QuizCard.tsx, pages/Landing.tsx): the box narrows
// the pool by the reader's own record, Shuffle draws from it (listed in a
// popup), and Start sits that very draw.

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

test('Tried narrows the pool to the questions answered, and Start sits the shuffled draw', async ({ page }) => {
  await page.goto('/practice/quiz?topic=Exam%205')
  const card = page.getByRole('region', { name: 'Your quiz' })
  await page.getByTestId('quiz-pill-settings').click()
  const settings = page.getByRole('dialog', { name: 'Settings' })
  const box = settings.getByRole('radiogroup', { name: 'Questions you have tried' })
  await expect(box.getByRole('radio', { name: /^Tried/ })).toContainText('4')

  await box.getByRole('radio', { name: /^Tried/ }).click()
  await expect(box.getByRole('radio', { name: /^Tried/ })).toHaveAttribute('aria-checked', 'true')
  await settings.getByRole('button', { name: 'Close' }).click()
  await expect(page.getByTestId('quiz-pill-settings')).toHaveText('Settings')

  const startBox = await page.getByTestId('quiz-foot').getByRole('button', { name: 'Start', exact: true }).boundingBox()
  await card.getByTestId('quiz-shuffle').click()
  const drawn = card.getByTestId('quiz-drawn')
  await expect(drawn.locator('[data-difficulty]')).toHaveCount(3)
  await expect(card.getByTestId('quiz-shuffle')).toHaveAccessibleName('Shuffle again')
  // The draw takes the Shuffle button's row: Start doesn't move.
  expect((await page.getByTestId('quiz-foot').getByRole('button', { name: 'Start', exact: true }).boundingBox())?.y).toBe(startBox?.y)
  await card.getByTestId('quiz-drawn-open').click()
  await expect(page.getByTestId('quiz-drawn-list').getByRole('listitem')).toHaveCount(3)
  await page.keyboard.press('Escape')

  // Changing the count clears the draw: it no longer matches the card.
  await card.getByRole('button', { name: 'One question more' }).click()
  await expect(drawn).toBeHidden()
  await card.getByTestId('quiz-shuffle').click()
  await expect(drawn.locator('[data-difficulty]')).toHaveCount(4)

  await page.getByTestId('quiz-foot').getByRole('button', { name: 'Start', exact: true }).click()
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
  await page.getByTestId('quiz-foot').getByRole('button', { name: 'Start', exact: true }).click()
  await expect(page).toHaveURL(/selection=stored/)
  const ids: string[] = await page.evaluate(() => JSON.parse(sessionStorage.getItem('actuarial_selected_ids') ?? '[]'))
  expect(ids).toHaveLength(3)
  for (const id of ids) expect(TRIED).not.toContain(id)
})
