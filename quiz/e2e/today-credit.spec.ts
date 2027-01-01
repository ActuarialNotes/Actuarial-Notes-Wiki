import { expect, test } from './test'
import type { Page } from '@playwright/test'

// An exam practiced and then added: what was got right counts towards its
// first session, whichever concepts it was on (`buildCreditedSession`).

test.use({ viewport: { width: 390, height: 844 } })

// Neither is among the first concepts the syllabus teaches.
async function practice(page: Page, ids: string[]) {
  await page.clock.setFixedTime(new Date('2026-11-23T10:00:00'))
  await page.addInitScript(() => {
    localStorage.setItem('actuarial_session_length_v1', JSON.stringify({ everyDay: 25 }))
  })
  await page.goto('/')
  await page.evaluate(list => sessionStorage.setItem('actuarial_selected_ids', JSON.stringify(list)), ids)
  await page.goto('/quiz?selection=stored&exam=Exam+P')
  const startQuiz = page.getByRole('button', { name: 'Start Quiz' })
  const check = page.getByRole('button', { name: 'Check', exact: true })
  await expect(startQuiz.or(check).first()).toBeVisible({ timeout: 30_000 })
  if (await startQuiz.isVisible()) await startQuiz.click()
  for (let i = 0; i < ids.length; i++) {
    const answer = await page.evaluate(() => {
      const questions = JSON.parse(localStorage.getItem('actuarial_quiz_questions_v1')!) as { answer: string }[]
      const { currentIndex } = JSON.parse(localStorage.getItem('actuarial_quiz_session_v1')!) as { currentIndex: number }
      return questions[currentIndex].answer
    })
    await page.getByRole('button', { name: `Option ${answer}` }).click()
    await check.click()
    await page.getByRole('button', { name: i === ids.length - 1 ? /Finish Quiz/i : /^Next/ }).first().click()
  }
  await expect(page).toHaveURL(/\/review/)
}

async function addExamP(page: Page) {
  await page.goto('/dashboard')
  await page.getByTestId('today-add-exam').click({ timeout: 30_000 })
  await page.getByTestId('add-exam').getByRole('button', { name: /^Exam P\b/ }).click()
  await page.getByTestId('exam-date').getByRole('button', { name: 'Add Exam P' }).click()
  await page.getByTestId('exam-added-cover').getByRole('button', { name: 'Stay here' }).click({ timeout: 30_000 })
  await expect(page.getByTestId('today-exam')).toHaveAccessibleName('Switch exam, Exam P', { timeout: 30_000 })
}

const kept = (page: Page) => page.evaluate(() => {
  const raw = localStorage.getItem('actuarial_today_session_v1:visitor:P')
  return raw ? JSON.parse(raw) as { fix: string[]; learn: string[]; review: string[]; credit?: { learn: string[] } } : null
})

test('as much practice as the session holds, then adding the exam, finishes today', async ({ page }) => {
  await practice(page, ['p-008', 'p-012', 'p-020', 'p-030', 'p-040', 'p-050'])
  await addExamP(page)
  await expect(page.getByRole('dialog', { name: "You finished today's session" })).toBeVisible({ timeout: 30_000 })
  await expect(page.getByTestId('today-start')).toHaveCount(0)
  await page.screenshot({ path: 'test-results/credit-done.png' })
})

test('a little practice counts, and the rest of the session stays open', async ({ page }) => {
  await practice(page, ['p-040'])
  await addExamP(page)
  await expect(page.getByTestId('today-start')).toBeVisible({ timeout: 30_000 })
  const s = await kept(page)
  expect(s!.credit!.learn.length).toBeGreaterThan(0)
  expect(s!.learn.slice(0, s!.credit!.learn.length)).toEqual(s!.credit!.learn)
  expect(s!.learn.length).toBeGreaterThan(s!.credit!.learn.length)
  await page.screenshot({ path: 'test-results/credit-part.png' })
})
