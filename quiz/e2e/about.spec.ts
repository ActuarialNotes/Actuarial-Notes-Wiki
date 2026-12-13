import { expect, test } from './test'

// About (lib/about.ts): opened from the account menu, an index of pages, each
// with its picture and a row on to the next.

test.describe('About, on a phone', () => {
  test.use({ viewport: { width: 390, height: 844 } })

  test('opens from the account menu and walks its pages in order', async ({ page }) => {
    await page.goto('/dashboard')
    await page.getByTestId('profile-button').first().click({ timeout: 30_000 })
    await page.getByTestId('profile-menu-about').click()
    await expect(page).toHaveURL(/\/you\/about$/)

    const index = page.getByTestId('about')
    await expect(index.getByRole('heading', { name: 'About', level: 1 })).toBeVisible()
    await expect(index.getByRole('navigation', { name: 'About' }).getByRole('link')).toHaveCount(5)

    await index.getByTestId('about-how-its-made').click()
    await expect(page).toHaveURL(/\/you\/about\/how-its-made$/)
    const made = page.getByTestId('about-page-how-its-made')
    await expect(made.getByRole('heading', { name: 'How it’s made', level: 1 })).toBeVisible()
    await expect(made.locator('svg[viewBox="0 0 350 290"]')).toBeVisible()
    await expect(made.getByRole('heading', { name: 'The notes on GitHub' })).toBeVisible()

    await made.getByTestId('about-next').click()
    await expect(page).toHaveURL(/\/you\/about\/how-its-checked$/)
    await page.getByTestId('about-next').click()
    await expect(page).toHaveURL(/\/you\/about\/fact-check-agent$/)
    await expect(page.getByTestId('about-next')).toHaveCount(0)

    // Back returns to the page read before; no place bar on any of it.
    await expect(page.getByTestId('place-bar')).toHaveCount(0)
    await page.getByRole('link', { name: 'Back to How it’s checked' }).click()
    await expect(page).toHaveURL(/\/you\/about\/how-its-checked$/)
  })

  test('a page opened from outside goes back up to About', async ({ page }) => {
    await page.goto('/you/about/how-it-works')
    await page.getByRole('link', { name: 'Back to About' }).click({ timeout: 30_000 })
    await expect(page).toHaveURL(/\/you\/about$/)
    await expect(page.getByTestId('about')).toBeVisible()
  })

  test('an address naming no page lands on the index', async ({ page }) => {
    await page.goto('/you/about/nothing-here')
    await expect(page).toHaveURL(/\/you\/about$/, { timeout: 30_000 })
    await expect(page.getByTestId('about')).toBeVisible()
  })
})
