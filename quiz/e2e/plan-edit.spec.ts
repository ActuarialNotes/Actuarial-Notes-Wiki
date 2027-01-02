import { expect, test } from './test'
import { PLACEHOLDER, signIn } from './fixtures/signedIn'

// Changing a paid plan from Today (docs/study-plan-generation.md, "Changing the
// plan"): Edit plan opens Your plan, Study vacation keeps days free, Refresh
// builds the plan again, and a vacation day says so in the session card.

test.use({ viewport: { width: 390, height: 844 } })

/** 2026-11-07 is a Saturday. */
async function setUp(page: import('@playwright/test').Page, config: Record<string, unknown> = {}) {
  await page.clock.setFixedTime(new Date('2026-11-07T10:00:00'))
  await signIn(page, { pro: true, examProgress: [{ exam_id: 'P', status: 'in_progress', target_date: '2027-01-14' }] })
  await page.addInitScript(extra => {
    localStorage.setItem('actuarial_study_plan_config_v1_P', JSON.stringify({
      targetReadyDate: '2026-12-15', targetStrengthLevel: 'strong_all', planStartDate: '2026-10-20', ...extra,
    }))
  }, config)
  await page.route(`${PLACEHOLDER}/rest/v1/question_responses*`, route =>
    route.fulfill({ status: 200, contentType: 'application/json', body: '[]' }))
}

test('Edit plan opens Your plan, and a weekday off every week shows on the week row', async ({ page }) => {
  await setUp(page)
  await page.goto('/dashboard')
  const edit = page.getByTestId('today-edit-plan')
  await expect(edit).toBeVisible({ timeout: 30_000 })
  await edit.click()

  const sheet = page.getByRole('dialog', { name: 'Your plan' })
  await expect(sheet.getByTestId('plan-ready-date')).toContainText('Dec 15')
  await expect(sheet.getByTestId('plan-order')).toContainText('Syllabus order')
  await expect(sheet.getByTestId('plan-vacation')).toContainText('None')
  // Two weeks with no day off: the sheet says so.
  await expect(sheet.getByTestId('plan-rest-nudge')).toBeVisible()
  await page.screenshot({ path: 'test-results/plan-sheet.png' })

  // Order opens Add an exam's own step, Back returns to the sheet, and Save
  // plays the rebuilt plan forming.
  await sheet.getByTestId('plan-order').click()
  const order = page.getByTestId('plan-strategy')
  await expect(order).toBeVisible()
  await order.getByRole('button', { name: 'Back' }).click()
  await page.getByRole('dialog', { name: 'Your plan' }).getByTestId('plan-order').click()
  await order.getByRole('radio', { name: /Heaviest topics first/ }).click()
  await order.getByRole('button', { name: 'Save' }).click()
  await page.getByRole('button', { name: 'Regenerate study plan' }).click()
  const formed = page.getByRole('dialog', { name: 'Your study plan' })
  await formed.getByRole('button', { name: 'Skip' }).click()
  await formed.getByRole('button', { name: 'Done' }).click()
  await edit.click()
  await expect(sheet.getByTestId('plan-order')).toContainText('Heaviest topics first')

  await sheet.getByTestId('plan-vacation').click()
  const vacation = page.getByRole('dialog', { name: 'Study vacation' })
  await vacation.getByTestId('vacation-weekday-0').click()
  await expect(vacation.getByTestId('vacation-weekday-0')).toHaveAttribute('aria-pressed', 'true')
  // Dec 21 to 27, with the Sundays either side: a break long enough to say so.
  await vacation.getByRole('button', { name: 'Next month' }).click()
  for (const day of ['2026-12-21', '2026-12-22', '2026-12-23', '2026-12-24', '2026-12-25', '2026-12-26']) {
    await vacation.locator(`[data-day="${day}"]`).click()
  }
  await expect(vacation.getByRole('button', { name: /^Remove Dec 21 to Dec 26$/ })).toBeVisible()
  await expect(vacation.getByTestId('vacation-long-break')).toContainText('8 days off in a row')
  await vacation.getByTestId('rest-advice').locator('summary').click()
  await expect(vacation.getByText('Gaps make recall last')).toBeVisible()
  await page.screenshot({ path: 'test-results/vacation-sheet.png' })
  await vacation.getByTestId('vacation-done').click()
  await expect(page.getByTestId('plan-change-row')).toContainText('Sundays, and 6 days')
  await page.getByRole('button', { name: 'Regenerate study plan' }).click()
  await formed.getByRole('button', { name: 'Skip' }).click()
  await formed.getByRole('button', { name: 'Done' }).click()

  await edit.click()
  const back = page.getByRole('dialog', { name: 'Your plan' })
  await expect(back.getByTestId('plan-vacation')).toContainText('Sundays, and 6 days')
  await expect(back.getByTestId('plan-rest-nudge')).toHaveCount(0)
  await back.getByTestId('plan-refresh').click()
  // Refresh plays the rebuilt plan forming, which Skip lands at once.
  const forming = page.getByRole('dialog', { name: 'Your study plan' })
  await expect(forming.getByTestId('plan-forming')).toBeVisible()
  await forming.getByRole('button', { name: 'Skip' }).click()
  await forming.getByRole('button', { name: 'Done' }).click()
  await expect(forming).toHaveCount(0)

  // Sunday the 8th is a dashed ring now, and picking it says the day is off.
  const sunday = page.getByTestId('today-week').locator('[data-day="2026-11-08"]')
  await expect(sunday).toHaveAttribute('data-vacation', '')
  await sunday.click()
  await expect(page.getByRole('region', { name: 'Sun, Nov 8' })).toContainText('You have this day off.')

  const saved = await page.evaluate(() => JSON.parse(localStorage.getItem('actuarial_study_plan_config_v1_P') ?? '{}'))
  expect(saved.restWeekdays).toEqual([0])
  expect(saved.vacationDays).toHaveLength(6)
})

test('a study vacation day says so, and Study anyway opens the session', async ({ page }) => {
  await setUp(page, { vacationDays: ['2026-11-07'] })
  await page.goto('/dashboard')
  const card = page.getByTestId('today-vacation')
  await expect(card).toBeVisible({ timeout: 30_000 })
  await expect(card).toContainText('Today is a day off in your plan.')
  await page.screenshot({ path: 'test-results/today-vacation.png' })
  await card.getByTestId('today-study-anyway').click()
  await expect(page.getByTestId('today-vacation')).toHaveCount(0)
  await expect(page.getByRole('region', { name: "Today's session" })).toBeVisible()
})

test('Recommended path shows its first concepts, and the plan is built on it', async ({ page }) => {
  await setUp(page)
  await page.goto('/dashboard')
  await page.getByTestId('today-edit-plan').click({ timeout: 30_000 })
  await page.getByRole('dialog', { name: 'Your plan' }).getByTestId('plan-order').click()
  const order = page.getByTestId('plan-strategy')
  await order.getByRole('radio', { name: /^Recommended path/ }).click()
  const stops = order.getByRole('list', { name: 'First concepts in your plan' }).getByRole('listitem')
  await expect(stops).toHaveCount(6)
  const first = (await stops.first().innerText()).split('\n').pop()!.trim()
  await page.waitForTimeout(1200)
  await page.screenshot({ path: 'test-results/plan-path.png' })
  await order.getByRole('button', { name: 'Save' }).click()
  await page.getByRole('button', { name: 'Regenerate study plan' }).click()

  const formed = page.getByRole('dialog', { name: 'Your study plan' })
  await formed.getByRole('button', { name: 'Skip' }).click()
  await formed.getByRole('button', { name: 'Done' }).click()
  await page.getByTestId('today-edit-plan').click()
  await expect(page.getByRole('dialog', { name: 'Your plan' }).getByTestId('plan-order')).toContainText('Recommended path')
  // The plan kept as today's opens on the concept the picture put first.
  const plan = await page.evaluate(() =>
    Object.entries(localStorage).map(([, v]) => { try { return JSON.parse(v) } catch { return null } })
      .find(v => v?.todaysConcepts && v.examId === 'P'))
  expect(plan.config.targetStrengthLevel).toBe('strong_path')
  expect(plan.todaysConcepts[0]).toBe(first)
})

test('Your plan opens the plan calendar: a day lists its concepts, and a concept opens in the reader', async ({ page }) => {
  await setUp(page, { restWeekdays: [0] })
  await page.goto('/dashboard')
  await page.getByTestId('today-edit-plan').click({ timeout: 30_000 })
  await page.getByRole('dialog', { name: 'Your plan' }).getByTestId('plan-calendar').click()

  // Drawn already: nothing to skip, and today is the day picked.
  const calendar = page.getByRole('dialog', { name: 'Your study plan' })
  const day = calendar.getByTestId('plan-day')
  await expect(calendar.getByRole('button', { name: 'Skip' })).toHaveCount(0)
  await expect(day.getByRole('heading')).toHaveText('Today')
  await expect(calendar.getByRole('button', { name: 'Previous day' })).toBeDisabled()
  await page.screenshot({ path: 'test-results/plan-calendar.png' })

  await calendar.getByRole('button', { name: 'Next day' }).click()
  await expect(day).toContainText('You have this day off.')
  await calendar.locator('[data-plan-day="2026-11-12"]').click()
  await expect(day.getByRole('heading')).toHaveText('Thu, Nov 12')
  await page.keyboard.press('ArrowUp')
  await expect(day.getByRole('heading')).toHaveText('Wed, Nov 11')

  const concept = day.getByRole('listitem').getByRole('button').first()
  await concept.click()
  const reader = page.locator('.concept-popup-aside')
  await expect(reader).toBeVisible({ timeout: 30_000 })
  await expect(concept).toHaveAttribute('aria-current', 'true')
  await expect(concept).toBeInViewport()
  await page.waitForTimeout(900)
  await page.screenshot({ path: 'test-results/plan-calendar-reading.png' })

  // Escape closes the reader and leaves the calendar on its day.
  await page.keyboard.press('Escape')
  await expect(reader).toHaveCount(0)
  await expect(day.getByRole('heading')).toHaveText('Wed, Nov 11')

  await calendar.getByTestId('popup-back').click()
  await expect(page.getByRole('dialog', { name: 'Your plan' })).toBeVisible()
  await expect(calendar).toHaveCount(0)
})

// Every change to what a paid plan is built from is asked about before it is
// saved (hooks/useChangePlan.ts).

const ASK = 'Regenerate your study plan?'
const savedConfig = (page: import('@playwright/test').Page) =>
  page.evaluate(() => JSON.parse(localStorage.getItem('actuarial_study_plan_config_v1_P') ?? '{}'))
/** The exam dates written to the account, as they are written. */
function dateWrites(page: import('@playwright/test').Page) {
  const dates: unknown[] = []
  page.on('request', r => {
    if (r.method() !== 'POST' || !r.url().includes('/exam_progress')) return
    const body = r.postDataJSON()
    for (const row of Array.isArray(body) ? body : [body]) if ('target_date' in row) dates.push(row.target_date)
  })
  return dates
}

test('Undo change saves nothing and goes back to Your plan; saving the same answer asks nothing', async ({ page }) => {
  await setUp(page)
  const dates = dateWrites(page)
  await page.goto('/dashboard')
  await page.getByTestId('today-edit-plan').click({ timeout: 30_000 })
  const sheet = page.getByRole('dialog', { name: 'Your plan' })
  const ask = page.getByRole('dialog', { name: ASK })

  await sheet.getByTestId('plan-order').click()
  await page.getByTestId('plan-strategy').getByRole('button', { name: 'Save' }).click()
  await expect(sheet).toBeVisible()
  await expect(ask).toHaveCount(0)

  await sheet.getByTestId('plan-order').click()
  await page.getByTestId('plan-strategy').getByRole('radio', { name: /Heaviest topics first/ }).click()
  await page.getByTestId('plan-strategy').getByRole('button', { name: 'Save' }).click()
  await expect(ask.getByTestId('plan-change-row')).toHaveText(/Order.*Syllabus order.*Heaviest topics first/)
  await ask.getByRole('button', { name: 'Undo change' }).click()
  await expect(ask).toHaveCount(0)
  await expect(sheet.getByTestId('plan-order')).toContainText('Syllabus order')

  // No exam date: the ready date goes with it, and both are listed. Escape is undo.
  await sheet.getByTestId('plan-exam-date').click()
  await page.getByTestId('exam-date').getByRole('radio', { name: 'Not sure yet' }).click()
  await page.getByTestId('exam-date').getByRole('button', { name: 'Save date' }).click()
  await expect(ask.getByTestId('plan-change-row')).toHaveCount(2)
  await page.waitForTimeout(600)
  await page.screenshot({ path: 'test-results/plan-change.png' })
  await page.keyboard.press('Escape')
  await expect(sheet.getByTestId('plan-exam-date')).toContainText('Jan 14')
  await expect(sheet.getByTestId('plan-ready-date')).toContainText('Dec 15')

  const config = await savedConfig(page)
  expect(config.targetStrengthLevel).toBe('strong_all')
  expect(config.planStartDate).toBe('2026-10-20')
  expect(dates).toEqual([])
})

test('the exam switcher asks before a new date, and plays the new plan', async ({ page }) => {
  await setUp(page)
  const dates = dateWrites(page)
  await page.goto('/dashboard')
  await expect(page.getByTestId('today-edit-plan')).toBeVisible({ timeout: 30_000 })
  await page.getByTestId('today-exam').click()
  const exams = page.getByRole('dialog', { name: 'Your exams' })
  await exams.getByRole('button', { name: 'Edit' }).click()
  const change = async () => {
    await exams.getByRole('button', { name: 'Change date' }).click()
    await page.getByTestId('exam-date').getByRole('radio', { name: 'Not sure yet' }).click()
    await page.getByTestId('exam-date').getByRole('button', { name: 'Save date' }).click()
  }
  await change()
  await page.getByRole('button', { name: 'Undo change' }).click()
  await expect(exams).toBeVisible()
  await expect(exams.getByText('No date')).toHaveCount(0)
  expect(dates).toEqual([])

  await change()
  await page.getByRole('button', { name: 'Regenerate study plan' }).click()
  const formed = page.getByRole('dialog', { name: 'Your study plan' })
  await formed.getByRole('button', { name: 'Skip' }).click()
  await page.screenshot({ path: 'test-results/plan-change-formed.png' })
  await formed.getByRole('button', { name: 'Done' }).click()
  await expect(exams).toHaveCount(0)
  expect(dates).toEqual([null])
  expect((await savedConfig(page)).targetReadyDate).toBeNull()
})

test('Settings asks before a new date, and undoing puts the field back', async ({ page }) => {
  await setUp(page)
  const dates = dateWrites(page)
  await page.goto('/settings')
  await page.getByRole('button', { name: /^Exam P/ }).click({ timeout: 30_000 })
  const field = page.getByLabel('Exam date')
  await field.fill('2027-01-20')
  await page.getByRole('button', { name: 'Save date' }).click()
  await expect(page.getByRole('dialog', { name: ASK })).toBeVisible()
  // Escape answers the question, and leaves the sheet under it open.
  await page.keyboard.press('Escape')
  await expect(field).toHaveValue('2027-01-14')
  expect(dates).toEqual([])

  await field.fill('2027-01-20')
  await page.getByRole('button', { name: 'Save date' }).click()
  await page.getByRole('button', { name: 'Regenerate study plan' }).click()
  await expect(page.getByTestId('plan-forming')).toBeVisible()
  expect(dates).toEqual(['2027-01-20'])
})

test('a reader without Pro has no plan to regenerate: the date is saved at once', async ({ page }) => {
  await page.clock.setFixedTime(new Date('2026-11-07T10:00:00'))
  await signIn(page, { examProgress: [{ exam_id: 'P', status: 'in_progress', target_date: '2027-01-14' }] })
  const dates = dateWrites(page)
  await page.goto('/settings')
  await page.getByRole('button', { name: /^Exam P/ }).click({ timeout: 30_000 })
  await page.getByLabel('Exam date').fill('2027-01-20')
  await page.getByRole('button', { name: 'Save date' }).click()
  await expect(page.getByLabel('Exam date')).toHaveCount(0)
  await expect(page.getByRole('dialog', { name: ASK })).toHaveCount(0)
  expect(dates).toEqual(['2027-01-20'])
})

test('the study guide’s sitting menu asks before it moves the exam date', async ({ page }) => {
  await setUp(page)
  const dates = dateWrites(page)
  await page.goto('/wiki/exam/Exam+P-1+(SOA)')
  await page.getByRole('button', { name: /^Dates and fees/ }).first().click({ timeout: 30_000 })
  const menu = page.getByRole('button', { name: /^Exam version: / })
  const before = await menu.getAttribute('aria-label')
  const pickLast = async () => {
    await menu.click()
    await page.getByRole('listbox', { name: 'Sitting' }).getByRole('option').last().click()
  }
  await pickLast()
  await page.getByRole('dialog', { name: ASK }).waitFor()
  await page.keyboard.press('Escape')
  await expect(page.getByRole('dialog', { name: ASK })).toHaveCount(0)
  await expect(menu).toHaveAttribute('aria-label', before!)
  expect(dates).toEqual([])

  await pickLast()
  await page.getByRole('button', { name: 'Regenerate study plan' }).click()
  const formed = page.getByRole('dialog', { name: 'Your study plan' })
  await formed.getByRole('button', { name: 'Skip' }).click()
  await formed.getByRole('button', { name: 'Done' }).click()
  await expect(menu).not.toHaveAttribute('aria-label', before!)
  expect(dates).toHaveLength(1)
})
