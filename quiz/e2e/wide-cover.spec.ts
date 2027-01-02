import { expect, test } from './test'
import { signIn } from './fixtures/signedIn'

// On a wide screen each place opens on its cover as a card in the page's
// column (style guide §14.7), and Today keeps Start on the first screen.

test.use({ viewport: { width: 1280, height: 800 } })

const PAGES = [
  { name: 'today', path: '/dashboard', cover: 'today-cover', shows: 'days' },
  { name: 'practice', path: '/', cover: 'place-cover', shows: 'Practice' },
  { name: 'quiz', path: '/practice/quiz', cover: 'quiz-cover', shows: 'Quiz' },
  { name: 'study-guides', path: '/wiki', cover: 'place-cover', shows: 'Study Guides' },
  { name: 'exam', path: '/wiki/exam/Exam+P-1+(SOA)', cover: 'exam-cover', shows: 'Exam P' },
  { name: 'resources', path: '/wiki/resources', cover: 'place-cover', shows: 'Resources' },
  { name: 'apply', path: '/apply', cover: 'place-cover', shows: 'Apply' },
  { name: 'store', path: '/store', cover: 'place-cover', shows: 'Store' },
  { name: 'tools', path: '/tools', cover: 'place-cover', shows: 'Tools' },
]

for (const { name, path, cover: id, shows } of PAGES) {
  test(`${name} opens on its cover on a wide screen`, async ({ page }) => {
    await page.clock.setFixedTime(new Date('2026-12-29T10:00:00'))
    await signIn(page, { pro: true, examProgress: [{ exam_id: 'P', status: 'in_progress', target_date: '2027-02-19' }] })
    await page.addInitScript(() => {
      localStorage.setItem('actuarial_session_length_v1', JSON.stringify({ everyDay: 25 }))
    })
    await page.goto(path)
    const cover = page.getByTestId(id)
    await expect(cover).toBeVisible({ timeout: 30_000 })
    await expect(cover.getByText(shows).first()).toBeVisible()
    if (name === 'today') {
      // A notification above the session is the reader's to put away; the first screen is measured without it.
      const dismiss = page.getByTestId('notification-notice').getByRole('button', { name: 'Dismiss' })
      await expect(page.getByTestId('today-session')).toBeVisible({ timeout: 30_000 })
      for (let i = 0; i < 12 && await dismiss.isVisible(); i++) await dismiss.click()
    }
    const box = (await cover.boundingBox())!
    const main = (await page.locator('main').boundingBox())!
    // A card in the column: clear of the rail and the window's edge.
    expect(box.x).toBeGreaterThan(main.x)
    expect(box.x + box.width).toBeLessThan(main.x + main.width)
    if (process.env.COVER_SHOTS) {
      for (const theme of ['dark', 'light']) {
        await page.evaluate(t => document.documentElement.classList.toggle('dark', t === 'dark'), theme)
        await page.waitForTimeout(600)
        await page.screenshot({ path: `${process.env.COVER_SHOTS}/${name}-${theme}.png` })
      }
    }
    if (name === 'today') await expect(page.getByTestId('today-start')).toBeInViewport({ ratio: 1 })
  })
}
