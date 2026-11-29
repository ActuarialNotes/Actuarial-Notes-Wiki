import { test, expect, type Page } from './test'

// A quiz outlives its page (lib/quizResume.ts): leaving /quiz mid-way keeps the
// session, a "Return to quiz" pill follows the reader around the app, and it
// offers two things — Return, to the question they left with their answers
// intact, or Leave, which discards the quiz.

const QUIZ = '/quiz?ids=p-004,p-005&timed=1'

/** Open a quiz and get past the pre-quiz concept list to the first question. */
async function openQuiz(page: Page, url = QUIZ) {
  await page.goto(url)
  const startQuiz = page.getByRole('button', { name: 'Start Quiz' })
  const optionA = page.getByRole('button', { name: 'Option A' })
  await expect(startQuiz.or(optionA).first()).toBeVisible()
  if (await startQuiz.isVisible()) await startQuiz.click()
  await expect(optionA).toBeVisible()
}

const pill = (page: Page) => page.getByRole('button', { name: /Return to quiz/ })

test.describe('quiz in progress', () => {
  test('follows the reader around the app and returns them to where they were', async ({ page }) => {
    await openQuiz(page)
    await page.getByRole('button', { name: 'Option A' }).click()
    await page.getByRole('button', { name: 'Check' }).click()
    await expect(page.getByRole('button', { name: 'Next', exact: true })).toBeVisible()
    // Not on the quiz itself — the quiz page has its own header.
    await expect(pill(page)).toHaveCount(0)

    // The session screen has no navigation of its own: the leave cross's
    // "Come back later" is the way out that keeps the quiz open.
    await page.getByRole('button', { name: 'Leave the quiz' }).click()
    await page.getByRole('dialog').getByRole('button', { name: 'Come back later' }).click()
    await page.waitForURL(url => url.pathname === '/practice/quiz')
    await expect(pill(page)).toBeVisible()
    await page.getByRole('navigation', { name: 'Places' }).getByRole('link', { name: 'Learn' }).first().click()
    await page.waitForURL('**/wiki')

    // Where they had got to, and — timed — the clock, still running.
    await expect(pill(page)).toBeVisible()
    await expect(pill(page)).toHaveAccessibleName(/question 1 of 2/)
    await expect(pill(page).getByRole('timer')).toBeVisible()

    // It stays with them from page to page.
    await page.getByRole('navigation', { name: 'Places' }).getByRole('link', { name: 'Apply' }).first().click()
    await page.waitForURL('**/apply')
    // The page is laid down once its chunk has come; the pill's choice closes on a change of page.
    await expect(page.getByRole('heading', { name: 'Apply', level: 1 })).toBeVisible()
    await expect(pill(page)).toBeVisible()

    await pill(page).click()
    const choice = page.getByRole('dialog', { name: 'Quiz in progress' })
    await expect(choice).toBeVisible()
    await expect(choice).toContainText('Leaving discards 1 answer.')
    await choice.getByRole('button', { name: 'Return' }).click()

    // Back on the same question, still answered: the concept list isn't shown
    // again, the answer is still locked in, and the clock carried on.
    await expect(page).toHaveURL(/\/quiz\?ids=p-004,p-005&timed=1$/)
    await expect(page.getByRole('button', { name: 'Start Quiz' })).toHaveCount(0)
    await expect(page.getByRole('button', { name: 'Next', exact: true })).toBeVisible()
    await expect(page.getByRole('timer')).toBeVisible()
    await expect(pill(page)).toHaveCount(0)
  })

  test('a reload keeps the quiz where it was', async ({ page }) => {
    await openQuiz(page)
    await page.getByRole('button', { name: 'Option A' }).click()
    await page.getByRole('button', { name: 'Check' }).click()
    await page.getByRole('button', { name: 'Next', exact: true }).click()
    // Question 2, an answer picked but not yet checked.
    await page.getByRole('button', { name: 'Option B' }).click()

    await page.reload()

    // Still on question 2, no concept list, the picked answer still picked,
    // and the timed quiz's clock still running.
    await expect(page.getByRole('button', { name: 'Start Quiz' })).toHaveCount(0)
    await expect(page.getByRole('button', { name: 'Check' })).toBeEnabled()
    await expect(page.getByRole('timer')).toBeVisible()
    await page.getByRole('button', { name: 'Check' }).click()
    await expect(page.getByRole('button', { name: /Finish|Next/ }).first()).toBeVisible()
  })

  test('Leave discards the quiz', async ({ page }) => {
    await openQuiz(page)
    await page.getByRole('button', { name: 'Option A' }).click()
    await page.getByRole('button', { name: 'Check' }).click()

    // The session screen has no navigation of its own: the leave cross's
    // "Come back later" is the way out that keeps the quiz open.
    await page.getByRole('button', { name: 'Leave the quiz' }).click()
    await page.getByRole('dialog').getByRole('button', { name: 'Come back later' }).click()
    await page.waitForURL(url => url.pathname === '/practice/quiz')
    await page.getByRole('navigation', { name: 'Places' }).getByRole('link', { name: 'Learn' }).first().click()
    await page.waitForURL('**/wiki')
    await pill(page).click()
    await page.getByRole('dialog', { name: 'Quiz in progress' }).getByRole('button', { name: 'Leave' }).click()
    await expect(pill(page)).toHaveCount(0)

    // Opening the same quiz again draws it afresh: nothing is answered.
    await openQuiz(page)
    await expect(page.getByRole('button', { name: 'Next', exact: true })).toHaveCount(0)
  })

  // Quit leads back to where the quiz was started — here, Exam P's builder,
  // still open (lib/navTrail.ts).
  test('quitting returns to the builder the quiz was started from', async ({ page }) => {
    const switcher = page.getByTestId('practice-exam')
    const start = page.locator('[data-tour="start-quiz"]')

    await page.goto('/practice/quiz?topic=Probability')
    await expect(switcher).toBeVisible()
    await start.click()
    await page.waitForURL('**/quiz?**')
    const startQuiz = page.getByRole('button', { name: 'Start Quiz' })
    const optionA = page.getByRole('button', { name: 'Option A' })
    await expect(startQuiz.or(optionA).first()).toBeVisible()
    if (await startQuiz.isVisible()) await startQuiz.click()
    await expect(optionA).toBeVisible()
    await page.getByRole('button', { name: 'Leave the quiz' }).click()
    await page.getByRole('dialog').getByRole('button', { name: /Quit quiz/ }).click()
    await page.waitForURL(url => url.pathname === '/practice/quiz' && url.searchParams.has('topic'))
    await expect(switcher).toHaveAccessibleName('Switch exam, Exam P-1')
    await expect(pill(page)).toHaveCount(0)
  })

  test.describe('with page moves animated', () => {
    // The route change after Quit is a view transition, which lands a frame or
    // two after the store resets; the quiz page must not start a new quiz in
    // that gap and leave a pill behind for it.
    test.use({ reducedMotion: 'no-preference' })

    test('quitting from the quiz leaves no pill behind', async ({ page }) => {
      await openQuiz(page)
      await page.getByRole('button', { name: 'Leave the quiz' }).click()
      await page.getByRole('dialog').getByRole('button', { name: /Quit quiz/ }).click()
      await page.waitForURL(url => url.pathname === '/practice/quiz')
      // A visitor with no exams lands on Add an exam.
      await expect(page.getByTestId('practice-add-exam')).toBeVisible()
      await expect(pill(page)).toHaveCount(0)
    })
  })
})
