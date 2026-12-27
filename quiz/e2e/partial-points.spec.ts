import { expect, test } from './test'

// A written question short of full marks earns its concepts their share of the
// points (lib/masteryCredit.ts, `pointsEarned`), and stays a question to fix.

test.use({ viewport: { width: 390, height: 844 } })

test('7 of 8 points moves the question’s main concept to Level 1', async ({ page }) => {
  await page.goto('/quiz?ids=cp311-2026mar-q4&mode=quiz&reveal=during')
  await page.getByRole('button', { name: 'Start Quiz' }).click()
  const boxes = page.getByRole('textbox')
  await expect(boxes).toHaveCount(4)
  for (const box of await boxes.all()) await box.fill('An answer.')
  await page.getByRole('button', { name: 'Check' }).click()

  // Parts of 1, 2, 3 and 2 points: Partial on the second leaves 7 of 8.
  const grades = page.getByRole('group', { name: /^Grade your answer to part/ })
  await expect(grades).toHaveCount(4)
  for (const [i, grade] of ['Full', 'Partial', 'Full', 'Full'].entries()) {
    await grades.nth(i).getByRole('button', { name: new RegExp(`^${grade} `) }).click()
  }
  await page.getByRole('button', { name: 'Finish Quiz' }).click()
  await expect(page).toHaveURL(/\/review/)

  const concepts = page.getByTestId('your-concepts').getByRole('listitem')
  await expect(concepts.filter({ hasText: 'Value Chain Analysis' })).toContainText('+1')
  await expect(page.getByText('of 8 points')).toBeVisible()
  await expect(page.getByRole('button', { name: 'Fix this 1' })).toBeAttached()

  const saved = await page.evaluate(() => JSON.parse(localStorage.getItem('actuarial_local_mastery_v1') ?? '{}'))
  const main = Object.values(saved as Record<string, { concept_slug: string; state: string; points: number }>)
    .find(r => r.concept_slug === 'Value Chain Analysis')
  expect(main).toMatchObject({ state: 'level1', points: 1 })
})
