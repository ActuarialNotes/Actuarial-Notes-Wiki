import { test, expect } from './test'
import { studying } from './fixtures/visitor'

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

    // A visitor with no exams opens on Exam P, and nothing counts its progress on the map.
    await expect(page.getByTestId('rail-exam')).toContainText('Exam P')
    await expect(page.getByTestId('knowledge-graph-foot')).not.toContainText('Learned')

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
    await expect(page.getByTestId('knowledge-graph-analyze')).toHaveCount(0)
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

  test('opens a question in a popup over the map', async ({ page }) => {
    await page.goto('/wiki/graph?exams=P&questions=1&node=questions/p-001.md')
    const card = page.getByTestId('knowledge-graph-node')
    await expect(card).toContainText('Practice question')
    await page.getByTestId('knowledge-graph-read').click()
    const overlay = page.getByTestId('question-overlay')
    await expect(overlay).toBeVisible()
    // The map stays the page under it: the address is still the graph's.
    await expect(page).toHaveURL(/\/wiki\/graph/)
    await expect(overlay.getByTestId('question-foot')).toContainText('Check')
    await page.keyboard.press('Escape')
    await expect(overlay).toHaveCount(0)
    await expect(card).toBeVisible()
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
    // In parts, by which page refers to which, as the map's arrows show.
    await expect(list.getByRole('heading', { level: 3 }).first()).toHaveText(/^(Refers to|Referred to by|Refer to each other)$/)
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

  test('steps through the concepts with the card\'s arrows', async ({ page }) => {
    await page.goto('/wiki/graph?exams=P')
    await page.getByTestId('knowledge-graph-find-open').click()
    await page.getByTestId('knowledge-graph-find').fill('Bayes')
    await page.keyboard.press('Enter')
    const card = page.getByTestId('knowledge-graph-node')
    const title = card.getByRole('heading', { level: 2 })
    const first = (await title.textContent())!
    await expect(page.getByTestId('knowledge-graph-walk')).toContainText(/Syllabus order · \d+ of \d+/)

    await page.getByTestId('knowledge-graph-next').click()
    await expect(title).not.toHaveText(first)
    // A step is not a link followed: no back arrow appears.
    await expect(page.getByTestId('knowledge-graph-node-back')).toHaveCount(0)
    await page.getByTestId('knowledge-graph-prev').click()
    await expect(title).toHaveText(first)
  })

  test('shows the exam\'s learning objectives as groups, and picks one', async ({ page }) => {
    await page.goto('/wiki/graph?exams=P')
    const chips = page.getByTestId('knowledge-graph-group-chips')
    await expect(chips.getByRole('radio', { name: 'All' })).toHaveAttribute('aria-checked', 'true')

    await chips.getByRole('radio', { name: 'General Probability' }).click()
    await expect(page).toHaveURL(/group=0/)
    await expect(chips.getByRole('radio', { name: 'General Probability' })).toHaveAttribute('aria-checked', 'true')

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

  test('puts the exam in a learning order and picks its first concept', async ({ page }) => {
    await page.goto('/wiki/graph?exams=P')
    await page.getByTestId('knowledge-graph-analyze').click()
    await expect(page).toHaveURL(/analyze=torque/)
    // Its card takes the button's place.
    await expect(page.getByTestId('knowledge-graph-analyze')).toHaveCount(0)
    const panel = page.getByTestId('knowledge-graph-analysis')
    await expect(panel).toContainText('Learning order')
    await expect(page.getByTestId('knowledge-graph-order-summary')).toContainText(/\d+ to learn/)
    const rows = page.getByTestId('knowledge-graph-ranking').locator('[data-result]')
    await expect(rows).toHaveCount(24)
    // The first row is the next thing to learn, each row says why it sits there, and the foot reads it.
    await expect(rows.first()).toContainText('Next')
    await expect(rows.first().getByTestId('knowledge-graph-row-reason')).toHaveText(/Nothing needed first|Ready now|After /)
    // The info button explains the order: the three scores for the first three concepts, then why each sits there.
    await page.getByTestId('knowledge-graph-order-info').click()
    const about = page.getByRole('dialog', { name: 'Learning order', exact: true })
    await expect(about.getByRole('img', { name: /^Four concepts/ })).toBeVisible()
    await expect(about.getByRole('columnheader')).toHaveCount(3)
    for (const name of ['Reach', 'Links', 'References', 'Recommended path']) await expect(about.getByRole('rowheader', { name, exact: true })).toBeVisible()
    await expect(about).toContainText('It scores higher than Set and Sample Space, but you need Sample Space first.')
    await page.keyboard.press('Escape')
    await expect(about).toHaveCount(0)
    await expect(panel).toBeVisible()
    const name = (await rows.first().getByTestId('knowledge-graph-row-name').textContent()) ?? ''
    await expect(page.getByTestId('knowledge-graph-order-read')).toHaveText(`Read ${name}`)
    await page.getByTestId('knowledge-graph-order-more').click()
    await expect(rows).toHaveCount(48)

    // A row picks its concept: the card takes the panel's place, and closing it brings the panel back.
    await rows.first().click()
    await expect(page.getByTestId('knowledge-graph-node').getByRole('heading', { level: 2 })).toHaveText(name)
    await page.getByTestId('knowledge-graph-node').getByRole('button', { name: 'Close' }).click()
    await expect(panel).toBeVisible()

    // The card goes full screen and back.
    await page.getByTestId('knowledge-graph-order-full').click()
    await expect(panel).toHaveAttribute('data-full', 'true')
    await page.getByTestId('knowledge-graph-order-full').click()
    await expect(panel).not.toHaveAttribute('data-full', 'true')

    // Read opens the reader on the order: Next steps to the second concept, and the order marks it.
    const second = (await rows.nth(1).getByTestId('knowledge-graph-row-name').textContent()) ?? ''
    await page.getByTestId('knowledge-graph-order-read').click()
    await expect(rows.first()).toHaveAttribute('aria-current', 'true')
    await page.getByRole('button', { name: /^Next/ }).last().click()
    await expect(rows.nth(1)).toHaveAttribute('aria-current', 'true')
    await expect(rows.nth(1)).toContainText(second)
    await page.keyboard.press('Escape')

    // Read from a concept's card: the map follows the reader, so after Next the
    // concept being read is the one picked, and its card is there when the reader closes.
    await rows.first().click()
    const card = page.getByTestId('knowledge-graph-node')
    await expect(card.getByRole('heading', { level: 2 })).toHaveText(name)
    await card.getByTestId('knowledge-graph-read').click()
    await page.getByRole('button', { name: /^Next/ }).last().click()
    await page.keyboard.press('Escape')
    await expect(card.getByRole('heading', { level: 2 })).toHaveText(second)
    await card.getByRole('button', { name: 'Close' }).click()

    await page.getByRole('button', { name: 'Close learning order' }).click()
    await expect(page).not.toHaveURL(/analyze=/)
    await expect(page.getByTestId('knowledge-graph-foot')).toBeVisible()
  })

  test('drags the learning order between its header, half the map and all of it on a phone', async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 760 })
    await page.goto('/wiki/graph?exams=P&analyze=torque')
    const sheet = page.getByTestId('knowledge-graph-analysis')
    await expect(page.getByTestId('knowledge-graph-ranking').locator('[data-result]')).toHaveCount(24)
    await expect(sheet).toHaveAttribute('data-sheet', 'half')
    // It lies on the foot of the screen, edge to edge, like the app's other sheets.
    const half = (await sheet.boundingBox())!
    expect(half.x).toBe(0)
    expect(half.width).toBe(390)
    expect(Math.round(half.y + half.height)).toBe(760)

    const drag = async (to: number) => {
      const grip = (await page.getByTestId('knowledge-graph-order-handle').boundingBox())!
      await page.mouse.move(195, grip.y + 8)
      await page.mouse.down()
      await page.mouse.move(195, to, { steps: 8 })
      await page.mouse.up()
    }
    // Down: collapsed to its header, the set and the measure still in reach.
    await drag(740)
    await expect(sheet).toHaveAttribute('data-sheet', 'peek')
    await expect.poll(async () => (await sheet.boundingBox())!.height).toBeLessThan(150)
    await expect(page.getByTestId('knowledge-graph-measure')).toBeInViewport({ ratio: 1 })
    // The handle pressed brings it back; dragged up, it fills the map under the top row.
    await page.getByTestId('knowledge-graph-order-handle').click()
    await expect(sheet).toHaveAttribute('data-sheet', 'half')
    await expect.poll(async () => Math.round((await sheet.boundingBox())!.height)).toBe(Math.round(half.height))
    await drag(60)
    await expect(sheet).toHaveAttribute('data-sheet', 'full')
    await expect(page.getByTestId('knowledge-graph-more')).toBeInViewport()
  })

  for (const [name, size] of [['a phone', { width: 390, height: 760 }], ['a wide screen', { width: 1280, height: 800 }]] as const) {
    test(`shows the whole route clear of the order's card on ${name}`, async ({ page }) => {
      await studying(page)
      await page.setViewportSize(size)
      await page.goto('/wiki/graph')
      await page.getByTestId('knowledge-graph-analyze').click()
      await expect(page.getByTestId('knowledge-graph-ranking').locator('[data-result]')).toHaveCount(24)
      // The route is the only thing on the map in the plan's tint: find where it is drawn.
      const routeBox = () => page.getByTestId('knowledge-graph-canvas').evaluate((el: HTMLCanvasElement) => {
        const tint = document.createElement('canvas').getContext('2d')!
        tint.fillStyle = getComputedStyle(el).getPropertyValue('--tint').trim()
        tint.fillRect(0, 0, 1, 1)
        const [r, g, b] = tint.getImageData(0, 0, 1, 1).data
        const { data, width, height } = el.getContext('2d')!.getImageData(0, 0, el.width, el.height)
        const at = el.getBoundingClientRect(), scale = at.width / width
        let left = Infinity, top = Infinity, right = -1, bottom = -1
        for (let y = 0; y < height; y++) for (let x = 0; x < width; x++) {
          const i = (y * width + x) * 4
          if (data[i + 3] < 250 || Math.abs(data[i] - r) + Math.abs(data[i + 1] - g) + Math.abs(data[i + 2] - b) > 12) continue
          left = Math.min(left, x); right = Math.max(right, x); top = Math.min(top, y); bottom = Math.max(bottom, y)
        }
        return { grey: r === g && g === b, left: at.left + left * scale, top: at.top + top * scale, right: at.left + right * scale, bottom: at.top + bottom * scale, map: { left: at.left, top: at.top } }
      })
      const card = (await page.getByTestId('knowledge-graph-analysis').boundingBox())!
      await expect.poll(async () => {
        const box = await routeBox()
        const inside = box.right > box.left && box.left > box.map.left + 4 && box.top > box.map.top + 4
        // Above the card or left of it, and zoomed in until it fills about half of that space one
        // way. A route of concepts that sit close together stops there: the map zooms to 4 times at most (`fitBounds`).
        const above = box.bottom < card.y, beside = box.right < card.x
        const width = (size.width > 1000 ? card.x : size.width) - box.map.left
        const height = (size.width > 1000 ? size.height : card.y) - box.map.top
        const fills = (box.right - box.left) / width > 0.45 || (box.bottom - box.top) / height > 0.45
        return !box.grey && inside && (above || beside) && fills
      }).toBe(true)
    })
  }

  test('orders the learning objective picked on the map, with a choice of what goes first', async ({ page }) => {
    await page.goto('/wiki/graph?exams=P&analyze=torque')
    const summary = page.getByTestId('knowledge-graph-order-summary')
    await expect(summary).toContainText(/\d+ to learn/)
    const whole = Number((await summary.textContent())!.match(/(\d+) to learn/)![1])
    // The card names what is ordered, filled, on one row with what goes first; it has no objectives menu.
    const exam = page.getByTestId('knowledge-graph-set-exam')
    await expect(exam).toHaveAttribute('aria-pressed', 'true')
    const examBox = (await exam.boundingBox())!, measureBox = (await page.getByTestId('knowledge-graph-measure').boundingBox())!
    expect(Math.abs(examBox.y + examBox.height / 2 - measureBox.y - measureBox.height / 2)).toBeLessThan(3)

    // An objective picked at the foot is what the card orders, and stays picked when it closes.
    await page.getByRole('button', { name: 'Close learning order' }).click()
    const chip = page.getByTestId('knowledge-graph-group-chips').getByRole('radio', { name: 'Univariate Random Variables' })
    await chip.click()
    await page.getByTestId('knowledge-graph-analyze').click()
    await expect(page).toHaveURL(/objectives=1/)
    const objective = page.getByTestId('knowledge-graph-set-objective')
    await expect(objective).toContainText('Univariate Random Variables')
    await expect(objective).toHaveAttribute('aria-pressed', 'true')
    await expect(exam).toHaveCount(0)
    await expect(summary).toContainText(/\d+ to learn/)
    expect(Number((await summary.textContent())!.match(/(\d+) to learn/)![1])).toBeLessThan(whole)
    await page.getByRole('button', { name: 'Close learning order' }).click()
    await expect(chip).toHaveAttribute('aria-checked', 'true')
    await page.getByTestId('knowledge-graph-analyze').click()

    // The objective leaves out concepts it builds on, and offers them.
    await expect(page.getByTestId('knowledge-graph-missing')).toContainText('These build on')
    await page.getByTestId('knowledge-graph-add-missing').click()
    await expect(page).toHaveURL(/add=1/)
    await expect(page.getByTestId('knowledge-graph-ranking')).toContainText('Added')

    // What goes first among the concepts that are ready: a drop-down of three, each saying what it does.
    await expect(page.getByTestId('knowledge-graph-measures')).toHaveCount(0)
    await page.getByTestId('knowledge-graph-measure').click()
    const measures = page.getByTestId('knowledge-graph-measures')
    await expect(measures.getByRole('menuitemradio')).toHaveCount(3)
    await expect(page.getByTestId('knowledge-graph-metric-torque')).toHaveAttribute('aria-checked', 'true')
    await expect(page.getByTestId('knowledge-graph-metric-inDegree')).toContainText('most other pages assume')
    await page.getByTestId('knowledge-graph-metric-inDegree').click()
    await expect(page).toHaveURL(/analyze=inDegree/)
    await expect(measures).toHaveCount(0)
    await expect(page.getByTestId('knowledge-graph-measure')).toContainText('Foundations')

    // The objective pressed again: back to the whole exam.
    await objective.click()
    await expect(page).not.toHaveURL(/objectives=/)
    await expect(summary).toContainText(`${whole} to learn`)
  })
})
