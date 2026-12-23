import { expect, test } from './test'
import { PLACEHOLDER, signIn } from './fixtures/signedIn'

// Question info's Attempts row (docs/quiz-history.md, "One question's attempts").

const ROWS = [
  { question_id: 'cas5-2013f-q3', chosen_answer: '{}', is_correct: true, credit: 1, time_spent_seconds: 372, answered_at: '2026-12-08T15:00:00' },
  { question_id: 'cas5-2013f-q3', chosen_answer: '{}', is_correct: false, credit: 0.5, time_spent_seconds: 455, answered_at: '2026-11-21T15:00:00' },
  { question_id: 'cas5-2013f-q3', chosen_answer: '{}', is_correct: false, credit: 0, time_spent_seconds: 641, answered_at: '2026-10-30T15:00:00' },
]

test.beforeEach(async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 })
  await page.clock.setFixedTime(new Date('2026-12-09T20:00:00'))
  await signIn(page, { examProgress: [{ exam_id: 'CAS-5', status: 'in_progress', target_date: '2027-05-01' }] })
  await page.route(`${PLACEHOLDER}/rest/v1/question_responses*`, route => {
    const id = new URL(route.request().url()).searchParams.get('question_id')?.replace('eq.', '')
    return route.fulfill({
      status: 200, contentType: 'application/json',
      body: JSON.stringify(id ? ROWS.filter(r => r.question_id === id) : ROWS),
    })
  })
})

test('Attempts shows the latest folded and every one open', async ({ page }) => {
  await page.goto('/search?tab=questions&q=cas5-2013f-q3')
  await page.getByRole('button', { name: 'Question info' }).first().click({ timeout: 30_000 })
  const dialog = page.getByRole('dialog', { name: 'Question info' })
  const row = dialog.getByTestId('question-attempts')
  await expect(row).toContainText('Yesterday · 6:12')
  await expect(row.getByRole('img', { name: 'Correct' })).toBeVisible()

  await row.click()
  const attempts = dialog.getByTestId('question-attempt')
  await expect(attempts).toHaveText([/Correct.*Yesterday.*6:12/, /Partial.*21 Nov 2026.*7:35/, /Incorrect.*30 Oct 2026.*10:41/])
  await attempts.last().scrollIntoViewIfNeeded()

  // The narrowest phone, a long date: the latest attempt never covers the label.
  await page.clock.setFixedTime(new Date('2027-01-20T20:00:00'))
  await page.setViewportSize({ width: 320, height: 700 })
  await row.click()
  await expect(row).toContainText('8 Dec 2026 · 6:12')
  const label = (await row.getByText('Attempts', { exact: true }).boundingBox())!
  const latest = (await row.getByTestId('question-attempts-latest').boundingBox())!
  expect(latest.x >= label.x + label.width || latest.y >= label.y + label.height).toBe(true)
  expect(latest.x + latest.width).toBeLessThanOrEqual(320)
})

test('the answer just given in a quiz leads the attempts once its result shows', async ({ page }) => {
  await page.goto('/quiz?ids=p-901&mode=quiz&reveal=during')
  const info = async () => {
    await page.getByRole('button', { name: 'More' }).click()
    await page.getByText('Question info').click()
    return page.getByRole('dialog', { name: 'Question info' }).getByTestId('question-attempts')
  }
  await page.getByRole('button', { name: 'Start Quiz' }).click({ timeout: 30_000 })
  await expect(await info()).toContainText('None yet')
  await page.keyboard.press('Escape')
  await page.getByRole('button', { name: 'Option B' }).click()
  await page.getByRole('button', { name: 'Check', exact: true }).click()
  await expect(await info()).toContainText('Today')
})
