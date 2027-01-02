import { test, expect } from './test'

// The Comprehension Check: a button in the foot of a concept's page and of the
// reader, which opens three questions on what the page says. Getting all three
// right marks the page read, with a tick after its name, in the foot and on the
// concept's pill on its exam's page.
test.describe('comprehension check', () => {
  const KEYS: Record<string, string> = { 'fm-cq-001': 'C', 'fm-cq-002': 'B', 'fm-cq-003': 'D' }

  test('three right answers mark the page read, and a missed one comes round again', async ({ page }) => {
    await page.goto('/wiki/concept/Discount+Factor?from=FM-2')
    const open = page.getByTestId('comprehension-open')
    await expect(open).toHaveText('Check')
    await expect(page.getByTestId('practice-button')).toBeVisible()
    await expect(page.getByTestId('read-mark')).toHaveCount(0)
    await open.click()

    const check = page.getByRole('dialog', { name: 'Comprehension Check' })
    const question = check.getByTestId('comprehension-question')
    // The first question, answered wrong: the right answer and the explanation show.
    await expect(question).toHaveAttribute('data-question', 'fm-cq-001')
    await question.locator('[data-option="A"]').click()
    await expect(check.getByText('Incorrect. The answer is C.')).toBeInViewport()
    await expect(check.getByText('Why not the others')).toBeVisible()
    // Its fact-check record opens over the sheet, and Escape closes the record alone.
    await check.getByRole('button', { name: /^Fact check:/ }).click()
    const record = page.getByRole('dialog', { name: /^Fact check for fm-cq-001/ })
    await expect(record).toBeVisible()
    await page.keyboard.press('Escape')
    await expect(record).toHaveCount(0)
    await expect(check).toBeVisible()
    await check.getByTestId('comprehension-next').click()

    await expect(question).toHaveAttribute('data-question', 'fm-cq-002')
    await question.locator(`[data-option="${KEYS['fm-cq-002']}"]`).click()
    await check.getByTestId('comprehension-next').click()

    // Closed part way, the button says how far, and opens it where it was left.
    await page.keyboard.press('Escape')
    await expect(check).toHaveCount(0)
    await expect(open).toHaveText('1 of 3')
    await open.click()

    // The third, then the missed one again.
    for (const id of ['fm-cq-003', 'fm-cq-001']) {
      await expect(question).toHaveAttribute('data-question', id)
      await question.locator(`[data-option="${KEYS[id]}"]`).click()
      await expect(check.getByText('Correct', { exact: true })).toBeVisible()
      await check.getByTestId('comprehension-next').click()
    }

    await expect(check.getByText('You got all 3 questions on Discount Factor right.')).toBeVisible()
    await check.getByRole('button', { name: 'Close' }).click()
    await expect(page.getByRole('heading', { level: 1 }).getByTestId('read-mark')).toBeVisible()
    await expect(open.getByTestId('read-mark')).toBeVisible()

    // Kept in the browser, and drawn on the concept's pill on the exam's page.
    await page.reload()
    await expect(page.getByRole('heading', { level: 1 }).getByTestId('read-mark')).toBeVisible()
    await page.goto('/wiki/exam/Exam+FM-2+(SOA)')
    await page.locator('[data-objective]').first().click()
    await expect(page.locator('[data-pill="Discount Factor"]').getByTestId('read-mark')).toBeVisible()
    await expect(page.locator('[data-pill="Present Value"]').getByTestId('read-mark')).toHaveCount(0)
  })

  test('the reader has it too, and keeps its page while the check is up', async ({ page }) => {
    await page.goto('/wiki/exam/Exam+FM-2+(SOA)')
    await page.locator('[data-objective]').first().click()
    await page.locator('[data-pill="Present Value"]').click()
    const reader = page.getByRole('complementary', { name: 'Concept: Present Value' })
    await reader.getByTestId('comprehension-open').click()
    const check = page.getByRole('dialog', { name: 'Comprehension Check' })
    await expect(check.getByTestId('comprehension-question')).toBeVisible()
    // The arrows and Escape are the check's: the reader neither turns nor closes.
    await page.keyboard.press('ArrowRight')
    await page.keyboard.press('Escape')
    await expect(check).toHaveCount(0)
    await expect(reader).toBeVisible()

    // The last right answer marks the page read, whether or not Finish is pressed.
    await reader.getByTestId('comprehension-open').click()
    for (const key of ['B', 'D', 'A']) {
      await check.locator(`[data-option="${key}"]`).click()
      if (key !== 'A') await check.getByTestId('comprehension-next').click()
    }
    await expect(check.getByTestId('comprehension-next')).toHaveText('Finish')
    await page.keyboard.press('Escape')
    // In the foot alone: the reader's header does not repeat it.
    await expect(reader.getByTestId('read-mark')).toHaveCount(1)
    await expect(reader.getByTestId('comprehension-open').getByTestId('read-mark')).toBeVisible()
  })
})
