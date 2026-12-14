import { test, expect, type Page } from './test'
import { studying } from './fixtures/visitor'

// "When is your exam?" on Today (lib/examDateAsk.ts): asked above the session
// while the exam in focus has no date. Saved, Today counts the days to it;
// "Not sure yet" puts it off until tomorrow, not for good.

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

test.describe('exam date on Today', () => {
  test.beforeEach(async ({ page }) => {
    await page.clock.setFixedTime(new Date('2026-12-11T10:00:00'))
    await stubAnalytics(page)
  })

  test('an exam with no date is asked about, and the date is saved there', async ({ page }) => {
    await studying(page, [{ exam_id: 'P' }])
    await page.goto('/dashboard')
    const ask = page.getByTestId('exam-date-ask')
    await expect(ask).toBeVisible()
    await expect(ask.getByRole('heading', { name: /When is your Exam P/ })).toBeVisible()
    expect((await events(page)).some(([name, p]) => name === 'exam_date_asked' && p.surface === 'today')).toBe(true)

    await ask.getByRole('button').first().click()
    await expect(page.getByTestId('exam-date-saved')).toBeVisible()
    await expect(page.getByRole('button', { name: /^Exam date, .*Change$/ })).toBeVisible()
    const set = (await events(page)).find(([name]) => name === 'exam_date_set')
    expect(set?.[1]).toMatchObject({ exam: 'P', surface: 'today', choice: 'sitting' })

    await page.reload()
    await expect(page.getByTestId('today')).toBeVisible()
    await expect(page.getByTestId('exam-date-ask')).toHaveCount(0)
    await expect(page.getByTestId('exam-date-saved')).toHaveCount(0)
  })

  test('an exam with a date is not asked about', async ({ page }) => {
    await studying(page, [{ exam_id: 'P', target_date: '2027-03-01' }])
    await page.goto('/dashboard')
    await expect(page.getByRole('button', { name: /^Exam date, .*Change$/ })).toBeVisible()
    await expect(page.getByTestId('exam-date-ask')).toHaveCount(0)
  })

  test('"Not sure yet" puts it off until the next day', async ({ page }) => {
    await studying(page, [{ exam_id: 'P' }])
    await page.goto('/dashboard')
    const ask = page.getByTestId('exam-date-ask')
    await ask.getByRole('button', { name: 'Not sure yet' }).click()
    await expect(ask).toHaveCount(0)
    expect((await events(page)).some(([name, p]) => name === 'exam_date_skipped' && p.surface === 'today')).toBe(true)

    await page.reload()
    await expect(page.getByTestId('today')).toBeVisible()
    await expect(page.getByRole('button', { name: 'Set your exam date' })).toBeVisible()
    await expect(page.getByTestId('exam-date-ask')).toHaveCount(0)

    await page.clock.setFixedTime(new Date('2026-12-12T10:00:00'))
    await page.reload()
    await expect(page.getByTestId('exam-date-ask')).toBeVisible()
  })
})
