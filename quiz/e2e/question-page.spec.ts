import { test, expect, type Page } from './test'

// A question's own page, as a reader from a search meets it (docs/seo.md,
// "Question pages"): answered in place, then asked for the exam date, with
// each step sent to analytics. `gtag` is stubbed before the app boots, so
// `track()` records into `window.__events` (initAnalytics leaves a defined
// gtag alone).

async function stubAnalytics(page: Page) {
  await page.addInitScript(() => {
    const w = window as unknown as { __events: [string, Record<string, unknown>][]; gtag: (...a: unknown[]) => void }
    w.__events = []
    w.gtag = (...args: unknown[]) => {
      if (args[0] === 'event') w.__events.push([args[1] as string, (args[2] ?? {}) as Record<string, unknown>])
    }
  })
}

const events = (page: Page) =>
  page.evaluate(() => (window as unknown as { __events: [string, Record<string, unknown>][] }).__events)

test.describe('question page', () => {
  test.beforeEach(async ({ page }) => {
    await page.clock.setFixedTime(new Date('2026-12-11T10:00:00'))
    await stubAnalytics(page)
  })

  test('answer in place, then give the exam date there', async ({ page }) => {
    await page.goto('/wiki/question/p-004')
    const optionA = page.getByRole('button', { name: 'Option A' })
    await expect(optionA).toBeVisible()
    // Tapping the picked option again confirms it, as in a quiz.
    await optionA.click()
    await optionA.click()

    const ask = page.getByTestId('exam-date-ask')
    await expect(ask).toBeVisible()
    await expect(ask.getByRole('heading', { name: /When is your Exam P/ })).toBeVisible()

    const answered = (await events(page)).find(([name]) => name === 'question_page_answered')
    expect(answered?.[1]).toMatchObject({ question_id: 'p-004', is_correct: true, first: true })
    expect((await events(page)).some(([name, p]) => name === 'exam_date_asked' && p.surface === 'question_page')).toBe(true)

    // The first sitting to come; the reader stays on the question.
    await ask.getByRole('button').first().click()
    await expect(page.getByTestId('exam-date-saved')).toBeVisible()
    await expect(page).toHaveURL(/\/wiki\/question\/p-004$/)
    const set = (await events(page)).find(([name]) => name === 'exam_date_set')
    expect(set?.[1]).toMatchObject({ exam: 'P', surface: 'question_page', choice: 'sitting' })

    // With a date given, the next question doesn't ask again.
    await page.goto('/wiki/question/p-005')
    const option = page.getByRole('button', { name: 'Option A' })
    await option.click()
    await option.click()
    await expect(page.getByRole('link', { name: 'Next question' })).toBeVisible()
    await expect(page.getByTestId('exam-date-ask')).toHaveCount(0)
    const second = (await events(page)).find(([name]) => name === 'question_page_answered')
    expect(second?.[1]).toMatchObject({ first: false })
  })

  test('"Not sure yet" puts the question away for that exam', async ({ page }) => {
    await page.goto('/wiki/question/p-004')
    const optionA = page.getByRole('button', { name: 'Option A' })
    await optionA.click()
    await optionA.click()
    const ask = page.getByTestId('exam-date-ask')
    await ask.getByRole('button', { name: 'Not sure yet' }).click()
    await expect(ask).toHaveCount(0)
    expect((await events(page)).some(([name]) => name === 'exam_date_skipped')).toBe(true)

    await page.goto('/wiki/question/p-005')
    const option = page.getByRole('button', { name: 'Option A' })
    await option.click()
    await option.click()
    await expect(page.getByRole('link', { name: 'Next question' })).toBeVisible()
    await expect(page.getByTestId('exam-date-ask')).toHaveCount(0)
  })

  test('"Show solution" without an answer asks nothing', async ({ page }) => {
    await page.goto('/wiki/question/p-004')
    await page.getByRole('button', { name: 'Show solution' }).click()
    await expect(page.getByRole('region', { name: 'Solution' })).toBeVisible()
    await expect(page.getByTestId('exam-date-ask')).toHaveCount(0)
    expect((await events(page)).some(([name]) => name === 'question_page_answered')).toBe(false)
  })
})
