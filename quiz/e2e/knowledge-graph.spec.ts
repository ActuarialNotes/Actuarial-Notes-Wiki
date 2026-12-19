import { test, expect } from './test'

// The knowledge graph (docs/knowledge-graph.md): every concept the vault links,
// drawn as a map at /wiki/graph, reached from Study Guides' Knowledge graph row.
// The checks: the row opens it, the three views change what is counted, an exam
// chip narrows the map, Find selects a concept, and Read opens it in the reader.
test.describe('knowledge graph', () => {
  test('opens from Study Guides and switches views', async ({ page }) => {
    await page.goto('/wiki')
    await page.getByTestId('study-guides-link-graph').click()
    await expect(page).toHaveURL(/\/wiki\/graph/)
    await expect(page.getByRole('heading', { name: 'Knowledge graph' })).toBeVisible()
    await expect(page.getByTestId('knowledge-graph-canvas')).toBeVisible()

    // A visitor with no exams opens on Exam P.
    await expect(page.getByTestId('knowledge-graph-exam-P')).toHaveAttribute('aria-pressed', 'true')
    const headline = page.getByTestId('knowledge-graph-headline')
    await expect(headline).toHaveText(/^0 of \d+ concepts learned$/)
    const byExam = Number((await headline.textContent())!.match(/of (\d+)/)![1])

    await page.getByRole('radio', { name: 'Everything' }).click()
    await expect(page).toHaveURL(/view=everything/)
    await expect.poll(async () => Number((await headline.textContent())!.match(/of (\d+)/)![1])).toBeGreaterThan(byExam)

    await page.getByRole('radio', { name: 'Learned' }).click()
    await expect(headline).toHaveText('0 concepts learned')

    // The resources layer is a switch, kept in the address.
    await page.getByTestId('knowledge-graph-resources').click()
    await expect(page).toHaveURL(/res=1/)
    await expect(page.getByText('Something went wrong')).toHaveCount(0)
  })

  test('finds a concept, shows it in the panel and reads it', async ({ page }) => {
    await page.goto('/wiki/graph?view=exam&exams=P')
    await page.getByTestId('knowledge-graph-find').fill('Bayes')
    await page.keyboard.press('Enter')
    const panel = page.getByTestId('knowledge-graph-node')
    await expect(panel.getByRole('heading', { level: 2 })).toHaveText(/Bayes/)
    await expect(panel).toContainText(/On .*Exam P/)
    await expect(page).toHaveURL(/node=Concepts/)

    await page.getByTestId('knowledge-graph-read').click()
    await expect(page.getByRole('complementary', { name: /^Concept: Bayes/ })).toBeVisible()
  })
})
