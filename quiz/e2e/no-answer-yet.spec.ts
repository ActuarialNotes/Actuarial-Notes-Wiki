import { test, expect } from './test'

// A question published without a solution (`no_solution`): it is on its paper,
// it says so, it asks for no grade, and nothing it holds is scored.
test.describe('questions with no answer yet', () => {
  test('a paper without solutions says so and starts', async ({ page }) => {
    await page.goto('/papers?topic=Exam%20F2FIE&paper=2024%7CFall')
    const paper = page.getByRole('dialog', { name: 'Fall 2024', exact: true })
    await expect(paper).toContainText("No answer yet. The CIA published this paper without solutions. Your answers won't be scored.")
    await expect(paper.getByRole('button', { name: 'Start Practice Exam' })).toBeVisible()
  })

  test('answered in a quiz, it asks for no grade and is not scored', async ({ page }) => {
    await page.goto('/quiz?ids=cia-f2fie-2024f-q1&mode=quiz&reveal=during')
    const start = page.getByRole('button', { name: 'Start Quiz' })
    const box = page.getByRole('textbox', { name: /^Your answer/ }).first()
    await expect(start.or(box).first()).toBeVisible()
    if (await start.isVisible()) await start.click()
    await box.fill('My answer')
    await page.getByRole('button', { name: 'Check' }).click()
    const anyway = page.getByRole('dialog').getByRole('button', { name: /check|continue|submit/i }).last()
    await expect(page.getByTestId('no-answer-yet').or(anyway).first()).toBeVisible()
    if (await anyway.isVisible()) await anyway.click()

    await expect(page.getByTestId('no-answer-yet')).toHaveCount(1)
    await expect(page.getByText('Full credit')).toHaveCount(0)
    await page.getByRole('button', { name: /^Finish Quiz/ }).last().click()
    await expect(page).toHaveURL(/\/review/)
    await expect(page.getByRole('heading', { name: 'Not scored' })).toBeVisible()
    await expect(page.getByRole('button', { name: /^Fix/ })).toHaveCount(0)
  })

  test("the question's own page says there is no answer", async ({ page }) => {
    await page.goto('/wiki/question/cia-f2fie-2024f-q1')
    await expect(page.getByText('No answer yet. The CIA published this paper without solutions.').first()).toBeVisible()
    await expect(page.getByRole('button', { name: 'Show solution' })).toHaveCount(0)
  })
})
