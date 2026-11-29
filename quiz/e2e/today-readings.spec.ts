import { expect, test } from './test'
import { studying } from './fixtures/visitor'

// Readings in the daily study plan (lib/readingRoutes.ts): Today's card lists
// what to read for the day's new concepts above the session's steps. A row
// opens the reading's page in the reader; its tick is kept in the browser.

test.use({ viewport: { width: 390, height: 844 } })

test('Today lists the readings for the day’s new concepts, and a tick is kept', async ({ page }) => {
  await page.clock.setFixedTime(new Date('2026-11-07T10:00:00'))
  await studying(page, [{ exam_id: 'CAS-5', target_date: '2027-04-20' }])
  await page.goto('/dashboard')
  const card = page.getByRole('region', { name: "Today's session" })
  await expect(page.getByTestId('today-start')).toBeVisible({ timeout: 30_000 })

  // Read comes before the session's steps and is no part of its count.
  const read = card.locator('[data-step="read"]')
  await expect(read).toBeVisible()
  expect(await card.locator('[data-step]').first().getAttribute('data-step')).toBe('read')
  await read.getByRole('button', { name: /^Read/ }).first().click()
  const row = read.locator('[data-reading]').first()
  await expect(row).toContainText('Basic Ratemaking')
  await expect(row).toContainText(/^.*\d+ \w+.*For /s)
  await page.screenshot({ path: 'test-results/today-readings.png' })

  // The tick stays after a reload, and Start is still there: reading gates nothing.
  const tick = row.getByRole('button', { name: /: read$/ })
  await expect(tick).toHaveAttribute('aria-pressed', 'false')
  await tick.click()
  await expect(tick).toHaveAttribute('aria-pressed', 'true')
  await page.reload()
  await expect(page.getByTestId('today-start')).toBeVisible({ timeout: 30_000 })
  await card.locator('[data-step="read"]').getByRole('button', { name: /^Read/ }).first().click()
  await expect(card.locator('[data-reading]').first().getByRole('button', { name: /: read$/ })).toHaveAttribute('aria-pressed', 'true')

  // The row opens the reading's own page in the reader.
  await card.locator('[data-reading]').first().getByRole('button').first().click()
  await expect(page.getByRole('heading', { name: /Basic Ratemaking/ }).first()).toBeVisible({ timeout: 30_000 })
})

test('Exam 6C’s day is covered by a few readings', async ({ page }) => {
  await page.clock.setFixedTime(new Date('2026-11-07T10:00:00'))
  await studying(page, [{ exam_id: 'CAS-6', variant: 'CA', target_date: '2027-04-20' }])
  await page.addInitScript(() => {
    localStorage.setItem('actuarial_session_length_v1', JSON.stringify({ everyDay: 120 }))
  })
  await page.goto('/dashboard')
  const card = page.getByRole('region', { name: "Today's session" })
  await expect(page.getByTestId('today-start')).toBeVisible({ timeout: 30_000 })
  const read = card.locator('[data-step="read"]')
  await expect(read).toBeVisible()
  await read.getByRole('button', { name: /^Read/ }).first().click()
  const rows = read.locator('[data-reading]')
  expect(await rows.count()).toBeGreaterThan(0)
  // A reading the Fall 2026 outline dropped is never asked for.
  await expect(read).not.toContainText('Alberta Auto Reform')
  await page.screenshot({ path: 'test-results/today-readings-6c.png', fullPage: true })
})
