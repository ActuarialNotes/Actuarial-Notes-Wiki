import { test, expect } from './test'
import { signIn } from './fixtures/signedIn'

/**
 * The code keyboard (components/project/CodeKeyboard.tsx) in the PCPA
 * workspace, on a phone: the editor and the console are 16px, so iOS doesn't
 * zoom into them, and while either has the focus a row of code keys sits
 * above the phone's keyboard. R and Python are never started.
 */

test.use({ viewport: { width: 390, height: 844 }, hasTouch: true, isMobile: true })

test.beforeEach(async ({ page }) => {
  await signIn(page, { pro: true })
  await page.goto('/project')
  await page.getByRole('button', { name: 'New project' }).first().click()
  await page.getByRole('dialog', { name: 'New project' }).getByRole('button', { name: /Small Business Claim Frequency/ }).click()
  const sheet = page.getByRole('dialog', { name: 'Small Business Claim Frequency' })
  await sheet.getByRole('radio', { name: /^Practice/ }).click()
  await sheet.getByRole('button', { name: 'Start project' }).click()
  await page.getByTestId('overview-continue').click()
  await page.getByRole('radio', { name: 'Workspace' }).click()
})

test('types code into the editor from the keys, at 16px', async ({ page }) => {
  await page.getByRole('radio', { name: 'Files' }).click()
  await page.getByRole('navigation', { name: 'Project files' }).getByText(/^analysis\.(R|py)$/).click()
  const editor = page.locator('.cm-content')
  await expect(page.getByTestId('code-keyboard')).toHaveCount(0)
  await editor.tap()
  await page.keyboard.press('ControlOrMeta+End')
  const keys = page.getByTestId('code-keyboard')
  await expect(keys).toBeVisible()
  expect(await editor.evaluate(el => getComputedStyle(el).fontSize)).toBe('16px')

  await page.keyboard.press('Enter')
  await keys.getByRole('button', { name: /^First rows/ }).tap()
  // The field is selected, so typing replaces it.
  await page.keyboard.type('train')
  await expect(editor).toContainText(/head\(train\)|train\.head\(\)/)
  await keys.getByRole('button', { name: 'Run line' }).isVisible()
})

test('fills the console prompt from phrases and names, and keeps quotes straight', async ({ page }) => {
  await page.getByRole('radio', { name: 'Console' }).click()
  const prompt = page.getByRole('textbox', { name: 'R prompt' })
  await prompt.tap()
  expect(await prompt.evaluate(el => getComputedStyle(el).fontSize)).toBe('16px')
  const keys = page.getByTestId('code-keyboard')
  await expect(keys).toBeVisible()

  await keys.getByRole('button', { name: /^Read a CSV/ }).tap()
  await expect(prompt).toHaveValue('df <- read.csv("data/file.csv")')
  await keys.getByRole('button', { name: 'names', exact: true }).tap()
  const file = keys.getByRole('button', { name: /^File data\// }).first()
  await prompt.press('ControlOrMeta+a')
  await file.tap()
  await expect(prompt).toHaveValue(/^"data\/.+\.csv"$/)

  await prompt.fill('')
  await prompt.pressSequentially('print(“hi”)')
  await expect(prompt).toHaveValue('print("hi")')
  await expect(prompt).toBeFocused()
})
