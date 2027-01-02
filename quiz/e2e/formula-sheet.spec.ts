import { readFile } from 'node:fs/promises'
import { test, expect } from './test'
import { studying } from './fixtures/visitor'

// An exam's formula sheet (docs/formula-sheet.md): opened from the study
// guide's header, signed out, filtered, opened as a PDF in the app's
// viewer, and printed as the sheet alone.
const EXAM = '/wiki/exam/Exam+P-1+(SOA)'

test('the study guide leads to its formula sheet, which opens on Main formulas', async ({ page }) => {
  await studying(page)
  await page.goto(EXAM)
  const button = page.getByTestId('exam-formula-sheet')
  await expect(button).toHaveText(/^Formula sheet\d+ formulas$/)
  // In the header, over what the exam is and its objectives.
  const top = async (l: typeof button) => (await l.boundingBox())!.y
  expect(await top(button)).toBeLessThan(await top(page.locator('[data-objective]').first()))
  await button.click()
  await expect(page).toHaveURL(/\/wiki\/formulas\//)
  await expect(page.getByRole('heading', { name: 'Exam P formula sheet' })).toBeVisible()
  await expect(page.getByRole('radio', { name: 'Main formulas' })).toBeChecked()
  await expect(page.locator('[data-formula-objective]').first()).toHaveAttribute('data-formula-objective', 'General Probability')

  // Every objective starts folded, and one is open at a time.
  const objectives = page.locator('[data-formula-objective] > button')
  const open = page.locator('[data-formula-objective] > button[aria-expanded="true"]')
  await expect(open).toHaveCount(0)
  await objectives.nth(0).click()
  await expect(objectives.nth(0)).toHaveAttribute('aria-expanded', 'true')
  await objectives.nth(1).click()
  await expect(objectives.nth(1)).toHaveAttribute('aria-expanded', 'true')
  await expect(open).toHaveCount(1)
  await objectives.nth(1).click()
  await expect(open).toHaveCount(0)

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
  await expect(page.getByTestId('formula-pdf-button')).toBeDisabled()

  await page.getByTestId('formula-back').click()
  await expect(page.getByTestId('exam-page')).toBeVisible()
})

test('a link whose closing bracket was cut off still opens the sheet', async ({ page }) => {
  await studying(page)
  await page.goto('/wiki/formulas/Exam+P-1+(SOA')
  await expect(page.getByRole('heading', { name: 'Exam P formula sheet' })).toBeVisible()
  await expect(page.locator('[data-formula-objective]').first()).toBeVisible()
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
  await page.getByRole('button', { name: /^General Probability/ }).click()
  await expect(page.locator('[data-formula-concept]')).toHaveCount(1)
  await expect(page.locator('[data-formula-concept="Permutation"]')).toBeVisible()
  await page.getByRole('radio', { name: /^Don't know yet,/ }).click()
  await expect(page.locator('[data-formula-concept="Combination"]')).toBeVisible()
  await expect(page.locator('[data-formula-concept="Permutation"]')).toHaveCount(0)

  await page.getByRole('button', { name: /Combination$/ }).click()
  await expect(page.getByRole('complementary', { name: 'Concept: Combination' })).toBeVisible()
  await expect(page).toHaveURL(/\/wiki\/formulas\//)
})

test('Open PDF reads the sheet in the PDF viewer, which downloads it', async ({ page }) => {
  await page.addInitScript(() => { window.print = () => { document.documentElement.dataset.printed = '1' } })
  await page.goto('/wiki/formulas/Exam+FM-2+(SOA)')
  await page.getByRole('radio', { name: 'All formulas', exact: true }).click()
  await page.getByTestId('formula-pdf-button').click()

  const reader = page.getByRole('complementary', { name: 'Formula sheet, Exam FM · All formulas' })
  await expect(reader).toBeVisible()
  await expect(reader.getByLabel('Page 1', { exact: true })).toBeVisible()
  // The browser's print dialog is only what is left when the PDF can't be made.
  await expect(page.locator('html')).not.toHaveAttribute('data-printed', '1')

  const [download] = await Promise.all([page.waitForEvent('download'), reader.getByRole('link', { name: 'Download PDF' }).click()])
  expect(download.suggestedFilename()).toBe('Exam FM formula sheet.pdf')
  const pdf = (await readFile(await download.path())).toString('latin1')
  expect(pdf.startsWith('%PDF-')).toBe(true)
  expect(pdf).toContain('KaTeX_Math-Italic')
  // The logo is in it once, and the name on each page links back to the sheet.
  expect(pdf.match(/\/Subtype \/Image/g)?.length).toBeLessThanOrEqual(2)
  expect(pdf).toContain('/URI (https://quiz.actuarialnotes.com/wiki/formulas/')
  const pages = Number(/\/Count (\d+)/.exec(pdf)?.[1] ?? 0)
  expect(pages).toBeGreaterThan(3)
  expect(pages).toBeLessThan(10)

  // Another choice is another PDF.
  await reader.getByRole('button', { name: 'Close', exact: true }).click()
  await page.getByRole('radio', { name: 'Main formulas' }).click()
  await page.getByTestId('formula-pdf-button').click()
  await expect(page.getByRole('complementary', { name: 'Formula sheet, Exam FM · Main formulas' })).toBeVisible()
})

test('is a search result of its own, and carries the name of the app', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 })
  await page.goto('/wiki/formulas/Exam+FM-2+(SOA)')
  await expect(page.getByTestId('formula-sheet').getByRole('link', { name: 'Actuarial Notes' })).toBeVisible()
  await expect(page).toHaveTitle('SOA Exam FM Formula Sheet (PDF) | Actuarial Notes')
  await expect(page.locator('meta[name="description"]')).toHaveAttribute('content', /^Free SOA Exam FM formula sheet: \d+ formulas/)
  await expect(page.locator('link[rel="canonical"]')).toHaveAttribute('href', 'https://quiz.actuarialnotes.com/wiki/formulas/Exam+FM-2+(SOA)')
  // A folded objective's concepts are in the page for a crawler, out of sight for a reader.
  const folded = page.locator('[data-formula-objective] ul a[href="/wiki/concept/Duration"]')
  await expect(folded).toBeAttached()
  await expect(folded).toBeHidden()

  await page.goto('/wiki/formulas/Exam+Nothing+(SOA)')
  await expect(page.locator('meta[name="robots"]')).toHaveAttribute('content', 'noindex')
})

test("the browser's own Print prints the sheet alone, every page of it", async ({ page }) => {
  await page.emulateMedia({ colorScheme: 'dark' })
  await page.goto('/wiki/formulas/Exam+P-1+(SOA)')
  await page.getByRole('radio', { name: 'All formulas', exact: true }).click()
  await page.evaluate(() => window.dispatchEvent(new Event('beforeprint')))
  await expect(page.locator('.formula-print-tex').first()).toBeAttached()

  // Nothing is wider than its column.
  const wide = await page.locator('.formula-print-tex').evaluateAll(boxes =>
    boxes.filter(b => b.scrollWidth > b.parentElement!.clientWidth).length)
  expect(wide).toBe(0)

  await page.emulateMedia({ media: 'print' })
  await expect(page.getByTestId('formula-sheet')).toBeHidden()
  await expect(page.getByTestId('formula-print')).toBeVisible()
  const pdf = (await page.pdf({ format: 'Letter', preferCSSPageSize: true })).toString('latin1')
  const pages = Number(/\/Count (\d+)/.exec(pdf)?.[1] ?? 0)
  expect(pages).toBeGreaterThan(3)
  expect(pages).toBeLessThan(9)
})
