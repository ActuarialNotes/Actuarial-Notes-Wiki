import { test, expect, type Page } from './test'
import { signIn, PLACEHOLDER } from './fixtures/signedIn'
import { PROJECT_PROGRAMMES } from '../src/data/projects'
import { generateCase, type CaseId } from '../src/lib/pcpaData'
import { formatFigure, gradeFigure } from '../src/lib/figureGrade'

/**
 * The exam projects (docs/pcpa-project.md, "Exam P projects" and after): every
 * figures brief of Exams P, FM and MAS-I, started from the Projects page,
 * walked through a Community Project's views (Brief, Tasks, Data, Code,
 * Deliver), delivered, and graded against the attempt's own data. The figures
 * typed are the generator's; that a candidate reaches the same ones from the
 * files alone is `src/lib/examProjectSolve.test.ts`'s, and that the code runs
 * is `exam-projects-runtime.spec.ts`'s, which needs the runtimes' CDNs.
 */

const BRIEFS = PROJECT_PROGRAMMES
  .filter(p => p.id !== 'pcpa')
  .flatMap(p => p.briefs.map(brief => ({ brief, examKey: p.examKey, title: brief.title })))
type Brief = (typeof BRIEFS)[number]['brief']
const figuresOf = (brief: Brief) => brief.questions.filter(q => q.figure)

async function start(page: Page, title: string) {
  await page.goto('/project')
  await page.getByRole('button', { name: 'New project' }).first().click()
  await page.getByRole('dialog', { name: 'New project' }).getByRole('button', { name: new RegExp(title.replace(/[?]/g, '\\?')) }).click()
  const sheet = page.getByRole('dialog', { name: title })
  await expect(sheet).toContainText('No deadline')
  await expect(sheet.getByRole('radio', { name: /^Rehearsal/ })).toHaveCount(0)
  await sheet.getByRole('button', { name: 'Start project' }).click()
  await expect(page.getByTestId('project-view-nav')).toBeVisible()
}

const nav = (page: Page, name: string) => page.getByTestId('project-view-nav').getByRole('button', { name, exact: true })

/** The attempt's own figures, from the seed the browser kept. */
async function truths(page: Page, caseId: CaseId) {
  const seed = await page.evaluate(id => {
    const raw = JSON.parse(localStorage.getItem('pcpa.attempts') ?? 'null')
    const list = (Array.isArray(raw) ? raw : raw?.attempts ?? raw?.state?.attempts) as { caseId: string; seed: number }[]
    return list.find(a => a.caseId === id)!.seed
  }, caseId)
  const generated = generateCase(caseId, seed)
  return { figures: generated.figures!, issues: generated.issues, tables: generated.tables }
}

async function fill(page: Page, brief: Brief, typed: (id: string) => string, note = 'What the figures mean.') {
  await nav(page, 'Deliver').click()
  for (const [i, q] of figuresOf(brief).entries()) await page.locator(`#figure-${q.id}`).fill(typed(q.id)).then(() => expect(page.getByTestId('figure-read').nth(i)).toBeVisible())
  await page.getByLabel(/^In a few sentences, tell/).fill(note)
}

async function deliver(page: Page) {
  await page.getByTestId('project-deliver').getByRole('button', { name: 'Deliver' }).click()
  await page.getByRole('dialog', { name: 'Deliver your figures?' }).getByRole('button', { name: 'Deliver' }).click()
  await expect(page.getByRole('heading', { name: 'Results', level: 1 })).toBeVisible()
}

for (const { brief, examKey, title } of BRIEFS) {
  test(`${title}: worked through its views, delivered right, and marked 3 of 3`, async ({ page }) => {
    await signIn(page, { pro: true, examProgress: [{ exam_id: examKey, status: 'in_progress', target_date: '2027-05-01' }] })
    await start(page, title)

    // It opens on the brief, with nothing about a team anywhere in its views.
    await expect(page).toHaveURL(/\/project\/pcpa\/p-[^?]+$/)
    expect(await page.getByTestId('project-view-nav').getByRole('button').allInnerTexts()).toEqual(['Brief', 'Tasks', 'Data', 'Code', 'Deliver'])
    await expect(page.getByTestId('project-lead')).toContainText(brief.question)
    await expect(page.getByTestId('brief-email')).toContainText(brief.memo.subject)
    await expect(page.getByTestId('brief-attachment')).toHaveCount(brief.dictionary.length)
    await expect(page.getByTestId('project-row-figures')).toContainText('0 of 3 entered')
    await page.getByTestId('project-brief-chip-background').click()
    await page.getByTestId('brief-slip').first().getByRole('button', { name: 'Relevant' }).click()
    await expect(page.getByTestId('brief-tally')).toHaveText(/^1 sorted/)
    await page.getByTestId('project-brief-chip-deliverables').click()
    await expect(page.getByTestId('project-deliverable')).toHaveCount(4)

    // The tasks follow the work: the brief read, one note sorted.
    await nav(page, 'Tasks').click()
    await expect(page.locator('[data-task="brief"]')).toHaveAttribute('data-status', 'done')
    await expect(page.locator('[data-task="notes"]')).toHaveAttribute('data-status', 'in-progress')
    const first = figuresOf(brief)[0]
    await page.locator(`[data-task="${first.id}"]`).getByRole('button').click()
    const task = page.getByRole('dialog', { name: first.prompt })
    await expect(task).toContainText('Draws on')
    await expect(task).toContainText(first.concepts![0])
    await page.keyboard.press('Escape')

    // Every file, with its columns, and the way into Code.
    await nav(page, 'Data').click()
    await expect(page.getByTestId('project-file')).toHaveCount(brief.dictionary.length)
    await page.getByTestId('project-file').first().click()
    const file = page.getByRole('dialog', { name: brief.dictionary[0].file })
    for (const entry of brief.dictionary[0].entries) await expect(file.getByText(entry.column, { exact: true })).toBeVisible()
    await file.getByRole('button', { name: 'Open in Code' }).click()
    await expect(page).toHaveURL(/view=code/)
    await expect(page.getByRole('navigation', { name: 'Project files' }).getByText(brief.dictionary[0].file)).toBeVisible()

    const { figures } = await truths(page, brief.id)
    await fill(page, brief, id => formatFigure(figures[id].value, brief.questions.find(q => q.id === id)!.figure!.unit))
    await deliver(page)
    await expect(page.getByTestId('project-score')).toHaveText('3 of 3 right')
    for (const row of await page.getByTestId('project-graded').all()) await expect(row).toHaveAttribute('data-mark', 'correct')
  })

  test(`${title}: a planted problem missed is marked wrong and named`, async ({ page }) => {
    await signIn(page, { pro: true })
    await start(page, title)
    const { figures, issues } = await truths(page, brief.id)
    // On some draws a missed problem leaves a figure right within rounding (one draw in eight of
    // The Dental Fund's third): that figure is typed plainly wrong instead, and nothing is named.
    const typed = Object.fromEntries(figuresOf(brief).map(q => {
      const text = (value: number) => (q.figure!.unit === 'rate' ? `${100 * value}%` : String(value))
      const trap = figures[q.id].traps.find(t => gradeFigure(text(t.value), figures[q.id], q.figure!).trap === t.issue)
      return [q.id, trap ? { text: text(trap.value), issues: trap.issue.split('+') } : { text: text(figures[q.id].value / 2), issues: [] as string[] }]
    }))
    expect(Object.values(typed).some(t => t.issues.length > 0)).toBe(true)
    await fill(page, brief, id => typed[id].text)
    await deliver(page)
    await expect(page.getByTestId('project-score')).toHaveText(/^0 of 3 right/)
    for (const [i, q] of figuresOf(brief).entries()) {
      const row = page.getByTestId('project-graded').nth(i)
      await expect(row).toHaveAttribute('data-mark', 'incorrect')
      for (const issue of typed[q.id].issues) await expect(row).toContainText(issues.find(x => x.id === issue)!.title)
    }
  })
}

test('an attempt survives a reload, and is final once delivered', async ({ page }) => {
  await signIn(page, { pro: true })
  const { brief, title } = BRIEFS[0]
  await start(page, title)
  await nav(page, 'Deliver').click()
  const button = page.getByTestId('project-deliver').getByRole('button', { name: 'Deliver' })
  await expect(button).toBeDisabled()
  // What was typed is read back, so a missing % sign shows before it counts.
  await page.locator('#figure-ppv-model').fill('0.52')
  await expect(page.getByTestId('figure-read')).toHaveText('Reads as 52.0%')
  await page.locator('#figure-ppv-model').fill('about half')
  await expect(page.getByTestId('figure-read')).toHaveText(/^Enter a probability/)
  await fill(page, brief, () => '0.5', 'Most flagged claims are honest.')
  await expect(button).toBeEnabled()

  await page.reload()
  await expect(page).toHaveURL(/view=deliver/)
  await expect(page.locator('#figure-ppv-model')).toHaveValue('0.5')
  await expect(page.getByLabel(/^In a few sentences, tell/)).toHaveValue('Most flagged claims are honest.')
  await deliver(page)

  // The note is checked by the reader, and the ticks are kept without moving the score.
  const score = await page.getByTestId('project-score').innerText()
  await page.getByRole('checkbox').first().click()
  await page.reload()
  await expect(page.getByRole('checkbox').first()).toHaveAttribute('aria-checked', 'true')
  await expect(page.getByTestId('project-note-count')).toHaveText(`1 of ${brief.strongReport.length} ticked`)
  await expect(page.getByTestId('project-score')).toHaveText(score)

  // No way back into the form, and Projects says how it went.
  await page.goto(`${page.url().split('?')[0]}?view=deliver`)
  await expect(page.getByRole('heading', { name: 'Results', level: 1 })).toBeVisible()
  await expect(page.locator('#figure-ppv-model')).toHaveCount(0)
  await page.goto('/project')
  await expect(page.getByRole('link', { name: new RegExp(`${title}.*Delivered.*${score}`) })).toBeVisible()
})

test('an attempt started on one device is worked and delivered on another', async ({ browser }) => {
  // One account's table, answered to both browsers.
  const rows = new Map<string, Record<string, unknown>>()
  const device = async () => {
    const context = await browser.newContext()
    const page = await context.newPage()
    await signIn(page, { pro: true })
    await page.route(`${PLACEHOLDER}/rest/v1/user_project_attempts**`, async route => {
      if (route.request().method() === 'GET') return route.fulfill({ json: [...rows.values()] })
      const body = route.request().postDataJSON()
      for (const row of Array.isArray(body) ? body : [body]) rows.set(row.attempt_id, row)
      return route.fulfill({ status: 201, json: null })
    })
    return page
  }
  const { brief, title } = BRIEFS[3]
  const first = await device()
  await start(first, title)
  await fill(first, brief, () => '1', 'Begun on the train.')
  await expect.poll(() => JSON.stringify([...rows.values()]), { timeout: 20_000 }).toContain('Begun on the train.')
  const path = new URL(first.url()).pathname

  const second = await device()
  await second.goto(`${path}?view=deliver`)
  await expect(second.getByLabel(/^In a few sentences, tell/)).toHaveValue('Begun on the train.')
  const { figures } = await truths(second, brief.id)
  await fill(second, brief, id => formatFigure(figures[id].value, brief.questions.find(q => q.id === id)!.figure!.unit))
  await deliver(second)
  await expect(second.getByTestId('project-score')).toHaveText('3 of 3 right')
  await expect.poll(() => JSON.stringify([...rows.values()]), { timeout: 20_000 }).toContain('"mark":"correct"')

  // Back on the first, the delivery is there.
  await first.goto(path)
  await expect(first.getByTestId('project-score')).toHaveText('3 of 3 right', { timeout: 20_000 })
  await first.context().close()
  await second.context().close()
})

test('fits a phone, view by view', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 })
  await signIn(page, { pro: true })
  await start(page, BRIEFS[1].title)
  for (const name of ['Brief', 'Tasks', 'Data', 'Code', 'Deliver']) {
    await nav(page, name).click()
    await expect(nav(page, name)).toHaveAttribute('aria-current', 'page')
    await expect(nav(page, name)).toBeInViewport({ ratio: 1 })
    const over = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth)
    expect(over, name).toBeLessThanOrEqual(0)
  }
})

test('a brief is read without Pro, and starting it leads to Upgrade', async ({ page }) => {
  await page.goto('/project/brief/p-fraud-flag')
  await expect(page.getByTestId('project-lead')).toBeVisible()
  await expect(page.getByTestId('brief-email')).toContainText('Priya Natarajan')
  await expect(page.getByTestId('project-standing')).toHaveCount(0)
  await page.getByTestId('project-brief-chip-data').click()
  await page.getByTestId('project-file').first().click()
  await expect(page.getByRole('dialog').getByRole('button', { name: 'Open in Code' })).toHaveCount(0)
  await page.keyboard.press('Escape')
  await expect(page.getByTestId('brief-upgrade')).toHaveAttribute('href', '/upgrade?for=project')
})

test('a figure is worked in the spreadsheet, with R out of reach', async ({ page }) => {
  // No outside site answers: R can't download, and the page says what to do.
  await page.route(url => url.host.endsWith('r-wasm.org'), route => route.abort())
  await signIn(page, { pro: true })
  await start(page, 'Fund the Settlement')
  await nav(page, 'Code').click()
  await page.getByRole('button', { name: 'Source', exact: true }).click()
  await expect(page.getByText(/Could not start R/)).toContainText('Check your connection and try again.')

  await page.getByRole('navigation', { name: 'Project files' }).getByText('settlement_schedule.csv').click()
  await page.getByRole('button', { name: 'Open in spreadsheet' }).click()
  const grid = page.locator('.pcpa-sheet canvas')
  await expect(grid).toBeVisible()
  const { figures, tables } = await truths(page, 'fm-settlement')
  const basis = tables.find(x => x.file === 'valuation_basis.csv')!
  const rate = parseFloat(String(basis.rows.find(r => r[0] === 'rate')![1])) / 100
  // E2, right of the four columns: the present value of the ten rows still due.
  // The grid takes the pointer on a layer over its canvas, so the click goes by place.
  const box = (await grid.boundingBox())!
  await page.mouse.click(box.x + 46 + 4 * 74 + 30, box.y + 20 + 30)
  await page.keyboard.type(`=NPV((1+${rate})^2-1,C3:C12)`)
  await page.keyboard.press('Enter')
  // Straight after typing: the export has the cell just entered.
  await page.getByRole('button', { name: 'Export to output/' }).click()
  await page.getByRole('navigation', { name: 'Project files' }).getByText('settlement_schedule.csv').last().click()
  const pv = page.getByRole('main').getByText(new RegExp(`^${Math.floor(figures['liability-pv'].value)}\\.`))
  await expect(pv).toBeVisible()
})
