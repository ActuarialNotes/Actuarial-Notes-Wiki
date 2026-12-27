import type { Page } from '@playwright/test'
import { test, expect } from './test'
import { signIn } from './fixtures/signedIn'

// The results' last button goes back to the study guide page the quiz was
// started from, and to Today for a quiz started anywhere else.

async function answerOne(page: Page) {
  const start = page.getByRole('button', { name: 'Start Quiz' })
  const optionA = page.getByRole('button', { name: 'Option A' })
  await expect(start.or(optionA).first()).toBeVisible({ timeout: 30_000 })
  if (await start.isVisible()) await start.click()
  await optionA.click()
  await page.getByRole('button', { name: 'Check' }).click()
  await page.getByRole('button', { name: /Finish Quiz/i }).click()
  await expect(page).toHaveURL(/\/review/)
}

/** The button under the results, once whatever plays after a quiz has been closed. */
async function pressBack(page: Page, name: string) {
  const button = page.getByRole('button', { name, exact: true }).last()
  const celebration = page.getByRole('dialog').getByRole('button', { name: /^(Continue|Later)$/ }).first()
  await expect(async () => {
    if (await celebration.isVisible()) await celebration.click({ timeout: 1000 })
    await button.click({ timeout: 1000 })
  }).toPass({ timeout: 20_000 })
}

/** One question from the practice overlay open on the page. */
async function practiseOne(page: Page, id: string) {
  const overlay = page.getByTestId('practice-overlay')
  await overlay.getByRole('searchbox', { name: 'Search questions' }).fill(id)
  await overlay.getByTestId('practice-search-start').getByRole('button', { name: 'Practice this question' }).click({ timeout: 30_000 })
}

const EXAM = '/wiki/exam/Exam+P-1+(SOA)'

test.describe('back from the results', () => {
  test.beforeEach(async ({ page }) => {
    await signIn(page, { examProgress: [{ exam_id: 'P', status: 'in_progress', target_date: null }] })
  })

  test('returns to the exam page the quiz was started from', async ({ page }) => {
    await page.goto(EXAM)
    await page.getByTestId('exam-foot').getByTestId('practice-button').click({ timeout: 30_000 })
    await practiseOne(page, 'p-004')
    await answerOne(page)
    await pressBack(page, 'Back to Exam P-1')
    await expect(page.getByTestId('exam-page')).toBeVisible()
    expect(new URL(page.url()).pathname).toContain('/wiki/exam/')
  })

  test('returns to the concept page the quiz was started from', async ({ page }) => {
    await page.goto('/wiki/concept/Bayes+Theorem')
    await page.getByTestId('practice-button').click({ timeout: 30_000 })
    await practiseOne(page, 'p-019')
    await answerOne(page)
    await pressBack(page, 'Back to Bayes Theorem')
    await expect(page).toHaveURL(/\/wiki\/concept\/Bayes/)
  })

  test('returns to the concept open in the reader over the exam page', async ({ page }) => {
    await page.goto(EXAM)
    const general = page.locator('[data-objective="General Probability"]')
    await general.getByRole('button', { name: /General Probability/ }).click()
    await general.getByRole('link', { name: /^Bayes Theorem, / }).click()
    const reader = page.getByRole('complementary', { name: 'Concept: Bayes Theorem' })
    await reader.getByTestId('practice-button').click({ timeout: 30_000 })
    await practiseOne(page, 'p-019')
    await answerOne(page)
    await pressBack(page, 'Back to Bayes Theorem')
    await expect(page).toHaveURL(/\/wiki\/exam\//)
    await expect(reader).toBeVisible()
  })

  test('goes to Today for a quiz started anywhere else', async ({ page }) => {
    await page.goto('/quiz?ids=p-004')
    await answerOne(page)
    await pressBack(page, 'Back to Today')
    await expect(page).toHaveURL(/\/dashboard/)
  })
})
