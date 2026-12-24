import { expect, test } from './test'

// Learning Progress and the level that opens it read the same record, signed
// out as well as in (hooks/useConceptLearningHistory.ts).

test.use({ viewport: { width: 390, height: 844 } })

test('a visitor’s answers show in Learning Progress', async ({ page }) => {
  await page.goto('/quiz?ids=p-901&mode=quiz&reveal=during')
  await page.getByRole('button', { name: 'Start Quiz' }).click({ timeout: 30_000 })
  await page.getByRole('button', { name: 'Option B' }).click()
  await page.getByRole('button', { name: 'Check' }).click()
  await page.getByRole('button', { name: /Finish Quiz/i }).click()
  await expect(page).toHaveURL(/\/review/)

  await page.goto('/wiki/concept/Exponential+Distribution?from=p-1')
  await page.getByRole('button', { name: /^Level 1.*Open Learning Progress/ }).click()
  const progress = page.getByRole('dialog', { name: /^Learning Progress/ })
  await expect(progress).toContainText('1level')
  await expect(progress).toContainText('100%')
  await expect(progress.getByTestId('attempted-question')).toHaveCount(1)
  await expect(progress).not.toContainText('No answers on this concept yet')
})

test('a level kept without its answers still leads Learning Progress', async ({ page }) => {
  await page.addInitScript(() => {
    const at = new Date(Date.now() - 86_400_000).toISOString()
    localStorage.setItem('actuarial_local_mastery_v1', JSON.stringify({
      'CAS-6::Margin for Adverse Deviations': {
        user_id: 'guest', exam_id: 'CAS-6', concept_slug: 'Margin for Adverse Deviations', state: 'level1',
        correct_count: 1, incorrect_streak: 0, hard_correct_count: 0, points: 1, level_up_at: at,
        last_correct_at: at, last_attempted_at: at,
      },
    }))
  })
  await page.goto('/wiki/concept/Margin+for+Adverse+Deviations')
  await page.getByRole('button', { name: /^Level 1.*Open Learning Progress/ }).click()
  const progress = page.getByRole('dialog', { name: /^Learning Progress/ })
  await expect(progress).toContainText('1level')
  await expect(progress).not.toContainText('No answers on this concept yet')
})
