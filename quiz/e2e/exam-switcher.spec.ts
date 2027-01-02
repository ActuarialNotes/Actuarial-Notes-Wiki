import { expect, test, type Page } from './test'
import { signIn } from './fixtures/signedIn'
import { studying } from './fixtures/visitor'

// The exam switcher (docs/redesign-spec.md §6): one exam in focus, the sheet
// of the reader's exams, Add an exam, "When is your exam?" and Edit. A
// visitor's exams are the browser's; an account's are its own.

test.use({ viewport: { width: 390, height: 844 } })

/** An added exam's cover holds the screen until the reader picks. */
async function stayHere(page: Page) {
  await page.getByTestId('exam-added-cover').getByRole('button', { name: 'Stay here' }).click({ timeout: 30_000 })
}

/** A Beta exam says what Beta means before its date is asked. */
async function understandBeta(page: Page) {
  await page.getByTestId('beta-exam-screen').getByRole('button', { name: 'I understand' }).click()
}

test.beforeEach(async ({ page }) => {
  await page.clock.setFixedTime(new Date('2026-11-23T10:00:00'))
})

test('a visitor\'s Today is Add an exam, and adding one lands on Today', async ({ page }) => {
  await page.goto('/dashboard')
  await page.getByTestId('today-add-exam').click({ timeout: 30_000 })
  const add = page.getByTestId('add-exam')
  await expect(add.getByRole('heading', { name: 'Add an exam' })).toBeVisible({ timeout: 30_000 })
  // SOA first: the ready and beta exams as rows, the rest folded.
  await expect(add.getByRole('button', { name: 'SOA' })).toHaveAttribute('aria-pressed', 'true')
  await expect(add.getByRole('button', { name: /^Exam FAM/ })).toBeVisible()
  await expect(add.getByRole('link', { name: /PAF/ })).toHaveCount(0)
  // The ASA's fold; the fellowship section below has one of its own.
  await add.getByRole('button', { name: /^In development/ }).first().click()
  await expect(add.getByRole('link', { name: /PAF/ })).toBeVisible()

  await add.getByRole('button', { name: /^Exam P\b/ }).click()
  const date = page.getByTestId('exam-date')
  await expect(date.getByRole('heading', { name: 'When is your exam?' })).toBeVisible()
  // The next three sittings from the published table, then the two that need none.
  await expect(date.getByRole('radio')).toHaveCount(5)
  await expect(date.getByRole('radio').first()).toBeChecked()
  await expect(date.getByRole('radio').first()).toContainText('Jan 14–25, 2027')
  await expect(date.getByRole('radio', { name: 'Another date' })).toBeVisible()
  await expect(date.getByRole('radio', { name: 'Not sure yet' })).toBeVisible()
  await date.getByRole('button', { name: 'Add Exam P' }).click()
  await stayHere(page)

  // Today, for the exam added, on its date.
  await expect(page.getByTestId('today-exam')).toHaveAccessibleName('Switch exam, Exam P', { timeout: 30_000 })
  await expect(page.getByText('52', { exact: true })).toBeVisible()
  await expect(page.getByTestId('today-start')).toBeVisible({ timeout: 30_000 })

  // The browser keeps it.
  await page.reload()
  await expect(page.getByTestId('today-exam')).toHaveAccessibleName('Switch exam, Exam P', { timeout: 30_000 })
})

test('Exam 6 is one row that asks for the region, and offers that region\'s sittings', async ({ page }) => {
  await page.goto('/dashboard')
  await page.getByTestId('today-add-exam').click({ timeout: 30_000 })
  const add = page.getByTestId('add-exam')
  await add.getByRole('button', { name: 'CAS' }).click()
  // One Exam 6, not a row a region.
  await expect(add.getByRole('button', { name: /^Exam 6C/ })).toHaveCount(0)
  await add.getByTestId('add-exam-regional-CAS-6').click()

  const region = page.getByTestId('add-exam-region')
  await expect(region.getByRole('heading', { name: 'Which region do you sit?' })).toBeVisible()
  await expect(region.getByText('Canada')).toBeVisible()
  await expect(region.getByText('United States')).toBeVisible()
  await region.getByTestId('add-exam-region-6C').click()
  await understandBeta(page)

  const date = page.getByTestId('exam-date')
  await expect(date.getByRole('heading', { name: 'When is your exam?' })).toBeVisible()
  await expect(date.getByRole('radio').first()).toContainText('Apr 13–20, 2027')
  await date.getByRole('button', { name: 'Add Exam 6C' }).click()
  await stayHere(page)
  await expect(page.getByTestId('today-exam')).toHaveAccessibleName('Switch exam, Exam 6C', { timeout: 30_000 })

  // Back on the list, Exam 6 names the region added and still opens the choice.
  await page.getByTestId('today-exam').click()
  await page.getByRole('button', { name: /Add an exam/ }).click()
  // It opens on the society last chosen.
  await expect(page.getByRole('button', { name: 'CAS', exact: true })).toHaveAttribute('aria-pressed', 'true')
  await expect(page.getByTestId('add-exam-regional-CAS-6')).toContainText('Exam 6C · Canada')
  await page.getByTestId('add-exam-regional-CAS-6').click()
  await expect(page.getByTestId('add-exam-region')).toContainText('Choosing another replaces Exam 6C.')
})

test('a Beta exam says what Beta means over the whole screen before its date', async ({ page }) => {
  await page.goto('/dashboard')
  await page.getByTestId('today-add-exam').click({ timeout: 30_000 })
  const add = page.getByTestId('add-exam')
  const beta = page.getByTestId('beta-exam-screen')
  const fam = add.getByRole('button', { name: /^Exam FAM/ })
  await fam.click()
  await expect(beta.getByRole('heading', { name: 'This exam is in Beta' })).toBeVisible()
  await expect(beta).toContainText('Not everything is fact checked yet')
  await expect(beta.getByRole('button', { name: 'I understand' })).toBeInViewport({ ratio: 1 })
  expect(await beta.boundingBox()).toEqual({ x: 0, y: 0, width: 390, height: 844 })
  await expect(page.getByTestId('exam-date')).toHaveCount(0)

  // Back, and Escape, go to the list and not out of it.
  await beta.getByRole('button', { name: 'Back' }).click()
  await expect(beta).toHaveCount(0)
  await expect(fam).toBeFocused()
  await fam.click()
  await page.keyboard.press('Escape')
  await expect(beta).toHaveCount(0)
  await expect(add).toBeVisible()

  await fam.click()
  await understandBeta(page)
  await expect(beta).toHaveCount(0)
  await page.getByTestId('exam-date').getByRole('button', { name: 'Add Exam FAM' }).click()
  await stayHere(page)
  await expect(page.getByTestId('today-exam')).toHaveAccessibleName('Switch exam, Exam FAM', { timeout: 30_000 })

  // A Beta exam being visited, added from the sheet, says it too.
  await page.goto('/wiki/exam/Exam+SRM+(SOA)')
  await page.getByRole('button', { name: /^Switch exam/ }).first().click({ timeout: 30_000 })
  await page.getByRole('dialog', { name: 'Your exams' }).getByRole('button', { name: 'Add Exam SRM' }).click()
  await expect(beta).toBeVisible()
  await beta.getByRole('button', { name: 'Back' }).click()
  await expect(page.getByRole('dialog', { name: 'Your exams' })).toBeVisible()
})

test('a finished exam goes straight to its date', async ({ page }) => {
  await page.goto('/dashboard')
  await page.getByTestId('today-add-exam').click({ timeout: 30_000 })
  await page.getByTestId('add-exam').getByRole('button', { name: /^Exam FM\b/ }).click()
  await expect(page.getByTestId('exam-date')).toBeVisible()
  await expect(page.getByTestId('beta-exam-screen')).toHaveCount(0)
})

test('Add an exam is a popup over the page, closed by its Close button or the page behind', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 })
  await page.goto('/dashboard')
  await page.getByTestId('today-add-exam').click({ timeout: 30_000 })
  const add = page.getByTestId('add-exam')
  await expect(add.getByRole('heading', { name: 'Add an exam' })).toBeVisible({ timeout: 30_000 })
  await page.getByTestId('add-exam-close').click()
  await expect(add).toHaveCount(0)
  await expect(page).toHaveURL(/\/dashboard/)

  // From the date question too.
  await page.getByTestId('today-add-exam').click()
  await add.getByRole('button', { name: /^Exam P\b/ }).click()
  await expect(page.getByTestId('exam-date')).toBeVisible()
  await page.getByTestId('add-exam-close').click()
  await expect(page.getByTestId('exam-date')).toHaveCount(0)
  await expect(page.getByTestId('today-add-exam')).toBeVisible()
})

test('a DISC offers its test window, open now, and with Pro asks which day', async ({ page }) => {
  await signIn(page, { pro: true })
  await page.goto('/dashboard')
  await page.getByTestId('today-add-exam').click({ timeout: 30_000 })
  const add = page.getByTestId('add-exam')
  await add.getByRole('button', { name: 'CAS' }).click()
  await add.getByRole('button', { name: /^DISC-DA/ }).click()
  await understandBeta(page)
  const date = page.getByTestId('exam-date')
  // The 2026 Syllabus of Basic Education's Oct 15 – Dec 15 window, then the two that need none.
  await expect(date.getByRole('radio')).toHaveCount(3)
  await expect(date.getByRole('radio').first()).toBeChecked()
  await expect(date.getByRole('radio').first()).toContainText('Open now')
  const day = date.getByTestId('exam-day')
  // The weeks already gone are left out.
  await expect(day.getByRole('button', { name: /November 22/ })).toHaveCount(0)
  await expect(day.getByRole('button', { name: /November 23/ })).toHaveAttribute('aria-pressed', 'true')
  await day.getByRole('button', { name: /December 10/ }).click()
  await expect(day.getByRole('button', { name: /December 10/ })).toHaveAttribute('aria-pressed', 'true')
  await page.screenshot({ path: test.info().outputPath('disc-window.png'), fullPage: false })
})

test('an exam with no sitting on file offers only Another date and Not sure yet', async ({ page }) => {
  // After the DISCs' last published window (Oct 15 – Dec 15, 2026).
  await page.clock.setFixedTime(new Date('2026-12-20T10:00:00'))
  await page.goto('/dashboard')
  await page.getByTestId('today-add-exam').click({ timeout: 30_000 })
  const add = page.getByTestId('add-exam')
  await add.getByRole('button', { name: 'CAS' }).click()
  await add.getByRole('button', { name: /^DISC-DA/ }).click()
  await understandBeta(page)
  const date = page.getByTestId('exam-date')
  await expect(date.getByRole('radio')).toHaveCount(2)
  await expect(date.getByRole('radio', { name: 'Not sure yet' })).toBeChecked()
  // Another date takes a day of the reader's own, and nothing in the past.
  await date.getByRole('radio', { name: 'Another date' }).click()
  await expect(date.getByRole('button', { name: 'Add DISC-DA' })).toBeDisabled()
  await date.getByLabel('Exam date').fill('2027-04-02')
  await date.getByRole('button', { name: 'Add DISC-DA' }).click()
  await stayHere(page)
  await expect(page.getByTestId('today-exam')).toHaveAccessibleName(/DISC-DA/, { timeout: 30_000 })
  await expect(page.getByText('Fri, Apr 2')).toBeVisible()
})

test('the sheet switches the exam in focus, and Edit changes, passes and removes', async ({ page }) => {
  await signIn(page, {
    examProgress: [
      { exam_id: 'P', status: 'in_progress', target_date: '2027-01-14' },
      { exam_id: 'FM', status: 'in_progress', target_date: '2027-04-14' },
    ],
  })
  await page.goto('/dashboard')
  const control = page.getByTestId('today-exam')
  // The first time, the nearest sitting.
  await expect(control).toHaveAccessibleName('Switch exam, Exam P', { timeout: 30_000 })

  await control.click()
  const sheet = page.getByRole('dialog', { name: 'Your exams' })
  await expect(sheet.getByRole('radio')).toHaveCount(2)
  await expect(sheet.getByRole('radio', { name: /^Exam P, 52 days left/ })).toBeChecked()
  await sheet.getByRole('radio', { name: /^Exam FM, 142 days left/ }).click()
  await expect(sheet).toHaveCount(0)
  await expect(control).toHaveAccessibleName('Switch exam, Exam FM')
  await expect(page.getByText('142', { exact: true })).toBeVisible()
  expect(await page.evaluate(() => localStorage.getItem('quiz.dashboard.activeExamId'))).toBe('FM-2')

  // Edit: a new date for Exam FM.
  await control.click()
  await sheet.getByRole('button', { name: 'Edit' }).click()
  await sheet.getByRole('group', { name: 'Exam FM' }).getByRole('button', { name: 'Change date' }).click()
  const date = page.getByTestId('exam-date')
  await date.getByRole('radio', { name: 'Not sure yet' }).click()
  await date.getByRole('button', { name: 'Save date' }).click()
  await expect(sheet.getByRole('group', { name: 'Exam FM' })).toBeVisible()
  await expect(sheet.getByText('No date')).toBeVisible()

  // A passed exam leaves the switcher, and the focus moves to what is left.
  await sheet.getByRole('group', { name: 'Exam FM' }).getByRole('button', { name: 'Mark as passed' }).click()
  await expect(sheet.getByRole('group', { name: 'Exam FM', exact: true })).toHaveCount(0)

  // A pass marked by mistake is listed on Your path and can be put back.
  await sheet.getByTestId('exam-switcher-completed').click()
  const completed = page.getByRole('dialog', { name: 'Your path' })
  await completed.getByRole('button', { name: 'Exam FM, passed' }).click()
  await page.getByTestId('completed-remove').click()
  await expect(completed.getByRole('button', { name: 'Exam FM, passed' })).toHaveCount(0)
  await page.keyboard.press('Escape')
  await control.click()
  await sheet.getByRole('button', { name: 'Edit' }).click()
  await expect(sheet.getByRole('group', { name: 'Exam FM', exact: true })).toBeVisible()
  await sheet.getByRole('group', { name: 'Exam FM', exact: true }).getByRole('button', { name: 'Mark as passed' }).click()
  await expect(sheet.getByRole('group', { name: 'Exam FM', exact: true })).toHaveCount(0)
  await sheet.getByRole('button', { name: 'Done' }).click()
  await expect(sheet.getByRole('radio')).toHaveCount(1)
  await page.keyboard.press('Escape')
  await expect(control).toHaveAccessibleName('Switch exam, Exam P')

  // Removing the last one brings back Add an exam.
  await control.click()
  await sheet.getByRole('button', { name: 'Edit' }).click()
  await sheet.getByRole('button', { name: 'Remove' }).click()
  await page.keyboard.press('Escape')
  await expect(page.getByTestId('today-add-exam')).toBeVisible()
})

test('a second device opens on the exam the account last used', async ({ page }) => {
  await signIn(page, {
    metadata: { exam_in_focus: 'FM-2' },
    examProgress: [
      { exam_id: 'P', status: 'in_progress', target_date: '2027-01-14' },
      { exam_id: 'FM', status: 'in_progress', target_date: '2027-04-14' },
    ],
  })
  await page.addInitScript(() => localStorage.setItem('quiz.dashboard.activeExamId', 'P-1'))
  await page.goto('/dashboard')
  await expect(page.getByTestId('today-exam')).toHaveAccessibleName('Switch exam, Exam FM', { timeout: 30_000 })
})

test('an exam page\'s address puts the reader\'s exam in focus; any other exam is a visit', async ({ page }) => {
  await signIn(page, {
    examProgress: [
      { exam_id: 'P', status: 'in_progress', target_date: '2027-01-14' },
      { exam_id: 'FM', status: 'in_progress', target_date: '2027-04-14' },
    ],
  })
  // One of the reader's exams: its page makes it the exam in focus.
  await page.goto('/wiki/exam/Exam+FM-2+(SOA)')
  const control = page.getByTestId('exam-switcher')
  await expect(control).toHaveAccessibleName('Switch exam, Exam FM-2', { timeout: 30_000 })
  await expect.poll(() => page.evaluate(() => localStorage.getItem('quiz.dashboard.activeExamId'))).toBe('FM-2')
  await expect(page.getByRole('button', { name: 'Add exam' })).toHaveCount(0)

  // An exam the reader hasn't added: the page reads, the focus stays, and the sheet offers it.
  await page.goto('/wiki/exam/Exam+MAS-I+(CAS)')
  await expect(control).toHaveAccessibleName('Switch exam, Exam MAS-I', { timeout: 30_000 })
  await expect(page.getByTestId('exam-page')).toBeVisible()
  // A visit: no Add exam button and no syllabus bar on the page.
  await expect(page.getByRole('button', { name: 'Add exam' })).toHaveCount(0)
  await expect(page.getByTestId('exam-syllabus')).toHaveCount(0)
  expect(await page.evaluate(() => localStorage.getItem('quiz.dashboard.activeExamId'))).toBe('FM-2')
  await control.click()
  const sheet = page.getByRole('dialog', { name: 'Your exams' })
  await expect(sheet.getByRole('radio', { name: /^Exam FM/ })).toBeChecked()
  await sheet.getByRole('button', { name: 'Add Exam MAS-I' }).click()
  await expect(page.getByTestId('exam-date').getByRole('heading', { name: 'When is your exam?' })).toBeVisible()
  await page.getByTestId('exam-date').getByRole('button', { name: 'Add Exam MAS-I' }).click()
  await stayHere(page)
  // The guide it was added from is still open; Today opens on the new exam.
  await expect(page).toHaveURL(/\/wiki\/exam\/Exam\+MAS-I/)
  await page.getByRole('link', { name: 'Today', exact: true }).first().click()
  await expect(page.getByTestId('today-exam')).toHaveAccessibleName('Switch exam, Exam MAS-I', { timeout: 30_000 })
})

test('an exam added while reading another of the reader\'s exam pages is the one Today opens on', async ({ page }) => {
  await studying(page, [{ exam_id: 'P', target_date: '2027-01-14' }])
  await page.goto('/wiki/exam/Exam+P-1+(SOA)')
  const control = page.getByTestId('exam-switcher')
  await expect(control).toHaveAccessibleName('Switch exam, Exam P-1', { timeout: 30_000 })
  await control.click()
  await page.getByRole('dialog', { name: 'Your exams' }).getByRole('button', { name: 'Add an exam' }).click()
  await page.getByTestId('add-exam').getByRole('button', { name: /^Exam FM\b/ }).click()
  await page.getByTestId('exam-date').getByRole('button', { name: 'Add Exam FM' }).click()
  await stayHere(page)
  await page.goto('/dashboard')
  await expect(page.getByTestId('today-exam')).toHaveAccessibleName('Switch exam, Exam FM', { timeout: 30_000 })
  expect(await page.evaluate(() => localStorage.getItem('quiz.dashboard.activeExamId'))).toBe('FM-2')
})

test('an exam added from another exam\'s guide, staying there, switches the page to it', async ({ page }) => {
  await studying(page, [{ exam_id: 'P', target_date: '2027-01-14' }])
  await page.goto('/wiki/exam/Exam+P-1+(SOA)')
  const control = page.getByTestId('exam-switcher')
  await expect(control).toHaveAccessibleName('Switch exam, Exam P-1', { timeout: 30_000 })
  await control.click()
  await page.getByRole('dialog', { name: 'Your exams' }).getByRole('button', { name: 'Add an exam' }).click()
  await page.getByTestId('add-exam').getByRole('button', { name: /^Exam FM\b/ }).click()
  await page.getByTestId('exam-date').getByRole('button', { name: 'Add Exam FM' }).click()
  const cover = page.getByTestId('exam-added-cover')
  await expect(cover.getByRole('heading', { name: 'Exam FM is added' })).toBeVisible()
  await stayHere(page)
  await expect(cover).toHaveCount(0)
  await expect(page.getByTestId('exam-date')).toHaveCount(0)
  // The guide, the switcher and the exam in focus are all the exam just added.
  await expect(page).toHaveURL(/\/wiki\/exam\/Exam\+FM-2/)
  await expect(control).toHaveAccessibleName('Switch exam, Exam FM-2')
  await control.click()
  await expect(page.getByRole('dialog', { name: 'Your exams' }).getByRole('radio', { name: /^Exam FM/ })).toBeChecked()
  expect(await page.evaluate(() => localStorage.getItem('quiz.dashboard.activeExamId'))).toBe('FM-2')
})

test('Back on an added exam\'s cover keeps the new exam in focus', async ({ page }) => {
  await studying(page, [{ exam_id: 'P', target_date: '2027-01-14' }])
  await page.goto('/wiki')
  await page.goto('/wiki/exam/Exam+P-1+(SOA)')
  await page.getByTestId('exam-switcher').click({ timeout: 30_000 })
  await page.getByRole('dialog', { name: 'Your exams' }).getByRole('button', { name: 'Add an exam' }).click()
  await page.getByTestId('add-exam').getByRole('button', { name: /^Exam FM\b/ }).click()
  await page.getByTestId('exam-date').getByRole('button', { name: 'Add Exam FM' }).click()
  await expect(page.getByTestId('exam-added-cover').getByRole('button', { name: 'Stay here' })).toBeVisible()
  await expect(page).toHaveURL(/Exam\+FM-2/)
  await page.goBack()
  await expect(page).toHaveURL(/\/wiki$/)
  await expect(page.getByTestId('exam-added-cover')).toHaveCount(0)
  expect(await page.evaluate(() => localStorage.getItem('quiz.dashboard.activeExamId'))).toBe('FM-2')
})

// An address that names an exam must not put it back in focus while the new one's cover plays.
for (const from of ['/practice/quiz?topic=Probability', '/wiki/resources?exam=Exam+P-1']) {
  test(`an exam added on ${from} becomes the exam in focus`, async ({ page }) => {
    await page.emulateMedia({ reducedMotion: 'no-preference' })
    await studying(page, [{ exam_id: 'P', target_date: '2027-01-14' }])
    await page.goto(from)
    await page.getByRole('button', { name: /^Switch exam, Exam P/ }).click({ timeout: 30_000 })
    await page.getByRole('dialog', { name: 'Your exams' }).getByRole('button', { name: 'Add an exam' }).click()
    await page.getByTestId('add-exam').getByRole('button', { name: /^Exam FM\b/ }).click()
    await page.getByTestId('exam-date').getByRole('button', { name: 'Add Exam FM' }).click()
    await stayHere(page)
    await expect(page.getByTestId('exam-added-cover')).toHaveCount(0)
    await expect(page.getByRole('button', { name: /^Switch exam, Exam FM/ })).toBeVisible()
    await expect(page).not.toHaveURL(/topic=|exam=/)
    expect(await page.evaluate(() => localStorage.getItem('quiz.dashboard.activeExamId'))).toBe('FM-2')
  })
}

test('the Quiz screen opens on the exam in focus, and the switcher changes it', async ({ page }) => {
  await studying(page, [{ exam_id: 'P', target_date: '2027-01-14' }, { exam_id: 'FM', target_date: '2027-04-14' }])
  await page.goto('/practice/quiz')
  const control = page.getByTestId('practice-exam')
  await expect(control).toHaveAccessibleName('Switch exam, Exam P-1', { timeout: 30_000 })
  await expect(page.locator('[data-tour="start-quiz"]')).toBeVisible()

  await control.click()
  await page.getByRole('dialog', { name: 'Your exams' }).getByRole('radio', { name: /^Exam FM/ }).click()
  await expect(control).toHaveAccessibleName('Switch exam, Exam FM-2')

  // An address that names an exam still opens it; one the reader hasn't added is a visit.
  await page.goto('/?topic=Exam%205')
  await expect(control).toHaveAccessibleName('Switch exam, Exam 5', { timeout: 30_000 })
  expect(await page.evaluate(() => localStorage.getItem('quiz.dashboard.activeExamId'))).toBe('FM-2')
  // One the reader has added comes into focus.
  await page.goto('/?topic=Probability')
  await expect(control).toHaveAccessibleName('Switch exam, Exam P-1', { timeout: 30_000 })
  await expect.poll(() => page.evaluate(() => localStorage.getItem('quiz.dashboard.activeExamId'))).toBe('P-1')
})

test('the switcher moves a page whose address names an exam', async ({ page }) => {
  await studying(page, [{ exam_id: 'P', target_date: '2027-01-14' }, { exam_id: 'FM', target_date: '2027-04-14' }])
  // The Quiz screen opened on `?topic=`: the choice drops the topic and shows the exam chosen.
  await page.goto('/practice/quiz?topic=Probability')
  const practice = page.getByTestId('practice-exam')
  await expect(practice).toHaveAccessibleName('Switch exam, Exam P-1', { timeout: 30_000 })
  await practice.click()
  await page.getByRole('dialog', { name: 'Your exams' }).getByRole('radio', { name: /^Exam FM/ }).click()
  await expect(practice).toHaveAccessibleName('Switch exam, Exam FM-2')
  await expect(page).toHaveURL(/\/practice\/quiz$/)

  // An exam's study guide: the choice opens the chosen exam's guide, and Back returns.
  await page.goto('/wiki/exam/Exam+FM-2+(SOA)')
  const guide = page.getByTestId('exam-switcher')
  await expect(guide).toHaveAccessibleName('Switch exam, Exam FM-2', { timeout: 30_000 })
  await guide.click()
  await page.getByRole('dialog', { name: 'Your exams' }).getByRole('radio', { name: /^Exam P/ }).click()
  await expect(page).toHaveURL(/\/wiki\/exam\/Exam\+P-1/)
  await expect(guide).toHaveAccessibleName('Switch exam, Exam P-1')
  await page.goBack()
  await expect(page).toHaveURL(/\/wiki\/exam\/Exam\+FM-2/)
})

test('Practice with no exams is Add an exam, and an exam with no questions says so', async ({ page }) => {
  await page.goto('/')
  await page.getByTestId('practice-add-exam').click({ timeout: 30_000 })
  await expect(page.getByTestId('add-exam').getByRole('heading', { name: 'Add an exam' })).toBeVisible()

  // An exam added here opens its quiz setup, on the Quiz screen.
  await page.getByTestId('add-exam').getByRole('button', { name: /^Exam P\b/ }).click()
  await page.getByTestId('exam-date').getByRole('button', { name: 'Add Exam P' }).click()
  await stayHere(page)
  await expect(page.getByTestId('practice-exam')).toHaveAccessibleName('Switch exam, Exam P-1')
  await expect(page).toHaveURL(/\/practice\/quiz$/)
  await expect(page.locator('[data-tour="start-quiz"]')).toBeVisible()

  await page.evaluate(() => localStorage.setItem('quiz.browserExams', JSON.stringify([
    { exam_id: 'CIA-F3BNK', status: 'in_progress', target_date: null },
  ])))
  await page.reload()
  const none = page.getByTestId('quiz-no-bank')
  await expect(none).toContainText('has no practice questions yet.', { timeout: 30_000 })
  await none.getByRole('link', { name: 'Open its study guide' }).click()
  await expect(page).toHaveURL(/\/wiki\/exam\//)
})

test('with Pro, an added exam\'s cover leads to the ready date and the order, then plays the plan forming', async ({ page }) => {
  await signIn(page, { pro: true })
  await page.goto('/dashboard')
  await page.getByTestId('today-add-exam').click({ timeout: 30_000 })
  await page.getByTestId('add-exam').getByRole('button', { name: /^Exam P\b/ }).click()

  // The window's days, the first to come picked; the reader picks the one booked.
  const date = page.getByTestId('exam-date')
  const day = date.getByTestId('exam-day')
  await expect(day.getByRole('button', { name: /January 14/ })).toHaveAttribute('aria-pressed', 'true')
  await day.getByRole('button', { name: /January 20/ }).click()
  await expect(day.getByRole('button', { name: /January 20/ })).toHaveAttribute('aria-pressed', 'true')
  await date.getByRole('button', { name: 'Add Exam P' }).click()
  await page.getByTestId('exam-added-cover').getByRole('button', { name: 'Generate study plan' }).click({ timeout: 30_000 })

  const ready = page.getByTestId('ready-date')
  await expect(ready.getByRole('heading', { name: 'When do you want to be ready?' })).toBeVisible()
  await expect(ready.getByRole('radio', { name: /^2 weeks before/ })).toBeChecked()
  await expect(ready.getByRole('radio', { name: /^The day before/ })).toContainText('Jan 19')
  await ready.getByRole('radio', { name: /^1 week before/ }).click()
  await ready.getByRole('button', { name: 'Next' }).click()

  const strategy = page.getByTestId('plan-strategy')
  await expect(strategy.getByRole('radio', { name: /^Syllabus order/ })).toBeChecked()
  await strategy.getByRole('radio', { name: /^Heaviest topics first/ }).click()
  await strategy.getByRole('button', { name: 'Generate study plan' }).click()

  const forming = page.getByTestId('plan-forming')
  await expect(forming.getByRole('heading', { name: 'Your study plan' })).toBeVisible({ timeout: 30_000 })
  const skip = forming.getByRole('button', { name: 'Skip' })
  if (await skip.isVisible()) await skip.click()
  await expect(forming).toContainText('Ready by Wed, Jan 13')
  expect(await page.evaluate(() => JSON.parse(localStorage.getItem('actuarial_study_plan_config_v1_P') ?? 'null')))
    .toMatchObject({ targetReadyDate: '2027-01-13', targetStrengthLevel: 'strong_key' })
  // The plan drawn, a concept of the day picked opens over it; closing it leaves the plan.
  const concept = forming.getByTestId('plan-day').getByRole('listitem').getByRole('button').first()
  await concept.click()
  await expect(page.locator('.concept-popup-aside')).toBeVisible({ timeout: 30_000 })
  await expect(concept).toBeInViewport()
  await page.keyboard.press('Escape')
  await expect(page.locator('.concept-popup-aside')).toHaveCount(0)
  await forming.getByRole('button', { name: 'Go to Today' }).click()
  await expect(page.getByTestId('today-exam')).toHaveAccessibleName('Switch exam, Exam P', { timeout: 30_000 })
})

// A page's Exam filter follows the switcher, whether it said All exams or
// named the exam being left; the page's other filters stay.
for (const from of ['exam=all', 'exam=Exam+P-1']) {
  test(`choosing an exam moves the Resources filter off ?${from}`, async ({ page }) => {
    await studying(page, [{ exam_id: 'P' }, { exam_id: 'FM' }])
    await page.goto(`/wiki/resources?${from}&changes=dropped`)
    const filters = page.getByTestId('resource-filters')
    await expect(filters).toBeVisible({ timeout: 30_000 })
    await page.getByRole('button', { name: /^Switch exam/ }).click()
    await page.getByRole('dialog', { name: 'Your exams' }).getByRole('radio', { name: /^Exam FM/ }).click()
    await expect(filters.getByRole('button', { name: 'Exam: Exam FM-2' })).toBeVisible()
    await expect(page).toHaveURL(/\/wiki\/resources\?changes=dropped$/)
    await expect(page.getByRole('button', { name: 'Switch exam, Exam FM' })).toBeVisible()
    await expect(page.getByTestId('resource-shelf').getByRole('button').first()).toBeVisible()
    // The same page: its way back is still in the top row.
    await expect(page.getByRole('link', { name: 'Study Guides', exact: true })).toBeVisible()
  })
}

test('an added exam\'s cover holds the screen until the reader picks, then leaves Today in place', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'no-preference' })
  await page.goto('/dashboard')
  await page.getByTestId('today-add-exam').click({ timeout: 30_000 })
  const add = page.getByTestId('add-exam')
  await add.getByRole('button', { name: /^Exam P\b/ }).click()
  await page.getByRole('button', { name: 'Add Exam P' }).click()

  const cover = page.getByTestId('exam-added-cover')
  await expect(cover).toBeVisible()
  await expect(page.getByRole('dialog', { name: 'Exam P is added' })).toBeVisible()
  expect(await cover.evaluate(el => [el.clientWidth, el.clientHeight])).toEqual([390, 844])

  await expect(cover.getByRole('button', { name: 'Generate study plan Pro' })).toBeEnabled()
  // A tap on the art leaves it up; Tab stays between its buttons.
  await page.mouse.click(195, 120)
  await page.waitForTimeout(1500)
  await page.keyboard.press('Tab')
  await page.keyboard.press('Tab')
  await expect(cover.getByRole('button', { name: 'Stay here' })).toBeFocused()
  // While the art leaves, the page under it is already Today on the new exam, and stays where it is.
  await page.evaluate(() => {
    const seen: string[] = []
    Object.assign(window, { seen })
    const look = () => {
      const art = document.querySelector('.exam-added .cover-draw')
      if (!art) return
      // The bands start to go: from here what is underneath can be seen.
      if (art.getAnimations({ subtree: true }).some(a => !(a instanceof CSSAnimation))) {
        const exam = document.querySelector('[data-testid="today-exam"]')
        const box = exam?.getBoundingClientRect()
        seen.push(`${exam?.getAttribute('aria-label')} ${box?.left},${box?.top} ${document.querySelectorAll('[aria-modal="true"]').length}`)
      }
      requestAnimationFrame(look)
    }
    look()
  })
  await page.keyboard.press('Enter')
  await expect(cover).toHaveCount(0)
  const seen = await page.evaluate(() => (window as unknown as { seen: string[] }).seen)
  expect(seen.length).toBeGreaterThan(1)
  expect(new Set(seen).size).toBe(1)
  expect(seen[0]).toMatch(/^Switch exam, Exam P .* 1$/)
  await expect(page.getByTestId('today-exam')).toHaveAccessibleName('Switch exam, Exam P', { timeout: 30_000 })
})

test('without Pro, Generate study plan opens what the plan does over the cover', async ({ page }) => {
  await page.goto('/dashboard')
  await page.getByTestId('today-add-exam').click({ timeout: 30_000 })
  await page.getByTestId('add-exam').getByRole('button', { name: /^Exam P\b/ }).click()
  await page.getByRole('button', { name: 'Add Exam P' }).click()
  const cover = page.getByTestId('exam-added-cover')
  const plan = cover.getByRole('button', { name: 'Generate study plan Pro' })
  await plan.click({ timeout: 30_000 })

  const offer = page.getByRole('dialog', { name: 'Pace your Exam P study plan to your exam date.' })
  await expect(offer).toBeVisible()
  await expect(offer).toContainText('$10')
  // The plan they would get is drawn, and its ready date is saved nowhere (Today, underneath, keeps a plan of its own with none).
  await expect(offer.getByTestId('plan-grid')).toBeVisible()
  await expect(offer.getByTestId('plan-preview')).toContainText(/\d+ concepts over \d+ days/)
  await expect(offer.getByTestId('plan-preview')).toContainText('Ready by')
  expect(await page.evaluate(() => Object.entries(localStorage).filter(([k, v]) => /study_plan/.test(k) && /"targetReadyDate":"/.test(v)).map(([k]) => k))).toEqual([])
  await expect(page).toHaveURL(/\/dashboard$/)
  // Tab stays in the offer, and Escape closes it alone: the cover still holds.
  for (let i = 0; i < 12; i++) await page.keyboard.press('Tab')
  expect(await offer.evaluate(el => el.contains(document.activeElement))).toBe(true)
  await page.keyboard.press('Escape')
  await expect(offer).toHaveCount(0)
  await expect(cover).toBeVisible()
  await expect(plan).toBeFocused()

  // A visitor signs in first, and the cover and the popup under it are gone.
  await plan.click()
  await offer.getByRole('button', { name: 'Sign in to get Pro' }).click()
  await expect(page).toHaveURL(/\/auth/)
  await expect(cover).toHaveCount(0)
  await expect(page.locator('[aria-modal="true"]')).toHaveCount(0)
})

test('the study plan offer plays the plan forming, back from the ready date to today', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'no-preference' })
  await page.goto('/dashboard')
  await page.getByTestId('today-add-exam').click({ timeout: 30_000 })
  await page.getByTestId('add-exam').getByRole('button', { name: /^Exam P\b/ }).click()
  await page.getByRole('button', { name: 'Add Exam P' }).click()
  await page.getByTestId('exam-added-cover').getByRole('button', { name: 'Generate study plan Pro' }).click({ timeout: 30_000 })
  const preview = page.getByTestId('plan-preview')
  const outlined = preview.locator('.border-border')
  await expect(preview).not.toContainText('concepts over')
  expect(await outlined.count()).toBeGreaterThan(3)
  await expect(preview).toContainText(/\d+ concepts over \d+ days/, { timeout: 10_000 })
  await expect(outlined).toHaveCount(0)
})

test('signed in without Pro, the study plan offer opens checkout', async ({ page }) => {
  await signIn(page)
  let asked = 0
  await page.route('**/functions/v1/stripe-create-checkout', route => {
    asked++
    return route.fulfill({ status: 500, json: { error: 'config' } })
  })
  await page.goto('/dashboard')
  await page.getByTestId('today-add-exam').click({ timeout: 30_000 })
  await page.getByTestId('add-exam').getByRole('button', { name: /^Exam P\b/ }).click()
  await page.getByRole('button', { name: 'Add Exam P' }).click()
  await page.getByTestId('exam-added-cover').getByRole('button', { name: 'Generate study plan Pro' }).click({ timeout: 30_000 })
  const offer = page.getByTestId('study-plan-offer')
  await offer.getByRole('button', { name: 'Get Pro' }).click()
  await expect(offer.getByRole('alert')).toContainText('Checkout didn’t open.')
  expect(asked).toBe(1)
})

// Counts the notes the app starts from the moment the exam is added: the theme's, or none.
for (const sound of ['on', 'off'] as const) {
  test(`an added exam's theme plays with the sound ${sound}`, async ({ page }) => {
    await page.addInitScript(on => {
      localStorage.setItem('actuarial-notes-sounds', String(on))
      const counted = window as unknown as { notes: number }
      counted.notes = 0
      const start = OscillatorNode.prototype.start
      OscillatorNode.prototype.start = function (when) {
        counted.notes++
        start.call(this, when)
      }
      // The theme starts just ahead of its cover: count from the press that adds the exam.
      document.addEventListener('click', e => {
        if ((e.target as HTMLElement).closest('button')?.textContent === 'Add Exam P') counted.notes = 0
      }, true)
    }, sound === 'on')
    await page.goto('/dashboard')
    await page.getByTestId('today-add-exam').click({ timeout: 30_000 })
    await page.getByTestId('add-exam').getByRole('button', { name: /^Exam P\b/ }).click()
    await page.getByRole('button', { name: 'Add Exam P' }).click()
    await expect(page.getByTestId('exam-added-cover')).toBeVisible()
    const notes = () => page.evaluate(() => (window as unknown as { notes: number }).notes)
    if (sound === 'on') await expect.poll(notes).toBeGreaterThanOrEqual(10)
    else expect(await notes()).toBe(0)
    await stayHere(page)
  })
}

test('a reader who asked for less motion gets the same choice, and Escape stays', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' })
  await page.goto('/dashboard')
  await page.getByTestId('today-add-exam').click({ timeout: 30_000 })
  await page.getByTestId('add-exam').getByRole('button', { name: /^Exam P\b/ }).click()
  await page.getByRole('button', { name: 'Add Exam P' }).click()
  await expect(page.getByTestId('exam-added-cover').getByRole('button', { name: 'Stay here' })).toBeVisible()
  await page.keyboard.press('Escape')
  await expect(page.getByTestId('exam-added-cover')).toHaveCount(0)
  await expect(page.getByTestId('today-exam')).toHaveAccessibleName('Switch exam, Exam P', { timeout: 30_000 })
})

test('the browser\'s Back leaves the cover, and the page it goes to stays', async ({ page }) => {
  await page.goto('/wiki')
  await page.goto('/')
  await page.getByTestId('practice-add-exam').click({ timeout: 30_000 })
  await page.getByTestId('add-exam').getByRole('button', { name: /^Exam P\b/ }).click()
  await page.getByRole('button', { name: 'Add Exam P' }).click()
  await expect(page.getByTestId('exam-added-cover')).toBeVisible()
  await page.evaluate(() => { history.pushState({}, '', '/wiki'); history.back() })
  await expect(page.getByTestId('exam-added-cover')).toHaveCount(0)
})

test('the Capstone has one name, and each practice area is a group of its own', async ({ page }) => {
  await studying(page, [{ exam_id: 'CIA-ACIA-CAPSTONE' }])
  await page.goto('/dashboard')
  await expect(page.getByTestId('today-exam')).toHaveAccessibleName('Switch exam, ACIA Capstone Exam', { timeout: 30_000 })
  await page.getByTestId('today-exam').click()
  await page.getByRole('dialog', { name: 'Your exams' }).getByRole('button', { name: 'Add an exam' }).click()
  const add = page.getByTestId('add-exam')
  await add.getByRole('button', { name: 'CIA', exact: true }).click()
  await expect(add.getByText('ACIA Capstone Exam')).toHaveCount(1)
  await expect(add.getByRole('region', { name: 'Property and Casualty' }).getByRole('button', { name: /^Exam F\dPC/ })).toHaveCount(3)
})
