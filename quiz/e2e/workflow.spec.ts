import { test, expect, type Page } from './test'

// Workflows (docs/workflows.md): the way in from Apply onto the
// library, and from New onto an empty workflow, steps added through Add a step
// (a document from Sources among them, its table filled in and mapped into a
// calculation), a template laid out as a numbered list and run live, each input
// saying which step it comes from, what is still to do, a workflow saved in the
// old shape opened with its results, and the workflow copied as a brief for
// Claude; and the library — every workflow a card, renamed, copied and deleted
// from its menu. Signed out throughout: workflows live in localStorage, and the
// suite's build opens Workflows to every viewer (VITE_COWORK_PREVIEW).

/** A step's row, by its own name: another's row can name it too ("Uses Trend Fit"). */
const step = (page: Page, name: string) => page.locator('[data-workflow-step]').filter({ has: page.getByTestId('workflow-step-name').getByText(name, { exact: true }) })

/** The names down the list, in order. */
const names = (page: Page) => page.getByTestId('workflow-step-name').allTextContents()

async function openTemplate(page: Page, id: string) {
  await page.goto('/workflows')
  await page.locator(`[data-testid="workflow-template"][data-template="${id}"]`).click()
  await expect(page).toHaveURL(/\/workflows\/wf-/)
  // The page arrives with a page move (a view transition, which takes the
  // pointer while it runs — lib/viewTransition.ts): act once it has settled.
  await expect(page.locator('html[data-paper]')).toHaveCount(0)
  await expect(page.locator('[data-workflow-step]').first()).toBeVisible()
}

/** A new, empty workflow, from the library's New tile. */
async function openNew(page: Page) {
  await page.goto('/workflows')
  await page.getByTestId('workflow-new').click()
  await expect(page.getByTestId('workflow-empty')).toBeVisible()
  await expect(page.locator('html[data-paper]')).toHaveCount(0)
}

/** Past the box for a file, to the search and Add a step: work that starts without one. */
const withoutFile = (page: Page) => page.getByTestId('workflow-start-without').click()

const csv = (name: string, text: string) => ({ name, mimeType: 'text/csv', buffer: Buffer.from(text) })

/** A file on an empty workflow, checked, and the goal chosen for it ("own": the file by itself). */
async function startFrom(page: Page, file: { name: string; mimeType: string; buffer: Buffer }, goal: string, answers: string[] = []) {
  await page.getByTestId('workflow-start-csv-input').setInputFiles(file)
  for (const value of answers) await page.locator(`[data-testid="data-answer"][data-value="${value}"]`).click()
  await page.getByTestId('data-go-on').click()
  await page.locator(`[data-testid="data-goal"][data-goal="${goal}"]`).click()
}

/** The popup that says what a new step filled in, read and put away. */
async function filledIn(page: Page, title: string) {
  const popup = page.getByRole('dialog', { name: title })
  await expect(popup).toBeVisible()
  await popup.getByTestId('workflow-filled-done').click()
  await expect(popup).toHaveCount(0)
}

/** A claims triangle as a file. */
const TRIANGLE = {
  name: 'claims.csv',
  mimeType: 'text/csv',
  buffer: Buffer.from('Year,12,24,36,48\n2020,2140,3310,3690,3810\n2021,2310,3540,3985,\n2022,2475,3890,,\n2023,2690,,,\n'),
}

test.describe('workflows', () => {
  test('is a card on Apply, with how many are saved and the one edited last', async ({ page }) => {
    await page.goto('/apply')
    await expect(page.getByTestId('apply-workflows')).toBeVisible()
    await expect(page.getByTestId('apply-workflow')).toHaveCount(0)

    await page.goto('/workflows')
    await page.getByTestId('workflow-new').click()
    await withoutFile(page)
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

    // The file comes first; the rest is a tap behind it.
    await expect(page.getByTestId('data-drop')).toBeVisible()
    await withoutFile(page)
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
    await filledIn(page, 'Interest Converter filled in 3 inputs')
    await expect(page.locator('[data-workflow-step]')).toHaveCount(2)
    await expect(page.getByTestId('workflow-tally')).toHaveText('2 steps')
    await expect(step(page, 'Interest Converter')).toContainText('Uses Yield Curve')

    // Concept → search the notes. It goes on the step just added, and is no step itself.
    await add.click()
    await page.getByTestId('workflow-add-concepts').click()
    await page.getByTestId('workflow-add-search').fill('Duration')
    await page.locator('[data-testid="workflow-add-concept"][data-ref="Duration"]').click()
    await expect(page.getByTestId('workflow-notice')).toHaveText('Added Duration to Interest Converter')
    await expect(page.getByTestId('workflow-tally')).toHaveText('2 steps')
    const concept = page.getByTestId('workflow-step-panel').getByTestId('workflow-read-concept')
    await expect(concept).toHaveText('Duration')
    await expect(page.getByText('Something went wrong')).toHaveCount(0)

    // It is taken off again, and put back.
    await page.getByRole('button', { name: 'Remove Duration' }).click()
    await expect(concept).toHaveCount(0)
    await page.getByTestId('workflow-undo').click()
    await concept.click()
    await expect(page.getByRole('complementary').getByRole('heading', { name: 'Duration' }).first()).toBeVisible()
    await page.keyboard.press('Escape')

    // The back arrow walks the menu's pages back up.
    await add.click()
    await page.getByTestId('workflow-add-calc').click()
    await page.getByTestId('popup-back').click()
    await expect(page.getByTestId('workflow-add-data')).toBeVisible()
  })

  test('a judgment weighs two steps, is approved, and needs it again when a figure behind it changes', async ({ page }) => {
    await openTemplate(page, 'reserve-review')
    await step(page, 'Bornhuetter-Ferguson').click()
    await page.getByTestId('workflow-add').click()
    await page.getByTestId('workflow-add-judgment').click()
    await expect(page.locator('[data-workflow-step]')).toHaveCount(5)
    const panel = page.getByTestId('workflow-step-panel')
    await panel.getByTestId('workflow-ask-name').fill('Method')
    await panel.getByTestId('workflow-judgment-question').fill('Which method do we use?')
    // It starts using the step it was added after; the other is ticked.
    await expect(panel.locator('[data-ref="n4"]')).toHaveAttribute('aria-checked', 'true')
    await panel.locator('[data-ref="n3"]').click()
    await panel.getByRole('button', { name: 'Add Chain Ladder' }).click()
    await panel.getByRole('button', { name: 'Add Bornhuetter-Ferguson' }).click()
    await expect(panel.getByTestId('workflow-judgment-option')).toHaveCount(2)
    const approve = panel.getByTestId('workflow-judgment-approve')
    await panel.getByTestId('workflow-judgment-by').fill('A. Reviewer')
    await expect(approve).toBeDisabled()
    await panel.getByRole('radio', { name: 'Choose Chain Ladder' }).click()
    await panel.getByTestId('workflow-judgment-reason').fill('The triangle is stable.')
    await approve.click()
    await expect(panel.getByTestId('workflow-judgment-approved')).toContainText('Approved by A. Reviewer on')
    await expect(step(page, 'Method').getByTestId('mark-missing')).toHaveCount(0)
    await expect(step(page, 'Method')).toContainText('Uses')

    // It is kept over a reload, and a changed figure takes it back to Missing.
    await page.reload()
    await expect(step(page, 'Method').getByTestId('mark-missing')).toHaveCount(0)
    await step(page, 'Chain Ladder').click()
    await panel.locator('[data-field="rows"] [data-column="latest"] input').first().fill('99999')
    await expect(step(page, 'Method').getByTestId('mark-missing')).toHaveCount(1)
    await step(page, 'Method').click()
    await expect(panel.getByTestId('workflow-judgment-approved')).toContainText('approve it again')
  })

  test('a task takes its answer as a table, whose rows can be pasted in', async ({ page }) => {
    await openNew(page)
    await withoutFile(page)
    await page.getByTestId('workflow-add').click()
    await page.getByTestId('workflow-add-task').click()
    const panel = page.getByTestId('workflow-step-panel')
    await panel.getByTestId('workflow-task-instructions').fill('Find rule changes that affect these figures.')
    await panel.getByTestId('workflow-task-form-table').click()
    await panel.getByTestId('workflow-task-columns').fill('Change, Source, Date')
    await expect(panel.getByRole('columnheader', { name: 'Date' })).toBeVisible()
    await expect(step(page, 'Task').getByTestId('mark-missing')).toHaveCount(1)
    await panel.getByTestId('workflow-source-cell').first().evaluate(el => {
      const data = new DataTransfer()
      data.setData('text/plain', 'First\tA guideline\t2026\nSecond\tA bulletin\t2025')
      el.dispatchEvent(new ClipboardEvent('paste', { clipboardData: data, bubbles: true, cancelable: true }))
    })
    await expect(panel.getByTestId('workflow-source-cell')).toHaveCount(6)
    await expect(step(page, 'Task')).toContainText('2 rows')
    await expect(step(page, 'Task').getByTestId('mark-missing')).toHaveCount(0)
  })

  test('says which step an input comes from, and opens where else it could', async ({ page }) => {
    await openTemplate(page, 'rate-indication')
    await expect(page.locator('[data-workflow-step]')).toHaveCount(6)

    await step(page, 'Trend Factor').click()
    const panel = page.getByTestId('workflow-step-panel')
    await expect(panel.getByTestId('step-from').first()).toHaveText('from Trend Fit')
    // The value is the one that step's row prints, and that step is filled on the line.
    const shown = ((await step(page, 'Trend Fit').getByTestId('workflow-step-value').textContent()) ?? '').match(/([\d.]+%)$/)![1]
    await expect(panel.getByLabel('Annual trend')).toHaveValue(shown)
    await expect(step(page, 'Trend Fit').locator('[data-filled]')).toHaveCount(1)
    await expect(page.locator('[data-filled]')).toHaveCount(1)

    await panel.getByTestId('step-from-name').first().click()
    const source = page.getByRole('dialog', { name: 'Where does Annual trend come from?' })
    await expect(source.getByTestId('workflow-source-step')).toContainText('Trend Fit')
    await expect(source.getByTestId('workflow-source-step').getByLabel('Now')).toBeVisible()
    await page.keyboard.press('Escape')
    await expect(source).toHaveCount(0)

    // It survives a reload: the workflow lives in localStorage.
    await page.reload()
    await expect(page.locator('[data-workflow-step]')).toHaveCount(6)
  })

  test('opens a workflow saved in the old shape with the results it had', async ({ page }) => {
    await page.addInitScript(() => localStorage.setItem('actuarial_workflows_v1', JSON.stringify({
      currentId: 'wf-old',
      workflows: [{
        id: 'wf-old', title: 'Q3 reserves', goal: '', updatedAt: 1, grid: 2, saved: true,
        nodes: [
          { id: 'n1', kind: 'concept', ref: 'Chain Ladder Method', col: 0, row: 0 },
          { id: 'n2', kind: 'tool', ref: 'reserving.age_to_age_factors', col: 12, row: 0 },
          { id: 'n3', kind: 'tool', ref: 'reserving.development_to_ultimate', col: 24, row: 0 },
          { id: 'n4', kind: 'tool', ref: 'reserving.chain_ladder', col: 36, row: 0, changed: { 'rows.latest.2023': 5000 } },
        ],
        edges: [{ from: 'n1', to: 'n2', note: 'the method' }, { from: 'n2', to: 'n3' }, { from: 'n3', to: 'n4' }],
      }],
    })))
    await page.goto('/workflows')
    await expect(page.getByTestId('workflow-card')).toContainText('3 steps')
    await page.getByTestId('workflow-card-open').click()
    await expect(page.getByTestId('workflow-tally')).toHaveText('3 steps')
    expect(await names(page)).toEqual(['Age-to-Age Factors', 'Development to Ultimate', 'Chain Ladder'])
    await step(page, 'Age-to-Age Factors').click()
    await expect(page.getByTestId('workflow-read-concept')).toHaveText('Chain Ladder Method')
    await step(page, 'Chain Ladder').click()
    const panel = page.getByTestId('workflow-step-panel')
    await expect(panel.getByTestId('step-changed')).toContainText('You changed 2023’s Latest to 5,000')
    await expect(panel.getByTestId('step-from')).toHaveText(['Latest from Age-to-Age Factors', 'CDF from Development to Ultimate'])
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
    await step(page, 'Chain Ladder').click()
    await page.getByTestId('workflow-step-note').fill('Paid basis next quarter')
    await page.getByTestId('workflow-step-note').blur()
    await page.getByTestId('workflow-back').click()
    await expect(page).toHaveURL(/\/workflows$/)
    const card = page.getByTestId('workflow-card')
    await expect(card).toHaveCount(1)
    await expect(card).toContainText('Reserve review')
    await expect(card).toContainText('4 steps')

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

    // A card opens its workflow, still there after a reload.
    await card.getByTestId('workflow-card-open').click()
    await expect(page.getByTestId('workflow-tally')).toHaveText('4 steps')
    await page.reload()
    await expect(page.getByTestId('workflow-tally')).toHaveText('4 steps')
  })

  test('browses every calculation from the library, and starts a workflow with one', async ({ page }) => {
    await page.goto('/workflows')
    await expect(page.getByTestId('workflow-template')).toHaveCount(3)
    await expect(page.getByTestId('workflow-area')).toHaveCount(8)
    await expect(page.getByTestId('workflow-browse-tool')).toHaveCount(0)

    // A practice area opens its calculations under the tiles.
    await page.locator('[data-testid="workflow-area"][data-area="reserving"]').click()
    await expect(page.locator('[data-testid="workflow-browse-tool"][data-ref="reserving.chain_ladder"]')).toBeVisible()

    // One search covers the templates, the calculations and the data.
    await page.getByTestId('workflow-search').fill('yield')
    await expect(page.getByTestId('workflow-area')).toHaveCount(0)
    await expect(page.locator('[data-testid="workflow-browse-tool"][data-ref="data.yield_curve"]')).toBeVisible()
    await expect(page.locator('[data-testid="workflow-template"][data-template="bond-risk"]')).toBeVisible()
    await page.getByTestId('workflow-search').fill('zzzz')
    await expect(page.getByTestId('workflow-browse-none')).toBeVisible()
    await page.getByTestId('workflow-search').fill('')

    // The Calculations tab lists every area's; a tool starts a workflow with itself as the first step.
    await page.locator('[data-testid="workflow-tab"][data-tab="calculations"]').click()
    await expect(page.getByTestId('workflow-browse-group')).toHaveCount(7)
    await page.locator('[data-testid="workflow-browse-tool"][data-ref="reserving.chain_ladder"]').click()
    await page.getByTestId('workflow-browse-start').click()
    await expect(page).toHaveURL(/\/workflows\/wf-/)
    await expect(page.getByTestId('workflow-step-name')).toHaveText(['Chain Ladder'])

    // Its card says how many steps use the reader's numbers.
    await page.getByTestId('workflow-back').click()
    await expect(page.getByTestId('workflow-card-progress')).toHaveText('0 of 1 step uses your numbers')
  })

  test('looks at a template without saving it, and keeps it at the first change', async ({ page }) => {
    await openTemplate(page, 'reserve-review')
    await expect(page.getByTestId('workflow-tally')).toHaveText('4 steps')
    // The address is enough to draw it again, and still nothing is saved.
    await page.reload()
    await expect(page.getByTestId('workflow-tally')).toHaveText('4 steps')
    await page.getByTestId('workflow-back').click()
    await expect(page.getByTestId('workflow-card')).toHaveCount(0)

    await openTemplate(page, 'reserve-review')
    await step(page, 'Chain Ladder').click()
    await page.getByTestId('workflow-step-note').fill('Mine now')
    await page.getByTestId('workflow-step-note').blur()
    await page.reload()
    await step(page, 'Chain Ladder').click()
    await expect(page.getByTestId('workflow-step-note')).toHaveValue('Mine now')
    await page.goto('/workflows')
    await expect(page.getByTestId('workflow-card')).toHaveCount(1)
  })

  test('puts a removed step back, with its place and its links', async ({ page }) => {
    await openTemplate(page, 'reserve-review')
    const chain = step(page, 'Chain Ladder')
    const before = await names(page)
    await chain.click()
    // Nothing uses it, so nothing is asked.
    await page.getByTestId('workflow-remove-step').click()
    await expect(page.getByTestId('workflow-tally')).toHaveText('3 steps')
    const notice = page.getByTestId('workflow-notice')
    await expect(notice).toContainText('Removed Chain Ladder')
    await notice.getByTestId('workflow-undo').click()
    await expect(page.getByTestId('workflow-tally')).toHaveText('4 steps')
    expect(await names(page)).toEqual(before)
    await expect(chain).toContainText('Uses Age-to-Age Factors and Development to Ultimate')
  })

  test('a strict run shows no result that rests on a default number, and says what it waits on', async ({ page }) => {
    await openTemplate(page, 'reserve-review')
    await expect(page.getByTestId('workflow-step-value').first()).toBeVisible()

    await page.getByTestId('workflow-title').click()
    const strict = page.getByTestId('workflow-strict')
    await expect(strict).toHaveAttribute('aria-checked', 'false')
    await strict.click()
    await expect(strict).toHaveAttribute('aria-checked', 'true')
    await page.keyboard.press('Escape')

    // The template runs on the tools' own triangle: nothing below has a result to show.
    await expect(page.getByTestId('workflow-step-value')).toHaveCount(0)
    await expect(step(page, 'Chain Ladder').getByTestId('workflow-step-waiting')).toHaveText('Waiting on Age-to-Age Factors and Development to Ultimate')
    await step(page, 'Chain Ladder').click()
    const panel = page.getByTestId('workflow-step-panel')
    await expect(panel.getByTestId('step-held')).toHaveText('No result yet. Waiting on Age-to-Age Factors and Development to Ultimate.')
    await expect(panel.getByTestId('step-answer')).toHaveCount(0)
    // More gives no way round it.
    await panel.getByTestId('tool-more').click()
    const more = page.getByTestId('tool-more-sheet')
    await expect(more.getByTestId('workflow-learn-method')).toBeVisible()
    await expect(more.getByText('Show working')).toHaveCount(0)
    await expect(more.getByRole('button', { name: 'Copy result as JSON' })).toHaveCount(0)
    await page.keyboard.press('Escape')
    await expect(more).toHaveCount(0)

    // It is kept with the workflow, and turning it off brings the grey results back.
    await page.reload()
    await expect(page.getByTestId('workflow-step-waiting').first()).toBeVisible()
    await page.getByTestId('workflow-title').click()
    await page.getByTestId('workflow-strict').click()
    await page.keyboard.press('Escape')
    await expect(page.getByTestId('workflow-step-value').first()).toBeVisible()
  })

  test('carries the reader’s triangle through to the method', async ({ page }) => {
    await openTemplate(page, 'reserve-review')
    const chain = step(page, 'Chain Ladder')
    await expect(chain.getByTestId('workflow-step-value')).toContainText('7,854.11')
    await step(page, 'Age-to-Age Factors').click()
    const panel = page.getByTestId('workflow-step-panel')
    await panel.getByLabel('Origin 2023, age 12').fill('13000')
    await panel.getByLabel('Origin 2023, age 12').blur()
    await expect(chain.getByTestId('workflow-step-value')).toContainText('27,830.87')
  })

  test('keeps a value typed over a linked one, and changes it back', async ({ page }) => {
    await openTemplate(page, 'reserve-review')
    const chain = step(page, 'Chain Ladder')
    const linked = (await chain.getByTestId('workflow-step-value').textContent()) ?? ''
    await chain.click()
    const panel = page.getByTestId('workflow-step-panel')
    const cdf = panel.getByLabel('CDF, row 3')
    const was = await cdf.inputValue()
    await cdf.fill('1.8')
    await cdf.blur()
    const changed = panel.getByTestId('step-changed')
    await expect(changed).toContainText('You changed')
    // The line sets the two figures side by side at full precision.
    await expect(changed).toContainText(/You changed .* to 1\.8000\. Development to Ultimate has \d/)
    await expect(chain.getByTestId('workflow-step-value')).not.toHaveText(linked)

    // Closed, reopened and reloaded, the 1.8 is still the reader's.
    await page.reload()
    await step(page, 'Chain Ladder').click()
    await expect(page.getByTestId('workflow-step-panel').getByLabel('CDF, row 3')).toHaveValue('1.80')
    await expect(page.getByTestId('step-changed')).toBeVisible()

    await page.getByTestId('step-change-back').click()
    await expect(page.getByTestId('step-changed')).toHaveCount(0)
    await expect(page.getByTestId('workflow-step-panel').getByLabel('CDF, row 3')).toHaveValue(was)
    await expect(step(page, 'Chain Ladder').getByTestId('workflow-step-value')).toHaveText(linked)
  })

  test('adds a template as one step, opens it to edit, and comes back up', async ({ page }) => {
    await openNew(page)
    const host = page.url()
    await withoutFile(page)
    await page.getByTestId('workflow-add').click()
    await page.getByTestId('workflow-add-workflows').click()
    await page.locator('[data-testid="workflow-add-template"][data-ref="rate-indication"]').click()
    const sub = page.locator('[data-workflow-step][data-kind="workflow"]')
    await expect(sub).toHaveCount(1)
    await expect(sub).toContainText('Rate indication')
    // At one remove: the sub-workflow's figure is its last calculation's.
    await expect(sub.getByTestId('workflow-step-value')).toContainText('Indicated change')

    await sub.click()
    const panel = page.getByTestId('workflow-step-panel')
    await expect(panel.getByTestId('workflow-inner-steps').locator('li')).toHaveCount(6)
    await panel.getByTestId('workflow-open-sub').click()
    // Inside it, at full detail and its own address — a copy of the reader's own.
    await expect(page.getByTestId('workflow-tally')).toHaveText('6 steps')
    expect(page.url()).not.toBe(host)

    // Back comes up to the workflow it is a step of.
    await page.getByTestId('workflow-back').click()
    await expect(page).toHaveURL(host)
    await expect(page.getByTestId('workflow-tally')).toHaveText('1 step')
    await expect(page.locator('[data-workflow-step][data-kind="workflow"]')).toContainText('Rate indication')
    // The workflow can't go inside itself: the copy is offered, the host isn't.
    await page.getByTestId('workflow-add').click()
    await page.getByTestId('workflow-add-workflows').click()
    await expect(page.getByTestId('workflow-add-library')).toHaveCount(1)
  })

  test('uploads a CSV and links its columns into a calculation', async ({ page }) => {
    await openNew(page)
    await withoutFile(page)
    await page.getByTestId('workflow-add').click()
    await page.getByTestId('workflow-add-data').click()
    await page.getByTestId('workflow-csv-input').setInputFiles({
      name: 'cpi.csv',
      mimeType: 'text/csv',
      buffer: Buffer.from('Quarter,Index\n2022Q1,100\n2022Q2,101.5\n2022Q3,103\n2022Q4,104.2\n'),
    })
    await page.getByTestId('data-go-on').click()
    await expect(page.locator('[data-goal="trend"]')).toBeVisible()
    await page.locator('[data-goal="own"]').click()
    const csv = step(page, 'cpi.csv')
    await expect(csv).toContainText('4 rows · 2 columns')

    // A Trend Fit added after it is linked, its points filled from the file.
    await page.getByTestId('workflow-add').click()
    await page.getByTestId('workflow-add-calc').click()
    await page.getByTestId('workflow-add-area').filter({ hasText: 'Ratemaking' }).click()
    await page.locator('[data-testid="workflow-add-tool"][data-ref="ratemaking.trend_fit"]').click()
    await filledIn(page, 'Trend Fit filled in 1 input')
    await expect(step(page, 'Trend Fit')).toContainText('Uses cpi.csv')
    const panel = page.getByTestId('workflow-step-panel')
    await expect(panel.getByTestId('step-from')).toHaveText('Period and Value from cpi.csv')
    await expect(panel.getByLabel('Value, row 4')).toHaveValue(/104\.2/)

    // The file's own panel says which column fills what; unmapping the values unlinks it.
    await csv.click()
    await expect(panel.getByTestId('workflow-table-target')).toHaveText(/Trend Fit\s*Period uses the Quarter column\.\s*Value uses the \w+ column\./)
    await panel.getByTestId('workflow-table-target').click()
    const edge = page.getByTestId('workflow-table-panel')
    await expect(edge.getByTestId('workflow-csv-map')).toBeVisible()
    await expect(edge.getByTestId('workflow-map-points-value')).toHaveValue('1')
    await edge.getByTestId('workflow-map-points-value').selectOption('-1')
    await edge.getByTestId('workflow-map-points-period').selectOption('-1')
    await page.keyboard.press('Escape')
    await expect(step(page, 'Trend Fit')).not.toContainText('Uses')
  })

  test('brings in FSRA\'s loss trend benchmarks from Data Sources and links a trend into a calculation', async ({ page }) => {
    await openNew(page)
    await withoutFile(page)
    await page.getByTestId('workflow-add').click()
    await page.getByTestId('workflow-add-sources').click()
    await page.getByTestId('workflow-add-search').fill('loss trend')
    await page.locator('[data-testid="workflow-add-source"][data-ref="fsra-ppa-loss-trend-benchmarks"]').click()
    const source = page.locator('[data-workflow-step][data-kind="source"]')
    await expect(source).toHaveCount(1)
    // The table comes with the publisher's rows and no figures: those are read off the document.
    await expect(source.getByTestId('workflow-step-line')).toHaveText('21 figures to fill in')

    // A Trend Factor after it: not linked until a cell is chosen.
    await page.getByTestId('workflow-add').click()
    await page.getByTestId('workflow-add-calc').click()
    await page.getByTestId('workflow-add-area').filter({ hasText: 'Ratemaking' }).click()
    await page.locator('[data-testid="workflow-add-tool"][data-ref="ratemaking.trend_factor"]').click()
    await expect(page.locator('[data-workflow-step]')).toHaveCount(2)
    await expect(step(page, 'Trend Factor')).not.toContainText('Uses')

    // Read Collision's past trend off the document into the table.
    await source.click()
    const panel = page.getByTestId('workflow-step-panel')
    await expect(panel.getByTestId('workflow-read-source')).toBeVisible()
    await panel.getByLabel('Collision: Past trend').fill('5%')
    await expect(source.getByTestId('workflow-step-line')).toHaveText('20 figures to fill in')

    // The trend is that cell: the row is offered by its coverage.
    await panel.getByRole('button', { name: /Trend Factor/ }).click()
    const edge = page.getByTestId('workflow-table-panel')
    await edge.getByTestId('workflow-map-trend').selectOption({ label: 'Past trend (values)' })
    await edge.getByLabel('Annual trend: row').selectOption({ label: 'Collision' })
    await page.keyboard.press('Escape')
    await expect(edge).toHaveCount(0)
    await step(page, 'Trend Factor').click()
    const factor = page.getByTestId('workflow-step-panel')
    await expect(factor.getByTestId('step-from')).toHaveText(/^from .*December 31, 2024/)
    await expect(factor.getByLabel('Annual trend')).toHaveValue('5%')
    await expect(page.getByText('Something went wrong')).toHaveCount(0)

    // Working from it puts it in the reader's library in Data Sources.
    await page.goto('/data-sources')
    await page.getByTestId('catalogue-filters').getByRole('button', { name: /My Library/ }).click()
    await expect(page.getByText('Private passenger automobile loss trend benchmarks', { exact: false }).first()).toBeVisible()
    await expect(page.getByText('Something went wrong')).toHaveCount(0)
  })

  test('lists what is still to do, and stops marking a default once it is typed over', async ({ page }) => {
    await openTemplate(page, 'reserve-review')
    const todo = page.getByTestId('workflow-todo')
    await expect(todo.getByTestId('workflow-todo-count')).toHaveText('4 default numbers')
    await todo.getByTestId('workflow-todo-toggle').click()
    await todo.getByRole('button', { name: 'Bornhuetter-Ferguson: Expected' }).click()
    const panel = page.getByTestId('workflow-step-panel')
    await expect(panel.getByRole('heading', { name: 'Bornhuetter-Ferguson' })).toBeVisible()
    await expect(panel.getByTestId('mark-default')).toHaveCount(1)
    // Chain Ladder has no default of its own, but rests on some: grey, unmarked.
    await expect(step(page, 'Chain Ladder').getByTestId('workflow-step-value')).toHaveAttribute('data-grey', 'true')
    await expect(step(page, 'Chain Ladder').getByTestId('mark-default')).toHaveCount(0)

    await panel.getByLabel('Expected, row 1').fill('1,700')
    await panel.getByLabel('Expected, row 1').blur()
    await expect(panel.getByTestId('mark-default')).toHaveCount(0)
    await expect(todo.getByTestId('workflow-todo-count')).toHaveText('3 default numbers')

    // Emptied, it is missing: said on the cell, the row and the list.
    await panel.getByLabel('Expected, row 1').fill('')
    await panel.getByLabel('Expected, row 1').blur()
    await expect(todo.getByTestId('workflow-todo-count')).toHaveText('1 missing, 3 default numbers')
    await expect(step(page, 'Bornhuetter-Ferguson').getByTestId('mark-missing')).toHaveCount(1)
  })

  test('keeps a step to its numbers, with the working and the method under More', async ({ page }) => {
    await openTemplate(page, 'bond-risk')
    await step(page, 'Duration & Convexity').click()
    const panel = page.getByTestId('workflow-step-panel')
    // The table's own link says how much of it is out of sight.
    await expect(panel.getByTestId('step-see-table')).toHaveText('See all 20 rows')
    await expect(panel.getByText('Show working')).toHaveCount(0)
    await expect(panel.getByTestId('workflow-learn-method')).toHaveCount(0)
    await panel.getByTestId('tool-more').click()
    const sheet = page.getByTestId('tool-more-sheet')
    await sheet.getByText('Show working').click()
    await expect(sheet.getByTestId('tool-notation')).toBeVisible()
    // Nothing on a step could take a reset back, so it isn't offered.
    await expect(sheet.getByTestId('tool-start-again')).toHaveCount(0)
    await sheet.getByTestId('workflow-learn-method').click()
    await expect(sheet).toHaveCount(0)
    await expect(page.locator('.concept-popup-aside')).toContainText('Macaulay Duration')
  })

  test('opens the whole table, and keeps what is typed there', async ({ page }) => {
    await openTemplate(page, 'reserve-review')
    await step(page, 'Age-to-Age Factors').click()
    const panel = page.getByTestId('workflow-step-panel')
    await panel.getByTestId('step-see-table').click()
    const sheet = page.getByTestId('step-table')
    await sheet.getByLabel('Origin 2023, age 12').fill('13000')
    await sheet.getByLabel('Origin 2023, age 12').blur()
    await page.getByRole('button', { name: 'Done' }).click()
    await expect(sheet).toHaveCount(0)
    await expect(panel.getByLabel('Origin 2023, age 12')).toHaveValue('13,000')
    await expect(step(page, 'Chain Ladder').getByTestId('workflow-step-value')).toContainText('27,830.87')
  })

  test('pastes cells from a spreadsheet as data, and divides one column by another', async ({ page }) => {
    await openNew(page)
    // What a spreadsheet puts on the clipboard: tabs between cells, a line a row.
    await page.getByTestId('data-drop').evaluate(el => {
      const data = new DataTransfer()
      data.setData('text/plain', 'Type\tExpenses\tPremium\nGeneral\t10\t100\nCommission\t30\t240')
      el.dispatchEvent(new ClipboardEvent('paste', { clipboardData: data, bubbles: true, cancelable: true }))
    })
    await expect(page.getByTestId('data-reading')).toContainText('2 rows, 3 columns')
    await page.getByTestId('data-go-on').click()
    await page.locator('[data-goal="own"]').click()
    const pasted = step(page, 'Pasted table')
    await expect(pasted).toContainText('2 rows · 3 columns')
    // A file's table is read, not typed in.
    await expect(page.getByTestId('workflow-csv-preview').locator('input')).toHaveCount(0)

    await page.getByTestId('workflow-add').click()
    await page.getByTestId('workflow-add-search').fill('Column Arithmetic')
    await page.getByTestId('workflow-add-tool').filter({ hasText: 'Column Arithmetic' }).first().click()
    await filledIn(page, 'Column Arithmetic filled in 1 input')
    // 40 over 340, the columns' totals.
    await expect(step(page, 'Column Arithmetic').getByTestId('workflow-step-value')).toContainText('11.76%')
  })

  test('builds the Reserve review from an empty workflow and a triangle, with no connection drawn', async ({ page }) => {
    await openNew(page)
    await startFrom(page, TRIANGLE, 'own', ['reported'])
    await expect(step(page, 'claims.csv')).toBeVisible()
    for (const [name, inputs] of [['Age-to-Age Factors', '1 input'], ['Development to Ultimate', '1 input'], ['Chain Ladder', '2 inputs'], ['Bornhuetter-Ferguson', '2 inputs']]) {
      await page.getByTestId('workflow-add').click()
      await page.getByTestId('workflow-add-search').fill(name)
      await page.getByTestId('workflow-add-tool').filter({ hasText: name }).first().click()
      await filledIn(page, `${name} filled in ${inputs}`)
    }
    expect(await names(page)).toEqual(['claims.csv', 'Age-to-Age Factors', 'Development to Ultimate', 'Chain Ladder', 'Bornhuetter-Ferguson'])
    await expect(step(page, 'Chain Ladder')).toContainText('Uses Age-to-Age Factors and Development to Ultimate')
    await expect(page.getByText('Something went wrong')).toHaveCount(0)
  })

  test('follows a file through to the answer, and follows the file that replaces it', async ({ page }) => {
    await openNew(page)
    await startFrom(page, csv('q3.csv', 'Accident Year,12,24,36\n2021,300,550,"1,050"\n2022,400,950,\n2023,550,,\nTotal,1250,1500,1050\n'), 'own', ['reported'])
    await expect(page.getByTestId('workflow-csv-left')).toContainText('Left out the Total row')
    for (const [name, inputs] of [['Age-to-Age Factors', '1 input'], ['Development to Ultimate', '1 input'], ['Chain Ladder', '2 inputs']]) {
      await page.getByTestId('workflow-add').click()
      await page.getByTestId('workflow-add-search').fill(name)
      await page.getByTestId('workflow-add-tool').filter({ hasText: name }).first().click()
      await filledIn(page, `${name} filled in ${inputs}`)
    }
    // Opening the step hands its triangle back as numbers, which is not a change.
    await step(page, 'Age-to-Age Factors').click()
    await expect(page.getByTestId('workflow-step-panel').getByText('You changed')).toHaveCount(0)
    await expect(step(page, 'Age-to-Age Factors').getByTestId('workflow-step-value')).toContainText('2.14 · 1.91')
    await expect(step(page, 'Chain Ladder').getByTestId('workflow-step-value')).toContainText('5,113.64')

    await step(page, 'q3.csv').click()
    const chooser = page.waitForEvent('filechooser')
    await page.getByRole('button', { name: 'Replace the file' }).click()
    await (await chooser).setFiles(csv('q4.csv', 'Accident Year,12,24,36\n2021,1000,1500,1800\n2022,1000,1500,\n2023,1000,,\n'))
    await expect(step(page, 'Age-to-Age Factors').getByTestId('workflow-step-value')).toContainText('1.50 · 1.20')
    await expect(step(page, 'Chain Ladder').getByTestId('workflow-step-value')).toContainText('5,400')
  })

  test('shows no answer a file didn’t give, says why, and refuses a spreadsheet file', async ({ page }) => {
    await openNew(page)
    const input = page.getByTestId('workflow-start-csv-input')
    await input.setInputFiles({ name: 'book.xlsx', mimeType: 'application/octet-stream', buffer: Buffer.from('PK\u0003\u0004,a\n1,2\n') })
    await expect(page.getByTestId('workflow-notice')).toContainText('book.xlsx is a spreadsheet file')
    await expect(page.locator('[data-workflow-step]')).toHaveCount(0)

    await startFrom(page, csv('long.csv', 'Accident Year,Line,Paid\n2021,Auto,300\n2021,Home,550\n2022,Auto,400\n'), 'own')
    await page.getByTestId('workflow-add').click()
    await page.getByTestId('workflow-add-search').fill('Chain Ladder')
    await page.getByTestId('workflow-add-tool').filter({ hasText: 'Chain Ladder' }).first().click()
    const panel = page.getByTestId('workflow-step-panel')
    await expect(panel.getByTestId('step-held')).toContainText('It needs Latest and CDF, and no column there has those names.')
    await expect(step(page, 'Chain Ladder').getByTestId('workflow-step-value')).toHaveCount(0)
    await panel.getByRole('button', { name: 'Choose columns in long.csv' }).click()
    await expect(page.getByTestId('workflow-map-rows-latest')).toBeVisible()
  })

  test('takes back what a new step filled in, and leaves the step', async ({ page }) => {
    await openTemplate(page, 'reserve-review')
    await page.getByTestId('workflow-add').click()
    const benktander = page.locator('[data-testid="workflow-add-tool"][data-ref="reserving.benktander"]')
    await expect(benktander).toContainText('Fills 2 inputs')
    await benktander.click()
    await expect(page.getByTestId('workflow-filled-input')).toHaveText([/Latest.*from Age-to-Age Factors/, /CDF.*from Development to Ultimate/])
    await page.getByTestId('workflow-filled-undo').click()
    await expect(page.getByTestId('workflow-tally')).toHaveText('5 steps')
    await expect(step(page, 'Benktander')).not.toContainText('Uses')
    await expect(step(page, 'Chain Ladder')).toContainText('Uses')

    // Each is offered back where it is missing.
    const panel = page.getByTestId('workflow-step-panel')
    await panel.getByRole('button', { name: 'Use Development to Ultimate' }).click()
    await expect(panel.getByTestId('step-from')).toHaveText('CDF from Development to Ultimate')
  })

  test('starts from what the reader wants to work out, in plain words', async ({ page }) => {
    await openNew(page)
    await withoutFile(page)
    const search = page.getByTestId('workflow-start-search')
    for (const [words, ref] of [
      ['reserve', 'reserving.chain_ladder'],
      ['net present value', 'finance.present_value'],
      ['compound interest', 'finance.interest_converter'],
      ['IELR', 'reserving.expected_claims'],
      ['how many claims for full credibility', 'credibility.full_credibility_standard'],
    ]) {
      await search.fill(words)
      await expect(page.locator(`[data-testid="workflow-start-tool"][data-ref="${ref}"]`)).toBeVisible()
    }
    await page.locator('[data-testid="workflow-start-tool"]').first().click()
    await expect(page.getByTestId('workflow-tally')).toHaveText('1 step')
    await expect(page.getByTestId('workflow-filled')).toHaveCount(0)
  })

  test('adds a step for an input, types one in, and goes back to the default', async ({ page }) => {
    await openTemplate(page, 'reserve-review')
    await step(page, 'Bornhuetter-Ferguson').click()
    const panel = page.getByTestId('workflow-step-panel')
    await panel.getByRole('button', { name: 'Add Expected Claims' }).click()
    await expect(page.getByTestId('workflow-filled-into')).toHaveText('Bornhuetter-Ferguson now takes Expected from it.')
    await page.getByTestId('workflow-filled-done').click()
    expect(await names(page)).toEqual(['Age-to-Age Factors', 'Development to Ultimate', 'Chain Ladder', 'Expected Claims', 'Bornhuetter-Ferguson'])
    await expect(panel.getByRole('heading', { name: 'Bornhuetter-Ferguson' })).toBeVisible()
    await expect(panel.getByTestId('step-from')).toContainText(['Latest from', 'CDF from', 'Expected from Expected Claims'])

    // Typed in: the numbers stay, and the answer with them, to be typed over.
    const row = step(page, 'Bornhuetter-Ferguson').getByTestId('workflow-step-value')
    const was = (await row.textContent())!
    const expected = panel.getByLabel('Expected, row 1')
    const held = await expected.inputValue()
    await panel.getByTestId('step-from-name').filter({ hasText: 'Expected Claims' }).click()
    await page.getByTestId('workflow-source-type').click()
    await expect(expected).toBeFocused()
    await expected.blur()
    await expect(expected).toHaveValue(held)
    await expect(row).toHaveText(was)
    await expected.fill('1,800')
    await expected.blur()
    await expect(panel.getByText('Expected: your numbers')).toBeVisible()

    await panel.getByTestId('step-use-another').click()
    await expect(page.getByTestId('workflow-source-step')).toHaveText(/Expected Claims/)
    await page.getByTestId('workflow-source-default').click()
    await expect(panel.locator('[data-mark="rows.expected"]').getByTestId('mark-default')).toBeVisible()
    await expect(panel.getByLabel('Expected, row 1')).toHaveValue('1,690')
  })

  test('fills an input from a file uploaded for it', async ({ page }) => {
    await openTemplate(page, 'reserve-review')
    await step(page, 'Age-to-Age Factors').click()
    const chooser = page.waitForEvent('filechooser')
    await page.getByTestId('workflow-step-panel').getByRole('button', { name: 'Upload a CSV' }).click()
    await (await chooser).setFiles(TRIANGLE)
    await expect(page.getByTestId('workflow-map-triangle')).toBeChecked()
    await page.keyboard.press('Escape')
    expect((await names(page))[0]).toBe('claims.csv')
    await expect(step(page, 'Age-to-Age Factors')).toContainText('Uses claims.csv')
  })

  test('offers the reader’s own triangle before a tool that builds one', async ({ page }) => {
    await openTemplate(page, 'reserve-review')
    await step(page, 'Age-to-Age Factors').click()
    const panel = page.getByTestId('workflow-step-panel')
    await expect(panel.getByRole('button', { name: 'Upload a CSV' })).toBeVisible()
    // The tool that builds one is a tap away.
    await panel.getByTestId('step-use-another').click()
    await expect(page.getByTestId('workflow-source-add')).toContainText(['Triangle from Claim Listing'])
    await page.keyboard.press('Escape')

    await page.getByTestId('workflow-add').click()
    await page.getByTestId('workflow-add-data').click()
    await page.getByTestId('workflow-csv-input').setInputFiles(TRIANGLE)
    // Shown as it was read before it is added, and not until its question is answered.
    await expect(page.getByTestId('data-reading')).toContainText('4 years, ages 12 to 48 months')
    await expect(page.getByTestId('data-go-on')).toBeDisabled()
    await page.locator('[data-testid="data-answer"][data-value="paid"]').click()
    await page.getByTestId('data-go-on').click()
    await step(page, 'Age-to-Age Factors').click()
    await panel.getByRole('button', { name: 'Use claims.csv' }).click()
    await page.keyboard.press('Escape')
    await expect(step(page, 'Age-to-Age Factors')).toContainText('Uses claims.csv')
  })

  test('says which steps use one before deleting it, and can keep their numbers', async ({ page }) => {
    await openTemplate(page, 'reserve-review')
    const answer = step(page, 'Chain Ladder').getByTestId('workflow-step-value')
    const was = (await answer.textContent())!
    const remove = async () => {
      await step(page, 'Development to Ultimate').click()
      await page.getByTestId('workflow-remove-step').click()
    }
    await remove()
    await expect(page.getByTestId('workflow-delete-users')).toHaveText('Chain Ladder and Bornhuetter-Ferguson use its numbers.')
    await page.getByTestId('workflow-delete-keep').click()
    await expect(page.getByTestId('workflow-tally')).toHaveText('3 steps')
    await expect(answer).toHaveText(was)
    await expect(page.getByTestId('workflow-step-panel').getByText('CDF: your numbers')).toBeVisible()

    await page.getByTestId('workflow-undo').click()
    await expect(page.getByTestId('workflow-tally')).toHaveText('4 steps')
    await remove()
    await page.getByTestId('workflow-delete-default').click()
    await expect(page.getByTestId('workflow-step-panel').locator('[data-mark="rows.cdf"]')).toBeVisible()
  })

  test('moves a step up and down, never past one it uses', async ({ page }) => {
    await openTemplate(page, 'reserve-review')
    await step(page, 'Bornhuetter-Ferguson').click()
    await expect(page.getByTestId('workflow-move-down')).toBeDisabled()
    await page.getByTestId('workflow-move-up').click()
    expect(await names(page)).toEqual(['Age-to-Age Factors', 'Development to Ultimate', 'Bornhuetter-Ferguson', 'Chain Ladder'])
    await expect(page.getByTestId('workflow-move-up')).toBeDisabled()
    await page.reload()
    await expect(page.locator('[data-workflow-step]')).toHaveCount(4)
    expect(await names(page)).toEqual(['Age-to-Age Factors', 'Development to Ultimate', 'Bornhuetter-Ferguson', 'Chain Ladder'])
  })

  for (const width of [390, 1280]) {
    test(`fits a ${width}px screen: every step of every template, nothing sideways`, async ({ page }) => {
      await page.setViewportSize({ width, height: 844 })
      for (const id of ['reserve-review', 'rate-indication', 'bond-risk']) {
        await openTemplate(page, id)
        const list = await names(page)
        for (const name of list) {
          await step(page, name).click()
          await expect(page.getByTestId('workflow-step-panel').getByRole('heading', { name, exact: true })).toBeVisible()
          const wide = await page.evaluate(() => {
            const panel = document.querySelector('[data-testid="workflow-step-panel"]')!
            const over = [...panel.querySelectorAll('table, input')].filter(el => el.getBoundingClientRect().right > panel.getBoundingClientRect().right + 1)
            return document.documentElement.scrollWidth - document.documentElement.clientWidth + over.length
          })
          expect(wide, `${id}: ${name}`).toBe(0)
          // On a phone the open step is in the list, and its header closes it.
          if (width < 1024) {
            await expect(page.locator('[data-workflow-step]')).toHaveCount(list.length - 1)
            await page.getByTestId('workflow-step-close').click()
            await expect(page.getByTestId('workflow-step-panel')).toHaveCount(0)
          }
        }
      }
    })
  }
})

test.describe('a workflow started from a file, on a phone', () => {
  test.use({ viewport: { width: 390, height: 844 } })

  const HEAD = 'Accident Year,12,24,36'
  const ROWS = '2021,300,550,1050\n2022,400,950,\n2023,550,,'
  const value = (page: Page, name: string) => step(page, name).getByTestId('workflow-step-value')

  /** The numbers the clean triangle gives, whichever way it was written down. */
  async function rightAnswers(page: Page, name: string) {
    expect(await names(page)).toEqual([name, 'Age-to-Age Factors', 'Development to Ultimate', 'Chain Ladder'])
    await expect(value(page, 'Age-to-Age Factors')).toContainText('2.14 · 1.91')
    await expect(value(page, 'Chain Ladder')).toContainText('5,113.64')
    await expect(step(page, 'Age-to-Age Factors')).toContainText(`Uses ${name}`)
    await expect(step(page, 'Chain Ladder')).toContainText('Uses Age-to-Age Factors and Development to Ultimate')
    // Nothing to close, nothing wider than the phone.
    await expect(page.getByRole('dialog')).toHaveCount(0)
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(390)
  }

  for (const { is, file, answers, reading, left } of [
    { is: 'clean', file: csv('clean.csv', `${HEAD}\n${ROWS}`), answers: ['paid'], reading: '3 accident years, ages 12 to 36 months', left: [] },
    { is: 'with a title and a Total row', file: csv('titled.csv', `Auto liability,,,\n,,,\n${HEAD}\n${ROWS}\nTotal,1250,1500,1050`), answers: ['paid'], reading: '3 accident years, ages 12 to 36 months', left: ['Left out the title, “Auto liability”.', 'Left out the Total row, so it isn’t counted with the others.'] },
    { is: 'with “12 mo” headers', file: csv('months.csv', `Accident Year,12 mo,24 mo,36 mo\n${ROWS}`), answers: ['paid'], reading: '3 accident years, ages 12 to 36 months', left: [] },
    { is: 'with “Dev 1” headers', file: csv('dev.csv', `Accident Year,Dev 1,Dev 2,Dev 3\n${ROWS}`), answers: ['12', 'paid'], reading: '3 accident years, ages 12 to 36 months', left: [] },
    { is: 'as a three-column list', file: csv('list.csv', 'Accident Year,Age,Paid\n2021,12,300\n2021,24,550\n2021,36,1050\n2022,12,400\n2022,24,950\n2023,12,550'), answers: [], reading: '3 accident years, ages 12 to 36 months', left: ['Turned 6 rows of Accident Year, Age and Paid into a triangle.'] },
  ]) {
    test(`reads a triangle ${is}, and gives its ultimate`, async ({ page }) => {
      await openNew(page)
      await page.getByTestId('workflow-start-csv-input').setInputFiles(file)
      const go = page.getByTestId('data-go-on')
      for (const answer of answers) {
        await expect(go).toBeDisabled()
        await page.locator(`[data-testid="data-answer"][data-value="${answer}"]`).click()
      }
      await expect(page.getByTestId('data-reading')).toContainText(reading)
      await expect(page.getByTestId('workflow-csv-left')).toHaveCount(left.length)
      for (const text of left) await expect(page.getByTestId('data-check')).toContainText(text)
      await expect(page.locator('[data-question="claims"] [aria-pressed="true"]')).toHaveText('Paid')
      // Nothing is added until a goal is chosen.
      await go.click()
      await expect(page.locator('[data-workflow-step]')).toHaveCount(0)
      await page.locator('[data-goal="ultimate"]').click()
      await rightAnswers(page, file.name)

      // The one answer about the file is on the step that has the choice, and says where it is from.
      await step(page, 'Chain Ladder').click()
      const panel = page.getByTestId('workflow-step-panel')
      await expect(panel.getByTestId('step-from').filter({ hasText: file.name })).toHaveCount(1)
      await expect(panel.getByText('Paid', { exact: true }).first()).toBeVisible()
    })
  }

  test('puts the reader’s file first, and the search one tap behind it', async ({ page }) => {
    await openNew(page)
    await expect(page.getByRole('heading', { name: 'Start with your data' })).toBeVisible()
    const box = (await page.getByTestId('data-drop').boundingBox())!
    expect(box.y + box.height).toBeLessThan(700)
    await withoutFile(page)
    await page.getByTestId('workflow-start-search').fill('bond')
    await page.locator('[data-testid="workflow-start-tool"][data-ref="finance.bond_price"]').click()
    await expect(page.getByTestId('workflow-tally')).toHaveText('1 step')
  })

  test('asks when amounts could be read two ways, and can go back to another file', async ({ page }) => {
    await openNew(page)
    await page.getByTestId('workflow-start-csv-input').setInputFiles(csv('paid.csv', `${HEAD}\n2021,300,250,500\n2022,400,550,\n2023,550,,`))
    await expect(page.locator('[data-question="running"]')).toContainText('2021 goes down from 300 to 250.')
    await expect(page.getByTestId('data-go-on')).toBeDisabled()
    await page.locator('[data-value="each"]').click()
    await expect(page.getByTestId('data-picture')).toContainText('1050')
    await page.getByTestId('data-go-on').click()
    await page.getByTestId('data-back').click()
    await expect(page.getByTestId('data-picture')).toContainText('1050')
    await page.getByTestId('data-go-on').click()
    await page.locator('[data-goal="ultimate"]').click()
    await rightAnswers(page, 'paid.csv')
  })

  test('replaces the file without asking again, and shows one that is something else', async ({ page }) => {
    await openNew(page)
    await startFrom(page, csv('q3.csv', `Accident Year,Dev 1,Dev 2,Dev 3\n${ROWS}`), 'ultimate', ['12', 'paid'])
    await rightAnswers(page, 'q3.csv')
    const replace = async (file: ReturnType<typeof csv>) => {
      const chooser = page.waitForEvent('filechooser')
      await page.getByRole('button', { name: 'Replace the file' }).click()
      await (await chooser).setFiles(file)
    }
    await step(page, 'q3.csv').click()
    await replace(csv('q4.csv', 'Accident Year,Dev 1,Dev 2,Dev 3\n2021,1000,1500,1800\n2022,1000,1500,\n2023,1000,,'))
    await expect(value(page, 'Age-to-Age Factors')).toContainText('1.50 · 1.20')
    await expect(value(page, 'Chain Ladder')).toContainText('5,400')
    await expect(page.locator('[data-question="claims"] [aria-pressed="true"]')).toHaveText('Paid')

    await replace(csv('notes.csv', 'Name,Note\na,b\nc,d'))
    await expect(page.getByTestId('data-check')).toContainText('A table')
    await page.getByTestId('data-check').getByRole('button', { name: 'Close' }).click()
    await expect(value(page, 'Chain Ladder')).toContainText('5,400')
  })
})

test.describe('a number is dragged to change it', () => {
  /** A workflow of one Annuity, open, with its own numbers. */
  async function openAnnuity(page: Page) {
    await openNew(page)
    await withoutFile(page)
    await page.getByTestId('workflow-add').click()
    await page.getByTestId('workflow-add-calc').click()
    await page.getByTestId('workflow-add-area').filter({ hasText: 'Financial mathematics' }).click()
    await page.locator('[data-testid="workflow-add-tool"][data-ref="finance.annuity"]').click()
    await expect(page.locator('#step-payment')).toHaveValue('100')
  }
  const centre = async (page: Page, selector: string) => {
    await page.locator(selector).scrollIntoViewIfNeeded()
    const box = (await page.locator(selector).boundingBox())!
    return { x: box.x + box.width / 2, y: box.y + box.height / 2 }
  }

  test('with a mouse: the answer follows, a click still types, and going back undoes it', async ({ page }) => {
    await openAnnuity(page)
    const payment = page.locator('#step-payment')
    const answer = page.getByTestId('step-answer').getByTestId('tool-tile').first()
    const before = await answer.textContent()
    const { x, y } = await centre(page, '#step-payment')

    await page.mouse.move(x, y)
    await page.mouse.down()
    await page.mouse.move(x + 36, y, { steps: 6 })
    await expect(payment).toHaveValue('105')
    await expect(answer).not.toHaveText(before!)
    await page.mouse.move(x, y, { steps: 6 })
    await expect(payment).toHaveValue('100')
    await expect(answer).toHaveText(before!)
    await page.mouse.move(x - 36, y, { steps: 6 })
    await page.mouse.up()
    await expect(payment).toHaveValue('95')
    await expect(payment).not.toBeFocused()

    await payment.click()
    await expect(payment).toBeFocused()
    await page.keyboard.type('250')
    await page.keyboard.press('Enter')
    await expect(payment).toHaveValue('250')

    // It is kept, as a typed one is.
    await page.reload()
    await expect(payment).toHaveValue('250')
  })

  test('a table cell is dragged the same way', async ({ page }) => {
    await openNew(page)
    await withoutFile(page)
    await page.getByTestId('workflow-add').click()
    await page.getByTestId('workflow-add-calc').click()
    await page.getByTestId('workflow-add-area').filter({ hasText: 'Reserving' }).click()
    await page.locator('[data-testid="workflow-add-tool"][data-ref="reserving.chain_ladder"]').click()
    const cell = page.getByTestId('step-card').locator('td[data-column="latest"] input').first()
    await expect(cell).toHaveValue('1,700')
    await cell.scrollIntoViewIfNeeded()
    const box = (await cell.boundingBox())!
    await page.mouse.move(box.x + 10, box.y + 10)
    await page.mouse.down()
    await page.mouse.move(box.x + 34, box.y + 10, { steps: 6 })
    await page.mouse.up()
    await expect(cell).toHaveValue('1,730')
  })

  test.describe('with a finger', () => {
    test.use({ viewport: { width: 390, height: 844 }, hasTouch: true, isMobile: true })

    test('sideways changes it, up scrolls the page, and a tap types', async ({ page }) => {
      await openAnnuity(page)
      const payment = page.locator('#step-payment')
      const cdp = await page.context().newCDPSession(page)
      const touch = (type: 'touchStart' | 'touchMove' | 'touchEnd', x = 0, y = 0) =>
        cdp.send('Input.dispatchTouchEvent', { type, touchPoints: type === 'touchEnd' ? [] : [{ x, y }] })
      const { x, y } = await centre(page, '#step-payment')

      await touch('touchStart', x, y)
      for (let i = 1; i <= 6; i++) await touch('touchMove', x + i * 6, y)
      await expect(page.getByTestId('drag-readout')).toHaveText('105')
      await touch('touchEnd')
      await expect(page.getByTestId('drag-readout')).toHaveCount(0)
      await expect(payment).toHaveValue('105')
      await expect(payment).not.toBeFocused()

      const at = await page.evaluate(() => window.scrollY)
      await touch('touchStart', x, y)
      for (let i = 1; i <= 10; i++) await touch('touchMove', x + i, y - i * 12)
      await touch('touchEnd')
      await expect.poll(() => page.evaluate(() => window.scrollY)).not.toBe(at)
      await expect(payment).toHaveValue('105')

      await payment.tap()
      await expect(payment).toBeFocused()
    })
  })
})
