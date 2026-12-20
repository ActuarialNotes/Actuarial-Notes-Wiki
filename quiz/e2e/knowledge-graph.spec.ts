import { test, expect } from './test'

// The knowledge graph (docs/knowledge-graph.md): one exam's concepts drawn as a
// map at /wiki/graph, reached from Study Guides' Knowledge graph row. The
// checks: the row opens it on an exam, More holds the whole vault and the
// resources layer, Find picks a concept, its card shows, and Read opens it in
// the reader.
test.describe('knowledge graph', () => {
  test('opens from Study Guides on one exam, with the rest under More', async ({ page }) => {
    await page.goto('/wiki')
    await page.getByTestId('study-guides-link-graph').click()
    await expect(page).toHaveURL(/\/wiki\/graph/)
    await expect(page.getByRole('heading', { name: 'Knowledge graph' })).toBeAttached()
    await expect(page.getByTestId('knowledge-graph-canvas')).toBeVisible()

    // A visitor with no exams opens on Exam P, and the foot counts its concepts.
    await expect(page.getByTestId('knowledge-graph-exam')).toContainText('Exam P')
    await expect(page.getByTestId('knowledge-graph-headline')).toHaveText(/^0 of \d+$/)

    // The whole vault and the resources layer are switches under More, kept in the address.
    await page.getByTestId('knowledge-graph-more').click()
    await page.getByTestId('knowledge-graph-everything').click()
    await expect(page).toHaveURL(/view=everything/)
    await expect(page.getByTestId('knowledge-graph-everything')).toHaveAttribute('aria-checked', 'true')
    await page.getByTestId('knowledge-graph-resources').click()
    await expect(page).toHaveURL(/res=1/)
    // Questions join as a layer of their own, and the concepts can be hidden;
    // the last layer left on can't be switched off.
    await page.getByTestId('knowledge-graph-questions').click()
    await expect(page).toHaveURL(/questions=1/)
    await page.getByTestId('knowledge-graph-concepts').click()
    await expect(page).toHaveURL(/concepts=0/)
    await expect(page.getByTestId('knowledge-graph-analyze')).toBeDisabled()
    await page.getByTestId('knowledge-graph-resources').click()
    await expect(page.getByTestId('knowledge-graph-questions')).toBeDisabled()
    await page.keyboard.press('Escape')
    await expect(page.getByTestId('knowledge-graph-resources')).toHaveCount(0)
    await expect(page.getByText('Something went wrong')).toHaveCount(0)
  })

  test('finds a concept, shows its card and reads it', async ({ page }) => {
    await page.goto('/wiki/graph?exams=P')
    await page.getByTestId('knowledge-graph-find-open').click()
    await page.getByTestId('knowledge-graph-find').fill('Bayes')
    await page.keyboard.press('Enter')
    const card = page.getByTestId('knowledge-graph-node')
    await expect(card.getByRole('heading', { level: 2 })).toHaveText(/Bayes/)
    await expect(card).toContainText(/linked, \d+ learned/)
    await expect(page).toHaveURL(/node=Concepts/)
    // The card takes the foot's place.
    await expect(page.getByTestId('knowledge-graph-foot')).toHaveCount(0)

    await page.getByTestId('knowledge-graph-read').click()
    await expect(page.getByRole('complementary', { name: /^Concept: Bayes/ })).toBeVisible()
  })

  test('lists a concept\'s links and walks from one to the next and back', async ({ page }) => {
    await page.goto('/wiki/graph?exams=P')
    await page.getByTestId('knowledge-graph-find-open').click()
    await page.getByTestId('knowledge-graph-find').fill('Bayes')
    await page.keyboard.press('Enter')
    const card = page.getByTestId('knowledge-graph-node')
    const first = await card.getByRole('heading', { level: 2 }).textContent()

    await page.getByTestId('knowledge-graph-links').click()
    const list = page.getByTestId('knowledge-graph-links-list')
    await expect(list).toBeVisible()
    const row = list.getByRole('button').first()
    const next = (await row.locator('span.truncate').textContent())!
    await row.click()
    await expect(card.getByRole('heading', { level: 2 })).toHaveText(next)
    // The list stays open for the next step.
    await expect(list).toBeVisible()

    await page.getByTestId('knowledge-graph-node-back').click()
    await expect(card.getByRole('heading', { level: 2 })).toHaveText(first!)
    await expect(page.getByTestId('knowledge-graph-node-back')).toHaveCount(0)
  })

  test('shows the exam\'s learning objectives as groups, and picks one', async ({ page }) => {
    await page.goto('/wiki/graph?exams=P')
    const chips = page.getByTestId('knowledge-graph-group-chips')
    await expect(chips.getByRole('radio', { name: 'All' })).toHaveAttribute('aria-checked', 'true')
    const total = await page.getByTestId('knowledge-graph-headline').textContent()

    await chips.getByRole('radio', { name: 'General Probability' }).click()
    await expect(page).toHaveURL(/group=0/)
    await expect(page.getByTestId('knowledge-graph-foot')).toContainText('General Probability')
    await expect(page.getByTestId('knowledge-graph-headline')).not.toHaveText(total ?? '')

    // The regions are a switch under More, on until turned off.
    await page.getByTestId('knowledge-graph-more').click()
    await expect(page.getByTestId('knowledge-graph-groups')).toHaveAttribute('aria-checked', 'true')
    await page.getByTestId('knowledge-graph-groups').click()
    await expect(page).toHaveURL(/groups=0/)
    await expect(page.getByText('Something went wrong')).toHaveCount(0)
  })

  test('groups several exams by their objectives, and the whole knowledge base by exam', async ({ page }) => {
    // Several exams: each exam's objectives, named with the exam.
    await page.goto('/wiki/graph?exams=P,FM')
    const chips = page.getByTestId('knowledge-graph-group-chips')
    await expect(chips.getByRole('radio', { name: 'P \u00b7 General Probability' })).toBeVisible()
    await chips.getByRole('radio', { name: /^FM \u00b7 / }).first().click()
    await expect(page.getByTestId('knowledge-graph-foot')).toContainText('FM \u00b7')

    // One exam with the whole vault drawn: its objectives still group the map.
    await page.goto('/wiki/graph?exams=P&view=everything')
    await expect(chips.getByRole('radio', { name: 'General Probability' })).toBeVisible()

    // The whole knowledge base: one group an exam, Exam P first.
    await page.goto('/wiki/graph?scope=vault&view=everything')
    await expect(chips.getByRole('radio').nth(1)).toHaveText('Exam P')
    await chips.getByRole('radio', { name: 'Exam FM', exact: true }).click()
    await expect(page.getByTestId('knowledge-graph-foot')).toContainText('Exam FM')
    await page.getByTestId('knowledge-graph-more').click()
    await expect(page.getByTestId('knowledge-graph-groups')).toHaveText('Group by exam')
    await expect(page.getByText('Something went wrong')).toHaveCount(0)
  })

  test('keeps its place when the reader leaves and comes back', async ({ page }) => {
    await page.goto('/wiki/graph?exams=P')
    await page.getByTestId('knowledge-graph-find-open').click()
    await page.getByTestId('knowledge-graph-find').fill('Bayes')
    await page.keyboard.press('Enter')
    await expect(page.getByTestId('knowledge-graph-node').getByRole('heading', { level: 2 })).toHaveText(/Bayes/)

    // Away to Study Guides, then back by its plain Knowledge graph row.
    await page.goto('/wiki')
    await page.getByTestId('study-guides-link-graph').click()
    await expect(page).toHaveURL(/node=Concepts/)
    await expect(page.getByTestId('knowledge-graph-node').getByRole('heading', { level: 2 })).toHaveText(/Bayes/)
  })

  test('analyzes the map: lists what to learn first and picks one', async ({ page }) => {
    await page.goto('/wiki/graph?exams=P')
    await page.getByTestId('knowledge-graph-analyze').click()
    await expect(page).toHaveURL(/analyze=torque/)
    const panel = page.getByTestId('knowledge-graph-analysis')
    await expect(panel).toContainText('Learn these first')
    const rows = page.getByTestId('knowledge-graph-ranking').getByRole('button')
    await expect(rows).toHaveCount(10)

    // A row picks its concept: the card takes the panel's place, and closing it brings the panel back.
    const name = (await rows.first().locator('span.truncate').textContent()) ?? ''
    await rows.first().click()
    await expect(page.getByTestId('knowledge-graph-node').getByRole('heading', { level: 2 })).toHaveText(name)
    await page.getByTestId('knowledge-graph-node').getByRole('button', { name: 'Close' }).click()
    await expect(panel).toBeVisible()

    await page.getByRole('button', { name: 'Close analysis' }).click()
    await expect(page).not.toHaveURL(/analyze=/)
    await expect(page.getByTestId('knowledge-graph-foot')).toBeVisible()
  })

  test('shows the analysis behind the list: measures, scope and why each ranks', async ({ page }) => {
    await page.goto('/wiki/graph?exams=MAS-I&analyze=torque')
    const panel = page.getByTestId('knowledge-graph-analysis')
    await expect(panel.getByTestId('knowledge-graph-metric-betweenness')).toHaveCount(0)
    await page.getByTestId('knowledge-graph-details').click()
    await expect(page).toHaveURL(/details=1/)

    // The measures, with what each finds and why each concept ranks.
    await page.getByTestId('knowledge-graph-metric-betweenness').click()
    await expect(page).toHaveURL(/analyze=betweenness/)
    await expect(panel).toContainText('When two topics feel unrelated')
    const rows = page.getByTestId('knowledge-graph-ranking').getByRole('button')
    await expect(rows.first().getByTestId('knowledge-graph-row-reason')).toContainText('of shortest paths')
    await page.getByTestId('knowledge-graph-how').click()
    await expect(page.getByTestId('knowledge-graph-how-body')).toContainText('Betweenness')

    // The list is the study list until the switch lets the learned concepts back in.
    await expect(rows.first().getByTestId('knowledge-graph-row-note')).toContainText('#1 on the map')
    await page.getByTestId('knowledge-graph-gaps').click()
    await expect(page).toHaveURL(/gaps=0/)

    // A second exam joins the analysis, and each row says which it is on.
    const scope = page.getByTestId('knowledge-graph-scope')
    await scope.click()
    await page.getByTestId('knowledge-graph-scope-exam-MAS-II').click()
    await expect(scope).toContainText('Exam MAS-I + MAS-II')
    await page.keyboard.press('Escape')
    await expect(rows.first().getByTestId('knowledge-graph-row-note')).toContainText('MAS-I')

    // The whole knowledge base.
    await scope.click()
    await page.getByTestId('knowledge-graph-scope-vault').click()
    await expect(page).toHaveURL(/scope=vault/)
    await expect(rows.first().getByTestId('knowledge-graph-row-note')).toContainText(/On \d+ exams?|On no syllabus/)

    // Details off: back to the one list.
    await page.getByTestId('knowledge-graph-details').click()
    await expect(page).not.toHaveURL(/details=1/)
    await expect(rows.first().getByTestId('knowledge-graph-row-reason')).toHaveCount(0)
  })
})
