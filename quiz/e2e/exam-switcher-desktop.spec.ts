import { test, expect } from './test'
import { studying } from './fixtures/visitor'

// On a wide screen the exam switcher is drawn once, at the head of the rail
// (docs/redesign-spec.md). A page's own control is the phone's alone.
test.use({ viewport: { width: 1280, height: 800 } })

const PAGES = [
  '/', '/practice/quiz', '/practice/history', '/practice/sprints', '/papers', '/dashboard',
  '/wiki', '/wiki/exam/Exam+P-1+(SOA)', '/wiki/resources', '/wiki/graph', '/apply', '/store',
]

for (const path of PAGES) {
  test(`one exam switcher on ${path}`, async ({ page }) => {
    await studying(page)
    await page.goto(path)
    await expect(page.getByTestId('rail-exam')).toHaveAccessibleName(/^Switch exam, Exam P/, { timeout: 30_000 })
    await expect(page.locator('main h1').first()).toBeAttached()
    await expect(page.getByRole('button', { name: /^Switch exam/ })).toHaveCount(1)
  })
}

for (const path of ['/wiki/exam/Exam+MAS-I+(CAS)', '/practice/quiz?topic=Exam%205', '/wiki/graph?exams=MAS-I']) {
  test(`on a visit, the rail names the exam on ${path}`, async ({ page }) => {
    await studying(page)
    await page.goto(path)
    const rail = page.getByTestId('rail-exam')
    await expect(rail).toHaveAccessibleName(/Exam (MAS-I|5)$/, { timeout: 30_000 })
    await expect(page.getByRole('button', { name: /^Switch exam/ })).toHaveCount(1)
    // Leaving the visit names the exam in focus again.
    await page.getByRole('navigation', { name: 'Places' }).getByRole('link', { name: 'Today' }).click()
    await expect(rail).toHaveAccessibleName(/^Switch exam, Exam P/)
  })
}

test('the rail offers to add the exam being visited', async ({ page }) => {
  await studying(page)
  await page.goto('/wiki/exam/Exam+MAS-I+(CAS)')
  const rail = page.getByTestId('rail-exam')
  await expect(rail).toHaveAccessibleName('Switch exam, Exam MAS-I', { timeout: 30_000 })
  await rail.click()
  await expect(page.getByRole('dialog', { name: 'Your exams' }).getByRole('button', { name: 'Add Exam MAS-I' })).toBeVisible()
})
