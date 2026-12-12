import { test, expect } from './test'

// No two back controls may send the reader between each other forever
// (hooks/useBack.ts). A back control with nothing of the app's behind it goes
// *up* to its fallback in the page's place, and a quiz the reader has left is
// never a place to go back to (isLeftQuiz in lib/navTrail.ts).

test.describe('back never loops', () => {
  test('leaving a quiz opened from its address, then Back from the search', async ({ page }) => {
    // A quiz started from the search, opened straight from its address: there
    // is nothing of the app's behind it, so its cross goes up to the search.
    await page.goto('/quiz?ids=p-004,p-005&from=search')
    const leave = page.getByRole('button', { name: 'Leave the quiz' })
    await expect(leave).toBeVisible()
    await leave.click()
    await page.waitForURL(url => url.pathname === '/search')

    // The search's back arrow used to lead to the quiz just left, whose cross
    // led to the search again.
    await page.getByTestId('practice-back').click()
    await page.waitForURL(url => url.pathname !== '/search')
    expect(new URL(page.url()).pathname).not.toBe('/quiz')
  })

  test('leaving a quiz opened from its address goes up to the Quiz screen once', async ({ page }) => {
    await page.goto('/quiz?ids=p-004,p-005')
    await page.getByRole('button', { name: 'Leave the quiz' }).click()
    await page.waitForURL(url => url.pathname === '/practice/quiz')

    // The Quiz screen took the quiz's place: the browser's Back does not open it again.
    await page.goBack().catch(() => {})
    expect(new URL(page.url()).pathname).not.toBe('/quiz')
  })
})
