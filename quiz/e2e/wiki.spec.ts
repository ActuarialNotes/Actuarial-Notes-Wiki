import { test, expect } from './test'
import { studying } from './fixtures/visitor'

// Loads the wiki from the build-time bundled markdown (virtual:wiki-content),
// no network required, then drills into an exam study-guide page.
test.describe('wiki', () => {
  test('Study Guides leads with the exam in focus and opens its page', async ({ page }) => {
    await studying(page)
    await page.goto('/wiki')

    await expect(page.getByRole('heading', { name: 'Study Guides' })).toBeVisible()

    // The exam list is the switcher's now: one row for the exam in focus, the
    // way to the reader's others, then the credentials.
    const mine = page.getByTestId('study-guides-exam')
    await expect(mine.locator('a[href^="/wiki/exam/"]')).toHaveCount(1)
    await expect(page.getByTestId('credential-ASA')).toBeVisible()
    await mine.getByTestId('study-guides-your-exams').click()
    await expect(page.getByRole('dialog', { name: 'Your exams' }).getByRole('radio', { name: /^Exam P/ })).toBeChecked()
    await page.keyboard.press('Escape')

    await mine.locator('a[href^="/wiki/exam/"]').click()
    await expect(page).toHaveURL(/\/wiki\/exam\//)
    // The exam page: its title, and its learning objectives as cards.
    await expect(page.getByTestId('exam-page').getByRole('heading', { level: 1 })).toBeVisible()
    await expect(page.locator('[data-objective]').first()).toBeVisible()
  })

  test('Study Guides lists only the credentials that take the reader\'s exams', async ({ page }) => {
    await studying(page, [{ exam_id: 'PA' }])
    await page.goto('/wiki')
    await expect(page.getByTestId('credential-ASA')).toBeVisible()
    await expect(page.getByTestId('credential-FSA')).toBeVisible()
    await expect(page.getByTestId('credential-ACAS')).toHaveCount(0)
    await page.getByTestId('credentials-show-all').click()
    await expect(page.getByTestId('credential-FCIA')).toBeVisible()
  })

  test('with no exams, Study Guides offers Add an exam and keeps the credentials', async ({ page }) => {
    await page.goto('/wiki')
    await expect(page.getByTestId('study-guides-exam').locator('a[href^="/wiki/exam/"]')).toHaveCount(0)
    await expect(page.getByTestId('credential-FCAS')).toBeVisible()
    await page.getByTestId('study-guides-add-exam').click()
    await expect(page.getByTestId('add-exam').getByRole('heading', { name: 'Add an exam' })).toBeVisible()
    // An in-development requirement opens its study guide; reading it needs no adding.
    await page.getByTestId('add-exam').getByRole('button', { name: /^In development/ }).first().click()
    await page.getByTestId('add-exam').getByRole('link', { name: /PAF/ }).click()
    await expect(page).toHaveURL(/\/wiki\/exam\//)
    await expect(page.getByTestId('exam-page')).toBeVisible()
  })

  test('All exams opens any exam\'s study guide without adding it', async ({ page }) => {
    // The exam switcher's Browse all exams leads here.
    await page.goto('/wiki?exams=all')
    await expect(page.getByRole('heading', { name: 'All exams' })).toBeVisible()
    await page.getByTestId('all-exams').getByRole('link', { name: /^Exam FM\b/ }).click()
    await expect(page).toHaveURL(/\/wiki\/exam\//)
    await expect(page.getByTestId('exam-page')).toBeVisible()
  })

  // Leaving a page and coming back returns to where it was left — by Back, or
  // by the exam page's back arrow — while a new page opens at its top.
  // lib/routeScrollMemory.ts; the router records the place as the page is left.
  test('keeps Study Guides where it was left', async ({ page }) => {
    await studying(page)
    await page.setViewportSize({ width: 1280, height: 420 })
    await page.goto('/wiki')
    const scrollY = () => page.evaluate(() => Math.round(window.scrollY))

    const exam = page.locator('a[data-tour="exam-p"]')
    await expect(exam).toBeVisible()
    await page.evaluate(() => window.scrollTo(0, 40))
    const listY = await scrollY()
    expect(listY).toBeGreaterThan(0)

    await exam.click()
    await expect(page).toHaveURL(/\/wiki\/exam\//)
    await expect.poll(scrollY).toBe(0)

    await page.goBack()
    await expect(page).toHaveURL(/\/wiki$/)
    await expect.poll(scrollY).toBe(listY)
    // The router holds a restore for a few frames while the page settles
    // (scrollToSettled in PaperRouter); leave it to finish before moving on,
    // or the next click races it.
    await page.waitForTimeout(500)
    expect(await scrollY()).toBe(listY)

    await exam.click()
    await expect(page).toHaveURL(/\/wiki\/exam\//)
    await page.getByRole('link', { name: 'Back to Study Guides' }).click()
    await expect(page).toHaveURL(/\/wiki$/)
    await expect.poll(scrollY).toBe(listY)
  })

  // Every way back leads to the page the reader came from, and names it; a
  // reader who came in from outside the app is led up to the page's parent
  // instead (lib/navTrail.ts, hooks/useBack.ts).
  test('leads back to the page the reader came from', async ({ page }) => {
    // Straight onto an exam page: nothing of the app's behind it, so up.
    await page.goto('/wiki/exam/Exam+P-1+(SOA)')
    await page.locator('a[title="Study Guides"]').click()
    await expect(page).toHaveURL(/\/wiki$/)
  })

  test('walks back the way the reader came, into the quiz builder as it was left', async ({ page }) => {
    // From the Quiz tab's builder, through Study Guides to the exam: the arrow
    // names Study Guides and returns there, and the browser's Back walks on
    // the same way, into the builder.
    await studying(page)
    await page.goto('/practice/quiz')
    await expect(page.getByTestId('rail-exam')).toHaveAccessibleName('Switch exam, Exam P')
    const learn = page.getByRole('navigation', { name: 'Places' }).getByRole('link', { name: 'Learn' })
    // Learn opens on the exam in focus's study guide; from there it leads up to Study Guides.
    await learn.click()
    await expect(page).toHaveURL(/\/wiki\/exam\//)
    // The page is laid down once its chunk has come, and Learn leads up only from there.
    await expect(page.getByRole('heading', { name: 'Exam P-1', level: 1 })).toBeVisible()
    await learn.click()
    await expect(page).toHaveURL(/\/wiki$/)
    await page.locator('a[data-tour="exam-p"]').click()
    const back = page.getByRole('link', { name: 'Back to Study Guides' })
    await back.click()
    await expect(page).toHaveURL(/\/wiki$/)
    await page.goBack()
    await expect(page).toHaveURL(/\/wiki\/exam\//)
    await page.goBack()
    await expect(page).toHaveURL(url => url.pathname === '/practice/quiz')
    await expect(page.getByTestId('rail-exam')).toBeVisible()
    await expect(page.locator('[data-tour="start-quiz"]')).toBeVisible()
  })

  // Resources is a row of Study Guides: the shelf, filtered by exam, publisher
  // and year, with the choice kept in the URL. It is part of Learn.
  test('opens Resources from Study Guides and filters the shelf by exam', async ({ page }) => {
    await page.setViewportSize({ width: 1280, height: 900 })
    await page.goto('/wiki')

    const learn = page.getByRole('navigation', { name: 'Places' }).getByRole('link', { name: 'Learn' })
    await expect(learn).toHaveAttribute('aria-current', 'page')
    await page.getByTestId('study-guides-link-resources').click()

    await expect(page).toHaveURL(/\/wiki\/resources$/)
    await expect(page.getByRole('heading', { name: 'Resources' })).toBeVisible()
    await expect(learn).toHaveAttribute('aria-current', 'page')
    // A visitor with no exams sees every exam's readings, each row naming its exams.
    const rows = page.getByTestId('resource-shelf').getByRole('button')
    await expect.poll(() => rows.count()).toBeGreaterThan(10)
    const filters = page.getByTestId('resource-filters')
    await expect(filters.getByRole('button', { name: 'Exam', exact: true })).toBeVisible()

    // An address that names an exam shows its readings; the Exam filter names it.
    await page.goto('/wiki/resources?exam=Exam+7')
    const exam = filters.getByRole('button', { name: 'Exam: Exam 7' })
    await expect(exam).toBeVisible()
    await expect.poll(() => rows.count()).toBeGreaterThan(0)
    const some = await rows.count()
    // Unticking it shows every exam.
    await exam.click()
    await page.getByRole('button', { name: /^Exam 7/, pressed: true }).click()
    await expect(page).toHaveURL(/\/wiki\/resources\?exam=all$/)
    await expect.poll(() => rows.count()).toBeGreaterThan(some)
    await expect(rows.filter({ hasText: 'Exam 7' }).first()).toBeVisible()
  })

  test('Resources opens on the exam in focus', async ({ page }) => {
    await studying(page)
    await page.goto('/wiki/resources')
    const filters = page.getByTestId('resource-filters')
    await expect(filters.getByRole('button', { name: 'Exam: Exam P-1' })).toBeVisible()
    await expect(filters.getByRole('button', { name: /^Sitting/ })).toBeVisible()
    const rows = page.getByTestId('resource-shelf').getByRole('button')
    await expect.poll(() => rows.count()).toBeGreaterThan(0)
    // One exam's shelf: a row doesn't repeat the exam's name.
    await expect(rows.filter({ hasText: 'Exam P-1' })).toHaveCount(0)
  })

  // The row the reader is showing is marked, and the mark follows Next.
  test('Resources marks the row the reader is on', async ({ page }) => {
    await page.goto('/wiki/resources?exam=all')
    const shelf = page.getByTestId('resource-shelf')
    const rows = shelf.getByRole('button')
    await rows.first().click()
    const marked = shelf.locator('[aria-current="true"]')
    await expect(marked).toHaveCount(1)
    const first = await marked.getAttribute('data-resource')
    expect(first).toBe(await rows.first().getAttribute('data-resource'))
    await page.getByRole('button', { name: 'Next', exact: true }).click()
    await expect(marked).toHaveCount(1)
    await expect(marked).not.toHaveAttribute('data-resource', first!)
    expect(await marked.getAttribute('data-resource')).toBe(await rows.nth(1).getAttribute('data-resource'))
  })

  // The back arrow leads to Learn's home, Study Guides.
  test('Resources goes back to Study Guides', async ({ page }) => {
    await page.goto('/wiki/resources')
    await page.getByTestId('resources-back').click()
    await expect(page).toHaveURL(/\/wiki$/)
  })

  // Learn reopens Resources from Today, which leaves Today behind it: the arrow
  // still leads to Study Guides, and the page opens on Study Guides' cover.
  test('Resources goes back to Study Guides after a visit to Today', async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 })
    await studying(page)
    await page.goto('/wiki/resources')
    await expect(page.getByTestId('place-cover').getByRole('heading', { name: 'Resources', level: 1 })).toBeVisible()
    const places = page.getByTestId('place-bar')
    await places.getByRole('link', { name: 'Today' }).click()
    await expect(page).toHaveURL(/\/dashboard$/)
    await places.getByRole('link', { name: 'Learn' }).click()
    await expect(page).toHaveURL(/\/wiki\/resources$/)
    await page.getByTestId('resources-back').click()
    await expect(page).toHaveURL(/\/wiki$/)
    await expect(page.getByRole('heading', { name: 'Study Guides', level: 1 })).toBeVisible()
  })

  // The header's search filters the shelf in place rather than opening the
  // one search over it (stores/pageSearch.ts).
  test('the header search filters the Resources shelf in place', async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 })
    await page.goto('/wiki/resources?exam=all')
    const rows = page.getByTestId('resource-shelf').getByRole('button')
    await expect.poll(() => rows.count()).toBeGreaterThan(1)
    await page.getByTestId('header-search').click()
    await expect(page.getByTestId('search-overlay')).toHaveCount(0)
    const field = page.getByRole('searchbox', { name: 'Search these resources' })
    await expect(field).toBeFocused()
    await field.fill('Friedland')
    await expect(page).toHaveURL(/[?&]q=Friedland/)
    await expect.poll(() => rows.count()).toBeGreaterThan(0)
    await expect(rows.first()).toContainText('Friedland')
    await field.press('Escape')
    await expect(field).toHaveCount(0)
    await expect(page).not.toHaveURL(/[?&]q=/)
  })

  // An address naming an exam's regions together shows both on the Exam filter.
  test('shows the regions of Exam 6 an address names', async ({ page }) => {
    await page.goto('/wiki/resources?exam=Exam+6C&exam=Exam+6U')
    await expect(page.getByTestId('resource-filters').getByRole('button', { name: 'Exam (2)' })).toBeVisible()
  })
})

// The study guide's sticky header carries an info button beside the version
// menu: it opens the selected sitting's dates (registration, window, results)
// and the publisher's page they were taken from.
test.describe('exam sitting info', () => {
  test('opens from the study guide header and closes on Escape', async ({ page }) => {
    await page.goto('/wiki/exam/Exam+5+(CAS)')

    const info = page.getByRole('button', { name: /^Dates and fees/ })
    await expect(info).toBeVisible()
    await info.click()

    const dialog = page.getByRole('dialog')
    await expect(dialog).toBeVisible()
    await expect(dialog.getByRole('heading', { level: 2 })).toBeVisible()
    await expect(dialog.locator('a[href^="https://www.casact.org/"]').first()).toBeVisible()

    await page.keyboard.press('Escape')
    await expect(dialog).toBeHidden()
    await expect(info).toBeFocused()
  })
})

// docs/resource-page-v2.md, phase 1: a resource page leads with what the
// document is, and a long table of contents folds into one row per chapter.
test.describe('resource page', () => {
  test('folds a textbook\'s contents into chapters that open one at a time', async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 })
    await page.goto('/wiki/resource/' + encodeURIComponent('A First Course in Probability (Ross - 2019)'))

    await expect(page.getByRole('heading', { level: 2, name: 'A First Course in Probability' })).toBeVisible()
    await expect(page.getByText('10th, 2019')).toBeVisible()

    const contents = page.getByRole('region', { name: /Contents/ })
    await expect(contents.getByText('10 chapters')).toBeVisible()
    await expect(contents.getByText(/^Also included: Preface/)).toBeVisible()
    // Folded: the section rows are out of sight until their chapter is opened.
    const row = contents.getByText('5.6.5 The Pareto Distribution')
    await expect(row).toBeHidden()
    await contents.getByText('5 Continuous Random Variables').click()
    await expect(row).toBeVisible()
  })

  // The way to get the document is the page's foot, where a concept has Practice.
  test('ends in the document\'s one action: Get a copy for a book, Read PDF for a study note', async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 })
    await page.goto('/wiki/resource/' + encodeURIComponent('A First Course in Probability (Ross - 2019)'))
    const copy = page.getByRole('button', { name: /Get a copy of/ })
    await expect(copy).toBeInViewport()
    await copy.click()
    await expect(page.getByRole('dialog', { name: 'Get a copy' })).toBeVisible()

    await page.goto('/wiki/resource/' + encodeURIComponent('ALM Strategies for General Insurers (SOA - 2025)'))
    await expect(page.getByLabel(/^Read .* \(PDF\)$/)).toBeInViewport()
  })

  test('leaves a short outline open', async ({ page }) => {
    await page.goto('/wiki/resource/' + encodeURIComponent('ALM Strategies for General Insurers (SOA - 2025)'))
    const contents = page.getByRole('region', { name: /Contents/ })
    await expect(contents).toBeVisible()
    await expect(contents.locator('details')).toHaveCount(0)
  })
})

// Learn (docs/redesign-spec.md §7): the exam page's objectives and pills, the
// concept page a pill opens, and the foot a concept ends in.
test.describe('learn', () => {
  const EXAM = '/wiki/exam/Exam+P-1+(SOA)'

  test('the row about the exam is above the objectives and unfolds there', async ({ page }) => {
    await page.goto('/wiki/exam/' + encodeURIComponent('Exam ACIA-CAPSTONE (CIA)').replace(/%20/g, '+'))
    const row = page.getByTestId('exam-about').getByRole('button', { name: 'About the exam' })
    await expect(row).toBeVisible({ timeout: 30_000 })
    await expect(page.getByRole('button', { name: 'About the exam' })).toHaveCount(1)
    const objective = page.locator('[data-objective]').first()
    expect((await row.boundingBox())!.y).toBeLessThan((await objective.boundingBox())!.y)
    await row.click()
    await expect(page.getByTestId('exam-about').getByText('open-book, six-hour exam')).toBeVisible()
  })

  test('an objective unfolds the syllabus sentences with their concepts as pills', async ({ page }) => {
    await page.goto(EXAM)
    const exam = page.getByTestId('exam-page')
    // The title is text, not a menu.
    await expect(exam.getByRole('heading', { level: 1, name: 'Exam P-1' })).toBeVisible()
    await expect(exam.getByRole('heading', { level: 1 }).getByRole('button')).toHaveCount(0)
    await expect(exam).toContainText('Probability')
    await expect(exam).toContainText('30 questions · 3 hours')
    // Not one of the reader's exams: no syllabus bar, and every square is New.
    await expect(page.getByTestId('exam-syllabus')).toHaveCount(0)
    await expect(exam.getByRole('link', { name: /Official syllabus/ })).toBeVisible()

    const general = page.locator('[data-objective="General Probability"]')
    await expect(general).toContainText('23–30% of the exam')
    await expect(general.getByRole('img', { name: /^\d+ concepts: \d+ new$/ })).toBeVisible()
    await general.getByRole('button', { name: /General Probability/ }).click()

    // The sentence as the syllabus words it, its concepts under it.
    await expect(general).toContainText('Define set functions, Venn diagrams, sample space, and events.')
    await expect(general.getByRole('link', { name: 'Sample Space, New' })).toBeVisible()
    // A concept is one pill in its objective, however often it is named.
    await expect(general.locator('[data-pill="Probability"]')).toHaveCount(1)
    // Every line is on screen, with no fold; the page's one filled button, held at its foot,
    // practises the open objective.
    await expect(general.getByRole('link', { name: 'Bayes Theorem, New' })).toBeVisible()
    const practice = page.getByTestId('exam-foot').getByTestId('practice-button')
    await expect(practice)
      .toHaveAttribute('href', /^\/quiz\?exam=Probability&.*concepts=.*&count=10$/, { timeout: 30_000 })
    await expect(practice).toContainText(/Practice\s*\d+ questions/)
    await expect(practice).toBeInViewport()
    await expect(page.getByTestId('practice-button')).toHaveCount(1)
    // A click opens the objective's questions over the page, not a quiz.
    await practice.click()
    const overlay = page.getByTestId('practice-overlay')
    await expect(overlay).toBeVisible()
    await expect(overlay).toContainText('Practice General Probability')
    await expect(page).toHaveURL(/\/wiki\/exam\//)
    await overlay.getByRole('button', { name: 'Close' }).click()
    await expect(overlay).toHaveCount(0)

    // One objective is open at a time.
    const uni = page.locator('[data-objective="Univariate Random Variables"]')
    await uni.getByRole('button', { name: /Univariate Random Variables/ }).click()
    await expect(uni.getByRole('button', { name: /Univariate Random Variables/ })).toHaveAttribute('aria-expanded', 'true')
    await expect(general.getByRole('button', { name: /General Probability/ })).toHaveAttribute('aria-expanded', 'false')
  })

  test('opening an objective below an open one keeps it under the finger', async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 700 })
    await page.goto(EXAM)
    const general = page.locator('[data-objective="General Probability"]')
    await general.getByRole('button', { name: /General Probability/ }).click()
    await expect(general.getByRole('link', { name: 'Bayes Theorem, New' })).toBeVisible()
    // Scrolled down past General Probability's lines to the next card…
    const uni = page.locator('[data-objective="Univariate Random Variables"]')
    await uni.scrollIntoViewIfNeeded()
    const before = (await uni.boundingBox())!.y
    await uni.getByRole('button', { name: /Univariate Random Variables/ }).click()
    await expect(general.getByRole('button', { name: /General Probability/ })).toHaveAttribute('aria-expanded', 'false')
    // …the card tapped stays where it was, though the one above has folded shut.
    await page.waitForTimeout(500)
    expect(Math.abs((await uni.boundingBox())!.y - before)).toBeLessThan(4)
  })

  test('the foot rows hold the readings, the format, the prerequisites and the fact check', async ({ page }) => {
    await page.goto(EXAM)
    const exam = page.getByTestId('exam-page')
    await exam.getByRole('button', { name: /^Readings/ }).click()
    await expect(exam.locator('[data-foot-row="Readings"] a[href^="/wiki/"]').first()).toBeVisible()
    await exam.getByRole('button', { name: 'Exam format' }).click()
    await expect(exam).toContainText('Each question has five answer choices')
    await exam.getByRole('button', { name: 'What you should know first' }).click()
    await expect(exam.locator('[data-foot-row="What you should know first"]')).toContainText('Calculus')
    await exam.getByRole('button', { name: /^Fact Check/ }).click()
    await expect(page.getByRole('dialog')).toBeVisible()
  })

  test('a pill opens the concept in the reader, over the exam page', async ({ page }) => {
    await page.goto(EXAM)
    const general = page.locator('[data-objective="General Probability"]')
    await general.getByRole('button', { name: /General Probability/ }).click()
    const pill = general.getByRole('link', { name: 'Conditional Probability, New' })
    await pill.click()
    // The page stays; the reader opens on the concept and its pill is lit.
    await expect(page).toHaveURL(/\/wiki\/exam\//)
    await expect(page.getByRole('complementary', { name: 'Concept: Conditional Probability' })).toBeVisible()
    await expect(pill).toHaveAttribute('aria-current', 'true')
    // Next walks the syllabus, and the lit pill follows.
    await page.getByRole('complementary', { name: /^Concept:/ }).getByRole('button', { name: 'Next' }).click()
    await expect(pill).not.toHaveAttribute('aria-current', 'true')
    await expect(general.locator('[data-pill][aria-current="true"]')).toHaveCount(1)
  })

  test('an open objective keeps its squares, each opening its concept and lit with the reader', async ({ page }) => {
    await page.goto(EXAM)
    const general = page.locator('[data-objective="General Probability"]')
    await general.getByRole('button', { name: /General Probability/ }).click()
    await expect(general.getByRole('img', { name: /^\d+ concepts: \d+ new$/ })).toBeVisible()
    await general.locator('[data-square="Conditional Probability"]').click()
    await expect(page).toHaveURL(/\/wiki\/exam\//)
    await expect(page.getByRole('complementary', { name: 'Concept: Conditional Probability' })).toBeVisible()
    await expect(general.locator('[data-square][data-active]')).toHaveAttribute('data-square', 'Conditional Probability')
    // Next walks on, and the lit square follows the lit pill.
    await page.getByRole('complementary', { name: /^Concept:/ }).getByRole('button', { name: 'Next' }).click()
    const pill = await general.locator('[data-pill][aria-current="true"]').getAttribute('data-pill')
    await expect(general.locator('[data-square][data-active]')).toHaveAttribute('data-square', pill!)
  })

  test('the concept page ends in Practice and leads back to its exam', async ({ page }) => {
    await page.goto('/wiki/concept/Conditional+Probability?from=p-1')

    const concept = page.getByTestId('concept-page')
    // The title is text; the level is a button that opens Learning Progress.
    await expect(concept.getByRole('heading', { level: 1, name: 'Conditional Probability' })).toBeVisible()
    await expect(concept.getByRole('heading', { level: 1 }).getByRole('button')).toHaveCount(0)
    await concept.getByRole('button', { name: 'New. Open Learning Progress' }).click()
    const progress = page.getByRole('dialog')
    await expect(progress).toBeVisible()
    await page.keyboard.press('Escape')
    await expect(progress).toBeHidden()

    // More: add to flashcards, listen, fact check.
    await concept.getByRole('button', { name: 'More for Conditional Probability' }).click()
    const menu = page.locator('[data-play-menu]')
    await expect(menu.getByRole('button', { name: /Add to Flashcards/ })).toBeVisible()
    await expect(menu.getByRole('menuitem', { name: 'Listen' })).toBeVisible()
    await expect(menu.getByRole('button', { name: /Fact Check/ })).toBeVisible()
    await expect(menu.getByText('Start Quiz')).toHaveCount(0)
    await page.keyboard.press('Escape')

    // The end of the page: the next concept of the objective, and the foot.
    await expect(page.getByTestId('concept-next')).toContainText(/Next in General Probability/)
    const practice = page.getByTestId('practice-button')
    await expect(practice).toContainText(/Practice\s*\d+ questions/, { timeout: 30_000 })
    await expect(practice).toHaveAttribute('href', '/search?tab=questions&concept=Conditional+Probability&exam=Probability')
    await expect(practice).toBeInViewport()

    // Back, for a reader who landed here, is up to the exam, with the concept
    // in the reader over it and its pill lit.
    await concept.getByRole('link', { name: 'Exam P-1' }).first().click()
    await expect(page).toHaveURL(/\/wiki\/exam\//)
    await expect(page.getByRole('complementary', { name: 'Concept: Conditional Probability' })).toBeVisible()
    await expect(page.locator('[data-pill][aria-current="true"]')).toHaveAttribute('data-pill', 'Conditional Probability')
    await expect(page.locator('[data-pill][aria-current="true"]')).toBeInViewport()
  })

  test('Fact Check marks the page and opens its record, and hiding it opens nothing', async ({ page }) => {
    await page.goto('/wiki/exam/Exam+5+(CAS)?concept=Ultimate+Loss')
    const reader = page.getByRole('complementary', { name: 'Concept: Ultimate Loss' })
    const more = reader.getByRole('button', { name: 'More for Ultimate Loss' })
    const menu = page.locator('[data-play-menu]')
    const strip = reader.locator('[data-fact-check-strip]')
    const record = page.getByRole('dialog', { name: 'Fact check for Ultimate Loss' })

    await more.click()
    await menu.getByRole('button', { name: /^Fact Check/ }).click()
    await expect(record).toBeVisible()
    await expect(strip).toBeVisible()

    // Closing the record leaves the reader and its marks; the ⓘ opens it again.
    await page.keyboard.press('Escape')
    await expect(record).toBeHidden()
    await expect(strip).toBeVisible()
    await strip.getByRole('button', { name: 'Fact Check details' }).click()
    await expect(record).toBeVisible()

    // A report opened over the record closes alone too.
    await record.getByRole('button', { name: 'Report' }).click()
    const report = page.getByRole('dialog', { name: /report/i })
    await expect(report).toBeVisible()
    await page.keyboard.press('Escape')
    await expect(report).toBeHidden()
    await expect(record).toBeVisible()
    await page.keyboard.press('Escape')
    await expect(record).toBeHidden()

    await more.click()
    await menu.getByRole('button', { name: /^Hide Fact Check/ }).click()
    await expect(strip).toBeHidden()
    await expect(record).toBeHidden()
  })

  test('Spotlight lights the card that is tapped, a trap card included', async ({ page }) => {
    await page.addInitScript(() => localStorage.setItem('spotlight', '1'))
    await page.goto('/wiki/exam/Exam+5+(CAS)?concept=Ultimate+Loss')
    const reader = page.getByRole('complementary', { name: 'Concept: Ultimate Loss' })
    const lit = reader.locator('.spotlight [data-spotlight="on"]')
    const section = reader.locator('.article-section').last()
    const trap = section.locator(':scope > section')
    const example = section.locator(':scope > div').last()

    // The whole card is the block, at full contrast, not a piece inside it.
    await trap.locator('p').last().click()
    await expect(trap).toHaveAttribute('data-spotlight', 'on')
    await expect(lit).toHaveCount(1)
    await expect(trap).toHaveCSS('opacity', '1')

    // The next block tapped takes the light, and the card is dimmed.
    await example.click()
    await expect(example).toHaveAttribute('data-spotlight', 'on')
    await expect.poll(() => trap.evaluate(el => Number(getComputedStyle(el).opacity))).toBeLessThan(0.6)
  })

  test('Spotlight follows the voice while Listen reads the page', async ({ page }) => {
    // A headless browser has no voice and would be done at once: hold it on its word.
    await page.addInitScript(() => {
      window.speechSynthesis.speak = u => { setTimeout(() => u.onstart?.(new Event('start') as SpeechSynthesisEvent), 0) }
      window.speechSynthesis.cancel = () => {}
    })
    await page.goto('/wiki/concept/Conditional+Probability?from=p-1')
    const concept = page.getByTestId('concept-page')
    const more = concept.getByRole('button', { name: 'More for Conditional Probability' })
    const menu = page.locator('[data-play-menu]')
    await more.click()
    await menu.getByRole('menuitemcheckbox', { name: /Spotlight/ }).click()
    await menu.getByRole('menuitem', { name: 'Listen' }).click()

    // One block is lit, the one holding the spoken word, and the rest are dimmed.
    const lit = concept.locator('.spotlight > [data-spotlight="on"]')
    await expect(lit).toHaveCount(1)
    await expect(lit.locator('.tts-tok--active')).toHaveCount(1)
    const dimmed = concept.locator('.spotlight > p:not([data-spotlight])').first()
    await expect.poll(() => dimmed.evaluate(el => Number(getComputedStyle(el).opacity))).toBeLessThan(0.6)
    const first = await lit.textContent()

    // The next paragraph takes the light with it.
    await concept.getByRole('button', { name: 'Next paragraph' }).click()
    await expect(lit.locator('.tts-tok--active')).toHaveCount(1)
    await expect.poll(() => lit.textContent()).not.toBe(first)

    // Off, the page is read with nothing dimmed.
    await more.click()
    await menu.getByRole('menuitemcheckbox', { name: /Spotlight/ }).click()
    await expect(concept.locator('.spotlight')).toHaveCount(0)
    await expect(concept.locator('.tts-tok--active')).toHaveCount(1)
  })

  test('Back from a concept page opened from its exam puts it back in the reader', async ({ page }) => {
    await page.goto(EXAM)
    await expect(page.locator('[data-objective]').first()).toBeVisible()
    await page.goto('/wiki/concept/Conditional+Probability?from=p-1')
    const concept = page.getByTestId('concept-page')
    await expect(concept.getByRole('heading', { level: 1, name: 'Conditional Probability' })).toBeVisible()
    await concept.getByRole('link', { name: /Exam P-1/ }).first().click()
    await expect(page).toHaveURL(/\/wiki\/exam\/[^?]*$/)
    await expect(page.getByRole('complementary', { name: 'Concept: Conditional Probability' })).toBeVisible()
    await expect(page.locator('[data-pill][aria-current="true"]')).toHaveAttribute('data-pill', 'Conditional Probability')
  })

  test('the reader ends a concept the same way: Previous, Practice, Next', async ({ page }) => {
    await page.goto(`${EXAM}?concept=Conditional+Probability`)
    const reader = page.getByRole('complementary', { name: 'Concept: Conditional Probability' })
    await expect(reader).toBeVisible()
    // Its objective is open on the page behind.
    await expect(page.locator('[data-objective="General Probability"]').getByRole('button', { name: /General Probability/ }))
      .toHaveAttribute('aria-expanded', 'true')
    await expect(reader.getByRole('heading', { level: 2, name: 'Conditional Probability' })).toBeVisible()
    // The level is the first row of More; focus mode sits beside the close button.
    await expect(reader.getByRole('button', { name: 'Focus mode' })).toBeVisible()
    await reader.getByRole('button', { name: 'More for Conditional Probability' }).click()
    await expect(page.locator('[data-play-menu]').getByRole('menuitem', { name: 'New. Open Learning Progress' })).toBeVisible()
    await page.keyboard.press('Escape')
    await expect(reader.getByRole('button', { name: 'Previous' })).toBeVisible()
    await expect(reader.getByRole('link', { name: 'Practice', exact: true }))
      .toHaveAttribute('href', '/search?tab=questions&concept=Conditional+Probability&exam=Probability', { timeout: 30_000 })

    // Practice opens the concept's questions over the page, three to start.
    const url = page.url()
    await reader.getByRole('link', { name: 'Practice', exact: true }).click()
    const overlay = page.getByRole('dialog', { name: 'Practice Conditional Probability' })
    await expect(overlay).toBeVisible()
    await expect(overlay.getByTestId('practice-search-start')).toContainText('Practice 3', { timeout: 30_000 })
    expect(page.url()).toBe(url)
    await overlay.getByRole('button', { name: 'Close' }).click()
    await expect(overlay).toBeHidden()
    await expect(reader).toBeVisible()

    await reader.getByRole('button', { name: 'Next' }).click()
    await expect(page.getByRole('complementary', { name: /^Concept: (?!Conditional Probability)/ })).toBeVisible()
  })
})

// A reading is linked by its bare name (`[[ASOP 23 - Data Quality (ASB - 2016)]]`),
// which parses as a concept; the reader has to open it as the resource it is.
test('a reading linked on a concept opens in the reader', async ({ page }) => {
  await page.route('https://raw.githubusercontent.com/**', route => route.fulfill({ status: 404, body: '' }))
  await page.goto(`/wiki/exam/${encodeURIComponent('Exam PCPA (CAS)')}?concept=${encodeURIComponent('Data Quality')}`)
  const reader = page.locator('.concept-popup-aside')
  await reader.getByRole('link', { name: 'ASOP No. 23' }).first().click()
  const open = reader.locator('[data-page-open="true"]')
  await expect(open).toHaveAttribute('aria-label', 'ASOP 23 - Data Quality (ASB - 2016)')
  await expect(open).toContainText('Actuarial Standards Board')
  await expect(open).not.toContainText("Couldn't load")
})
