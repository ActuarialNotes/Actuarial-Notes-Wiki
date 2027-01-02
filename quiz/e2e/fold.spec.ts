import { test, expect } from './test'

// The one fold (components/ui/Fold.tsx): what opens under a row, the learning
// objectives first. Its faults were ones of motion, so motion is on here, and
// the move is held at a moment rather than timed.
test.describe('a fold', () => {
  const EXAM = '/wiki/exam/Exam+P-1+(SOA)'

  test.describe('moving', () => {
    test.use({ contextOptions: { reducedMotion: 'no-preference' } })

    test('turns round from where it is when pressed half way', async ({ page }) => {
      await page.goto(EXAM)
      const card = page.locator('[data-objective="General Probability"]')
      const button = card.getByRole('button', { name: /General Probability/ })
      await expect(button).toBeVisible()
      const heights = await card.evaluate(async el => {
        const press = () => (el.querySelector('button') as HTMLButtonElement).click()
        const frame = () => new Promise(resolve => requestAnimationFrame(resolve))
        press()
        await frame()
        const fold = el.querySelector<HTMLElement>('[data-fold]')!
        const move = fold.getAnimations()[0]!
        move.pause()
        move.currentTime = Number(move.effect!.getComputedTiming().duration) / 4
        const halfWay = fold.getBoundingClientRect().height
        press()
        await frame()
        const back = fold.getAnimations()[0]!
        back.pause()
        back.currentTime = 0
        const turned = fold.getBoundingClientRect().height
        back.finish()
        return { halfWay, turned }
      })
      expect(heights.halfWay).toBeGreaterThan(20)
      expect(Math.abs(heights.turned - heights.halfWay)).toBeLessThan(1)
      // Shut, its lines are gone.
      await expect(button).toHaveAttribute('aria-expanded', 'false')
      await expect(card.locator('[data-fold]')).toHaveCount(0)
    })
  })

  test('opens under the card without moving what the card already showed', async ({ page }) => {
    await page.emulateMedia({ reducedMotion: 'reduce' })
    await page.goto(EXAM)
    const card = page.locator('[data-objective="General Probability"]')
    await expect(card.getByText('of the exam')).toBeVisible()
    const shut = (await card.boundingBox())!.height
    await card.getByRole('button', { name: /General Probability/ }).click()
    await expect(card.locator('[data-fold="open"]')).toBeVisible()
    const open = await card.evaluate(el =>
      el.getBoundingClientRect().height - el.querySelector('[data-fold]')!.getBoundingClientRect().height)
    expect(Math.abs(open - shut)).toBeLessThan(1)
  })
})

test('a concept page keeps the figure\'s place before the figure arrives', async ({ page }) => {
  await page.route('**/Media/Figures/**', () => {})
  await page.goto('/wiki/concept/Bayes+Theorem')
  const figure = page.getByTestId('concept-page').locator('img[data-zoomable]').first()
  await expect(figure).toBeAttached()
  expect((await figure.boundingBox())!.height).toBeGreaterThan(200)
})
