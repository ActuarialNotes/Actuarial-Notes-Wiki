import { test, expect } from './test'

// A flashcard is collected the first time its concept reaches Level 1 — there
// is no comprehension check to pass (docs/flashcard-collection.md). This walks
// that path signed out: the pre-quiz list names the concepts it could level up (as
// text, opening nothing), a right answer levels them up, and the
// results screen's ceremony plays the collect animation for them — two
// concepts, so both cards trace in one grid — and Continue closes it.
//
// fm-402 links Real Rate of Interest and Inflation, and few of the bank's
// questions mainly test either, so a right answer gives both a full point
// (lib/masteryCredit.ts); its answer is B.
test.describe('flashcard collection', () => {
  // The suite resolves animations instantly; this one is about the animation.
  test.use({ reducedMotion: 'no-preference' })

  test('collects a concept by answering its question right', async ({ page }) => {
    await page.goto('/quiz?ids=fm-402')

    // Every concept is New on a fresh session, so the list comes first.
    await expect(page.getByRole('heading', { name: 'Level up' })).toBeVisible()

    // The rows are text: nothing on the list opens the concept popup.
    await expect(page.getByRole('listitem').filter({ hasText: 'Real Rate of Interest' })).toBeVisible()
    await expect(page.getByRole('button', { name: 'Real Rate of Interest' })).toHaveCount(0)

    await page.getByRole('button', { name: 'Start Quiz' }).click()

    await page.getByRole('button', { name: 'Option B' }).click()
    await page.getByRole('button', { name: 'Check' }).click()
    await page.getByRole('button', { name: /Finish Quiz/i }).click()

    await expect(page).toHaveURL(/\/review/)
    // Both cards trace in and land collected; the title then names the run and
    // Continue appears under the cards (there is no second list: the results
    // page behind lists every level-up).
    const ceremony = page.getByRole('dialog', { name: 'Concepts levelled up' })
    await expect(ceremony.getByRole('img', { name: /: Collected$/ })).toHaveCount(2)
    await expect(ceremony.getByRole('heading', { name: '2 concepts levelled up' })).toBeVisible()
    await ceremony.getByRole('button', { name: 'Continue' }).click()
    await expect(ceremony).toHaveCount(0)
  })
})
