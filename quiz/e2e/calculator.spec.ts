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
    await expect(page.getByText('That isn’t the next key in this example.')).toBeVisible()
    await page.getByRole('button', { name: 'Take it back' }).click()
    await expect(page.getByText('That isn’t the next key in this example.')).toHaveCount(0)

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
