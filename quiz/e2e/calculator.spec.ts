import { test, expect, type Page } from './test'
import { studying } from './fixtures/visitor'

// The calculator keys beside a worked example (docs/calculator.md), on the
// concept page and in the reader. Nothing about the calculator shows until the
// example is unfolded.

const EXAMPLE = /At an effective annual rate of 7%/

async function openPresentValue(page: Page) {
  await studying(page, [{ exam_id: 'FM' }])
  await page.goto('/wiki/concept/Present+Value')
  const example = page.getByRole('button', { name: EXAMPLE })
  await expect(example).toBeVisible()
  return example
}

const opener = (page: Page) => page.getByRole('button', { name: 'On your calculator' })
const screen = (page: Page) => page.getByTestId('calculator-screen')

test.describe('calculator keys', () => {
  test('the button shows only while the example is unfolded', async ({ page }) => {
    const example = await openPresentValue(page)
    await expect(opener(page)).toHaveCount(0)
    await example.click()
    await expect(opener(page)).toHaveCount(1)
    await expect(page.getByTestId('calculator')).toHaveCount(0)

    await opener(page).click()
    await expect(page.getByTestId('calculator')).toBeVisible()
    // Folding the example puts the calculator away, and it comes back closed.
    await example.click()
    await expect(page.getByTestId('calculator')).toHaveCount(0)
    await expect(opener(page)).toHaveCount(0)
    await example.click()
    await expect(opener(page)).toHaveCount(1)
    await expect(page.getByTestId('calculator')).toHaveCount(0)
  })

  test('Exam FM opens on the BA II Plus, and its keys reach the answer', async ({ page }) => {
    await (await openPresentValue(page)).click()
    await opener(page).click()
    await expect(page.getByRole('radio', { name: 'BA II Plus' })).toBeChecked()
    const calculator = page.getByTestId('calculator')
    for (const key of ['2nd', 'FV', '6', 'N', '7', 'IY', '5', '0', '0', '0', 'FV']) {
      await calculator.locator(`[data-key="${key}"]`).click()
    }
    await page.getByRole('button', { name: 'Next key', exact: true }).click()
    await expect(screen(page)).toContainText('COMPUTE')
    await page.getByRole('button', { name: 'Next key', exact: true }).click()
    await expect(screen(page)).toContainText('PV= -3,331.71')
    await expect(page.getByTestId('calculator-result')).toContainText('3,331.71')

    await page.getByRole('radio', { name: 'TI-30XS' }).click()
    await page.getByRole('button', { name: 'Play the keys' }).click()
    await expect(screen(page)).toContainText('3331.71')
    // The choice is kept for the next example.
    await page.reload()
    await page.getByRole('button', { name: EXAMPLE }).click()
    await opener(page).click()
    await expect(page.getByRole('radio', { name: 'TI-30XS' })).toBeChecked()
  })

  test('says when a key is wrong and when a setting is', async ({ page }) => {
    await (await openPresentValue(page)).click()
    await opener(page).click()
    const calculator = page.getByTestId('calculator')
    await calculator.locator('[data-key="8"]').click()
    await expect(page.getByText('That isn’t the next key.')).toBeVisible()
    await page.getByRole('button', { name: 'Take it back' }).click()
    await expect(page.getByText('That isn’t the next key.')).toHaveCount(0)

    await page.getByRole('button', { name: 'Reset, as at the exam door' }).click()
    await expect(page.getByText('P/Y is 12. These keys need P/Y to be 1.')).toBeVisible()
    await page.getByRole('button', { name: 'Set it up' }).click()
    await expect(page.getByText('P/Y is 12.')).toHaveCount(0)
    await page.getByRole('button', { name: 'Play the keys' }).click()
    await expect(page.getByTestId('calculator-result')).toContainText('as in the example')
  })

  test('takes the computer’s own keys, and Escape closes it alone', async ({ page }) => {
    await studying(page, [{ exam_id: 'FM' }])
    await page.goto('/wiki/exam/Exam+FM-2+(SOA)?concept=Present+Value')
    const reader = page.locator('.concept-popup-aside')
    await reader.getByRole('button', { name: EXAMPLE }).click()
    await opener(page).click()
    await page.getByTestId('calculator').locator('[data-key="6"]').click()
    await page.keyboard.type('+4')
    await page.keyboard.press('Enter')
    await expect(screen(page)).toContainText('10')
    // The reader's own controls stay clear of the calculator.
    await reader.getByRole('button', { name: /^Close/ }).last().click({ trial: true })
    await page.keyboard.press('Escape')
    await expect(page.getByTestId('calculator')).toHaveCount(0)
    await expect(reader).toBeVisible()
    await reader.getByRole('button', { name: EXAMPLE }).click()
    await expect(opener(page)).toHaveCount(0)
  })

  test('on a phone the screen stays and the keypad unfolds', async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 })
    await (await openPresentValue(page)).click()
    await opener(page).click()
    await expect(screen(page)).toBeVisible()
    await expect(page.locator('[data-key="CPT"]')).toBeHidden()
    await page.getByRole('button', { name: 'Show keypad' }).click()
    await expect(page.locator('[data-key="CPT"]')).toBeVisible()
    await expect(page.getByTestId('calculator-steps').locator('[aria-current]')).toBeInViewport({ ratio: 1 })
    await page.getByRole('button', { name: 'Hide keypad' }).click()
    await page.getByRole('button', { name: 'Play the keys' }).click()
    await expect(page.getByTestId('calculator-result')).toBeInViewport()
    const overflow = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth)
    expect(overflow).toBe(0)
  })

  test('an example with no shortcut has no button, nor does another exam’s', async ({ page }) => {
    await studying(page, [{ exam_id: 'FM' }])
    await page.goto('/wiki/concept/Discount+Rate')
    const example = page.getByRole('button', { name: /rate of discount in year 3/ })
    await example.click()
    await expect(example).toHaveAttribute('aria-expanded', 'true')
    await page.waitForTimeout(500)
    await expect(opener(page)).toHaveCount(0)
  })
})

// The calculator in a quiz: blank from More while answering, and a question's
// keys only once its answer has been checked.
test.describe('the calculator in a quiz', () => {
  // Played keys land at once rather than one by one.
  test.beforeEach(({ page }) => page.emulateMedia({ reducedMotion: 'reduce' }))

  async function openQuestion(page: Page, query = 'ids=fm-187&reveal=during') {
    await page.goto(`/quiz?${query}`)
    const start = page.getByRole('button', { name: 'Start Quiz' })
    const option = page.getByRole('button', { name: 'Option E' })
    await expect(start.or(option).first()).toBeVisible()
    if (await start.isVisible()) await start.click()
    await expect(option).toBeVisible()
    return option
  }
  const toggle = async (page: Page, name: string) => {
    await page.getByRole('button', { name: 'More', exact: true }).click()
    await page.getByRole('button', { name }).click()
  }
  const key = (page: Page, id: string) => page.getByTestId('calculator').locator(`[data-key="${id}"]`)

  test('opens blank from More, and is kept while it is put away', async ({ page }) => {
    await openQuestion(page)
    await expect(opener(page)).toHaveCount(0)
    await toggle(page, 'Open the calculator')
    await expect(page.getByRole('region', { name: 'BA II Plus calculator' })).toBeVisible()
    // Ready to type on, and its Enter is not the question's.
    await page.keyboard.type('12*12')
    await page.keyboard.press('Enter')
    await expect(screen(page)).toContainText('144')
    await expect(page.getByRole('button', { name: 'Check' })).toBeDisabled()
    // No keys to follow before the answer is in.
    await expect(page.getByTestId('calculator-steps')).toHaveCount(0)

    await toggle(page, 'Close the calculator')
    await expect(page.getByTestId('calculator')).toHaveCount(0)
    await toggle(page, 'Open the calculator')
    await expect(screen(page)).toContainText('144')
    await page.getByRole('button', { name: 'Use the TI-30XS' }).click()
    await expect(page.getByRole('region', { name: 'TI-30XS calculator' })).toBeVisible()
  })

  test('a solution has the keys, and they land on the answer', async ({ page }) => {
    await (await openQuestion(page)).click()
    await expect(opener(page)).toHaveCount(0)
    await page.getByRole('button', { name: 'Check' }).click()
    await opener(page).click()
    await page.getByRole('button', { name: 'Play the keys' }).click()
    await expect(page.getByTestId('calculator-result')).toContainText('E) 202, as in the solution.')
  })

  test('answers held to the end hold the keys too, and the review has them', async ({ page }) => {
    await (await openQuestion(page, 'ids=fm-187&reveal=end')).click()
    await page.getByRole('button', { name: 'Check' }).click()
    const finish = page.getByRole('button', { name: /Finish/ })
    await expect(finish).toBeVisible()
    await expect(opener(page)).toHaveCount(0)
    await finish.click()
    await expect(page).toHaveURL(/\/review/)
    // The ceremony, the streak, Rewards and the save prompt play first.
    const prompt = page.getByRole('dialog', { name: 'Save your progress' })
    const celebration = page.getByRole('dialog').getByRole('button', { name: /^(Continue|Later)$/ }).first()
    await expect(async () => {
      if (await prompt.isVisible()) return
      if (await celebration.isVisible()) await celebration.click()
      await expect(prompt).toBeVisible({ timeout: 1000 })
    }).toPass({ timeout: 20000 })
    await prompt.getByRole('button', { name: 'Not now' }).click()
    await expect(page.getByRole('dialog')).toHaveCount(0)
    await page.getByRole('button', { name: /^Question 1, / }).first().click()
    const popup = page.getByRole('dialog', { name: 'Question review' })
    await popup.getByRole('button', { name: 'On your calculator' }).click()
    await page.getByRole('button', { name: 'Play the keys' }).click()
    await expect(page.getByTestId('calculator-result')).toContainText('E) 202')
    // Escape on the calculator closes it and leaves the question open.
    await key(page, '7').click()
    await page.keyboard.press('Escape')
    await expect(page.getByTestId('calculator')).toHaveCount(0)
    await expect(popup).toBeVisible()
  })

  test('on a phone, Check stays above the calculator’s screen', async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 })
    await (await openQuestion(page)).click()
    await toggle(page, 'Open the calculator')
    await expect(key(page, 'CPT')).toBeVisible()
    await page.getByRole('button', { name: 'Hide keypad' }).click()
    await page.getByRole('button', { name: 'Check' }).click()
    await opener(page).click()
    // One calculator at a time: the solution's keys take the blank one's place.
    await expect(page.getByTestId('calculator')).toHaveCount(1)
    await page.getByRole('button', { name: 'Play the keys' }).click()
    await expect(page.getByTestId('calculator-result')).toContainText('E) 202')
  })

  // An iPhone in Safari with its bars showing, a small phone, and one on its side.
  for (const [width, height] of [[393, 693], [375, 553], [320, 568], [844, 340]]) {
    test(`the whole calculator fits a ${width} by ${height} phone`, async ({ page }) => {
      await page.setViewportSize({ width, height })
      await openQuestion(page)
      await toggle(page, 'Open the calculator')
      const calculator = page.getByTestId('calculator')
      for (const other of ['TI-30XS', 'BA II Plus']) {
        await expect(calculator).toBeInViewport({ ratio: 1 })
        expect(await calculator.evaluate(el => el.scrollHeight - el.clientHeight)).toBeLessThanOrEqual(0)
        for (const button of await calculator.getByRole('button').all()) await expect(button).toBeInViewport({ ratio: 1 })
        await key(page, '0').click()
        await calculator.getByRole('button', { name: `Use the ${other}` }).click()
      }
    })
  }
})
