import { test, expect, type Page } from './test'
import { signIn } from './fixtures/signedIn'

// Open in Spreadsheet (docs/question-spreadsheet.md): a CAS question opens a
// spreadsheet holding its own tables, docked beside it; a selected cell drops
// into the answer with Insert; the exam-day rules refuse or flag a function the
// Pearson VUE spreadsheet doesn't have; and the sheet pops out into a window.
// ALTAM and ASTAM open Excel, as the SOA sits them at Prometric. The
// spreadsheet is Pro's: a reader without Pro keeps the buttons, and each opens
// a Pro popup over the question.

async function openQuestion(page: Page, ids: string) {
  await signIn(page, { pro: true })
  await page.goto(`/quiz?ids=${ids}`)
  const startQuiz = page.getByRole('button', { name: 'Start Quiz' })
  // The spreadsheet is a row in the question screen's More menu.
  const more = page.getByRole('button', { name: 'More', exact: true })
  await expect(startQuiz.or(more).first()).toBeVisible()
  if (await startQuiz.isVisible()) await startQuiz.click()
  await more.click()
  await page.getByRole('dialog').getByRole('button', { name: 'Open in spreadsheet' }).click()
  const grid = page.locator('.question-sheet-grid canvas').first()
  await expect(grid).toBeVisible()
  // The grid selects A1 when it is ready. (A phone's footer doesn't repeat the
  // cell the formula bar names; it says how to edit it.)
  await expect(page.getByRole('dialog', { name: 'Spreadsheet for this question' }).locator('footer')).toContainText(/A1|Tap again to edit/)
  return grid
}

/** Select a cell by walking from A1 with the arrow keys. */
async function goTo(page: Page, grid: ReturnType<Page['locator']>, right: number, down: number) {
  const box = (await grid.boundingBox())!
  await page.mouse.click(box.x + 30, box.y + 30)
  for (let i = 0; i < right; i++) await page.keyboard.press('ArrowRight')
  for (let i = 0; i < down; i++) await page.keyboard.press('ArrowDown')
}

test.describe('question spreadsheet', () => {
  test('lays out the question’s tables and inserts a cell into the answer', async ({ page }) => {
    const grid = await openQuestion(page, 'cas5-2013f-q21')
    const footer = page.getByRole('dialog', { name: 'Spreadsheet for this question' }).locator('footer')
    await expect(footer).toContainText('Cumulative Closed Claim Counts')

    // E3 is AY 2009's closed count at 48 months.
    await goTo(page, grid, 4, 2)
    await expect(footer).toContainText('E3 · 500')

    const answer = page.getByPlaceholder('Enter your answer…').first()
    await answer.fill('AY 2009 at 48 months: ')
    await page.getByRole('button', { name: /^Insert cell E3/ }).click()
    await expect(answer).toHaveValue('AY 2009 at 48 months: 500')
  })

  test('reads a heading’s math out as symbols', async ({ page }) => {
    const grid = await openQuestion(page, 'altam-016')
    const pane = page.getByRole('dialog', { name: 'Spreadsheet for this question' })
    await expect(pane.locator('.fortune-name-box')).toHaveText('A1')
    await goTo(page, grid, 5, 1)
    await expect(pane.locator('footer')).toContainText('F2 · ₁₀pₓ⁰⁰')
  })

  test('keeps the quiz’s keys out of the grid', async ({ page }) => {
    const grid = await openQuestion(page, 'cas5-2013f-q21')
    await goTo(page, grid, 6, 0)
    await page.keyboard.type('=SUM(B3:E3)', { delay: 30 })
    await page.keyboard.press('Enter')
    // Enter moved down a row; it didn't confirm the answer.
    await expect(page.getByRole('button', { name: 'Check' })).toBeVisible()
    await page.keyboard.press('ArrowUp')
    await expect(page.getByRole('dialog', { name: 'Spreadsheet for this question' }).locator('footer')).toContainText('G1 · 1600')
  })

  test('refuses an off-list function under Enforce and flags it under Warn', async ({ page }) => {
    const grid = await openQuestion(page, 'cas5-2013f-q21')
    const sheet = page.getByRole('dialog', { name: 'Spreadsheet for this question' })

    await sheet.getByRole('button', { name: /Warn/ }).click()
    await sheet.getByRole('menuitemradio', { name: /Enforce/ }).click()
    await goTo(page, grid, 6, 0)
    await page.keyboard.type('=LET(x,2,x*3)', { delay: 30 })
    await page.keyboard.press('Enter')
    await expect(sheet.locator('footer')).toContainText('LET isn’t in the Pearson VUE spreadsheet')

    await sheet.getByRole('button', { name: /Enforce/ }).click()
    await sheet.getByRole('menuitemradio', { name: /Warn/ }).click()
    await goTo(page, grid, 6, 0)
    await page.keyboard.type('=FORECAST.LINEAR(5,B3:E3,B3:E3)', { delay: 30 })
    await page.keyboard.press('Enter')
    await expect(sheet.locator('footer')).toContainText('G1 uses FORECAST.LINEAR, which Pearson VUE doesn’t have', { timeout: 10_000 })
  })

  test('copies a formula across the highlighted cells, and one undo takes it back', async ({ page }) => {
    const grid = await openQuestion(page, 'cas5-2013f-q21')
    const sheet = page.getByRole('dialog', { name: 'Spreadsheet for this question' })
    const footer = sheet.locator('footer')
    // B21 is below the tables: B3 × 2, then highlight B21:D21.
    await goTo(page, grid, 1, 20)
    await page.keyboard.type('=B3*2', { delay: 30 })
    await page.keyboard.press('Enter')
    await page.keyboard.press('ArrowUp')
    await expect(footer).toContainText('B21 ·')
    await expect(sheet.getByRole('button', { name: /^Copy formula/ })).toHaveCount(0)
    await page.keyboard.press('Shift+ArrowRight')
    await page.keyboard.press('Shift+ArrowRight')
    const copy = sheet.getByRole('button', { name: 'Copy formula across' })
    await copy.click()
    await expect(copy).toHaveCount(0)
    await expect(footer).toContainText('Count 3')
    // One undo empties both cells, and the copy is offered again.
    await page.keyboard.press('Control+z')
    await expect(footer).toContainText('Count 1')
    await copy.click()
    await expect(footer).toContainText('Count 3')

    // Each copy reads its own column, and follows it when it changes.
    await goTo(page, grid, 3, 20)
    const bar = sheet.locator('.fortune-fx-input')
    await expect(bar).toHaveText('=D3*2')
    await goTo(page, grid, 3, 2)
    await page.keyboard.type('7', { delay: 30 })
    await page.keyboard.press('Enter')
    await goTo(page, grid, 3, 20)
    await expect(footer).toContainText('D21 · 14')
  })

  test('opens docked, pops out into a window and docks again', async ({ page }) => {
    await openQuestion(page, 'cas5-2013f-q21')
    const sheet = page.getByRole('dialog', { name: 'Spreadsheet for this question' })
    await expect(page.locator('html')).toHaveAttribute('data-question-sheet', 'docked')

    await sheet.getByRole('button', { name: 'More for this spreadsheet' }).click()
    await sheet.getByRole('menuitem', { name: 'Pop out' }).click()
    await expect(page.locator('html')).toHaveAttribute('data-question-sheet', 'popped')
    await expect(sheet.getByRole('separator', { name: 'Resize the window' })).toBeVisible()

    await sheet.getByRole('button', { name: 'More for this spreadsheet' }).click()
    await sheet.getByRole('menuitem', { name: 'Dock beside the question' }).click()
    await expect(page.locator('html')).toHaveAttribute('data-question-sheet', 'docked')

    // Full screen covers the page, and Esc brings it back.
    await sheet.getByRole('button', { name: 'Full screen' }).click()
    await expect(page.locator('html')).toHaveAttribute('data-question-sheet', 'full')
    await sheet.getByRole('button', { name: 'Exit full screen' }).click()
    await expect(page.locator('html')).toHaveAttribute('data-question-sheet', 'docked')
    await sheet.getByRole('button', { name: 'Close spreadsheet' }).click()
    await expect(sheet).toHaveCount(0)
  })

  test('without Pro, the buttons stay and open the Pro popup over the question', async ({ page }) => {
    await signIn(page, { pro: false })
    await page.goto('/quiz?ids=cas5-2013f-q21')
    const startQuiz = page.getByRole('button', { name: 'Start Quiz' })
    const more = page.getByRole('button', { name: 'More', exact: true })
    await expect(startQuiz.or(more).first()).toBeVisible()
    if (await startQuiz.isVisible()) await startQuiz.click()

    // A part's Use spreadsheet opens the popup, and the question stays put.
    const part = page.getByTestId('part-spreadsheet-pro').first()
    await expect(part).toBeVisible()
    await part.click()
    const popup = page.getByRole('dialog', { name: 'The spreadsheet comes with Pro' })
    await expect(popup).toBeVisible()
    await expect(page).toHaveURL(/\/quiz\?/)
    await expect(page.locator('.question-sheet-grid')).toHaveCount(0)
    await popup.getByRole('button', { name: 'Not now' }).click()
    await expect(popup).toHaveCount(0)

    // More's row does the same, and the popup's button is the way to Upgrade.
    await more.click()
    const row = page.getByTestId('more-spreadsheet-pro')
    await expect(row).toContainText('Pro')
    await row.click()
    await expect(popup).toBeVisible()
    await expect(page).toHaveURL(/\/quiz\?/)
    await popup.getByRole('link', { name: 'Upgrade to Pro' }).click()
    await expect(page).toHaveURL(/\/upgrade\?for=spreadsheet$/)
  })

  test('opens Excel for an SOA exam sat with it', async ({ page }) => {
    await openQuestion(page, 'altam-001')
    const sheet = page.getByRole('dialog', { name: 'Spreadsheet for this question' })
    // Excel has no published function list, so the rules are Off and Enforce.
    await sheet.getByRole('button', { name: /Excel/ }).click()
    const menu = sheet.getByRole('menu')
    await expect(menu.getByRole('menuitemradio')).toHaveCount(2)
    await expect(menu.getByRole('menuitemradio', { name: /Warn/ })).toHaveCount(0)
    await expect(menu).toContainText('What the exam’s Excel allows')
  })

  test('offers no spreadsheet for an exam sat without one', async ({ page }) => {
    await signIn(page, { pro: true })
    await page.goto('/quiz?ids=p-004')
    const startQuiz = page.getByRole('button', { name: 'Start Quiz' })
    const more = page.getByRole('button', { name: 'More', exact: true })
    await expect(startQuiz.or(more).first()).toBeVisible()
    if (await startQuiz.isVisible()) await startQuiz.click()
    await more.click()
    const menu = page.getByRole('dialog')
    await expect(menu.getByRole('button', { name: 'Flag question' })).toBeVisible()
    await expect(menu.getByRole('button', { name: 'Open in spreadsheet' })).toHaveCount(0)
  })
})

test.describe('question spreadsheet on a phone', () => {
  test.use({ viewport: { width: 390, height: 844 }, hasTouch: true, isMobile: true })

  /** A one-finger drag, as the browser's touch events. */
  async function swipe(page: Page, from: { x: number; y: number }, to: { x: number; y: number }) {
    const cdp = await page.context().newCDPSession(page)
    const steps = 12
    await cdp.send('Input.dispatchTouchEvent', { type: 'touchStart', touchPoints: [from] })
    for (let i = 1; i <= steps; i++) {
      const x = from.x + ((to.x - from.x) * i) / steps
      const y = from.y + ((to.y - from.y) * i) / steps
      await cdp.send('Input.dispatchTouchEvent', { type: 'touchMove', touchPoints: [{ x, y }] })
    }
    await cdp.send('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [] })
  }

  test('a drag scrolls the grid and leaves the question where it was', async ({ page }) => {
    const grid = await openQuestion(page, 'cas5-2013f-q21')
    const box = (await grid.boundingBox())!
    const pageScroll = await page.evaluate(() => window.scrollY)
    const scrollTop = () => page.locator('.question-sheet-grid .luckysheet-scrollbar-y').evaluate(el => el.scrollTop)
    const scrollLeft = () => page.locator('.question-sheet-grid .luckysheet-scrollbar-x').evaluate(el => el.scrollLeft)

    const mid = { x: box.x + box.width / 2, y: box.y + box.height / 2 }
    await swipe(page, { x: mid.x, y: mid.y + 80 }, { x: mid.x + 4, y: mid.y - 80 })
    await expect.poll(scrollTop).toBeGreaterThan(100)
    // A mostly vertical drag stays vertical.
    expect(await scrollLeft()).toBe(0)
    expect(await page.evaluate(() => window.scrollY)).toBe(pageScroll)

    await swipe(page, { x: mid.x + 100, y: mid.y }, { x: mid.x - 100, y: mid.y })
    await expect.poll(scrollLeft).toBeGreaterThan(100)
    expect(await page.evaluate(() => window.scrollY)).toBe(pageScroll)

    // A tap still selects the cell under it: the formula bar's name box names it.
    const nameBox = page.getByRole('dialog', { name: 'Spreadsheet for this question' }).locator('.fortune-name-box')
    const before = await nameBox.textContent()
    await page.touchscreen.tap(mid.x, mid.y)
    await expect(nameBox).not.toHaveText(before ?? '')
  })

  test('the keypad enters numbers and formulas, and a second tap edits a cell', async ({ page }) => {
    const grid = await openQuestion(page, 'cas5-2013f-q21')
    const sheet = page.getByRole('dialog', { name: 'Spreadsheet for this question' })
    await sheet.getByRole('button', { name: 'Keypad' }).click()
    const keypad = sheet.getByRole('group', { name: 'Keypad' })
    await expect(keypad).toBeVisible()
    const entry = keypad.getByRole('textbox')
    // No zoom on focus: the field is past 16px.
    expect(parseFloat(await entry.evaluate(el => getComputedStyle(el).fontSize))).toBeGreaterThanOrEqual(16)

    const key = (name: string) => keypad.getByRole('button', { name, exact: true })
    const press = async (...names: string[]) => { for (const n of names) await key(n).click() }
    const box = (await grid.boundingBox())!
    const p = { x: box.x + 130, y: box.y + 62 }

    await page.touchscreen.tap(p.x, p.y)
    const label = await entry.getAttribute('aria-label')
    const x = label!.replace('Contents of ', '')
    expect(x).toMatch(/^[A-Z]+\d+$/)

    // A number, entered with ↵, which moves down.
    await press('4', '2', 'Enter and move down')
    await expect(entry).not.toHaveAttribute('aria-label', label!)

    // A formula, its argument typed by tapping the cell above.
    await press('Equals')
    await page.touchscreen.tap(p.x, p.y)
    await expect(entry).toHaveValue(`=${x}`)
    // The cell it names is outlined on the grid in the reference's colour.
    const boxes = sheet.getByTestId('formula-ref-boxes').locator('div')
    await expect(boxes).toHaveCount(1)
    const outline = (await boxes.first().boundingBox())!
    expect(p.x).toBeGreaterThan(outline.x)
    expect(p.x).toBeLessThan(outline.x + outline.width)
    expect(p.y).toBeGreaterThan(outline.y)
    expect(p.y).toBeLessThan(outline.y + outline.height)
    await press('Plus', '1', 'Enter and move down')

    // Change the number: the formula follows it.
    await page.touchscreen.tap(p.x, p.y)
    await expect(entry).toHaveValue('42')
    await press('1', '0', 'Enter and move down')
    // The formula's cell shows its formula, not its value.
    await expect(entry).toHaveValue(`=${x}+1`)

    // Swiping along the function row scrolls it and types nothing (a tap
    // on a function would start a new formula here).
    const row = (await keypad.getByRole('button', { name: 'SUM', exact: true }).boundingBox())!
    await swipe(page, { x: row.x + 200, y: row.y + row.height / 2 }, { x: row.x + 20, y: row.y + row.height / 2 })
    await expect(entry).toHaveValue(`=${x}+1`)
    await keypad.getByRole('button', { name: 'Hide keypad' }).click()
    await expect(page.getByRole('button', { name: /^Insert cell / }).first()).toHaveAttribute('aria-label', /, 11, into/)

    // Tap a cell, then tap it again: the keypad opens on what is in it. (The
    // grid has moved with the keypad gone; the cell is where it was in it.)
    const shifted = (await grid.boundingBox())!
    const q = { x: p.x, y: p.y + shifted.y - box.y }
    await page.touchscreen.tap(q.x, q.y)
    await expect(page.getByRole('button', { name: /^Insert cell / }).first()).toHaveAttribute('aria-label', `Insert cell ${x}, 10, into your answer`)
    await page.touchscreen.tap(q.x, q.y)
    await expect(keypad).toBeVisible()
    await expect(entry).toHaveValue('10')
  })

  test('a phone sheet: no toolbar, the question’s rows, a handle for a range and its sum, formats on the keypad', async ({ page }) => {
    await openQuestion(page, 'cas5-2019f-q13')
    const sheet = page.getByRole('dialog', { name: 'Spreadsheet for this question' })
    // The desktop toolbar is hidden; the rules say what they are.
    await expect(sheet.locator('.fortune-toolbar')).toBeHidden()
    await expect(sheet.getByRole('button', { name: /Exam rules: Warn/ })).toBeVisible()
    // The question's rows and a few spare, then a way to add more.
    await expect(sheet.locator('.fortune-add-row-button').first()).toBeVisible()

    // Full screen keeps the question in reach, folded to a line.
    await sheet.getByRole('button', { name: 'Full screen' }).click()
    const strip = sheet.getByRole('button', { name: /^Question · 1.75 pts/ })
    await expect(strip).toHaveAttribute('aria-expanded', 'false')
    await strip.click()
    await expect(sheet.getByText('Calculate the indicated increased limit factor')).toBeVisible()
    await strip.click()

    // Select B2 (Claims, 145), then drag the handle down two rows: the footer adds them up.
    const area = (await sheet.locator('.fortune-cell-area').boundingBox())!
    await page.touchscreen.tap(area.x + 130, area.y + 50)
    const handle = sheet.getByTestId('selection-handle')
    await expect(handle).toBeVisible()
    const h = (await handle.boundingBox())!
    await page.mouse.move(h.x + h.width / 2, h.y + h.height / 2)
    await page.mouse.down()
    await page.mouse.move(h.x + h.width / 2 - 12, h.y + h.height / 2 + 45, { steps: 6 })
    await page.mouse.up()
    const footer = sheet.locator('footer')
    await expect(footer).toContainText('Sum 1,570')
    await expect(footer).toContainText('Count 3')

    // The keypad's 0.00 puts two decimals on all three.
    await sheet.getByRole('button', { name: 'Keypad' }).click()
    const keypad = sheet.getByRole('group', { name: 'Keypad' })
    await keypad.getByRole('button', { name: 'Two decimals' }).click()
    await expect(keypad.getByRole('button', { name: 'Two decimals' })).toHaveAttribute('aria-pressed', 'true')
    await keypad.getByRole('button', { name: 'Undo' }).click()
    await expect(keypad.getByRole('button', { name: 'Two decimals' })).toHaveAttribute('aria-pressed', 'false')
  })

  test('dragging the handle over empty cells offers to copy the formula down', async ({ page }) => {
    await openQuestion(page, 'cas5-2019f-q13')
    const sheet = page.getByRole('dialog', { name: 'Spreadsheet for this question' })
    await sheet.getByRole('button', { name: 'Full screen' }).click()
    const area = (await sheet.locator('.fortune-cell-area').boundingBox())!
    const nameBox = sheet.locator('.fortune-name-box')
    // B5, the first empty cell under the claims: =B2+1.
    await page.touchscreen.tap(area.x + 130, area.y + 110)
    await expect(nameBox).toHaveText('B5')
    await sheet.getByRole('button', { name: 'Keypad' }).click()
    const keypad = sheet.getByRole('group', { name: 'Keypad' })
    const key = (name: string) => keypad.getByRole('button', { name, exact: true }).click()
    await key('Equals')
    const cells = (await sheet.locator('.fortune-cell-area').boundingBox())!
    await page.touchscreen.tap(cells.x + 130, cells.y + 50)
    await expect(keypad.getByRole('textbox')).toHaveValue('=B2')
    await key('Plus')
    await key('1')
    // Formats travel with the formula.
    await keypad.getByRole('button', { name: 'Two decimals' }).click()
    await keypad.getByRole('button', { name: 'Hide keypad' }).click()

    const h = (await sheet.getByTestId('selection-handle').boundingBox())!
    const at = { x: h.x + h.width / 2, y: h.y + h.height / 2 }
    const copy = sheet.getByRole('button', { name: 'Copy formula down' })
    await page.mouse.move(at.x, at.y)
    await page.mouse.down()
    await page.mouse.move(at.x - 12, at.y + 30, { steps: 6 })
    // It waits for the highlight to be finished.
    await expect(copy).toBeHidden()
    await page.mouse.up()
    await expect(copy).toBeVisible()
    if (process.env.SHOTS) await page.screenshot({ path: `${process.env.SHOTS}/before.png` })
    await copy.tap()
    await expect(copy).toHaveCount(0)
    await expect(sheet.locator('footer')).toContainText('Sum 1,573')
    await expect(sheet.locator('footer')).toContainText('Count 3')
    if (process.env.SHOTS) await page.screenshot({ path: `${process.env.SHOTS}/after.png` })
    // B7 reads its own row, shown in the first cell's format; one undo empties it.
    const inserted = page.getByRole('button', { name: /^Insert cell / }).first()
    await page.touchscreen.tap(area.x + 130, area.y + 150)
    await expect(inserted).toHaveAttribute('aria-label', /B7, 876\.00,/)
    await sheet.getByRole('button', { name: 'Undo' }).click()
    await page.touchscreen.tap(area.x + 130, area.y + 130)
    await expect(nameBox).toHaveText('B6')
    await expect(sheet.locator('.fortune-fx-input')).toHaveText('')
  })
})
