import { test, expect, type Page } from './test'

// The placement quiz (lib/placement.ts): a card on Practice, for a reader with
// no exams, opens the exam list; Exam FM's two or three easy questions find
// where to start and lead to an exam question there. The exam date is asked after it, then the account.
const KEYS: Record<string, string> = { 'fm-cq-010': 'A', 'fm-cq-082': 'D', 'fm-cq-135': 'C', 'fm-cq-175': 'A', 'fm-cq-238': 'B' }

/** From the card on Practice, through the exam list, to Exam FM's quiz. */
async function openQuiz(page: Page) {
  await page.getByTestId('practice-placement-open').click()
  const list = page.getByTestId('choose-exam')
  await list.getByRole('button', { name: 'SOA', exact: true }).click()
  await list.getByRole('button', { name: /^Exam FM/ }).click()
}

async function answer(page: Page, id: string, right: boolean) {
  const card = page.getByTestId('placement-test')
  await expect(card).toHaveAttribute('data-question', id)
  await expect(page.getByTestId('placement-next')).toBeDisabled()
  await card.locator(`[data-option="${right ? KEYS[id] : 'unsure'}"]`).click()
  await page.getByTestId('placement-next').click()
}

/** Sits the one question the test led to, and steps past the celebrations. */
async function sitFirst(page: Page, option: string) {
  await page.getByTestId('placement-first').click()
  await expect(page).toHaveURL(/\/quiz\?ids=.*placement=1/)
  // No concept list and no second Start before it.
  await expect(page.getByRole('button', { name: `Option ${option}` })).toBeVisible()
  await expect(page.getByRole('button', { name: 'Start Quiz' })).toHaveCount(0)
  await page.getByRole('button', { name: `Option ${option}` }).click()
  await page.getByRole('button', { name: 'Check' }).click()
  await page.getByRole('button', { name: /Finish Quiz/i }).click()
  await expect(page).toHaveURL(/\/review/)
  const celebration = page.getByRole('dialog').getByRole('button', { name: /^(Continue|Later)$/ }).first()
  await celebration.click({ timeout: 4000 }).catch(() => {})
  await celebration.click({ timeout: 4000 }).catch(() => {})
}

test.describe('placement test', () => {
  test('on a phone, Next is in reach and each step opens at the top', async ({ page }) => {
    await page.setViewportSize({ width: 375, height: 667 })
    await page.goto('/')
    await openQuiz(page)
    await expect(page.getByTestId('placement-next')).toBeInViewport({ ratio: 1 })
    await answer(page, 'fm-cq-135', false)
    await answer(page, 'fm-cq-082', false)
    await answer(page, 'fm-cq-010', false)
    await expect(page.getByRole('heading', { name: 'Start with Time Value of Money' })).toBeInViewport({ ratio: 1 })
    expect(await page.getByRole('dialog').evaluate(el => el.scrollTop)).toBe(0)
    await expect(page.getByRole('button', { name: 'Start from the beginning' })).toHaveCount(0)
  })

  test('Practice shows the card, and only Exam FM can be chosen', async ({ page }) => {
    await page.goto('/')
    await expect(page.getByTestId('practice-placement')).toBeVisible()
    await expect(page.getByTestId('practice-add-exam')).toBeVisible()
    await expect(page.getByTestId('placement-test')).toHaveCount(0)
    await page.getByTestId('practice-placement-open').click()
    const list = page.getByTestId('choose-exam')
    for (const body of ['CAS', 'SOA']) {
      await list.getByRole('button', { name: body, exact: true }).click()
      await expect(list.getByRole('button', { name: /^Exam FM/ })).toBeEnabled()
      await expect(list.getByRole('button', { name: /^Exam P\b/ })).toBeDisabled()
    }
    // The CIA's list has no Exam FM: the popup never opens on it.
    await list.getByRole('button', { name: 'CIA', exact: true }).click()
    await expect(list.getByRole('button', { name: /^Exam FM/ })).toHaveCount(0)
    await page.keyboard.press('Escape')
    await page.getByTestId('practice-placement-open').click()
    await list.getByRole('button', { name: /^Exam FM/ }).click()
    await page.getByRole('button', { name: 'Back to the exams' }).click()
    await expect(list).toBeVisible()
    await page.keyboard.press('Escape')
    await expect(page.getByRole('dialog')).toHaveCount(0)
  })

  test('finds a start, opens a question there, then asks the date before the account', async ({ page }) => {
    await page.goto('/')
    await openQuiz(page)
    await expect(page.getByText('Question 1 of 2 or 3')).toBeVisible()
    await answer(page, 'fm-cq-135', true)
    await answer(page, 'fm-cq-238', false)
    await expect(page.getByText('Question 3 of 3')).toBeVisible()
    await answer(page, 'fm-cq-175', false)

    const result = page.getByTestId('placement-result')
    await expect(result.getByRole('heading', { name: 'Start with Bonds' })).toBeFocused()
    await expect(result.getByRole('listitem').filter({ hasText: 'Loans' })).toContainText('Answered right')
    await expect(result.getByRole('listitem').filter({ hasText: 'Time Value of Money' })).toContainText('Probably fine')
    await expect(result.getByRole('listitem').filter({ hasText: 'Bonds' })).toContainText('Start here')

    // Kept in the browser, and no level moved.
    await page.reload()
    await openQuiz(page)
    await expect(result.getByRole('heading', { name: 'Start with Bonds' })).toBeVisible()

    await sitFirst(page, 'B')
    const ask = page.getByTestId('exam-date-ask')
    const save = page.getByRole('dialog', { name: 'Save your progress' })
    await expect(ask.getByRole('heading', { name: 'When is your Exam FM?' })).toBeVisible()
    await page.waitForTimeout(1000)
    await expect(save).toHaveCount(0)
    await ask.getByRole('button').first().click()
    await expect(save).toBeVisible()
    await save.getByRole('button', { name: 'Not now' }).click()
    await expect(page.getByTestId('exam-date-saved')).toBeVisible()

    // The exam is theirs: Practice opens on it, and the test is gone.
    await page.goto('/')
    await expect(page.getByTestId('practice-quiz')).toBeVisible()
    await expect(page.getByTestId('practice-placement')).toHaveCount(0)

    // Today's Learn begins on the objective it found.
    await page.goto('/dashboard')
    await expect(page.getByTestId('today')).toBeVisible()
    const learn = () => page.evaluate(() => {
      for (let i = 0; i < localStorage.length; i++) {
        try {
          const value = JSON.parse(localStorage.getItem(localStorage.key(i)!) ?? '') as { learn?: string[]; fix?: string[] } | null
          if (value?.learn?.length && value.fix) return value.learn
        } catch { /* not a session */ }
      }
      return []
    })
    await expect.poll(learn, { timeout: 30_000 }).not.toEqual([])
    const first = await learn()
    // The question the test led to isn't the day's work already done.
    await expect(page.getByText("You finished today's session")).toHaveCount(0)
    // Exam FM opens on Present Value; this reader starts at Bonds.
    expect(first).not.toContain('Present Value')
    expect(first.join(', ')).toMatch(/Bond|Coupon|Redemption|Face Value|Book Value|Premium|Discount/)
  })

  test('"Not sure yet" adds the exam with no date', async ({ page }) => {
    await page.goto('/')
    await openQuiz(page)
    await answer(page, 'fm-cq-135', true)
    await answer(page, 'fm-cq-238', true)
    await expect(page.getByRole('heading', { name: 'Start with a mix' })).toBeVisible()
    await sitFirst(page, 'B')
    await page.getByTestId('exam-date-ask').getByRole('button', { name: 'Not sure yet' }).click()
    await expect(page.getByRole('dialog', { name: 'Save your progress' })).toBeVisible()
    await page.goto('/')
    await expect(page.getByTestId('practice-exam')).toHaveAttribute('aria-label', 'Switch exam, Exam FM')
  })

  test('can be taken again or left for the beginning', async ({ page }) => {
    await page.goto('/')
    await openQuiz(page)
    await answer(page, 'fm-cq-135', false)
    await answer(page, 'fm-cq-082', true)
    await expect(page.getByRole('heading', { name: 'Start with Loans' })).toBeVisible()
    await page.getByRole('button', { name: 'Take it again' }).click()
    await expect(page.getByTestId('placement-test')).toHaveAttribute('data-question', 'fm-cq-135')
    await answer(page, 'fm-cq-135', false)
    await answer(page, 'fm-cq-082', true)
    await page.getByRole('button', { name: 'Start from the beginning' }).click()
    await expect(page).toHaveURL(/ids=fm-an-001/)
  })
})
