import { expect, test, type Page } from './test'

// Exam credits (roadmap L36) on Your path: Add starts from what the reader did
// (a retired exam says what it counts for today), the credential is chosen on
// its own view with how much of each is done, and Help me choose (the route
// finder) reads where the reader starts from Your path. Opened from Settings,
// You, the Credential Path page, a VEE's page and Add an exam. Signed out, so
// the record and the exams are the browser's.

async function openPath(page: Page) {
  await page.goto('/settings')
  await page.getByTestId('settings-path').click({ timeout: 30_000 })
  return page.getByRole('dialog', { name: 'Your path' })
}

async function add(page: Page, query: string, key: string) {
  await page.getByTestId('completed-add').click()
  await page.getByTestId('path-search').fill(query)
  await page.getByTestId(`path-result-${key}`).click()
}

async function chooseCredential(page: Page, key: string) {
  await page.getByTestId('path-credential').click()
  await page.getByTestId(`credential-${key}`).click()
}

test.describe('Exam credits', () => {
  test.use({ viewport: { width: 390, height: 844 } })

  test('a retired exam is found by its code and saved as what it counts for', async ({ page }) => {
    await openPath(page)
    await chooseCredential(page, 'ACAS')
    await expect(page.getByTestId('path-credential')).toContainText('ACAS')

    // MFE says it counts for ATPA before it is picked, and ATPA isn't on ACAS.
    await page.getByTestId('completed-add').click()
    await page.getByTestId('path-search').fill('MFE')
    await expect(page.getByTestId('path-result-retired:soa-mfe')).toContainText('Counts for ATPA')
    await page.getByTestId('path-result-retired:soa-mfe').click()
    await expect(page.getByTestId('path-grants')).toContainText('Not on ACAS')
    await page.getByTestId('path-save').click()
    await expect(page.getByTestId('path-also')).toContainText('ATPA')

    // Exam S counts for MAS-I, which is on ACAS: What's left gets shorter.
    await add(page, 'Exam S', 'retired:cas-exam-s')
    await page.getByTestId('path-save').click()
    await expect(page.getByTestId('completed-list')).toContainText('Transition from Exam S (CAS)')
    await expect(page.getByTestId('path-left-MAS-I')).toHaveCount(0)
    await expect(page.getByTestId('path-count')).toHaveText(/^1 of \d+ done$/)

    // Two halves make Exam FAM.
    await add(page, 'STAM', 'retired:soa-stam')
    await expect(page.getByTestId('path-grants')).toContainText('Exam FAM needs FAM-L too')
    await page.getByTestId('path-save').click()
    await add(page, 'LTAM', 'retired:soa-ltam')
    await expect(page.getByTestId('path-grants')).toContainText('Exam FAM')
    await page.getByTestId('path-save').click()
    await expect(page.getByTestId('path-also')).toContainText('Exam FAM')

    // A requirement left opens the ways to have it, the retired exams among them.
    await page.getByTestId('path-left-MAS-II').click()
    await expect(page.getByTestId('ways-retired-cas-exam-4')).toBeVisible()
    await page.getByTestId('ways-passed').click()
    await expect(page.getByTestId('completed-list')).toContainText('Exam MAS-II')

    // Every credential counts what is done.
    await page.getByTestId('path-credential').click()
    await expect(page.getByTestId('credential-ASA')).toContainText(/[1-9]\d* of \d+ done/)

    // Settings and You say the credential and how much of it is done.
    await page.keyboard.press('Escape')
    await expect(page.getByTestId('settings-path')).toContainText('ACAS · 2 of')
    await page.goto('/you')
    await expect(page.getByTestId('you-path')).toContainText('ACAS · 2 of', { timeout: 30_000 })
  })

  test('an ACAS in Canada is shown Pathway 2, and choosing it makes ACIA the credential', async ({ page }) => {
    await openPath(page)
    await add(page, 'ACAS', 'designation:ACAS')
    await page.getByTestId('path-save').click()
    await expect(page.getByRole('dialog', { name: 'Your path' })).toContainText('Designations you hold')

    await page.getByTestId('path-credential').click()
    await page.getByTestId('credential-help').click()
    const checker = page.getByRole('dialog')
    // A designation held: the finder asks only where.
    await checker.getByTestId('region-canada').click()
    await checker.getByTestId('finder-next').click()
    await expect(checker.getByTestId('route-best-title')).toHaveText('ACIA by CIA Pathway 2')
    await expect(checker.getByTestId('route-best-left')).toHaveText('2 steps left')
    await expect(checker.getByTestId('route-second-title')).toHaveText('FCAS')
    await checker.getByTestId('save-credits').click()

    // Your path opens on the new credential, counted by the pathway chosen:
    // the designation held, then Module 2 and the workshop left.
    const path = page.getByRole('dialog', { name: 'Your path' })
    await expect(page.getByTestId('path-credential')).toContainText('ACIA')
    await expect(path.getByTestId('path-pathway')).toContainText('Pathway 2')
    await expect(page.getByTestId('path-count')).toHaveText('1 of 2 done')
    await expect(path.getByTestId('path-left-CIA-ACIA-M2')).toBeVisible()
    await expect(path.getByTestId('path-left-CIA-ACIA-M1')).toHaveCount(0)
    await expect(path.getByTestId('path-left-CIA-ACIA-CAPSTONE')).toHaveCount(0)
    await expect(path.getByTestId('path-left')).toContainText('CIA Professionalism Workshop')
  })

  test('choosing the ACIA asks for the pathway, which decides what is left', async ({ page }) => {
    const path = await openPath(page)
    await add(page, 'Exam P', 'req:P')
    await page.getByTestId('path-save').click()
    await chooseCredential(page, 'ACIA')

    // The ACIA goes straight on to its pathway.
    await expect(page.getByRole('dialog', { name: 'Your ACIA pathway' })).toBeVisible()
    await page.getByTestId('pathway-p2-acia-cas-candidate').click()

    await expect(path.getByTestId('path-pathway')).toContainText('As a CAS candidate')
    // The CAS's exams are on the path, Exam P among them, and only Module 2 of the ACIA's own.
    await expect(path.getByTestId('completed-list')).toContainText('Exam P')
    await expect(path.getByTestId('path-left-MAS-I')).toBeVisible()
    await expect(path.getByTestId('path-left-CIA-ACIA-M2')).toBeVisible()
    await expect(path.getByTestId('path-left-CIA-ACIA-M1')).toHaveCount(0)
    await expect(path.getByTestId('path-left-CIA-ACIA-CAPSTONE')).toHaveCount(0)

    // Another pathway can be chosen from the row.
    await path.getByTestId('path-pathway').click()
    await page.getByTestId('pathway-p1-acia').click()
    await expect(path.getByTestId('path-left-CIA-ACIA-CAPSTONE')).toBeVisible()
    await expect(path.getByTestId('path-left-MAS-I')).toHaveCount(0)
  })

  test('Help me choose reads what is done and asks only the field and where', async ({ page }) => {
    await openPath(page)
    await add(page, 'Exam S', 'retired:cas-exam-s')
    await page.getByTestId('path-save').click()
    await add(page, 'SRM', 'req:SRM')
    await page.getByTestId('path-save').click()

    await page.getByTestId('path-credential').click()
    await page.getByTestId('credential-help').click()
    const checker = page.getByRole('dialog')
    await checker.getByTestId('field-pc').click()
    await checker.getByTestId('finder-next').click()
    // Outside Canada no CIA pathway is suggested, and the accredited question isn't asked.
    await checker.getByTestId('region-us').click()
    await checker.getByTestId('finder-next').click()
    await expect(checker.getByTestId('route-best-title')).toHaveText('ACAS')
    await expect(checker.getByTestId('route-second-title')).toHaveText('ASA')
    await expect(checker.getByText(/CIA Pathway/)).toHaveCount(0)
    await checker.getByTestId('vee-VEE-ECON').getByRole('button').click()
    await expect(checker.getByTestId('credit-route').first()).toBeVisible()

    // Back to Where, Canada: a student of an accredited program is on Pathway 1, and ticks courses.
    await checker.getByTestId('finder-back').click()
    await checker.getByTestId('region-canada').click()
    await checker.getByTestId('finder-next').click()
    await checker.getByRole('button', { name: 'Yes', exact: true }).click()
    await checker.getByTestId('university-list').getByRole('button', { name: 'University of Toronto' }).click()
    await checker.getByTestId('course-checklist').getByRole('checkbox').first().click()
    await checker.getByTestId('finder-next').click()
    await expect(checker.getByTestId('route-best-title')).toHaveText('ACIA by CIA Pathway 1')
    await expect(checker.getByTestId('course-tally')).toContainText(/^1 of \d+ mandatory courses ticked$/)

    // An answer under the route opens its question, and the bars at the top go anywhere answered.
    await checker.getByTestId('finder-answer-region').click()
    await expect(checker.getByTestId('finder-region')).toBeVisible()
    await checker.getByTestId('finder-bar-field').click()
    await expect(checker.getByTestId('finder-field')).toBeVisible()
    await checker.getByTestId('finder-bar-result').click()
    await expect(checker.getByTestId('route-best-title')).toHaveText('ACIA by CIA Pathway 1')

    // The second option can be chosen instead.
    await checker.getByTestId('route-second-choose').click()
    await expect(page.getByRole('dialog', { name: 'Your path' })).toBeVisible()
  })

  test('every pathway can be browsed without answering', async ({ page }) => {
    await page.goto('/wiki/concept/Credential+Path')
    await page.getByTestId('open-credit-checker').click({ timeout: 30_000 })
    await page.getByTestId('credential-help').click()
    const checker = page.getByRole('dialog')
    await checker.getByTestId('browse-pathways').click()
    await checker.getByRole('button', { name: 'CIA', exact: true }).click()
    await expect(checker.getByTestId('pathway-listing').first()).toBeVisible()
  })

  test('a VEE’s page lists the ways to get its credit and adds it to Your path', async ({ page }) => {
    await page.goto('/wiki/exam/VEE-ECON+(SOA)')
    await page.getByRole('button', { name: 'Ways to get credit' }).click({ timeout: 30_000 })
    const ways = page.getByTestId('credit-ways')
    const route = ways.getByTestId('credit-route').first()
    await expect(route).toContainText('A university course, through the SOA')
    await route.getByRole('button').click()
    await expect(route).toContainText('VEE Directory')
    await ways.getByTestId('check-what-you-hold').click()
    const sheet = page.getByRole('dialog', { name: 'VEE Economics' })
    await expect(sheet.getByRole('button', { name: /AP Economics exams/ })).toBeVisible()
    await sheet.getByTestId('ways-own').click()
    await expect(page.getByRole('dialog', { name: 'Your path' }).getByRole('button', { name: 'VEE Economics, by credit' })).toBeVisible()
  })

  test('Add an exam asks about credit', async ({ page }) => {
    await page.goto('/dashboard')
    await page.getByRole('button', { name: 'Add an exam' }).first().click({ timeout: 30_000 })
    await page.getByTestId('add-exam-credit').click()
    await expect(page.getByTestId('path-search')).toBeVisible()
  })
})
