import { test, expect } from './test'

// The results list every question of the quiz, numbered, whatever the score,
// and a question (a row, or a segment of the score bar) opens in the review
// popup with Previous and Next through the list it was opened from.
test.describe('the results questions', () => {
  test('lists every question and reviews them one at a time', async ({ page }) => {
    await page.goto('/quiz?ids=p-004,p-005&mode=quiz&reveal=during')
    const startQuiz = page.getByRole('button', { name: 'Start Quiz' })
    const optionA = page.getByRole('button', { name: 'Option A' })
    await expect(startQuiz.or(optionA).first()).toBeVisible()
    if (await startQuiz.isVisible()) await startQuiz.click()

    for (let i = 0; i < 2; i++) {
      await expect(optionA).toBeVisible()
      await optionA.click()
      await page.getByRole('button', { name: 'Check' }).click()
      await page.getByRole('button', { name: /^(Next|Finish Quiz)/ }).last().click()
    }
    await expect(page).toHaveURL(/\/review/)

    // The ceremony, the streak, Rewards and the save prompt play first.
    const questions = page.getByTestId('results-questions')
    const prompt = page.getByRole('dialog', { name: 'Save your progress' })
    const celebration = page.getByRole('dialog').getByRole('button', { name: /^(Continue|Later)$/ }).first()
    await expect(async () => {
      if (await prompt.isVisible()) return
      if (await celebration.isVisible()) await celebration.click()
      await expect(prompt).toBeVisible({ timeout: 1000 })
    }).toPass({ timeout: 20000 })
    await prompt.getByRole('button', { name: 'Not now' }).click()
    await expect(page.getByRole('dialog')).toHaveCount(0)

    await expect(questions.getByRole('heading', { name: 'Questions' })).toBeVisible()
    // With both right and wrong answers the list opens on To fix; All lists both.
    const all = questions.getByRole('radio', { name: /^All/ })
    if (await all.isVisible()) await all.click()
    await expect(questions.getByRole('button', { name: /^Question \d/ })).toHaveCount(2)

    // A segment of the score bar opens its question.
    await page.getByRole('button', { name: /^Question 1, / }).first().click()
    const review = page.getByRole('dialog', { name: 'Question review' })
    await expect(review.getByRole('heading', { name: 'Question 1 of 2' })).toBeVisible()
    await review.getByRole('button', { name: /Next/ }).click()
    await expect(review.getByRole('heading', { name: 'Question 2 of 2' })).toBeVisible()
    await review.getByRole('button', { name: /Previous/ }).click()
    await expect(review.getByRole('heading', { name: 'Question 1 of 2' })).toBeVisible()
    await page.keyboard.press('ArrowRight')
    await expect(review.getByRole('heading', { name: 'Question 2 of 2' })).toBeVisible()
    await review.getByRole('button', { name: 'Done' }).click()
    await expect(review).toHaveCount(0)

    // A row opens the same popup.
    await questions.getByRole('button', { name: /^Question 2/ }).click()
    await expect(review.getByRole('heading', { name: 'Question 2 of 2' })).toBeVisible()
    await page.waitForTimeout(600)
    await page.screenshot({ path: 'test-results/results-questions.png' })
    await page.setViewportSize({ width: 390, height: 844 })
    await page.waitForTimeout(400)
    await page.screenshot({ path: 'test-results/results-questions-phone.png' })
  })
})
