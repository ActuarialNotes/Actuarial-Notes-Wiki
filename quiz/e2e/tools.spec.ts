import type { Page } from '@playwright/test'
import { test, expect } from './test'
import { signIn } from './fixtures/signedIn'
import filings from '../src/lib/tools/data/filings/osfi-pc4-summary.json' with { type: 'json' }

// Actuarial Tools (docs/actuarial-tools.md): calculators that each do one
// thing. The smoke checks the way in from Apply, the catalogue lists the
// tools, a page recomputes as an input changes (no Run button), a run link
// opens the run it names, and a scalar tool's answer fits a phone (R10).
//
// A tool's page is a list of steps that opens as one (docs/workflows.md, "A
// tool's page"): *Use in* adds the next tool below, on the same page.
/** A figure as a step prints it: two decimals, and none for a whole number. */
const shown = (n: number) => String(Number(n.toFixed(2))).includes('.') ? n.toFixed(2) : String(Math.round(n))

/** A step of the page's list, by its tool's name. */
const stepRow = (page: Page, name: string) => page.locator('[data-workflow-step]').filter({ has: page.getByTestId('workflow-step-name').getByText(name, { exact: true }) })

test.describe('tools', () => {
  test('opens from Apply and lists the tools by area', async ({ page }) => {
    await page.goto('/store')
    await page.getByRole('navigation', { name: 'Places' }).getByRole('link', { name: 'Apply' }).click()
    await page.getByTestId('apply-tools-open').click()
    await expect(page).toHaveURL(/\/tools$/)
    await expect(page.getByRole('heading', { name: 'Tools', exact: true })).toBeVisible()
    for (const area of ['Reserving', 'Ratemaking', 'Loss distributions', 'Credibility', 'Financial mathematics']) {
      await expect(page.getByRole('heading', { name: area, exact: true })).toBeVisible()
    }
    await expect(page.getByTestId('tool-row').first()).toBeVisible()
    // The published tables are on Data Sources, reached from one row at the foot.
    await expect(page.getByRole('heading', { name: 'Data Sources', exact: true })).toHaveCount(0)
    await expect(page.getByTestId('data-sources-row')).toBeVisible()
    await expect(page.getByText('Something went wrong')).toHaveCount(0)
  })

  test('lists the published tables and the Assumptions Bank on Data Sources, and sends old links there', async ({ page }) => {
    await page.goto('/tools')
    await page.getByTestId('data-sources-row').click()
    await expect(page).toHaveURL(/\/data-sources$/)
    await expect(page.getByRole('heading', { name: 'Data Sources', exact: true })).toBeVisible()
    // A published table is a row of the catalogue, opened in its tool.
    await page.goto('/data-sources?type=table')
    await page.getByTestId('catalogue-row').filter({ hasText: 'Daily Treasury Par Yield Curve Rates' }).click()
    await page.getByTestId('catalogue-open-table').click()
    await expect(page).toHaveURL(/\/data-sources\/yield-curve$/)
    await expect(page.getByTestId('tool-card')).toBeVisible()

    // An old address — a share link, an agent's app_url — lands on the new one with its run.
    await page.goto('/tools/life-table#input=e30')
    await expect(page).toHaveURL(/\/data-sources\/life-table#input=e30$/)
    await page.goto('/tools/assumptions')
    await expect(page).toHaveURL(/\/data-sources$/)
    await expect(page.getByTestId('catalogue-row').first()).toBeVisible()
    await expect(page.getByText('Something went wrong')).toHaveCount(0)
  })

  test('recomputes the card as a cell changes, and shows the working', async ({ page }) => {
    await page.goto('/tools/bornhuetter-ferguson')
    const card = page.getByTestId('tool-card')
    const ultimate = card.getByTestId('tool-tile').first()
    const before = await ultimate.textContent()

    await card.getByLabel('Expected, row 4').fill('2950')
    await expect(ultimate).not.toHaveText(before ?? '')

    // A cell that isn't a number is named, and the last result is kept.
    await card.getByLabel('Latest, row 1').fill('lots')
    await expect(card.getByRole('alert')).toContainText('Latest must be a number')
    await card.getByLabel('Latest, row 1').fill('1700')
    await expect(card.getByRole('alert')).toHaveCount(0)

    // The working is in the More sheet, with what the tool was tested against: Friedland's Chapter 9 exhibit.
    await page.getByRole('button', { name: 'More', exact: true }).click()
    const sheet = page.getByTestId('tool-more-sheet')
    await sheet.getByText('Show working').click()
    await expect(sheet.getByText('% unreported, 2023')).toBeVisible()
    await expect(page.getByText('Tested against', { exact: true })).toBeVisible()
    await expect(page.getByRole('link', { name: /Friedland \(2010\), Ch\. 9, Exhibit I, Sheet 1, p\. 162/ })).toBeVisible()
  })

  test('adds Development to Ultimate below Age-to-Age Factors, on the same page', async ({ page }) => {
    await page.goto('/tools/age-to-age-factors')
    await expect(page.locator('[data-workflow-step]')).toHaveCount(0)
    await page.getByRole('button', { name: 'Use in Development to Ultimate' }).click()
    // No page change: the tool is now the first of two steps, and the new one says what it filled in.
    await expect(page).toHaveURL(/\/tools\/age-to-age-factors$/)
    await expect(page.getByRole('dialog')).toContainText('Development to Ultimate filled in')
    await page.getByTestId('workflow-filled-done').click()
    await expect(page.locator('[data-workflow-step]')).toHaveCount(2)
    const panel = page.getByTestId('workflow-step-panel')
    await expect(panel.getByTestId('step-from').first()).toContainText('Age-to-Age Factors')
    // The averages arrive as the selected factors: 12–24 is 1,500 + 1,700 + 1,800 over 1,000 + 1,100 + 1,200.
    await expect(panel.getByLabel('Factor to next, row 1')).toHaveValue(shown((1500 + 1700 + 1800) / (1000 + 1100 + 1200)))
    // The steps last a reload, and Start again is one tool once more.
    await page.reload()
    await expect(page.locator('[data-workflow-step]')).toHaveCount(2)
    await expect(page.getByText('Something went wrong')).toHaveCount(0)
  })

  test('saves the steps built on a tool\'s page as a workflow', async ({ page }) => {
    await page.goto('/tools/development-to-ultimate')
    await expect(page.getByTestId('tool-save-workflow')).toHaveCount(0)
    await page.getByTestId('tool-gives-to').getByRole('button', { name: 'Use in Chain Ladder' }).click()
    await page.getByTestId('workflow-filled-done').click()
    await expect(page.getByTestId('tool-breadcrumb')).toContainText('Unsaved workflow')
    await page.getByTestId('tool-save-workflow').click()
    await expect(page).toHaveURL(/\/workflows\/[^/]+$/)
    await expect(page.locator('[data-workflow-step]')).toHaveCount(2)
    await expect(page.getByText('Development to Ultimate to Chain Ladder').first()).toBeVisible()
    // The tool's page is one tool again.
    await page.goto('/tools/development-to-ultimate')
    await expect(page.getByTestId('tool-card')).toBeVisible()
    await expect(page.locator('[data-workflow-step]')).toHaveCount(0)
  })

  // Phase 4's done-when (docs/workflows-redesign.md §8): the reserving chain on one page, on a phone.
  test('works a triangle through to Bornhuetter-Ferguson on one page, on a phone', async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 })
    await page.goto('/tools/age-to-age-factors')
    await page.getByLabel('Origin 2023, age 12').fill('13000')
    await page.getByLabel('Origin 2023, age 12').blur()
    await page.getByRole('button', { name: 'Use in Development to Ultimate' }).click()
    await page.getByTestId('workflow-filled-done').click()
    await page.getByTestId('workflow-step-panel').getByRole('button', { name: 'Use in Bornhuetter-Ferguson' }).click()
    await page.getByTestId('workflow-filled-done').click()
    await expect(page).toHaveURL(/\/tools\/age-to-age-factors$/)
    // On a phone the open step is drawn in its place in the list: two closed rows above it.
    await expect(page.locator('[data-workflow-step]')).toHaveCount(2)
    const bf = page.getByTestId('workflow-step-panel')
    await expect(bf).toContainText('Bornhuetter-Ferguson')
    // The method's rows are the triangle's origins at its latest diagonal, with the CDFs beside them.
    await expect(bf.getByLabel('Latest, row 4')).toHaveValue('13,000')
    // 12 to ultimate on the volume-weighted factors: 5,000/3,300 × 3,500/3,200 × 1,700/1,650.
    await expect(bf.getByLabel('CDF, row 4')).toHaveValue(shown((5000 / 3300) * (3500 / 3200) * (1700 / 1650)))
    // The expected claims are the reader's judgment: Missing until they are given, and then there is an answer.
    await expect(bf.getByTestId('mark-missing').first()).toBeVisible()
    for (const [row, expected] of [[1, '1690'], [2, '1820'], [3, '1950'], [4, '19500']] as const) {
      await bf.getByLabel(`Expected, row ${row}`).fill(expected)
    }
    await bf.getByLabel('Expected, row 4').blur()
    await expect(bf.getByTestId('tool-tile').first()).not.toBeEmpty()
    await expect(bf.getByTestId('mark-missing')).toHaveCount(0)
    // Nothing runs past the phone's edge.
    expect(await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth)).toBeLessThanOrEqual(0)
    await expect(page.getByText('Something went wrong')).toHaveCount(0)
  })

  test('opens the run a link names', async ({ page }) => {
    const input = { payment: 250, n: 4, i: 0 }
    const fragment = Buffer.from(JSON.stringify(input)).toString('base64url')
    await page.goto(`/tools/annuity#input=${fragment}`)
    await expect(page.getByTestId('tool-tile').first()).toHaveText('1,000')
    // A run link's numbers are the reader's own: nothing is said to be the tool's default.
    await expect(page.locator('[data-workflow-step]')).toHaveCount(0)
  })

  test('draws two triangles, named, and divides them', async ({ page }) => {
    await page.goto('/tools/ratio-triangle')
    const card = page.getByTestId('tool-card')
    await expect(card.getByRole('region', { name: 'Numerator' })).toBeVisible()
    await expect(card.getByRole('region', { name: 'Denominator' })).toBeVisible()
    // The answer is all origins' ratio at each age, and the first is at 12: 1,350 / 3,300, then 1,450 / 3,300.
    const latest = card.getByTestId('tool-tile').first()
    await expect(latest).toHaveText('0.41')
    await card.getByRole('region', { name: 'Numerator' }).getByLabel('Origin 2023, age 12').fill('600')
    await expect(latest).toHaveText('0.44')
  })

  test('takes rate changes beside the factors they produce', async ({ page }) => {
    await page.goto('/tools/on-level-factors')
    const card = page.getByTestId('tool-card')
    const latest = card.getByTestId('tool-tile').first()
    const before = await latest.textContent()
    await card.getByLabel('Change, row 3').fill('0.10')
    await expect(latest).not.toHaveText(before ?? '')
    // The factors by year are the whole table, behind See the table.
    await card.getByTestId('step-see-table').click()
    await expect(page.getByRole('dialog').getByRole('columnheader', { name: 'OLF' })).toBeVisible()
  })

  test('draws only the parameters the chosen distribution takes', async ({ page }) => {
    await page.goto('/tools/distribution')
    const card = page.getByTestId('tool-card')
    await expect(card.locator('[data-field="mu"]')).toContainText('Mean')
    // A choice opens its own sheet of options.
    await card.locator('[data-field="family"]').getByRole('button').click()
    await page.getByRole('radio', { name: 'Poisson' }).click()
    await expect(card.locator('[data-field="lambda"]')).toContainText('Mean count')
    await expect(card.locator('[data-field="mu"]')).toHaveCount(0)
  })

  test('reads an effective date from the date control', async ({ page }) => {
    await page.goto('/tools/trend-factor')
    const card = page.getByTestId('tool-card')
    await card.getByLabel(/Rates effective/).fill('2026-01-01')
    // The trend period is drawn by the figure (the answer card doesn't say it twice).
    await expect(card.getByTestId('tool-figure')).toContainText('3.5 years')
  })

  // R10 under the tool template (§19): the answer card is on the first phone
  // screen; the inputs may run on below it, and the answer rides in the title
  // strip once its card scrolls away (its own test is below).
  test('puts every tool\'s answer on the first phone screen', async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 })
    for (const slug of [
      'annuity', 'bond-yield', 'buhlmann-credibility', 'partial-credibility',
      'full-credibility-standard', 'expected-payment', 'trend-factor',
      'loss-ratio-method', 'pure-premium-method', 'interest-converter', 'data-sources/life-table',
    ]) {
      await page.goto(slug.includes('/') ? `/${slug}` : `/tools/${slug}`)
      await expect(page.getByTestId('tool-figure')).toBeVisible()
      const box = await page.getByTestId('tool-answer').boundingBox()
      expect(box, slug).not.toBeNull()
      expect(box!.y + box!.height, slug).toBeLessThanOrEqual(844)
    }
  })

  // A tool alone (docs/workflows.md, "A tool's page"): the answer, its picture and one typed line an input; the rest behind More.
  test('draws a tool as its answer, picture and inputs, with the rest under More', async ({ page }) => {
    await page.goto('/tools/limited-expected-value')
    const card = page.getByTestId('tool-card')
    await expect(card.getByTestId('tool-answer-label')).toHaveText('Limited')
    await expect(card.getByTestId('tool-tile').first()).toHaveText('864.66')
    await expect(card.getByTestId('tool-figure')).toBeVisible()
    await expect(card.getByRole('slider')).toHaveCount(0)
    await expect(card.getByText('Show working')).toHaveCount(0)
    // One line says the numbers are still the tool's own, in place of a mark on each.
    await expect(card.getByTestId('tool-defaults')).toHaveText('Every number here is still the tool’s default.')
    await expect(card.getByTestId('mark-default')).toHaveCount(0)
    const limit = card.locator('[data-field="u"]').getByTestId('step-value')
    await limit.fill('3000')
    await limit.blur()
    await expect(card.getByTestId('tool-tile').first()).not.toHaveText('864.66')
    await expect(card.getByTestId('tool-defaults')).not.toHaveText('Every number here is still the tool’s default.')
    await card.getByTestId('tool-more').click()
    const sheet = page.getByTestId('tool-more-sheet')
    await expect(sheet.getByText('Show working')).toBeVisible()
    await expect(sheet.getByRole('button', { name: 'Download .xlsx' })).toBeVisible()
    await expect(sheet.getByRole('button', { name: 'Start again' })).toBeVisible()
    // What connected one tool to another is on the page now, not in the sheet.
    await expect(sheet.getByTestId('tool-chain')).toHaveCount(0)
    await expect(sheet.getByTestId('tool-takes-from')).toHaveCount(0)
  })

  test('draws a figure that follows the inputs, and sets an input when its point is dragged', async ({ page }) => {
    await page.goto('/tools/partial-credibility')
    const card = page.getByTestId('tool-card')
    const z = card.getByTestId('tool-tile').first()
    const before = await z.textContent()
    const svg = card.getByTestId('tool-figure').locator('svg')
    const box = (await svg.boundingBox())!
    await page.mouse.move(box.x + box.width * 0.8, box.y + box.height / 2)
    await page.mouse.down()
    await page.mouse.up()
    await expect(z).not.toHaveText(before ?? '')
  })

  test('searches the catalogue by name, short name and question, keeping the query in the URL', async ({ page }) => {
    await page.goto('/tools')
    const search = page.getByRole('textbox', { name: 'Search tools' })
    await search.fill('BF')
    await expect(page).toHaveURL(/[?&]q=BF/)
    await expect(page.getByTestId('tool-row').first()).toContainText('Bornhuetter-Ferguson')
    await search.fill('what loss ratio do the rates allow')
    await expect(page.getByTestId('tool-row').first()).toContainText('Permissible Loss Ratio')
    await page.getByTestId('tool-row').first().click()
    await expect(page).toHaveURL(/\/tools\/permissible-loss-ratio/)
    await page.goBack()
    await expect(search).toHaveValue('what loss ratio do the rates allow')
    await search.fill('zzzz')
    await expect(page.getByTestId('tool-no-results')).toBeVisible()
  })

  test('finds the next tool from a tool\'s own page', async ({ page }) => {
    await page.goto('/tools/development-to-ultimate')
    await page.getByRole('textbox', { name: 'Search tools' }).fill('cape')
    await page.getByTestId('tool-search-results').getByRole('button', { name: /Cape Cod/ }).click()
    await expect(page).toHaveURL(/\/tools\/cape-cod$/)
  })

  test('fills a column from the tool that produces it, on the same page', async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 })
    await page.goto('/tools/bornhuetter-ferguson')
    const card = page.getByTestId('tool-card')
    // The table fits the phone: nothing runs past its edge.
    expect(await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth)).toBeLessThanOrEqual(0)
    // A typed amount prints with its separators once the cell is left.
    await card.getByLabel('Latest, row 1').fill('1700*2')
    await card.getByLabel('Latest, row 2').focus()
    await expect(card.getByLabel('Latest, row 1')).toHaveValue('3,400')
    // The column says which tool would fill it, and adds it as a step above.
    await card.locator('[data-for="rows.cdf"]').getByRole('button', { name: 'Add Development to Ultimate' }).click()
    await expect(page).toHaveURL(/\/tools\/bornhuetter-ferguson$/)
    await page.getByTestId('workflow-filled-done').click()
    await stepRow(page, 'Bornhuetter-Ferguson').click()
    const panel = page.getByTestId('workflow-step-panel')
    await expect(panel).toContainText('Bornhuetter-Ferguson')
    await expect(panel.getByTestId('step-from').filter({ hasText: 'Development to Ultimate' })).toBeVisible()
    // The latest origin takes the first age's CDF: 1.5 × 1.1 × 1.03.
    await expect(panel.getByLabel('CDF, row 4')).toHaveValue(shown(1.5 * 1.1 * 1.03))
    // Focused, a figure shows every digit.
    await panel.getByLabel('CDF, row 4').focus()
    await expect(panel.getByLabel('CDF, row 4')).toHaveValue(/^1\.6995/)
  })

  test('selects the factors from the averages and takes the selections on', async ({ page }) => {
    await page.goto('/tools/age-to-age-factors')
    await page.getByRole('button', { name: 'Select Simple all at every age' }).click()
    await expect(page.getByTestId('selected-factor').first()).toContainText('Simple all')
    await page.getByRole('button', { name: 'Use selections in Development to Ultimate' }).click()
    await expect(page).toHaveURL(/\/tools\/age-to-age-factors$/)
    // 12–24, the simple mean: (1.5 + 1700/1100 + 1.5) / 3. The selections are the reader's own factors.
    const simple = (1.5 + 1700 / 1100 + 1.5) / 3
    const panel = page.getByTestId('workflow-step-panel')
    await expect(panel.getByLabel('Factor to next, row 1')).toHaveValue(shown(simple))
    await panel.getByLabel('Factor to next, row 1').focus()
    await expect(panel.getByLabel('Factor to next, row 1')).toHaveValue(/^1\.5151/)
  })

  test('keeps the reader\'s inputs between visits, and a reset can be undone', async ({ page }) => {
    await page.goto('/tools/ratio-triangle')
    const card = page.getByTestId('tool-card')
    const latest = card.getByTestId('tool-tile').first()
    await card.getByRole('region', { name: 'Numerator' }).getByLabel('Origin 2023, age 12').fill('600')
    await expect(latest).toHaveText('0.44')
    await page.reload()
    await expect(latest).toHaveText('0.44')
    await card.getByRole('button', { name: 'More', exact: true }).click()
    await page.getByTestId('tool-start-again').click()
    await expect(latest).toHaveText('0.41')
    await card.getByTestId('tool-undo-reset').click()
    await expect(latest).toHaveText('0.44')
  })

  test('says what is wrong with an input under that input', async ({ page }) => {
    await page.goto('/tools/ratio-triangle')
    const card = page.getByTestId('tool-card')
    const denominator = card.getByRole('region', { name: 'Denominator' })
    await denominator.getByLabel('Origin 2023, age 12').fill('')
    await expect(card.getByRole('alert').first()).toContainText('row 3')
  })
  // The Assumptions Bank (docs/assumptions-bank.md): a published figure taken
  // into a tool, from the shelf or from the field's own From… menu, and the
  // run saying where it came from.
  test('takes a published figure from the Assumptions Bank into a tool, with its source', async ({ page }) => {
    await page.goto('/data-sources?need=expenses&type=value')
    await page.getByTestId('catalogue-row').filter({ hasText: 'Profit provision' }).click()
    await page.getByRole('link', { name: /Use Profit provision .* as Profit & contingency in Permissible Loss Ratio/ }).click()
    await expect(page).toHaveURL(/\/tools\/permissible-loss-ratio#input=/)

    // The figure is on its row, with the document it was read from under it.
    const card = page.getByTestId('tool-card')
    const row = card.locator('[data-field="profit"]')
    const value = row.getByTestId('step-value')
    await expect(value).toHaveValue('6%')
    await expect(row).toContainText('Automobile Insurance Rate Board')
    await expect(card.getByTestId('tool-tile').first()).toHaveText('69%')

    // A number of the reader's own replaces the figure and its source.
    await value.fill('4')
    await value.blur()
    await expect(value).toHaveValue('4%')
    await expect(row).not.toContainText('Automobile Insurance Rate Board')
  })

  test('offers the bank\'s figures on a field\'s row, and uses one in place', async ({ page }) => {
    await page.goto('/tools/permissible-loss-ratio')
    const card = page.getByTestId('tool-card')
    const row = card.locator('[data-field="variable"]')
    await row.getByTestId('published-count').click()
    const list = row.getByTestId('published-list')
    // Only the variable expenses are offered: the AIRB's acquisition costs, not its total.
    await expect(list.getByTestId('figure-line')).toHaveCount(1)
    await expect(list.getByTestId('figure-line')).toContainText('Amortization of insurance acquisition cash flows')
    // The one figure on offer is open already.
    await list.getByRole('button', { name: 'Use 20.0%' }).click()
    await expect(row.getByTestId('step-value')).toHaveValue('20%')
    await expect(row).toContainText('Automobile Insurance Rate Board')
  })

  // What Takes from and "Or take it from" did is on the input and under the tool (docs/workflows.md, "A tool's page").
  test('carries Expense Ratios into Permissible Loss Ratio as a step below, and types over what it fills', async ({ page }) => {
    await page.goto('/tools/expense-ratios')
    const card = page.getByTestId('tool-card')
    await expect(card.getByTestId('tool-tile').first()).toHaveText('28.08%')
    await card.getByRole('button', { name: 'More', exact: true }).click()
    await expect(page.getByTestId('tool-comparison')).toContainText('27.8%')
    await page.keyboard.press('Escape')
    // Two tools take its result: a row each.
    const gives = card.getByTestId('tool-gives-to')
    await expect(gives.getByRole('button')).toHaveCount(2)
    await gives.getByRole('button', { name: 'Use in Permissible Loss Ratio' }).click()
    await expect(page).toHaveURL(/\/tools\/expense-ratios$/)
    await page.getByTestId('workflow-filled-done').click()

    const panel = page.getByTestId('workflow-step-panel')
    const fixed = panel.locator('[data-field="fixed"]')
    await expect(fixed.getByTestId('step-from')).toContainText('Expense Ratios')
    // The tool already added is no longer offered; the one that isn't still is.
    await stepRow(page, 'Expense Ratios').click()
    await expect(page.getByTestId('workflow-step-panel').getByTestId('tool-gives-to').getByRole('button')).toHaveCount(1)
    // Typing over a filled input keeps the reader's number and says what was there.
    await stepRow(page, 'Permissible Loss Ratio').click()
    const value = page.getByTestId('workflow-step-panel').locator('[data-field="fixed"]').getByTestId('step-value')
    await value.fill('12')
    await value.blur()
    await expect(page.getByTestId('step-changed')).toContainText('You changed')
  })

  test('names a tool that would fill Trend Factor\'s trend, with the others a tap away', async ({ page }) => {
    await page.goto('/tools/trend-factor')
    const card = page.getByTestId('tool-card')
    await expect(card.getByTestId('tool-tile').first()).toHaveText('1.08')
    const trend = card.locator('[data-field="trend"]')
    await expect(trend.getByTestId('step-fillers').getByRole('button', { name: /^Add / })).toHaveCount(1)
    // Three tools give an annual trend: the rest are in the input's own popup.
    await trend.getByTestId('step-use-another').click()
    const sheet = page.getByTestId('workflow-source')
    await expect(sheet.getByTestId('workflow-source-add')).toHaveCount(3)
    // The page is one tool, so the popup doesn't call it a workflow.
    await expect(page.getByRole('dialog')).not.toContainText(/workflow/i)
    await sheet.getByTestId('workflow-source-add').first().click()
    await expect(page.locator('[data-workflow-step]')).toHaveCount(2)
    await expect(page).toHaveURL(/\/tools\/trend-factor$/)
  })

  test('keeps a long tool\'s answer in the title strip once scrolled', async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 600 })
    await page.goto('/tools/bond-price')
    const card = page.getByTestId('tool-card')
    await expect(card.getByRole('slider')).toHaveCount(0)
    // Bond Yield would fill several of its numbers: it is named once.
    await expect(card.getByRole('button', { name: 'Add Bond Yield' })).toHaveCount(1)
    const y = card.locator('[data-field="yield"]').getByTestId('step-value')
    await y.fill('6.5')
    await y.blur()
    await expect(card.getByTestId('tool-tile').first()).not.toHaveText('1,077.95')
    await page.evaluate(() => window.scrollTo(0, 0))
    await expect(page.getByTestId('tool-pinned-answer')).toHaveCount(0)
    await page.mouse.wheel(0, 600)
    await expect(page.getByTestId('tool-pinned-answer')).toBeVisible()
  })

  test('shows a document\'s figures on its resource page', async ({ page }) => {
    await page.goto('/data-sources?need=expenses')
    await page.getByTestId('catalogue-row').filter({ hasText: 'ULAE factor, accident years' }).click()
    await page.getByTestId('catalogue-panel').getByTestId('catalogue-read').click()
    const assumptions = page.getByTestId('resource-assumptions')
    await expect(assumptions).toBeVisible()
    await expect(assumptions).toContainText('1.1189')
  })
  test('reads an insurer\'s OSFI filing and recomputes its MCT ratio from the filed lines', async ({ page }) => {
    await page.goto('/data-sources/insurer-return')
    const card = page.getByTestId('tool-card')
    // The insurer is picked from every filer, through the sheet's search.
    await card.locator('[data-field="insurer"]').getByRole('button').click()
    await page.getByRole('searchbox').fill('intact insurance')
    await page.getByRole('radio', { name: 'Intact Insurance Company', exact: true }).click()
    // The page opens on the newest quarter on file: the ratio is read from the file, never typed here.
    const newest = filings.periods[filings.periods.length - 1]
    const ratio = `${(newest.values as Record<string, Record<string, number>>)['27906'][String(filings.lines.findIndex(l => l.address === 'P100014001'))]}%`
    await expect(card.getByTestId('tool-tile').first()).toHaveText(ratio)

    // Its lines go on to MCT Ratio, added below on the same page.
    await expect(card.getByTestId('tool-gives-to')).toContainText('MCT Ratio')
    await card.getByRole('button', { name: 'Use in MCT Ratio' }).click()
    await expect(page).toHaveURL(/\/data-sources\/insurer-return$/)
    await page.getByTestId('workflow-filled-done').click()
    await expect(stepRow(page, 'MCT Ratio').getByTestId('workflow-step-value')).toContainText(ratio)
    await expect(page.getByTestId('workflow-step-panel').getByTestId('step-from').first()).toContainText('Insurer Return')
    await expect(page.getByText('Something went wrong')).toHaveCount(0)
  })

  test('solves Bond Price for its yield, the price becoming an input', async ({ page }) => {
    await page.goto('/tools/bond-price')
    const card = page.getByTestId('tool-card')
    await expect(card.getByTestId('tool-tile').first()).toHaveText('1,077.95')
    await card.locator('[data-field="solve"]').getByRole('button').click()
    await page.getByRole('radio', { name: /Yield/ }).click()
    await expect(card.getByTestId('tool-tile').first()).toHaveText('5.35%')
    await expect(card.locator('[data-field="price"]')).toBeVisible()
    await expect(card.locator('[data-field="yield"]')).toHaveCount(0)
  })

  test('draws Bornhuetter-Ferguson with its table fitted to a phone', async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 })
    await page.goto('/tools/bornhuetter-ferguson')
    const card = page.getByTestId('tool-card')
    await expect(card.getByRole('columnheader', { name: /Ultimate/ })).toBeVisible()
    expect(await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth)).toBeLessThanOrEqual(0)
    // Each column names the tool that would fill it.
    await expect(card.getByRole('button', { name: 'Add Development to Ultimate' })).toBeVisible()
    await expect(card.getByRole('button', { name: 'Add Expected Claims' })).toBeVisible()
  })

  test('leads Insurer Return with its answer and sets capital against the minimum', async ({ page }) => {
    await page.goto('/data-sources/insurer-return')
    const card = page.getByTestId('tool-card')
    // A Data Source is drawn like every tool: the answer, then what it was asked.
    const insurer = (await card.locator('[data-field="insurer"]').boundingBox())!
    const answer = (await card.getByTestId('tool-answer').boundingBox())!
    expect(answer.y).toBeLessThan(insurer.y)
    await expect(card.getByTestId('tool-capital')).toContainText('minimum required (line 130)')
    // Who publishes the filings, and under which licence, is in the More sheet.
    await card.getByRole('button', { name: 'More', exact: true }).click()
    await expect(page.getByTestId('dataset-sources')).toContainText('Open Government Licence')
  })

  test('reads a class of insurance in a province from a provincial page of PC2', async ({ page }) => {
    await page.goto('/data-sources/insurer-return')
    const card = page.getByTestId('tool-card')
    // A page that has no provinces draws no Province row.
    await expect(card.locator('[data-field="insurer"]')).toBeVisible()
    await expect(card.locator('[data-field="province"]')).toHaveCount(0)
    await card.locator('[data-field="page"]').getByRole('button').click()
    await page.getByRole('radio', { name: 'PC2 page 93.30 · Provincial and territorial exhibit of premiums written' }).click()
    // The page opens on its Total column, and its classes are listed once.
    await expect(card.locator('[data-field="province"]')).toContainText('Total')
    await card.locator('[data-field="line"]').getByRole('button').click()
    await expect(page.getByRole('radio', { name: '14 · Automobile: Subtotal - Private Passenger' })).toHaveCount(1)
    // A run link names an insurer that writes the class: its private passenger automobile, every province.
    const input = { insurer: '27906', quarter: '2026Q3', page: 'P9330', line: 'P93301419' }
    await page.goto(`/data-sources/insurer-return#input=${Buffer.from(JSON.stringify(input)).toString('base64url')}`)
    await page.reload()
    await expect(card.locator('[data-field="province"]')).toContainText('Total')
    await expect(card.getByTestId('tool-tile').first()).not.toHaveText('0')
    const total = await card.getByTestId('tool-tile').first().textContent()
    await card.locator('[data-field="province"]').getByRole('button').click()
    await page.getByRole('radio', { name: 'Ontario', exact: true }).click()
    await expect(card.locator('[data-field="province"]')).toContainText('Ontario')
    await expect(card.getByTestId('tool-tile').first()).not.toHaveText(total ?? '')
    // The table is the insurer's page for the province, with the total for every province beside it.
    await card.getByTestId('step-see-table').click()
    await expect(page.getByRole('dialog').getByRole('columnheader', { name: 'Ontario' })).toBeVisible()
    await expect(page.getByRole('dialog').getByRole('columnheader', { name: 'Total' })).toBeVisible()
    await expect(page.getByText('Something went wrong')).toHaveCount(0)
  })

  // The Ledger's second pass (docs/tool-template-v3.md §7.1).
  test('keeps Age-to-Age picks through a cell edit, a reload and a shared link', async ({ page, context }) => {
    await context.grantPermissions(['clipboard-read', 'clipboard-write'])
    await page.goto('/tools/age-to-age-factors')
    const card = page.getByTestId('tool-card')
    await page.getByRole('button', { name: 'Select Simple all at every age' }).click()
    await card.getByLabel('Origin 2020, age 12').fill('1010')
    await card.getByLabel('Origin 2020, age 12').blur()
    // The pick follows its average: still Simple all, at the new value.
    await expect(page.getByTestId('selected-factor').first()).toContainText('Simple all')
    await page.reload()
    await expect(page.getByTestId('selected-factor').first()).toContainText('Simple all')
    await page.getByRole('button', { name: 'More', exact: true }).click()
    const link = await page.evaluate(async () => {
      const items = [...document.querySelectorAll('[data-testid="tool-more-sheet"] button')] as HTMLElement[]
      items.find(el => el.textContent?.includes('Copy link'))?.click()
      await new Promise(r => setTimeout(r, 200))
      return navigator.clipboard.readText().catch(() => null)
    })
    expect(link).toContain('&picks=')
    // The triangle names what its switch shows.
    await page.keyboard.press('Escape')
  })

  test('solves Annuity for the number of payments and Loan Schedule for its balance', async ({ page }) => {
    await page.goto('/tools/annuity')
    const card = page.getByTestId('tool-card')
    await expect(card.getByTestId('tool-tile').first()).toHaveText('772.17')
    await card.locator('[data-field="solve"]').getByRole('button').click()
    await page.getByRole('radio', { name: /Periods|payments/i }).click()
    await expect(card.getByTestId('tool-tile').first()).toHaveText('10')
    await expect(card.locator('[data-field="pv"]')).toBeVisible()
    await expect(card.locator('[data-field="n"]')).toHaveCount(0)
    await page.goto('/tools/loan-schedule')
    await page.getByTestId('tool-card').locator('[data-field="solve"]').getByRole('button').click()
    await page.getByRole('radio', { name: /balance/i }).click()
    await expect(page.getByTestId('tool-tile').first()).toHaveText('0')
  })

  test('takes Development to Ultimate\'s CDFs into Chain Ladder below it', async ({ page }) => {
    await page.goto('/tools/development-to-ultimate')
    // Four tools take its CDFs: a row each.
    await expect(page.getByTestId('tool-gives-to').getByRole('button')).toHaveCount(4)
    await page.getByTestId('tool-gives-to').getByRole('button', { name: 'Use in Chain Ladder' }).click()
    await page.getByTestId('workflow-filled-done').click()
    await expect(page.getByTestId('workflow-step-panel').getByLabel('CDF, row 4')).toHaveValue(shown(1.5 * 1.1 * 1.03))
    // The step just added offers the three it isn't.
    await stepRow(page, 'Development to Ultimate').click()
    await expect(page.getByTestId('workflow-step-panel').getByTestId('tool-gives-to').getByRole('button')).toHaveCount(3)
  })

  test('opens an old hand-off link as the tool alone, on the numbers it carries', async ({ page }) => {
    const input = { fixed: 0.1, variable: 0.2, profit: 0.05 }
    const fragment = Buffer.from(JSON.stringify(input)).toString('base64url')
    await page.goto(`/tools/permissible-loss-ratio?from=expense-ratios#input=${fragment}`)
    const card = page.getByTestId('tool-card')
    await expect(card.getByTestId('tool-tile').first()).toHaveText('65%')
    await expect(page.locator('[data-workflow-step]')).toHaveCount(0)
    await expect(card.locator('[data-field="fixed"]').getByTestId('step-value')).toHaveValue('10%')
  })

  test('names each answer for what it is', async ({ page }) => {
    await page.goto('/tools/expense-ratios')
    await expect(page.getByTestId('tool-answer-label')).toHaveText('Total expense provision')
    await page.goto('/tools/expected-payment')
    await expect(page.getByTestId('tool-answer-label')).toHaveText('Expected payment per loss')
    await page.goto('/tools/age-to-age-factors')
    // A factor for each interval, none of them the answer by itself.
    await expect(page.getByTestId('tool-answer-label')).toHaveText('Average factors')
    await expect(page.getByTestId('tool-series').getByTestId('tool-tile')).toHaveCount(3)
  })

  test('shows one area of the catalogue when a breadcrumb names it', async ({ page }) => {
    await page.goto('/tools?area=credibility')
    await expect(page.getByTestId('tool-area')).toHaveCount(1)
    await expect(page.getByTestId('tool-row')).toHaveCount(3)
  })

  test('leads up the breadcrumb without a loop, and unfolds it on a phone', async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 })
    await page.goto('/tools')
    await page.goto('/tools/present-value')
    const crumbs = page.getByTestId('tool-breadcrumb')
    // On a phone the first step folds into "…", which shows the whole path.
    await expect(crumbs.getByRole('link', { name: 'Tools', exact: true })).toBeHidden()
    await crumbs.getByTestId('tool-breadcrumb-more').click()
    await expect(crumbs.getByRole('link', { name: 'Tools', exact: true })).toBeVisible()
    // The area replaces the tool's page, so its back arrow leads on, not back to the tool.
    await crumbs.getByRole('link', { name: 'Financial mathematics' }).click()
    await expect(page).toHaveURL(/\/tools\?area=finance/)
    await expect(page.getByTestId('tool-area-filter')).toBeVisible()
    await page.getByTestId('tools-back').click()
    await expect(page).not.toHaveURL(/present-value/)
  })
})

// The Tools screen and a tool's page as Apply draws them (docs/redesign-spec.md §7c.2, §7c.3).
test.describe('tools, in Apply', () => {
  test('opens on the exam in focus, with a tab for every tool', async ({ page }) => {
    await signIn(page, { examProgress: [{ exam_id: 'FM', status: 'in_progress', target_date: '2026-12-03' }] })
    await page.goto('/tools')
    const tabs = page.getByTestId('tool-tabs')
    await expect(tabs.getByRole('tab', { name: /^Exam FM/ })).toHaveAttribute('aria-selected', 'true')
    // FM's syllabus covers the financial mathematics tools and nothing of reserving.
    await expect(page.getByRole('heading', { name: 'Financial mathematics', exact: true })).toBeVisible()
    await expect(page.getByRole('heading', { name: 'Reserving', exact: true })).toHaveCount(0)
    const forExam = await page.getByTestId('tool-row').count()

    await tabs.getByRole('tab', { name: /^All/ }).click()
    await expect(page).toHaveURL(/[?&]tab=all/)
    await expect(page.getByRole('heading', { name: 'Reserving', exact: true })).toBeVisible()
    expect(await page.getByTestId('tool-row').count()).toBeGreaterThan(forExam)
    // Every row leads with the reader's level on the tool's concept.
    await expect(page.getByTestId('tool-row').first().getByRole('img', { name: 'New' })).toBeVisible()
  })

  test('is every tool, with no tabs, for a reader with no exam in focus', async ({ page }) => {
    await page.goto('/tools')
    await expect(page.getByTestId('tool-tabs')).toHaveCount(0)
    await expect(page.getByRole('heading', { name: 'Reserving', exact: true })).toBeVisible()
    await expect(page.getByRole('textbox', { name: 'Search tools' })).toHaveAttribute('placeholder', /^Search \d+ tools$/)
    await page.getByTestId('tools-back').click()
    await expect(page).toHaveURL(/\/apply$/)
  })

  test('leads to the method with the reader\'s level, and to Practice beside it', async ({ page }) => {
    await page.goto('/tools/loss-ratio-method')
    // Practice is a row beside Learn the method, not a button held at the foot.
    await expect(page.getByTestId('practice-button')).toHaveCount(0)
    const practice = page.getByTestId('tool-practice')
    await expect(practice).toContainText(/Practice\s*\d+ questions/, { timeout: 30_000 })
    const learn = page.getByTestId('workflow-learn-method')
    await expect(learn).toContainText('Learn the method')
    await expect(learn.getByRole('img', { name: 'New' })).toBeVisible()
    await learn.click()
    await expect(page.locator('.concept-popup-aside')).toContainText('Loss Ratio Method')
    await page.keyboard.press('Escape')
    await practice.click()
    await expect(page.getByRole('dialog')).toBeVisible()
  })
})
