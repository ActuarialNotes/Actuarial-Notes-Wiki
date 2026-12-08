import { expect, test } from './test'
import { signIn } from './fixtures/signedIn'

// The exam date at sign-up (roadmap G11; lib/signupExamPrompt.ts): a new
// account with no exams is asked for its exam and date once, wherever it
// lands, and the answer ends on Today.

test.use({ viewport: { width: 390, height: 844 } })

test.beforeEach(async ({ page }) => {
  await page.clock.setFixedTime(new Date('2026-11-23T10:00:00'))
})

test('a new account with no exams is asked for its exam, and lands on Today', async ({ page }) => {
  await signIn(page, { createdAt: '2026-11-23T09:00:00Z' })
  await page.goto('/wiki/concept/Conditional+Probability')
  const add = page.getByTestId('add-exam')
  await expect(add.getByRole('heading', { name: 'Add an exam' })).toBeVisible({ timeout: 30_000 })
  await add.getByRole('button', { name: /^Exam P\b/ }).click()
  const date = page.getByTestId('exam-date')
  await expect(date.getByRole('heading', { name: 'When is your exam?' })).toBeVisible()
  await date.getByRole('button', { name: 'Add Exam P' }).click()
  await expect(page).toHaveURL(/\/dashboard$/, { timeout: 30_000 })
  await expect(page.getByTestId('today-exam')).toHaveAccessibleName('Switch exam, Exam P', { timeout: 30_000 })
})

test('it asks once: closed, it is not asked again', async ({ page }) => {
  await signIn(page, { createdAt: '2026-11-23T09:00:00Z' })
  await page.goto('/dashboard')
  const add = page.getByTestId('add-exam')
  await expect(add.getByRole('heading', { name: 'Add an exam' })).toBeVisible({ timeout: 30_000 })
  await page.getByTestId('add-exam-close').click()
  await expect(add).toHaveCount(0)
  await page.reload()
  await expect(page.getByTestId('today-add-exam')).toBeVisible({ timeout: 30_000 })
  await expect(add).toHaveCount(0)
})

test('an older account, or one with an exam, is not asked', async ({ page }) => {
  await signIn(page)
  await page.goto('/dashboard')
  await expect(page.getByTestId('today-add-exam')).toBeVisible({ timeout: 30_000 })
  await expect(page.getByTestId('add-exam')).toHaveCount(0)
})
