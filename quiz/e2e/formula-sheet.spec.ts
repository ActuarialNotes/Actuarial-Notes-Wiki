import { test, expect } from './test'
import { studying } from './fixtures/visitor'

// An exam's formula sheet (docs/formula-sheet.md): opened from the study
// guide's foot, signed out, filtered, and printed as the sheet alone.
const EXAM = '/wiki/exam/Exam+P-1+(SOA)'

test('the study guide leads to its formula sheet, which opens on Main formulas', async ({ page }) => {
  await studying(page)
  await page.goto(EXAM)
  await page.getByTestId('exam-formula-sheet').click()
  await expect(page).toHaveURL(/\/wiki\/formulas\//)
  await expect(page.getByRole('heading', { name: 'Formula sheet' })).toBeVisible()
  await expect(page.getByRole('radio', { name: 'Main formulas' })).toBeChecked()
  await expect(page.locator('[data-formula-objective]').first()).toHaveAttribute('data-formula-objective', 'General Probability')

  // All formulas holds more, and is remembered.
  const all = page.getByRole('radio', { name: /^All, \d+ formulas/ })
  const main = Number((await all.getAttribute('aria-label'))!.match(/\d+/)![0])
  await page.getByRole('radio', { name: 'All formulas', exact: true }).click()
  expect(Number((await all.getAttribute('aria-label'))!.match(/\d+/)![0])).toBeGreaterThan(main * 2)
  await page.reload()
  await expect(page.getByRole('radio', { name: 'All formulas', exact: true })).toBeChecked()

  await expect(page.getByTestId('formula-checked')).toContainText('fact checked')

  // A new reader knows nothing yet.
  await page.getByRole('radio', { name: /^Know,/ }).click()
  await expect(page.getByText('No concepts at Level 2 yet.')).toBeVisible()
  await expect(page.getByTestId('formula-print-button')).toBeDisabled()

  await page.getByTestId('formula-back').click()
  await expect(page.getByTestId('exam-page')).toBeVisible()
})

test("Know and Don't know yet split at Level 2, and a concept opens in the reader", async ({ page }) => {
  await studying(page)
  await page.addInitScript(() => {
    const at = new Date().toISOString()
    const record = (concept_slug: string, state: string, points: number) => ({
      user_id: 'guest', exam_id: 'P', concept_slug, state, points, correct_count: points, incorrect_streak: 0,
      hard_correct_count: 0, level_up_at: at, last_correct_at: at, last_attempted_at: at,
    })
    localStorage.setItem('actuarial_local_mastery_v1', JSON.stringify({
      'P::Permutation': record('Permutation', 'level2', 2),
      'P::Combination': record('Combination', 'level1', 1),
    }))
  })
  await page.goto('/wiki/formulas/Exam+P-1+(SOA)')
  await page.getByRole('radio', { name: /^Know,/ }).click()
  await expect(page.locator('[data-formula-concept]')).toHaveCount(1)
  await expect(page.locator('[data-formula-concept="Permutation"]')).toBeVisible()
  await page.getByRole('radio', { name: /^Don't know yet,/ }).click()
  await expect(page.locator('[data-formula-concept="Combination"]')).toBeVisible()
  await expect(page.locator('[data-formula-concept="Permutation"]')).toHaveCount(0)

  await page.getByRole('button', { name: /Combination$/ }).click()
  await expect(page.getByRole('complementary', { name: 'Concept: Combination' })).toBeVisible()
  await expect(page).toHaveURL(/\/wiki\/formulas\//)
})

test('prints the sheet alone, every page of it', async ({ page }) => {
  await page.emulateMedia({ colorScheme: 'dark' })
  await page.addInitScript(() => { window.print = () => { document.documentElement.dataset.printed = '1' } })
  await page.goto('/wiki/formulas/Exam+P-1+(SOA)')
  await page.getByRole('radio', { name: 'All formulas', exact: true }).click()
  await page.getByTestId('formula-print-button').click()
  await expect(page.locator('html')).toHaveAttribute('data-printed', '1')

  // Nothing is wider than its column.
  const wide = await page.locator('.formula-print-tex').evaluateAll(boxes =>
    boxes.filter(b => b.scrollWidth > b.clientWidth).length)
  expect(wide).toBe(0)

  await page.emulateMedia({ media: 'print' })
  await expect(page.getByTestId('formula-sheet')).toBeHidden()
  await expect(page.getByTestId('formula-print')).toBeVisible()
  const pdf = (await page.pdf({ format: 'Letter', preferCSSPageSize: true })).toString('latin1')
  const pages = Number(/\/Count (\d+)/.exec(pdf)?.[1] ?? 0)
  expect(pages).toBeGreaterThan(3)
  expect(pages).toBeLessThan(9)
})
