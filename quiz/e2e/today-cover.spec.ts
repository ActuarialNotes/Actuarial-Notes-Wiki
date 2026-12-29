import { expect, test } from './test'
import { signIn } from './fixtures/signedIn'

// Today in the cover look (style guide §14.6): the exam, the reader and the
// days left sit on the exam's cover, and Start is still on the first screen.

test.use({ viewport: { width: 390, height: 844 } })

for (const exam of ['P', 'CAS-5']) {
  test(`Today's cover holds the top row and keeps Start on the first screen (${exam})`, async ({ page }) => {
    await page.clock.setFixedTime(new Date('2026-12-29T10:00:00'))
    await signIn(page, { pro: false, examProgress: [{ exam_id: exam, status: 'in_progress', target_date: '2027-02-19' }] })
    await page.addInitScript(() => {
      localStorage.setItem('actuarial_session_length_v1', JSON.stringify({ everyDay: 25 }))
    })
    await page.goto('/dashboard')
    const cover = page.getByTestId('today-cover')
    await expect(cover).toBeVisible({ timeout: 30_000 })
    await expect(cover.getByTestId('today-exam')).toBeVisible()
    await expect(cover.getByText('days', { exact: true })).toBeVisible()
    // A notification above the session is the reader's to put away; the first screen is measured without it.
    const dismiss = page.getByTestId('notification-notice').getByRole('button', { name: 'Dismiss' })
    await expect(page.getByTestId('today-session')).toBeVisible({ timeout: 30_000 })
    for (let i = 0; i < 12 && await dismiss.isVisible(); i++) await dismiss.click()
    await expect(page.getByTestId('today-start')).toBeInViewport({ ratio: 1, timeout: 30_000 })
    await expect(page.getByTestId('today-week-card')).toBeVisible()
    if (process.env.TODAY_SHOTS) {
      for (const theme of ['dark', 'light']) {
        await page.evaluate(t => document.documentElement.classList.toggle('dark', t === 'dark'), theme)
        await page.waitForTimeout(600)
        await page.screenshot({ path: `${process.env.TODAY_SHOTS}/${exam}-${theme}.png` })
      }
    }
  })
}
