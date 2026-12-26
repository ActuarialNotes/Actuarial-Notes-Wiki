import { readFileSync } from 'node:fs'
import type { Page } from '@playwright/test'
import { test, expect } from './test'

// Focus mode locks the page behind the ground. The study card used to sit in
// normal flow under that lock, so a revealed card taller than a phone (Lift,
// with its definition and formula boxes) could never be scrolled: the rest of
// the card stayed out of reach under the foot.
// The study area now brings its own scroller.
const VAULT_ROOT = new URL('../../', import.meta.url)
// A short phone, so the revealed card is sure to run past the bottom of the
// screen.
const SCREEN_HEIGHT = 568

// A card's back is fetched from the vault's raw GitHub URL when it isn't
// bundled: serve it from the checkout so the tests don't need the network.
async function serveVault(page: Page) {
  await page.route('https://raw.githubusercontent.com/**', route => {
    const vaultPath = new URL(route.request().url()).pathname.split('/').slice(3).join('/')
    route.fulfill({ body: readFileSync(new URL(decodeURIComponent(vaultPath), VAULT_ROOT), 'utf8') })
  })
}

test.describe('flashcard focus mode on a phone', () => {
  test.use({ viewport: { width: 390, height: SCREEN_HEIGHT }, hasTouch: true, isMobile: true })

  test('a tall card scrolls, and a tap on the empty backdrop still exits', async ({ page, context }) => {
    await serveVault(page)
    await page.addInitScript(() => {
      localStorage.setItem('actuarial_flashcards', JSON.stringify([
        // Lift alone: the deck orders cards by exam and syllabus, so a second
        // card could come first and the test would be reading the wrong card.
        { kind: 'concept', name: 'Lift', addedAt: 1 },
      ]))
    })

    await page.goto('/flashcards')
    // Focus is the foot's filled button (an outline once in focus mode).
    await page.getByTestId('flashcards-focus').click()
    const card = page.locator('[data-tour="flip-card"]')
    await card.click()
    const gotIt = page.getByRole('button', { name: /Got it/ })
    await expect(gotIt).toBeVisible()
    await expect(card).toContainText('vertical distance')

    // The revealed card runs past the bottom of the screen.
    const before = (await card.boundingBox())!
    expect(before.y + before.height).toBeGreaterThan(SCREEN_HEIGHT)

    // Drag up on the card with a finger — a vertical drag is a scroll, not a
    // swipe to the next card.
    const cdp = await context.newCDPSession(page)
    await cdp.send('Input.dispatchTouchEvent', { type: 'touchStart', touchPoints: [{ x: 195, y: 330 }] })
    for (let i = 1; i <= 15; i++) {
      await cdp.send('Input.dispatchTouchEvent', { type: 'touchMove', touchPoints: [{ x: 195, y: 330 - i * 15 }] })
    }
    await cdp.send('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [] })

    await expect.poll(async () => (await card.boundingBox())!.y).toBeLessThan(before.y - 100)
    // Still the same card, still in focus mode.
    await expect(card).toContainText('vertical distance')
    const exit = page.getByTitle('Exit focus mode (Esc)')
    await expect(exit).toBeVisible()

    // Got it rides in the foot, and at the end of the scroll the card ends
    // above the foot rather than under it.
    // (The drag above proves a finger scrolls; how far one drag goes depends on
    // how tall the card's content is, so finish the scroll directly.)
    await page.evaluate(() => {
      const scroller = document.querySelector('[data-tour="flip-card"]')?.closest<HTMLElement>('.overflow-y-auto')
      if (scroller) scroller.scrollTop = scroller.scrollHeight
    })
    const footTop = (await page.getByTestId('flashcards-foot').boundingBox())!.y
    const foot = page.getByTestId('flashcards-foot')
    await expect(foot.getByRole('button', { name: /Got it/ })).toBeVisible()
    await expect.poll(async () => { const b = (await card.boundingBox())!; return b.y + b.height }).toBeLessThan(footTop)
    const end = (await card.boundingBox())!

    // The empty space below the card, above the foot, is still the backdrop.
    await page.mouse.click(195, (end.y + end.height + footTop) / 2)
    await expect(exit).toHaveCount(0)
  })
})

test.describe('flashcards under Practice', () => {
  test.use({ viewport: { width: 390, height: 844 } })

  test('the Deck popup lists the cards and a tap goes to one; the foot is Previous, Focus, Next', async ({ page }) => {
    await serveVault(page)
    await page.addInitScript(() => {
      localStorage.setItem('actuarial_flashcards', JSON.stringify([
        { kind: 'concept', name: 'Combination', addedAt: 1 },
        { kind: 'concept', name: 'Permutation', addedAt: 2 },
        { kind: 'concept', name: 'Lift', addedAt: 3 },
      ]))
    })
    await page.goto('/flashcards')

    const card = page.getByTestId('flashcard')
    await expect(card).toBeVisible()
    // The foot is the concept reader's.
    await expect(page.getByRole('button', { name: 'Previous card' })).toBeVisible()
    await expect(page.getByRole('button', { name: 'Next card' })).toBeVisible()

    await page.getByRole('button', { name: 'More', exact: true }).click()
    await expect(page.getByTestId('flashcards-deck')).toContainText('3 cards')
    await page.getByTestId('flashcards-deck').click()
    const deck = page.getByRole('dialog', { name: 'Deck' })
    await expect(deck).toBeVisible()
    await expect(deck.getByTestId('deck-card')).toHaveCount(3)
    await expect(deck.getByTestId('deck-count')).toHaveAttribute('data-count', '3')

    await deck.locator('[data-card-name="Permutation"]').getByTestId('deck-card').click()
    await expect(deck).toBeHidden()
    await expect(card).toContainText('Permutation')

    await expect(page.getByTestId('flashcards-foot').getByRole('button', { name: 'Focus', exact: true })).toBeVisible()
    // Permutation has questions in the bank, so More offers to practise it.
    await page.getByRole('button', { name: 'More', exact: true }).click()
    const more = page.getByRole('dialog', { name: 'More' })
    await expect(more.getByTestId('flashcards-practice')).toBeVisible({ timeout: 20_000 })
    await page.keyboard.press('Escape')
    await expect(more).toBeHidden()

    // Edit turns the tiles into handles and crosses; a cross takes its card out.
    await page.getByRole('button', { name: 'More', exact: true }).click()
    await expect(page.getByTestId('flashcards-deck')).toContainText('3 cards')
    await page.getByTestId('flashcards-deck').click()
    await expect(deck.getByRole('button', { name: 'Remove Lift' })).toHaveCount(0)
    await deck.getByTestId('deck-edit').click()
    await deck.getByRole('button', { name: 'Remove Lift' }).click()
    await expect(deck.getByTestId('deck-card')).toHaveCount(2)
  })
})


test.describe('the deck follows the exam in focus', () => {
  test.use({ viewport: { width: 390, height: 844 } })

  test('the deck is the exam’s, under its objectives; All exams adds the rest, and Add cards says what each is on', async ({ page }) => {
    await serveVault(page)
    await page.addInitScript(() => {
      localStorage.setItem('quiz.browserExams', JSON.stringify([
        { exam_id: 'P', status: 'in_progress', target_date: '2027-01-14' },
      ]))
      localStorage.setItem('actuarial_flashcards', JSON.stringify([
        { kind: 'concept', name: 'Combination', addedAt: 1 },
        { kind: 'concept', name: 'Permutation', addedAt: 2 },
        { kind: 'concept', name: 'Lift', addedAt: 3 },
      ]))
    })
    await page.goto('/flashcards')

    // No session today, so My deck: Exam P's two cards.
    await expect(page.getByTestId('deck-menu')).toHaveText('My deck · 2', { timeout: 30_000 })
    await page.getByRole('button', { name: 'More', exact: true }).click()
    await expect(page.getByTestId('flashcards-deck')).toContainText('2 cards')
    await page.getByTestId('flashcards-deck').click()
    const deck = page.getByRole('dialog', { name: 'Deck' })
    await expect(deck.getByTestId('deck-card')).toHaveCount(2)
    await expect(deck.getByTestId('deck-section').first()).not.toHaveAccessibleName('Not on your exams')

    // All exams: Lift is on none of the reader's exams, and says which it is on.
    await deck.getByTestId('exam-scope').getByRole('button', { name: 'All exams · 3' }).click()
    await expect(deck.getByTestId('deck-card')).toHaveCount(3)
    const elsewhere = deck.getByRole('region', { name: 'Not on your exams' })
    await expect(elsewhere.locator('[data-card-name="Lift"]')).toContainText('Exam MAS-II')

    // Add cards: one search, the exam's concepts first; another exam's under its own heading.
    await deck.getByTestId('deck-add').click()
    const add = page.getByRole('dialog', { name: 'Add cards' })
    await expect(add.getByRole('region', { name: 'By learning objective' })).toBeVisible()
    await add.getByTestId('add-cards-search').fill('permutation')
    await expect(add.getByRole('button', { name: 'Permutation, in your deck. Take it out' })).toBeVisible()
    await add.getByTestId('add-cards-search').fill('double lift')
    await expect(add.getByText(/No concepts match/)).toBeVisible()
    await add.getByTestId('exam-scope').getByRole('button', { name: /^All exams/ }).click()
    const other = add.getByRole('region', { name: 'Not on your exams' })
    await other.getByRole('button', { name: 'Add Double Lift Chart' }).click()
    await expect(other.getByRole('button', { name: 'Double Lift Chart, in your deck. Take it out' })).toBeVisible()
    await add.getByTestId('add-cards-done').click()
    await expect(add).toBeHidden()
  })

  test('Today’s deck is today’s session, read only; once every card is Got it, it says so', async ({ page }) => {
    await serveVault(page)
    await page.addInitScript(() => {
      const now = new Date()
      const day = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(now.getDate()).padStart(2, '0')}`
      localStorage.setItem('quiz.browserExams', JSON.stringify([
        { exam_id: 'P', status: 'in_progress', target_date: '2027-01-14' },
      ]))
      localStorage.setItem('actuarial_flashcards', JSON.stringify([
        { kind: 'concept', name: 'Lift', addedAt: 1 },
      ]))
      localStorage.setItem('actuarial_today_session_v1:visitor:P', JSON.stringify({
        day, choice: 25, minutes: 25, fix: [], fixOf: 0, learn: ['Combination'], review: ['Permutation'],
      }))
    })
    await page.goto('/flashcards')

    // Today's deck opens first: Learn's card, then Review's. Nothing is added here.
    await expect(page.getByTestId('deck-menu')).toHaveText('Today · 0 of 2', { timeout: 30_000 })
    await expect(page.getByTestId('flashcard')).toContainText('Combination')
    await expect(page.getByRole('button', { name: 'Add cards' })).toHaveCount(0)

    // The list of today's cards, from More's Deck row.
    await page.getByRole('button', { name: 'More', exact: true }).click()
    await expect(page.getByTestId('flashcards-deck')).toContainText('2 cards today')
    await page.getByTestId('flashcards-deck').click()
    const list = page.getByRole('dialog', { name: 'Today’s cards'.replace('’', "'") })
    await expect(list.getByTestId('today-card')).toHaveCount(2)
    await list.getByRole('button', { name: 'Continue at Combination' }).click()
    await expect(list).toBeHidden()

    for (const name of ['Combination', 'Permutation']) {
      await expect(page.getByTestId('flashcard')).toContainText(name)
      await page.getByTestId('flashcard').click()
      await page.getByRole('button', { name: 'Got it' }).click()
    }
    await expect(page.getByTestId('today-done')).toContainText('Today’s 2 cards are done'.replace('’', "'"))
    await expect(page.getByTestId('deck-menu')).toHaveText('Today · Done')

    // My deck is untouched: its one card, and the way to add more.
    await page.getByRole('button', { name: 'Keep going in My deck' }).click()
    await expect(page.getByTestId('deck-menu')).toHaveText(/^My deck/)
    await expect(page.getByRole('button', { name: 'Add cards' })).toBeVisible()
  })
})
