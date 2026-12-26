import { test, expect, type Locator, type Page } from './test'

// Workflows (docs/workflows.md): the way in from Apply onto the
// library, and from New onto an empty board, steps added through the + menu's pages
// (a document from Sources among them, its table filled in and mapped into a
// calculation), a
// template laid out and run live along its links — the linked field and the
// figure it came from both on the primary colour, the link said in one line —
// connections drawn by dragging from a step's port (and refused when they
// would loop), a step moved anywhere and dropped on another landing beside
// it, a line opened by tapping it, and the workflow copied as a brief for
// Claude; and the library — every workflow a card, renamed, copied and
// deleted from its menu. Signed out throughout: workflows live in
// localStorage, and the suite's build opens Workflows to every viewer
// (VITE_COWORK_PREVIEW).

type Point = { x: number; y: number }

const centre = (box: { x: number; y: number; width: number; height: number }): Point => ({ x: box.x + box.width / 2, y: box.y + box.height / 2 })

async function dragBetween(page: Page, from: Point, to: Point) {
  await page.mouse.move(from.x, from.y)
  await page.mouse.down()
  for (let i = 1; i <= 10; i++) await page.mouse.move(from.x + (to.x - from.x) * (i / 10), from.y + (to.y - from.y) * (i / 10))
  await page.mouse.up()
}

const step = (page: Page, name: string) => page.locator('[data-workflow-step]').filter({ hasText: name })
/** A calculation's card: a concept can share a tool's name. */
const calc = (page: Page, name: string) => page.locator('[data-workflow-step][data-kind="tool"]').filter({ hasText: name })

/** A box once the board's camera has stopped moving — it frames what is open. */
async function restingBox(locator: Locator) {
  let last = await locator.boundingBox()
  for (let i = 0; i < 40; i++) {
    await locator.page().waitForTimeout(60)
    const next = await locator.boundingBox()
    if (last && next && Math.abs(last.x - next.x) < 0.5 && Math.abs(last.y - next.y) < 0.5) return next
    last = next
  }
  if (!last) throw new Error('not on the board')
  return last
}

async function openTemplate(page: Page, id: string) {
  await page.goto('/workflows')
  await page.locator(`[data-testid="workflow-template"][data-template="${id}"]`).click()
  await expect(page).toHaveURL(/\/workflows\/wf-/)
  // The board arrives with a page move (a view transition, which takes the
  // pointer while it runs — lib/viewTransition.ts): act once it has settled.
  await expect(page.locator('html[data-paper]')).toHaveCount(0)
  await restingBox(page.locator('[data-workflow-step]').first())
}

/** A new, empty workflow's board, from the library's New tile. */
async function openNew(page: Page) {
  await page.goto('/workflows')
  await page.getByTestId('workflow-new').click()
  await expect(page.getByTestId('workflow-empty')).toBeVisible()
  await expect(page.locator('html[data-paper]')).toHaveCount(0)
}

test.describe('workflows', () => {
  test('is a card on Apply, with how many are saved and the one edited last', async ({ page }) => {
    await page.goto('/apply')
    await expect(page.getByTestId('apply-workflows')).toBeVisible()
    await expect(page.getByTestId('apply-workflow')).toHaveCount(0)

    await page.goto('/workflows')
    await page.getByTestId('workflow-new').click()
    await page.getByTestId('workflow-add').click()
    await page.getByTestId('workflow-add-data').click()
    await page.locator('[data-testid="workflow-add-tool"][data-ref="data.yield_curve"]').click()
    await expect(page.locator('[data-workflow-step]')).toHaveCount(1)

    await page.goto('/apply')
    await expect(page.getByTestId('apply-workflows-count')).toHaveText('1 saved')
    await expect(page.getByTestId('apply-workflow')).toContainText('1 step')
    await page.getByTestId('apply-workflow').click()
    await expect(page).toHaveURL(/\/workflows\/wf-/)
  })

  test('opens on the library from Apply, and adds a step of each kind through the + menu', async ({ page }) => {
    await page.goto('/data-sources')
    await page.getByRole('navigation', { name: 'Places' }).getByRole('link', { name: 'Apply' }).click()
    await page.getByTestId('apply-workflows-open').click()
    await expect(page).toHaveURL(/\/workflows$/)
    await expect(page.getByTestId('workflow-library-empty')).toBeVisible()
    await page.getByTestId('workflow-new').click()
    await expect(page).toHaveURL(/\/workflows\/wf-/)
    await expect(page.getByTestId('workflow-empty')).toBeVisible()

    const add = page.getByTestId('workflow-add')
    // Data → a published table.
    await add.click()
    await page.getByTestId('workflow-add-data').click()
    await page.locator('[data-testid="workflow-add-tool"][data-ref="data.yield_curve"]').click()
    await expect(page.locator('[data-workflow-step]')).toHaveCount(1)

    // Calculation → an area → a tool: added after the step just added, and linked from it.
    await add.click()
    await page.getByTestId('workflow-add-calc').click()
    await page.getByTestId('workflow-add-area').filter({ hasText: 'Financial mathematics' }).click()
    await page.locator('[data-testid="workflow-add-tool"][data-ref="finance.interest_converter"]').click()
    await expect(page.locator('[data-workflow-step]')).toHaveCount(2)
    await expect(page.getByTestId('workflow-tally')).toHaveText('2 steps · 1 connection')
    await expect(page.locator('[data-testid="workflow-edge"][data-kind="handoff"]')).toHaveCount(1)
    // Values moving between two steps are the line itself: no word on it.
    await expect(page.getByTestId('workflow-edge-label')).toHaveCount(0)

    // Concept → search the notes. Its connection is the one that carries a word.
    await add.click()
    await page.getByTestId('workflow-add-concepts').click()
    await page.getByTestId('workflow-add-search').fill('Duration')
    await page.locator('[data-testid="workflow-add-concept"][data-ref="Duration"]').click()
    await expect(step(page, 'Duration')).toBeVisible()
    await expect(page.getByTestId('workflow-tally')).toHaveText('3 steps · 2 connections')
    await expect(page.getByTestId('workflow-edge-label')).toHaveText(['applies'])
    await expect(page.getByText('Something went wrong')).toHaveCount(0)

    // The back arrow walks the menu's pages back up.
    await add.click()
    await page.getByTestId('workflow-add-calc').click()
    await page.getByTestId('workflow-add-back').click()
    await expect(page.getByTestId('workflow-add-data')).toBeVisible()
  })

  test('marks a link on both cards and says it in one line', async ({ page }) => {
    await openTemplate(page, 'rate-indication')
    await expect(page.locator('[data-workflow-step]')).toHaveCount(6)

    await step(page, 'Trend Factor').click()
    const panel = page.getByTestId('workflow-step-panel')
    const note = panel.getByTestId('workflow-link-note')
    await expect(note).toHaveText('Annual trend linked to Trend Fit')
    // The linked field wears the primary colour on the card…
    const value = panel.getByTestId('tool-linked-value')
    await expect(value).toBeVisible()
    // …and so does the figure it came from, on the step it came from.
    const source = step(page, 'Trend Fit').getByTestId('workflow-step-linked')
    await expect(source).toBeVisible()
    const shown = (await source.textContent())!.replace('%', '')
    expect(Number(await value.inputValue())).toBeCloseTo(Number(shown), 2)

    // The step's name opens its own panel.
    await note.getByTestId('workflow-link-step').click()
    await expect(panel.getByRole('heading', { name: 'Trend Fit' })).toBeVisible()
    await expect(page.getByTestId('workflow-step-linked')).toHaveCount(0)

    // It survives a reload: the workflow lives in localStorage.
    await page.reload()
    await expect(page.locator('[data-workflow-step]')).toHaveCount(6)
  })

  test('connects steps by dragging from a port, refuses a loop, and moves a step anywhere', async ({ page }) => {
    await openTemplate(page, 'bond-risk')
    await expect(page.locator('[data-workflow-step]')).toHaveCount(5)
    const edges = page.getByTestId('workflow-edge')
    await expect(edges).toHaveCount(4)

    // Duration & Convexity back to Bond Yield would close a loop.
    const port = page.locator('[data-workflow-step]').filter({ hasText: 'Duration & Convexity' }).locator('..').getByTestId('workflow-port')
    const portBox = await port.boundingBox()
    const target = await step(page, 'Bond Yield').boundingBox()
    if (!portBox || !target) throw new Error('board not laid out')
    await dragBetween(page, centre(portBox), centre(target))
    await expect(page.getByTestId('workflow-notice')).toHaveText(/loop back/)
    await expect(edges).toHaveCount(4)

    // Yield Curve on to Bond Price is new: drawn.
    const yieldPort = page.locator('[data-workflow-step]').filter({ hasText: 'Yield Curve' }).locator('..').getByTestId('workflow-port')
    const yp = await yieldPort.boundingBox()
    const price = await step(page, 'Bond Price').boundingBox()
    if (!yp || !price) throw new Error('board not laid out')
    await dragBetween(page, centre(yp), centre(price))
    await expect(edges).toHaveCount(5)

    // A card goes anywhere: half a card up and to the left, off the old grid.
    const card = step(page, 'Yield Curve')
    const before = await card.boundingBox()
    if (!before) throw new Error('no card')
    await dragBetween(page, centre(before), { x: centre(before).x - before.width * 0.6, y: centre(before).y - before.height * 0.5 })
    const after = await card.boundingBox()
    expect(after!.x).toBeLessThan(before.x - before.width * 0.4)
    expect(after!.y).toBeLessThan(before.y - before.height * 0.3)

    // Dropped on another card, it lands beside it rather than on top.
    const other = await step(page, 'Bond Price').boundingBox()
    await dragBetween(page, centre(after!), centre(other!))
    const landed = await card.boundingBox()
    const apart = landed!.x + landed!.width <= other!.x + 1 || other!.x + other!.width <= landed!.x + 1
      || landed!.y + landed!.height <= other!.y + 1 || other!.y + other!.height <= landed!.y + 1
    expect(apart).toBe(true)
  })

  test('opens a link by tapping its line', async ({ page }) => {
    await openTemplate(page, 'rate-indication')
    // Trend Fit → Trend Factor sit level, so their line runs straight across
    // the gutter between them: tap the middle of it.
    const port = await page.locator('[data-workflow-step]').filter({ hasText: 'Trend Fit' }).locator('..').getByTestId('workflow-port').boundingBox()
    const next = await step(page, 'Trend Factor').boundingBox()
    if (!port || !next) throw new Error('board not laid out')
    await page.mouse.click((port.x + port.width + next.x) / 2, port.y + port.height / 2)
    await expect(page.getByTestId('workflow-edge-panel')).toBeVisible()
    await expect(page.getByTestId('workflow-edge-says')).toContainText('linked to')
  })

  test('copies the workflow as a brief for Claude, with no key asked for', async ({ page, context }) => {
    await context.grantPermissions(['clipboard-read', 'clipboard-write'])
    await openTemplate(page, 'reserve-review')
    await page.getByTestId('workflow-open-claude').click()
    const panel = page.getByTestId('workflow-claude-panel')
    await expect(panel.locator('input[type="password"]')).toHaveCount(0)
    await expect(panel).toContainText('/api/mcp')

    await panel.getByTestId('workflow-goal').fill('Compare the two reserve estimates.')
    await panel.getByTestId('workflow-copy-brief').click()
    await expect(panel.getByTestId('workflow-copy-brief')).toHaveText('Copied')
    const copied = await page.evaluate(() => navigator.clipboard.readText())
    expect(copied).toContain('# Workflow: Reserve review')
    expect(copied).toContain('Goal: Compare the two reserve estimates.')
    expect(copied).toContain('`run_tool`')
    expect(copied).toContain('`get_concept`')
  })

  test('lists every workflow in the library, and renames, copies and deletes it there', async ({ page }) => {
    await openTemplate(page, 'reserve-review')
    // A template is saved at the first change to it: a note on a step, here.
    await calc(page, 'Chain Ladder').click()
    await page.getByTestId('workflow-step-note').fill('Paid basis next quarter')
    await page.getByTestId('workflow-step-note').blur()
    await page.getByTestId('workflow-back').click()
    await expect(page).toHaveURL(/\/workflows$/)
    const card = page.getByTestId('workflow-card')
    await expect(card).toHaveCount(1)
    await expect(card).toContainText('Reserve review')
    await expect(card).toContainText('5 steps')

    // A New left empty isn't kept.
    await page.getByTestId('workflow-new').click()
    await expect(page.getByTestId('workflow-empty')).toBeVisible()
    await page.getByTestId('workflow-back').click()
    await expect(card).toHaveCount(1)

    // Rename, from the card's menu.
    await card.getByTestId('workflow-card-menu').click()
    await page.getByTestId('workflow-card-rename-action').click()
    await card.getByTestId('workflow-card-rename').fill('Q4 reserves')
    await card.getByTestId('workflow-card-rename').press('Enter')
    await expect(card.getByTestId('workflow-card-title')).toHaveText('Q4 reserves')

    // Duplicate: the copy leads, being the newest edit.
    await card.first().getByTestId('workflow-card-menu').click()
    await page.getByTestId('workflow-card-duplicate').click()
    await expect(card).toHaveCount(2)
    await expect(card.first().getByTestId('workflow-card-title')).toHaveText('Q4 reserves (copy)')

    // Delete asks twice.
    await card.first().getByTestId('workflow-card-menu').click()
    await page.getByTestId('workflow-card-delete').click()
    await expect(card).toHaveCount(2)
    await page.getByTestId('workflow-card-delete').click()
    await expect(card).toHaveCount(1)

    // A card opens its board; the board's own menu renames it too.
    await card.getByTestId('workflow-card-open').click()
    await expect(page.getByTestId('workflow-tally')).toHaveText('5 steps · 4 connections')
    await page.reload()
    await expect(page.getByTestId('workflow-tally')).toHaveText('5 steps · 4 connections')
  })

  test('looks at a template without saving it, and keeps it at the first change', async ({ page }) => {
    await openTemplate(page, 'reserve-review')
    await expect(page.getByTestId('workflow-tally')).toHaveText('5 steps · 4 connections')
    // The address is enough to draw it again, and still nothing is saved.
    await page.reload()
    await expect(page.getByTestId('workflow-tally')).toHaveText('5 steps · 4 connections')
    await page.getByTestId('workflow-back').click()
    await expect(page.getByTestId('workflow-card')).toHaveCount(0)

    await openTemplate(page, 'reserve-review')
    await calc(page, 'Chain Ladder').click()
    await page.getByTestId('workflow-step-note').fill('Mine now')
    await page.getByTestId('workflow-step-note').blur()
    await page.reload()
    await calc(page, 'Chain Ladder').click()
    await expect(page.getByTestId('workflow-step-note')).toHaveValue('Mine now')
    await page.goto('/workflows')
    await expect(page.getByTestId('workflow-card')).toHaveCount(1)
  })

  test('puts a removed step back, with its place and its connections', async ({ page }) => {
    await openTemplate(page, 'reserve-review')
    const chain = calc(page, 'Chain Ladder')
    const before = await restingBox(chain)
    await chain.click()
    await page.getByTestId('workflow-remove-step').click()
    await expect(page.getByTestId('workflow-tally')).toHaveText('4 steps · 3 connections')
    const notice = page.getByTestId('workflow-notice')
    await expect(notice).toContainText('Removed Chain Ladder')
    await notice.getByTestId('workflow-undo').click()
    await expect(page.getByTestId('workflow-tally')).toHaveText('5 steps · 4 connections')
    await expect(page.getByTestId('workflow-edge')).toHaveCount(4)
    const after = await restingBox(chain)
    expect(Math.abs(after.x - before.x)).toBeLessThan(2)
    expect(Math.abs(after.y - before.y)).toBeLessThan(2)
  })

  test('carries the reader’s triangle through to the method', async ({ page }) => {
    await openTemplate(page, 'reserve-review')
    const chain = calc(page, 'Chain Ladder')
    await expect(chain.getByTestId('workflow-step-value')).toContainText('7,854.11')
    await step(page, 'Age-to-Age Factors').click()
    const panel = page.getByTestId('workflow-step-panel')
    await panel.getByLabel('Origin 2023, age 12').fill('13000')
    await panel.getByLabel('Origin 2023, age 12').blur()
    await expect(chain.getByTestId('workflow-step-value')).toContainText('27,830.87')
  })

  test('keeps a value typed over a linked one, and changes it back', async ({ page }) => {
    await openTemplate(page, 'reserve-review')
    const chain = calc(page, 'Chain Ladder')
    const linked = (await chain.getByTestId('workflow-step-value').textContent()) ?? ''
    await chain.click()
    const panel = page.getByTestId('workflow-step-panel')
    const cdf = panel.getByLabel('CDF, row 3')
    const was = await cdf.inputValue()
    await cdf.fill('1.8')
    await cdf.blur()
    const changed = panel.getByTestId('workflow-changed')
    await expect(changed).toContainText('You changed')
    await expect(changed).toContainText(was)
    await expect(chain.getByTestId('workflow-step-value')).not.toHaveText(linked)

    // Closed, reopened and reloaded, the 1.8 is still the reader's.
    await page.reload()
    await calc(page, 'Chain Ladder').click()
    await expect(page.getByTestId('workflow-step-panel').getByLabel('CDF, row 3')).toHaveValue('1.8000')
    await expect(page.getByTestId('workflow-changed')).toBeVisible()

    await page.getByTestId('workflow-change-back').click()
    await expect(page.getByTestId('workflow-changed')).toHaveCount(0)
    await expect(page.getByTestId('workflow-step-panel').getByLabel('CDF, row 3')).toHaveValue(was)
    await expect(calc(page, 'Chain Ladder').getByTestId('workflow-step-value')).toHaveText(linked)
  })

  test('adds a template as one step, opens it to edit, and comes back up', async ({ page }) => {
    await openNew(page)
    const host = page.url()
    await page.getByTestId('workflow-add').click()
    await page.getByTestId('workflow-add-workflows').click()
    await page.locator('[data-testid="workflow-add-template"][data-ref="rate-indication"]').click()
    const sub = page.locator('[data-workflow-step][data-kind="workflow"]')
    await expect(sub).toHaveCount(1)
    await expect(sub).toContainText('Rate indication')
    // At one remove: the sub-workflow's figure is its last calculation's.
    await expect(sub.getByTestId('workflow-step-value')).toContainText('ΔR')

    await sub.click()
    const panel = page.getByTestId('workflow-step-panel')
    await expect(panel.getByTestId('workflow-inner-steps').locator('li')).toHaveCount(6)
    await panel.getByTestId('workflow-open-sub').click()
    // Inside it, at full detail and its own address — a copy of the reader's own.
    await expect(page.getByTestId('workflow-tally')).toHaveText('6 steps · 5 connections')
    expect(page.url()).not.toBe(host)

    // Back comes up to the workflow it is a step of.
    await page.getByTestId('workflow-back').click()
    await expect(page).toHaveURL(host)
    await expect(page.getByTestId('workflow-tally')).toHaveText('1 step · 0 connections')
    await expect(page.locator('[data-workflow-step][data-kind="workflow"]')).toContainText('Rate indication')
    // The workflow can't go inside itself: the copy is offered, the host isn't.
    await page.getByTestId('workflow-add').click()
    await page.getByTestId('workflow-add-workflows').click()
    await expect(page.getByTestId('workflow-add-library')).toHaveCount(1)
  })

  test('uploads a CSV and links its columns into a calculation', async ({ page }) => {
    await openNew(page)
    await page.getByTestId('workflow-add').click()
    await page.getByTestId('workflow-add-data').click()
    await page.getByTestId('workflow-csv-input').setInputFiles({
      name: 'cpi.csv',
      mimeType: 'text/csv',
      buffer: Buffer.from('Quarter,Index\n2022Q1,100\n2022Q2,101.5\n2022Q3,103\n2022Q4,104.2\n'),
    })
    const csv = page.locator('[data-workflow-step]').filter({ hasText: 'cpi.csv' })
    await expect(csv).toContainText('4 rows · 2 columns')

    // A Trend Fit added after it is linked, its points filled from the file.
    await page.getByTestId('workflow-add').click()
    await page.getByTestId('workflow-add-calc').click()
    await page.getByTestId('workflow-add-area').filter({ hasText: 'Ratemaking' }).click()
    await page.locator('[data-testid="workflow-add-tool"][data-ref="ratemaking.trend_fit"]').click()
    await expect(page.locator('[data-testid="workflow-edge"][data-kind="handoff"]')).toHaveCount(1)
    await step(page, 'Trend Fit').click()
    const panel = page.getByTestId('workflow-step-panel')
    await expect(panel.getByTestId('workflow-link-note')).toHaveText('Points linked to cpi.csv')
    await expect(panel.getByLabel('Value, row 4')).toHaveValue(/104\.2/)

    // The connection says which column fills what; unmapping the values unlinks it.
    await page.keyboard.press('Escape')
    await expect(panel).toHaveCount(0)
    const port = await restingBox(csv.locator('..').getByTestId('workflow-port'))
    const fit = await restingBox(step(page, 'Trend Fit'))
    await page.mouse.click((port.x + port.width + fit.x) / 2, port.y + port.height / 2)
    const edge = page.getByTestId('workflow-edge-panel')
    await expect(edge.getByTestId('workflow-csv-map')).toBeVisible()
    await expect(edge.getByTestId('workflow-map-points-value')).toHaveValue('1')
    await edge.getByTestId('workflow-map-points-value').selectOption('-1')
    await edge.getByTestId('workflow-map-points-period').selectOption('-1')
    await expect(page.locator('[data-testid="workflow-edge"][data-kind="handoff"]')).toHaveCount(0)
  })

  test('brings in FSRA\'s loss trend benchmarks from Data Sources and links a trend into a calculation', async ({ page }) => {
    await openNew(page)
    await page.getByTestId('workflow-add').click()
    await page.getByTestId('workflow-add-sources').click()
    await page.getByTestId('workflow-add-search').fill('loss trend')
    await page.locator('[data-testid="workflow-add-source"][data-ref="fsra-ppa-loss-trend-benchmarks"]').click()
    const source = page.locator('[data-workflow-step][data-kind="source"]')
    await expect(source).toHaveCount(1)
    // The table comes with the publisher's rows and no figures: those are read off the document.
    await expect(source.getByTestId('workflow-source-blanks')).toHaveText('21 figures to fill in')

    // A Trend Factor after it: connected, but not linked until a cell is chosen.
    await page.getByTestId('workflow-add').click()
    await page.getByTestId('workflow-add-calc').click()
    await page.getByTestId('workflow-add-area').filter({ hasText: 'Ratemaking' }).click()
    await page.locator('[data-testid="workflow-add-tool"][data-ref="ratemaking.trend_factor"]').click()
    await expect(page.locator('[data-testid="workflow-edge"][data-kind="feeds"]')).toHaveCount(1)

    // Read Collision's past trend off the document into the table.
    await source.click()
    const panel = page.getByTestId('workflow-step-panel')
    await expect(panel.getByTestId('workflow-read-source')).toBeVisible()
    await panel.getByLabel('Collision: Past trend').fill('5%')
    await expect(source.getByTestId('workflow-source-blanks')).toHaveText('20 figures to fill in')

    // On the connection, the trend is that cell: the row is offered by its coverage.
    await panel.getByRole('button', { name: /Trend Factor/ }).click()
    const edge = page.getByTestId('workflow-edge-panel')
    await edge.getByTestId('workflow-map-trend').selectOption({ label: 'Past trend (values)' })
    await edge.getByLabel('Annual trend: row').selectOption({ label: 'Collision' })
    await expect(page.locator('[data-testid="workflow-edge"][data-kind="handoff"]')).toHaveCount(1)

    await page.keyboard.press('Escape')
    await expect(edge).toHaveCount(0)
    await step(page, 'Trend Factor').click()
    const factor = page.getByTestId('workflow-step-panel')
    await expect(factor.getByTestId('workflow-link-note')).toHaveText(/^Annual trend linked to .*December 31, 2024/)
    await expect(page.getByText('Something went wrong')).toHaveCount(0)

    // Working from it puts it in the reader's library in Data Sources.
    await page.goto('/data-sources')
    await page.getByTestId('catalogue-filters').getByRole('button', { name: /My Library/ }).click()
    await expect(page.getByText('Private passenger automobile loss trend benchmarks', { exact: false }).first()).toBeVisible()
    await expect(page.getByText('Something went wrong')).toHaveCount(0)
  })
})
