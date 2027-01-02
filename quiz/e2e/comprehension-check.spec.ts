import { test, expect } from './test'

// The Comprehension Check at the end of a concept's page: three questions on
// what the page says. Getting all three right marks the page read, and the
// mark is on the concept's pill on its exam's page.
test.describe('comprehension check', () => {
  const KEYS: Record<string, string> = { 'fm-cq-001': 'C', 'fm-cq-002': 'B', 'fm-cq-003': 'D' }

  test('three right answers mark the page read, and a missed one comes round again', async ({ page }) => {
    await page.goto('/wiki/concept/Discount+Factor?from=FM-2')
    const check = page.getByTestId('comprehension-check')
    await expect(check).toBeVisible()
    await expect(page.getByTestId('read-mark')).toHaveCount(0)
    await check.getByTestId('comprehension-start').click()

    const question = check.getByTestId('comprehension-question')
    // The first question, answered wrong: the right answer and the explanation show.
    await expect(question).toHaveAttribute('data-question', 'fm-cq-001')
    await question.locator('[data-option="A"]').click()
    await expect(check.getByText('Incorrect. The answer is C.')).toBeVisible()
    await expect(check.getByText('Why not the others')).toBeVisible()
    await expect(check.getByRole('button', { name: /^Fact check:/ })).toBeVisible()
    await check.getByTestId('comprehension-next').click()

    // The other two, right; then the missed one again.
    for (const id of ['fm-cq-002', 'fm-cq-003', 'fm-cq-001']) {
      await expect(question).toHaveAttribute('data-question', id)
      await question.locator(`[data-option="${KEYS[id]}"]`).click()
      await expect(check.getByText('Correct', { exact: true })).toBeVisible()
      await check.getByTestId('comprehension-next').click()
    }

    await expect(check.getByText('You got all 3 questions on this page right.')).toBeVisible()
    await expect(page.getByRole('heading', { level: 1 }).getByTestId('read-mark')).toBeVisible()

    // Kept in the browser, and drawn on the concept's pill on the exam's page.
    await page.reload()
    await expect(page.getByRole('heading', { level: 1 }).getByTestId('read-mark')).toBeVisible()
    await page.goto('/wiki/exam/Exam+FM-2+(SOA)')
    await page.locator('[data-objective]').first().click()
    await expect(page.locator('[data-pill="Discount Factor"]').getByTestId('read-mark')).toBeVisible()
    await expect(page.locator('[data-pill="Present Value"]').getByTestId('read-mark')).toHaveCount(0)
  })
})
