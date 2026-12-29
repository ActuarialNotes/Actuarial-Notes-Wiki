import { test, expect } from '@playwright/test'

// The first-load screen (#boot in index.html). Playwright's own `test`, because
// the suite's waits for this screen to lift, and here it is what is tested.

const PICTURES = [
  'Developed to ultimate',
  'Converged to normal',
  'Discounted to present value',
  'Followed to age 100',
  'Fitted by least squares',
  'Balanced at its duration',
  'Simulated to year 7',
  'Every overlap counted once',
  'Brought to current rate level',
  'Weighted by credibility',
]

for (const motion of ['reduce', 'no-preference'] as const) {
  test(`each picture fills, finishes and hands on to the next (motion: ${motion})`, async ({ page }) => {
    test.setTimeout(90_000)
    await page.emulateMedia({ reducedMotion: motion })
    const errors: string[] = []
    page.on('pageerror', e => errors.push(e.message))

    // Hold the app's code back, so the screen is up for as long as it is looked at.
    let release = () => {}
    await page.route(/\/assets\/index-[^/]*\.js$/, async route => {
      await new Promise<void>(resolve => { release = resolve })
      await route.continue()
    })
    // The finishing words are on screen for half a second at most: record them.
    await page.addInitScript(() => {
      new MutationObserver(() => {
        const words = document.querySelector('#boot .br b')?.textContent
        if (words) (window as unknown as { __words: string }).__words = words
      }).observe(document, { childList: true, subtree: true })
    })

    let name: unknown
    for (const words of PICTURES) {
      await page.goto('/', { waitUntil: 'commit' })
      const boot = page.locator('#boot')
      await expect(boot.locator('.br')).toHaveText('Loading the app')
      await expect(boot.locator('.now').first()).toBeAttached()
      // The name is the same in every picture, down to its place.
      await expect(boot.locator('.bw')).toHaveText('Actuarial Notes')
      const box = await boot.locator('.bw').boundingBox()
      expect(box).toEqual(name ??= box)
      // Seen for long enough to count.
      await page.waitForFunction(() => performance.now() > 600)
      release()
      await expect(boot).toHaveCount(0, { timeout: 15_000 })
      expect(await page.evaluate(() => (window as unknown as { __words: string }).__words)).toBe(words)
    }
    // After the last, the triangle again.
    expect(await page.evaluate(() => localStorage.getItem('actuarial-notes-boot-picture'))).toBe('0')
    expect(errors).toEqual([])
  })
}
