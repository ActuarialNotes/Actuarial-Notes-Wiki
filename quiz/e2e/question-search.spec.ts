import { test, expect } from './test'

// The one search (`/search`, pages/Search.tsx): a field over concepts,
// resources and questions, four tabs with counts, and under Questions a row
// per question with the quiz's Info button and one filled button that starts a
// quiz on the results.
test.describe('search', () => {
  test('opens a question\'s Info from its row and returns to the results', async ({ page }) => {
    await page.goto('/search')

    await page.getByRole('searchbox', { name: 'Search' }).fill('p-004')
    await page.getByRole('tab', { name: /^Questions/ }).click()
    await expect(page).toHaveURL(/q=p-004/)
    await expect(page).toHaveURL(/tab=questions/)

    const info = page.getByRole('button', { name: 'Question info' }).first()
    await expect(info).toBeVisible()
    await info.click()

    const dialog = page.getByRole('dialog', { name: 'Question info' })
    await expect(dialog).toBeVisible()
    await expect(dialog.getByText('p-004', { exact: true })).toBeVisible()

    // A press inside the dialog is the dialog's: the results stay where they are.
    await dialog.getByRole('heading', { level: 2 }).click()
    await expect(dialog).toBeVisible()

    await page.keyboard.press('Escape')
    await expect(dialog).toBeHidden()
    await expect(info).toBeVisible()
    await expect(page).toHaveURL(/\/search\?/)
  })

  test('opens from the header with the page it was opened on, which leads', async ({ page }) => {
    // A wide screen: the search at the head of the rail.
    await page.setViewportSize({ width: 1280, height: 800 })
    await page.goto('/tools')
    await page.getByTestId('rail-search').click()
    // From Apply it opens on the Tools tab, and Apply stays lit while the reader searches from it.
    await expect(page).toHaveURL(/\/search\?tab=tools&from=%2Ftools/)
    await expect(page.getByRole('tab', { name: /^Tools/ })).toHaveAttribute('aria-selected', 'true')
    await expect(page.getByTestId('place-rail').getByRole('link', { name: 'Apply' })).toHaveAttribute('aria-current', 'page')
    // Under All, Apply's tools come first.
    await page.getByRole('tab', { name: /^All/ }).click()
    await page.getByRole('searchbox', { name: 'Search' }).fill('chain ladder')
    await expect(page.locator('#search-results section').first()).toHaveAttribute('aria-label', 'Tools')
    // A screen's name finds the screen.
    await page.getByRole('searchbox', { name: 'Search' }).fill('settings')
    await expect(page.locator('#search-results section').first()).toHaveAttribute('aria-label', 'Go to')
    await page.getByRole('link', { name: 'Settings' }).click()
    await expect(page).toHaveURL(/\/settings$/)

    // A phone: the magnifier in the top row, and Ctrl K from a concept's page.
    await page.setViewportSize({ width: 390, height: 844 })
    await page.goto('/dashboard')
    await page.getByTestId('header-search').click()
    await expect(page).toHaveURL(/\/search\?from=%2Fdashboard/)
    // The magnifier leaves the keyboard down: the field waits to be tapped.
    await expect(page.getByRole('searchbox', { name: 'Search' })).not.toBeFocused()
    await page.goto('/wiki/concept/Bayes+Theorem')
    await page.keyboard.press('Control+k')
    // From Learn it opens on the Concepts tab.
    await expect(page).toHaveURL(/\/search\?tab=concepts&from=%2Fwiki%2Fconcept/)
    await expect(page.getByRole('tab', { name: /^Concepts/ })).toHaveAttribute('aria-selected', 'true')
  })

  test('grows out of the magnifier on a phone, and goes back into it', async ({ page }) => {
    await page.emulateMedia({ reducedMotion: 'no-preference' })
    await page.setViewportSize({ width: 390, height: 844 })
    await page.goto('/practice/quiz')
    // Once with the search's chunk already here, as it is for most presses.
    await page.getByTestId('header-search').click()
    await expect(page.getByTestId('search-overlay').getByRole('tablist')).toBeVisible()
    await page.goBack()
    await expect(page.locator('.search-over')).toHaveCount(0)
    const button = page.getByTestId('header-search')
    const from = (await button.boundingBox())!
    // Holds the move on its first frame, to measure where the field starts.
    const hold = await page.addStyleTag({ content: '.search-over, .search-over * { animation-play-state: paused !important; animation-delay: 0s !important; }' })
    await button.click()
    const overlay = page.getByTestId('search-overlay')
    await expect(overlay).toHaveAttribute('data-grow', '')
    const start = (await overlay.locator('.search-field').boundingBox())!
    for (const side of ['x', 'y', 'width', 'height'] as const) expect(Math.abs(start[side] - from[side])).toBeLessThan(1)
    // The results wait below the screen.
    expect((await overlay.getByRole('tablist').boundingBox())!.y).toBeGreaterThan(844)

    await hold.evaluate(style => (style as unknown as HTMLElement).remove())
    await expect(overlay).not.toHaveAttribute('data-grow', '')
    const end = (await overlay.locator('.search-field').boundingBox())!
    expect(end.width).toBeGreaterThan(280)
    expect((await overlay.getByRole('tablist').boundingBox())!.y).toBeLessThan(100)

    await page.goBack()
    await expect(page.locator('.search-over')).toHaveCount(0)
    await expect(button).toBeVisible()
  })

  test('a result is not where Learn opens, and a concept opens in the reader over the search', async ({ page }) => {
    await page.setViewportSize({ width: 1280, height: 800 })
    await page.goto('/search?q=p-004&tab=questions')
    const studyGuides = page.getByRole('navigation', { name: 'Places' }).getByRole('link', { name: 'Learn' })

    // A question's page, then Learn: its home, from the page and from another place.
    const row = page.getByTestId('search-question').first()
    await row.getByRole('button', { name: 'Show the whole question' }).click()
    await row.getByRole('link', { name: 'Open question' }).click()
    await expect(page).toHaveURL(/\/wiki\/question\/p-004/)
    await studyGuides.click()
    await expect(page).toHaveURL(/\/wiki$/)
    await page.getByRole('navigation', { name: 'Places' }).getByRole('link', { name: 'Practice' }).click()
    await expect(page).toHaveURL(/\/$/)
    await studyGuides.click()
    await expect(page).toHaveURL(/\/wiki$/)

    // A concept opens in the reader over the search, its row marked; Next walks the results.
    await page.goto('/search?q=probability&tab=concepts')
    const rows = page.locator('#search-results a[data-result]')
    await rows.first().click()
    await expect(page).toHaveURL(/\/search\?/)
    const reader = page.getByRole('complementary', { name: /^Concept:/ })
    await expect(reader).toBeVisible({ timeout: 30_000 })
    await expect(rows.first()).toHaveAttribute('aria-current', 'true')
    await reader.getByRole('button', { name: 'Next' }).click()
    await expect(rows.nth(1)).toHaveAttribute('aria-current', 'true')
    await expect(rows.first()).not.toHaveAttribute('aria-current', 'true')
    await page.keyboard.press('ArrowLeft')
    await expect(rows.first()).toHaveAttribute('aria-current', 'true')
    // Its link is still the study guide, for a new tab.
    await expect(rows.first()).toHaveAttribute('href', /\/wiki\//)
  })

  test('the tabs count what the query found, and All shows each kind', async ({ page }) => {
    await page.goto('/search?q=poisson')

    await expect(page.getByRole('tab', { name: /^All \d+$/ })).toHaveAttribute('aria-selected', 'true')
    await expect(page.getByRole('tab', { name: /^Concepts [1-9]\d*$/ })).toBeVisible()
    await expect(page.getByRole('tab', { name: /^Questions [1-9]\d*$/ })).toBeVisible()

    await expect(page.getByRole('region', { name: 'Concepts' })).toBeVisible()
    const questions = page.getByRole('region', { name: 'Questions' })
    await expect(questions.getByTestId('search-question')).toHaveCount(2)
    // The matched word is marked in a row.
    await expect(page.locator('mark').first()).toHaveText(/poisson/i)

    // The row for the rest opens that kind's tab.
    await questions.getByRole('button', { name: /^\d+ more$/ }).click()
    await expect(page.getByRole('tab', { name: /^Questions/ })).toHaveAttribute('aria-selected', 'true')
    await expect(page.getByRole('button', { name: /^Practice (all \d+|\d+)$/ })).toBeVisible()
  })

  test('"Practice these N" starts a quiz on the results', async ({ page }) => {
    await page.goto('/search?q=p-004&tab=questions')

    await expect(page.getByTestId('search-question')).toHaveCount(1)
    await page.getByRole('button', { name: 'Practice this question' }).click()

    await expect(page).toHaveURL(/\/quiz\?/)
    await expect(page).toHaveURL(/selection=stored/)
    await expect(page).toHaveURL(/from=search/)
  })

  test('reads past a typing slip and punctuation, ranks by the keyboard, and remembers the search', async ({ page }) => {
    await page.goto('/search')
    const field = page.getByRole('searchbox', { name: 'Search' })

    // An apostrophe the page's name doesn't have, and a slip, still find the concept.
    await field.fill("bayes' theorem")
    await expect(page.locator('main a[data-result]', { hasText: 'Bayes Theorem' }).first()).toBeVisible({ timeout: 30_000 })
    await field.fill('varience')
    await expect(page.locator('main a[data-result]', { hasText: /^Variance/ }).first()).toBeVisible()

    // Down goes into the results, Up comes back to the field.
    await field.press('ArrowDown')
    await expect(page.locator('[data-result]').first()).toBeFocused()
    await page.keyboard.press('ArrowUp')
    await expect(field).toBeFocused()

    // A search that led somewhere is offered again when the field is empty.
    await field.fill('poisson')
    await expect(page).toHaveURL(/q=poisson/)
    await field.press('Enter')
    await page.goto('/search')
    await page.getByRole('region', { name: 'Recent searches' }).getByRole('button', { name: 'poisson' }).click()
    await expect(field).toHaveValue('poisson')
    await expect(page.getByRole('tab', { name: /^Concepts \d/ })).toBeVisible()
  })

  test('an old link to the question search still lands', async ({ page }) => {
    await page.goto('/search?type=questions&q=poisson')
    await expect(page.getByRole('tab', { name: /^Questions/ })).toHaveAttribute('aria-selected', 'true')
    await expect(page.getByRole('button', { name: /^Practice (all \d+|\d+)$/ })).toBeVisible()
  })

  test("a concept's questions: picked ones, or so many drawn at random", async ({ page }) => {
    await page.goto('/search?tab=questions&concept=Bayes+Theorem')
    await expect(page.getByRole('tab', { name: /^Questions/ })).toHaveAttribute('aria-selected', 'true')
    const rows = page.getByTestId('search-question')
    await expect(rows.first()).toBeVisible({ timeout: 30_000 })

    // A count, stepped, draws that many at random.
    const bar = page.getByTestId('search-practice')
    await expect(bar.getByRole('button', { name: /^Practice (all \d+|\d+)$/ })).toBeVisible()
    await bar.getByRole('button', { name: 'One question fewer' }).click()

    // Ticking questions practises those instead.
    await rows.nth(0).getByRole('checkbox').click()
    await rows.nth(1).getByRole('checkbox').click()
    await expect(rows.nth(0).getByRole('checkbox')).toHaveAttribute('aria-checked', 'true')
    await bar.getByRole('button', { name: 'Practice 2 picked' }).click()
    await expect(page).toHaveURL(/\/quiz\?.*count=2/)
    await expect(page).toHaveURL(/selection=stored/)
  })
})
