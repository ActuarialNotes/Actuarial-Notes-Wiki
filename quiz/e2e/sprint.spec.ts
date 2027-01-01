import { test, expect, type Page } from './test'
import { studying } from './fixtures/visitor'

// Sprints (docs/sprints.md): 90 seconds of one-step calculations. The clock is
// the test's own, so a sprint runs out when the test says so.

const KEY = 'actuarial_sprints_v1'

/** Exam FM, whose Interest and principal sprint asks four things the page alone gives the answer to. */
async function onFm(page: Page, record: Record<string, unknown> = {}) {
  await studying(page, [{ exam_id: 'FM' }])
  await page.addInitScript(([key, extra]) => {
    if (localStorage.getItem(key as string)) return
    localStorage.setItem(key as string, JSON.stringify({
      FM: { clock: true, bests: {}, runs: [], times: {}, ...(extra as object) },
    }))
  }, [KEY, record] as const)
}

/**
 * The test's own clock, with a frame every 240 ms: a sprint counts at most
 * 250 ms a frame, and 90 seconds of 60 a second is slow to simulate.
 */
async function ownClock(page: Page, time?: string) {
  await page.clock.install(time ? { time } : undefined)
  await page.addInitScript(() => {
    window.requestAnimationFrame = cb => window.setTimeout(() => cb(performance.now()), 240)
    window.cancelAnimationFrame = id => window.clearTimeout(id)
  })
}

const card = (page: Page, set = 'fm-payment-split') => page.getByTestId(`sprint-card-${set}`)

/** From the Sprints screen, the Interest and principal sprint begun. */
async function start(page: Page) {
  await card(page).click()
  await page.getByRole('button', { name: 'Start sprint' }).click()
  await expect(page.getByTestId('sprint')).toBeVisible()
}

/** What is on screen, answered. */
async function answerOf(page: Page): Promise<number> {
  await expect(page.getByTestId('sprint-ask')).toBeVisible()
  const [a, b] = (await page.getByTestId('sprint').locator('dd').allInnerTexts()).map(t => parseFloat(t.replace(/,/g, '')))
  const ask = await page.getByTestId('sprint-ask').innerText()
  if (ask.includes('Interest due')) return a! * b! / 100
  if (ask.includes('Principal in the next')) return a! * (100 + b!) / 100
  return a! - b!
}

async function answer(page: Page, value: number) {
  await page.keyboard.type(String(value))
  await page.keyboard.press('Enter')
}

/** Answered right, and on past the popup. */
async function answerRight(page: Page) {
  await answer(page, await answerOf(page))
  await expect(page.getByTestId('sprint-right')).toBeVisible()
  await page.keyboard.press('Enter')
  await expect(page.getByTestId('sprint-right')).toHaveCount(0)
}

const stored = (page: Page) => page.evaluate(k => JSON.parse(localStorage.getItem(k)!).FM, KEY)

test.describe('Sprints', () => {
  test('from Practice, through a miss, to the results and the day’s streak', async ({ page }) => {
    await ownClock(page)
    await onFm(page, { bests: { 'fm-payment-split': 3 } })
    await page.goto('/')
    await expect(page.getByTestId('practice-sprints-count')).toHaveText('90 seconds')
    await page.getByTestId('practice-sprints-open').click()
    // A card has no formulas on it; the popup it opens has them all.
    await expect(card(page)).toContainText('0 of 4 automatic')
    await expect(page.getByTestId('sprints').locator('.katex')).toHaveCount(0)
    await card(page).click()
    const popup = page.getByRole('dialog', { name: 'Interest and principal' })
    await expect(popup.getByTestId('sprints-automatic')).toHaveText('0 of 4 automatic · Best 3 right')
    await expect(popup.getByTestId('sprint-skill')).toHaveCount(4)
    await expect(popup.locator('.katex')).toHaveCount(4)
    await popup.getByRole('button', { name: 'Start sprint' }).click()

    await expect(page.getByTestId('sprint')).toBeVisible()
    await expect(page.getByRole('navigation', { name: 'Places' })).toHaveCount(0)
    for (let i = 0; i < 5; i++) await answerRight(page)

    // A miss shows the working and holds the clock.
    const right = await answerOf(page)
    await answer(page, 7777777)
    const miss = page.getByTestId('sprint-miss')
    await expect(miss).toContainText('7777777')
    await expect(miss).toContainText(right.toLocaleString('en-US'))
    await page.clock.runFor(200_000)
    await expect(miss).toBeVisible()
    // The concept opens over the sprint, and Enter is not Next while it is read.
    await miss.getByRole('button').click()
    await expect(page.locator('html[data-concept-split-open]')).toHaveCount(1)
    await page.keyboard.press('Escape')
    await expect(page.locator('html[data-concept-split-open]')).toHaveCount(0)
    await page.getByRole('button', { name: 'Next', exact: true }).click()
    await answerRight(page)

    await page.clock.runFor(95_000)
    const results = page.getByTestId('sprint-results')
    await expect(results.getByRole('heading', { level: 1 })).toHaveText('6 right')
    await expect(page.getByTestId('sprint-best')).toHaveText('Your best yet. It was 3.')
    await expect(results.getByRole('heading', { name: 'To fix' })).toBeVisible()
    await page.clock.runFor(2_000)
    await page.getByRole('dialog', { name: '1 day streak' }).getByRole('button', { name: 'Continue' }).click()

    const record = await stored(page)
    expect(record.bests).toEqual({ 'fm-payment-split': 6 })
    expect(record.runs[0].marks).toEqual([true, true, true, true, true, false, true])

    await page.goto('/')
    await expect(page.getByTestId('practice-last-sprint')).toContainText('Last sprint · Today')
    await expect(page.getByTestId('practice-last-sprint')).toContainText('6 right')
  })

  test('the streak popup’s week ticks every day the streak counts', async ({ page }) => {
    // A Saturday, on a streak begun on Monday with Thursday kept by a freeze.
    await ownClock(page, '2026-12-26T12:00:00')
    await onFm(page)
    await page.addInitScript(() => {
      localStorage.setItem('actuarial_streak_state', JSON.stringify({ currentStreak: 4, longestStreak: 4, lastActiveDay: '2026-12-25', freezes: 1 }))
      localStorage.setItem('actuarial_streak_frozen_days', JSON.stringify(['2026-12-24']))
    })
    await page.goto('/practice/sprints')
    await start(page)
    for (let i = 0; i < 5; i++) await answerRight(page)
    await page.clock.runFor(95_000)
    const popup = page.getByRole('dialog', { name: '5 day streak' })
    await expect(popup.getByRole('list', { name: 'This week: 5 days studied' })).toBeVisible()
    await expect(popup.getByRole('listitem', { name: 'Thu, Dec 24, kept by a streak freeze' })).toBeVisible()
  })

  test('a right answer’s popup, and the formula from it and while answering', async ({ page }) => {
    await ownClock(page)
    await onFm(page)
    await page.goto('/practice/sprints')
    await start(page)

    // While answering, the formula takes the keypad's place, the concept isn't named and the clock runs.
    const right = await answerOf(page)
    const clock = page.getByTestId('sprint-clock')
    const seconds = async () => Number((await clock.innerText()).split(':').reduce((m, s) => String(Number(m) * 60 + Number(s))))
    await page.getByRole('button', { name: 'Formula' }).click()
    await expect(page.getByTestId('sprint-formula').locator('.katex')).toBeVisible()
    await expect(page.getByTestId('sprint')).not.toContainText(/Amortization Schedule/)
    const from = await seconds()
    await page.clock.runFor(5_000)
    expect(await seconds()).toBeLessThanOrEqual(from - 4)

    // Typed with the formula still open; the popup says the answer and moves on by itself.
    await answer(page, right)
    const popup = page.getByTestId('sprint-right')
    await expect(popup).toContainText('Correct')
    await expect(popup).toContainText(right.toLocaleString('en-US'))
    await page.clock.runFor(2_000)
    await expect(popup).toHaveCount(0)

    // Its formula holds the sprint until Next.
    await answer(page, await answerOf(page))
    await page.getByRole('button', { name: 'Formula' }).click()
    await expect(popup.locator('.katex')).toBeVisible()
    await page.clock.runFor(200_000)
    await expect(page.getByText('Paused')).toBeVisible()
    await popup.getByRole('button').click()
    await expect(page.locator('html[data-concept-split-open]')).toHaveCount(1)
    await page.keyboard.press('Escape')
    await expect(page.locator('html[data-concept-split-open]')).toHaveCount(0)
    await page.getByRole('button', { name: 'Next', exact: true }).click()
    await expect(page.getByRole('group', { name: 'Keypad' })).toBeVisible()
    await expect(clock).toBeVisible()
  })

  test('fewer than five right keeps no streak, and what was on screen isn’t counted', async ({ page }) => {
    await ownClock(page)
    await onFm(page)
    await page.goto('/practice/sprints')
    await start(page)
    await answerRight(page)
    await page.keyboard.type('12')
    await page.clock.runFor(95_000)
    await expect(page.getByTestId('sprint-results').getByRole('heading', { level: 1 })).toHaveText('1 right')
    await page.clock.runFor(3_000)
    await expect(page.getByRole('dialog')).toHaveCount(0)
    expect((await stored(page)).runs[0].marks).toEqual([true])

    // Go again starts a new one; the cross leaves it unrecorded.
    await page.getByRole('button', { name: 'Go again' }).click()
    await answerRight(page)
    await page.getByRole('link', { name: 'Stop the sprint' }).click()
    await expect(page.getByTestId('sprints')).toBeVisible()
    expect((await stored(page)).runs).toHaveLength(1)
  })

  test('no clock is fifteen calculations, and leaves the best alone', async ({ page }) => {
    await onFm(page, { bests: { 'fm-payment-split': 3 } })
    await page.goto('/practice/sprints')
    await card(page).click()
    await page.getByRole('switch', { name: '90-second clock' }).click()
    await page.getByRole('button', { name: 'Start sprint' }).click()
    await expect(page.getByTestId('sprint-clock')).toHaveText('1 of 15')
    for (let i = 0; i < 15; i++) await answerRight(page)
    await expect(page.getByTestId('sprint-results').getByRole('heading', { level: 1 })).toHaveText('15 right')
    await expect(page.getByTestId('sprint-best')).toHaveCount(0)
    expect((await stored(page)).bests).toEqual({ 'fm-payment-split': 3 })
  })

  test('on a phone: a card for each sprint, by objective, and the keypad types', async ({ page }) => {
    await page.setViewportSize({ width: 360, height: 640 })
    await studying(page, [{ exam_id: 'P' }])
    await page.goto('/practice/sprints')
    await expect(page.getByTestId('sprints').getByRole('heading', { level: 2 })).toHaveText([
      'What you should know first', 'General Probability', 'Univariate Random Variables', 'Multivariate Random Variables', 'All objectives',
    ])
    for (const set of ['basic-maths', 'derivatives', 'p-counting', 'mixed']) await expect(card(page, set)).toBeVisible()
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(360)
    // What a sprint is waits behind the info button.
    await expect(page.getByText('one-step calculations')).toHaveCount(0)
    await page.getByRole('button', { name: 'How Sprints work' }).click()
    const info = page.getByRole('dialog', { name: 'How Sprints work' })
    await expect(info).toContainText('five times in a row')
    await page.keyboard.press('Escape')
    await expect(info).toHaveCount(0)
    // Basic maths asks nothing with a concept page, and the sprint keeps its address.
    await card(page, 'basic-maths').click()
    await page.getByRole('button', { name: 'Start sprint' }).click()
    await expect(page).toHaveURL(/set=basic-maths/)
    // The address changes before the sprint is there to take a key.
    await expect(page.getByTestId('sprint')).toBeVisible()
    await page.keyboard.type('7777777')
    await page.keyboard.press('Enter')
    await expect(page.getByTestId('sprint-miss').locator('.katex').first()).toBeVisible()
    await expect(page.getByTestId('sprint-miss').getByRole('button')).toHaveCount(0)
    await page.getByRole('button', { name: 'Next', exact: true }).click()

    const check = page.getByRole('button', { name: 'Check' })
    await expect(check).toBeDisabled()
    const pad = page.getByRole('group', { name: 'Keypad' })
    for (const k of ['Point', '4', '2', 'Delete']) await pad.getByRole('button', { name: k, exact: true }).click()
    await expect(page.getByTestId('sprint-typed')).toHaveText('.4')
    await expect(check).toBeInViewport()
    await expect(page.getByTestId('sprint').locator('dt').first()).toBeInViewport()
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(360)
  })

  test('an exam with no skills has no card, and says so by its address', async ({ page }) => {
    await studying(page, [{ exam_id: 'CAS-5' }])
    await page.goto('/')
    await expect(page.getByTestId('practice-quiz')).toBeVisible()
    await expect(page.getByTestId('practice-sprints')).toHaveCount(0)
    await page.goto('/practice/sprints')
    await expect(page.getByText('Sprints cover Exams P and FM so far.')).toBeVisible()
  })
})
