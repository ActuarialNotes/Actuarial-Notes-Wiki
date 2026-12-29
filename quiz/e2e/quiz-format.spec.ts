import { test, expect } from './test'
import { signIn } from './fixtures/signedIn'

// Practice (docs/redesign-spec.md §7a): the Quiz screen's quiz card, whose
// pills open the setup popup, its row for the past papers, and the Practice
// Exam card on Practice's home. And, in the quiz, a concept the question
// names opens in the concept popup, highlighted on the card, the way a study
// guide's link is.

test.describe('practice home', () => {
  test('Topics and Settings each open their own popup', async ({ page }) => {
    await page.goto('/?topic=Exam%205')
    const card = page.getByRole('region', { name: 'Your quiz' })
    await expect(card.getByRole('group', { name: 'Settings' }).getByRole('button')).toHaveCount(2)
    await expect(card).toContainText('All topics')

    await page.getByTestId('quiz-pill').click()
    const topics = page.getByRole('dialog', { name: 'Topics' })
    await expect(topics).toBeVisible()
    await expect(topics.getByRole('switch')).toHaveCount(0)

    // Unticking one topic leaves the others, and the card says how many.
    const boxes = topics.locator('[data-sheet-section="topics"]').getByRole('checkbox')
    await expect(boxes.first()).toHaveAttribute('aria-checked', 'true')
    await boxes.first().click()
    await expect(boxes.first()).toHaveAttribute('aria-checked', 'false')
    await topics.getByRole('button', { name: 'Close' }).click()
    await expect(topics).toBeHidden()
    await expect(card).not.toContainText('All topics')

    const settingsButton = page.getByTestId('quiz-pill-settings')
    await settingsButton.click()
    const settings = page.getByRole('dialog', { name: 'Settings' })
    await expect(settings.getByRole('switch')).toHaveCount(3)

    // Difficulty is a filter; the button's label names each change.
    const hard = settings.getByRole('group', { name: 'Difficulty' }).getByRole('checkbox', { name: /Hard/ })
    await hard.click()
    await expect(hard).toHaveAttribute('aria-checked', 'false')
    const timed = settings.getByRole('switch', { name: 'Timed' })
    await timed.click()
    await expect(timed).toHaveAttribute('aria-checked', 'true')

    await settings.getByRole('button', { name: 'Close' }).click()
    await expect(settings).toBeHidden()
    await expect(settingsButton).toHaveAccessibleName(/Easy \+ Medium, timed/)
    await expect(settingsButton).toHaveText('Settings')
  })

  test('the minus and plus step the count, and the count takes any number', async ({ page }) => {
    await page.goto('/?topic=Exam%205')
    const card = page.getByRole('region', { name: 'Your quiz' })
    await card.getByRole('button', { name: 'One question more' }).click()
    await expect(card).toContainText('4questions')
    await card.getByRole('button', { name: 'One question fewer' }).click()
    await card.getByRole('button', { name: 'One question fewer' }).click()
    await expect(card).toContainText('2questions')

    await page.getByTestId('quiz-count').click()
    await card.getByRole('textbox', { name: /Number of questions/ }).fill('12')
    await page.keyboard.press('Enter')
    await expect(card).toContainText('12questions')
  })

  test('Start launches the quiz the card describes', async ({ page }) => {
    await page.goto('/?topic=Exam%205')
    await page.getByRole('region', { name: 'Your quiz' }).getByRole('button', { name: 'Start' }).click()
    await expect(page).toHaveURL(/\/quiz\?exam=Exam\+5&mode=quiz/)
    await expect(page).toHaveURL(/count=3/)
  })

  test('a past paper opens its popup and is sat whole, as a Practice Exam', async ({ page }) => {
    await page.goto('/?topic=Exam%205')
    await page.getByRole('link', { name: /Past papers/ }).click()
    await expect(page).toHaveURL(/\/papers\?topic=Exam/)
    await expect(page.getByRole('heading', { name: 'Past papers' })).toBeVisible()

    // The older sittings are folded under one row.
    const older = page.getByRole('button', { name: /\d{4} to \d{4}/ })
    await expect(older).toHaveAttribute('aria-expanded', 'false')

    await page.getByRole('button', { name: /Spring 2019/ }).click()
    const paper = page.getByRole('dialog', { name: 'Spring 2019' })
    await expect(paper).toContainText('questions')
    await expect(paper.getByRole('link', { name: /Examiner/ })).toBeVisible()
    await paper.getByRole('button', { name: 'Start Practice Exam' }).click()
    await expect(page).toHaveURL(/mode=mock-exam/)
    await expect(page).toHaveURL(/year=2019/)
  })

  test("a past paper's questions are browsed over its popup", async ({ page }) => {
    await page.goto('/papers?topic=Exam%209&paper=2015%7CSpring')
    const paper = page.getByRole('dialog', { name: 'Spring 2015', exact: true })
    await paper.getByRole('radio', { name: /On the syllabus/ }).click()
    await paper.getByRole('button', { name: 'Browse questions' }).click()
    const list = page.getByRole('dialog', { name: 'Spring 2015 questions' })
    await expect(list.getByRole('checkbox')).toHaveCount(3)

    // Escape closes the list and leaves the paper's popup.
    await page.keyboard.press('Escape')
    await expect(list).toHaveCount(0)
    await expect(paper).toBeVisible()

    await paper.getByRole('radio', { name: /All questions/ }).click()
    await paper.getByRole('button', { name: 'Browse questions' }).click()
    await expect.poll(() => list.getByRole('checkbox').count()).toBeGreaterThan(20)
    await list.getByRole('checkbox').first().click()
    await list.getByRole('button', { name: 'Practice 1 picked' }).click()
    await expect(page).toHaveURL(/\/quiz\?/)
  })

  test('a paper already sat shows its last result as a bar', async ({ page }) => {
    await page.addInitScript(() => {
      localStorage.setItem('actuarial_paper_results_v1', JSON.stringify({
        'Exam 5|2019|Spring': { correct: 14, incorrect: 7, partial: 0, unanswered: 3, at: '2026-11-20T00:00:00Z' },
      }))
    })
    await page.goto('/papers?topic=Exam%205')
    await expect(page.getByRole('img', { name: 'Last sat: 14 correct, 7 incorrect, 3 unanswered' })).toBeVisible()
  })

  test('an exam with no released sittings offers its sample questions', async ({ page }) => {
    await page.goto('/?topic=Probability')
    await expect(page.getByRole('link', { name: /Past papers/ })).toHaveCount(0)
    await page.getByRole('button', { name: /Sample questions/ }).click()
    const popup = page.getByRole('dialog', { name: 'Sample questions' })
    await expect(popup.getByRole('button', { name: 'Start Practice Exam' })).toBeVisible()
  })

  test('a Practice Exam is drawn from the whole bank', async ({ page }) => {
    await signIn(page, { examProgress: [{ exam_id: 'CAS-5', status: 'in_progress', target_date: '2027-05-01' }] })
    await page.goto('/')
    await page.getByTestId('practice-exam-card-open').click()
    await page.getByRole('dialog', { name: 'Practice Exam' })
      .getByRole('button', { name: 'Start Practice Exam' }).click()
    await expect(page).toHaveURL(/mode=mock-exam/)
    await expect(page.getByRole('button', { name: 'Leave the exam' })).toBeVisible()
  })

  test('Practice opens on its cards, and an old address of the quiz builder opens the Quiz screen', async ({ page }) => {
    await signIn(page, { examProgress: [{ exam_id: 'CAS-5', status: 'in_progress', target_date: '2027-05-01' }] })
    await page.goto('/')
    await expect(page.getByRole('heading', { name: 'Practice', level: 1 })).toBeVisible()
    await expect(page.getByRole('main').getByRole('heading', { level: 2 })).toHaveText(['Quiz', 'Practice Exam', 'Flashcards'])
    await expect(page.getByTestId('practice-quiz-count')).toHaveText(/^[\d,]+ questions$/, { timeout: 30_000 })
    await expect(page.getByTestId('practice-flashcards-count')).toHaveText('0 cards')
    await page.getByTestId('practice-quiz-open').click()
    await expect(page).toHaveURL(/\/practice\/quiz$/)
    await expect(page.locator('[data-tour="start-quiz"]')).toBeVisible()
    await page.getByTestId('practice-back').click()
    await expect(page).toHaveURL(/\/$/)
    await page.getByTestId('practice-flashcards-open').click()
    await expect(page).toHaveURL(/\/flashcards$/)

    await page.goto('/?topic=Exam%205&mode=quiz')
    await expect(page).toHaveURL(/\/practice\/quiz\?topic=Exam(%20|\+)5&mode=quiz$/)
  })

  test("today's plan is not on the Quiz screen, and the search finds questions over the page", async ({ page }) => {
    await page.goto('/practice/quiz?topic=Exam%205')
    await expect(page.getByTestId('practice')).toBeVisible()
    await expect(page.getByTestId('todays-plan-tile')).toHaveCount(0)
    await expect(page.getByText("Today's Study Plan")).toHaveCount(0)
    await expect(page.getByTestId('practice').getByRole('link', { name: /Flashcards/ })).toHaveCount(0)
    // The header's search opens over the page, on the questions of the exam showing.
    await page.getByTestId('rail-search').click()
    const overlay = page.getByTestId('search-overlay')
    await expect(overlay).toBeVisible()
    await expect(page).toHaveURL(/\/search\?tab=questions&exam=Exam(\+|%20)5/)
    await expect(page.getByTestId('practice')).toBeAttached()
    await overlay.getByRole('searchbox', { name: 'Search' }).fill('loss')
    const row = overlay.getByTestId('search-question').first()
    await expect(row).toBeVisible({ timeout: 30_000 })
    // A question opened from the results and left again finds the search as it was.
    await row.getByRole('button', { name: 'Show the whole question' }).click()
    await row.getByRole('link', { name: 'Open question' }).click()
    await expect(page).toHaveURL(/\/wiki\/question\//)
    await page.goBack()
    await expect(overlay.getByRole('searchbox', { name: 'Search' })).toHaveValue('loss')
    // Back lifts it off the page it was opened on.
    await page.goBack()
    await expect(overlay).toHaveCount(0)
    await expect(page).toHaveURL(/\/practice\/quiz\?topic=Exam(%20|\+)5$/)
    await expect(page.getByTestId('practice')).toBeVisible()
    // The Search tool beside Info opens the same search.
    await page.getByTestId('header-search-tile').click()
    await expect(page.getByTestId('search-overlay')).toBeVisible()
    await expect(page).toHaveURL(/\/search\?tab=questions&exam=Exam(\+|%20)5/)
  })

  test('the page opens on the exam in focus, and an address that names another exam is a visit', async ({ page }) => {
    // A first visit has no exams: Add an exam.
    await page.goto('/')
    await expect(page.getByTestId('practice-add-exam')).toBeVisible()
    // Beside it, Browse all exams opens every exam with questions.
    await page.getByTestId('browse-all-exams').click()
    await expect(page).toHaveURL(/\/practice\/quiz\?exams=all$/)
    await expect(page.getByTestId('all-exams')).toBeVisible()
    // An address that names an exam opens it without adding it.
    await page.goto('/?topic=Exam%205')
    await expect(page.getByTestId('practice-exam')).toContainText('Exam 5')
    // The exam at the top is the switcher, which offers to add the exam being visited.
    await page.getByTestId('practice-exam').click()
    await expect(page.getByTestId('add-exam').or(page.getByRole('dialog', { name: 'Your exams' })).first()).toBeVisible()
    await page.keyboard.press('Escape')
    // The visit left nothing in focus.
    await page.goto('/')
    await expect(page.getByTestId('practice-add-exam')).toBeVisible()
  })

  test('All exams lists every exam with questions, and opens one without adding it', async ({ page }) => {
    // The exam switcher's Browse all exams leads here.
    await page.goto('/practice/quiz?exams=all')
    const all = page.getByTestId('all-exams')
    await all.getByRole('button', { name: 'CAS' }).click()
    await all.getByRole('link', { name: /^Exam 5\b/ }).click()
    await expect(page.getByTestId('practice-exam')).toContainText('Exam 5')
    // The visit added nothing.
    await page.goto('/practice/quiz')
    await expect(page.getByTestId('practice-add-exam')).toBeVisible()
  })
})

test.describe('concepts in a question', () => {
  test('a named concept opens in the popup and is highlighted on the card', async ({ page }) => {
    await page.goto('/quiz?ids=cas6c-2015s-q33&mode=quiz&reveal=during&links=1')
    const startQuiz = page.getByRole('button', { name: 'Start Quiz' })
    const mention = page.getByRole('button', { name: 'Read Materiality' }).first()
    await expect(startQuiz.or(mention).first()).toBeVisible()
    if (await startQuiz.isVisible()) await startQuiz.click()

    await mention.click()
    await expect(page.locator('.wiki-link--active')).toHaveCount(1)
    await expect(page.locator('[data-concept-mention].wiki-link--active')).toHaveCount(1)
  })

  test('no concept is linked when the reader turned it off', async ({ page }) => {
    await page.goto('/quiz?ids=cas6c-2015s-q33&mode=quiz&reveal=during&links=0')
    const startQuiz = page.getByRole('button', { name: 'Start Quiz' })
    const stem = page.getByText('Describe the concept of materiality.')
    await expect(startQuiz.or(stem).first()).toBeVisible()
    if (await startQuiz.isVisible()) await startQuiz.click()
    await expect(stem).toBeVisible()
    await expect(page.locator('[data-concept-mention]')).toHaveCount(0)
  })
})

test.describe('a concept read in a quiz', () => {
  test('opens with no Practice: the reader is for looking something up mid-question', async ({ page }) => {
    await page.goto('/quiz?ids=cas6c-2015s-q33&mode=quiz&reveal=during&links=1')
    const startQuiz = page.getByRole('button', { name: 'Start Quiz' })
    const mention = page.getByRole('button', { name: 'Read Materiality' }).first()
    await expect(startQuiz.or(mention).first()).toBeVisible()
    if (await startQuiz.isVisible()) await startQuiz.click()
    await mention.click()

    // The reader is open on the concept (ConceptPopup's `noPractice`), and the
    // quiz is still underneath it.
    await expect(page.locator('[data-concept-mention].wiki-link--active')).toHaveCount(1)
    await expect(page.getByRole('link', { name: /^Practice/ })).toHaveCount(0)
    await expect(page.getByText('Describe the concept of materiality.')).toBeVisible()
  })
})

// A Multiple Selection item (docs/question-formats.md §3.1): the options are
// checkboxes, a second tap unticks, and Check marks the set all or nothing.
// masi-an-177's key is A, C and D; masi-an-175's is A, B and D.
test.describe('multiple selection', () => {
  test('ticks and unticks, and marks one letter short as wrong', async ({ page }) => {
    await page.goto('/quiz?ids=masi-an-177&reveal=during')
    const startQuiz = page.getByRole('button', { name: 'Start Quiz' })
    const options = page.getByRole('group', { name: 'Options: select all that apply' })
    await expect(startQuiz.or(options).first()).toBeVisible()
    if (await startQuiz.isVisible()) await startQuiz.click()

    const a = options.getByRole('checkbox', { name: 'Option A' })
    const b = options.getByRole('checkbox', { name: 'Option B' })
    await a.click()
    await b.click()
    await expect(b).toHaveAttribute('aria-checked', 'true')
    await b.click()
    await expect(b).toHaveAttribute('aria-checked', 'false')
    await options.getByRole('checkbox', { name: 'Option C' }).click()

    // A and C, without D: no credit.
    await page.getByRole('button', { name: 'Check' }).click()
    await expect(page.getByRole('status').filter({ hasText: /^Incorrect$/ })).toBeAttached()
    await expect(page.getByRole('img', { name: 'Your answer, correct' })).toHaveCount(2)
    await expect(page.getByRole('img', { name: 'Correct answer', exact: true })).toHaveCount(1)

  })

  // A pinned id list is shuffled, so each question gets a quiz of its own.
  test('the whole set is Correct', async ({ page }) => {
    await page.goto('/quiz?ids=masi-an-175&reveal=during')
    const startQuiz = page.getByRole('button', { name: 'Start Quiz' })
    const next = page.getByRole('group', { name: 'Options: select all that apply' })
    await expect(startQuiz.or(next).first()).toBeVisible()
    if (await startQuiz.isVisible()) await startQuiz.click()
    for (const key of ['D', 'A', 'B']) await next.getByRole('checkbox', { name: `Option ${key}` }).click()
    await page.getByRole('button', { name: 'Check' }).click()
    await expect(page.getByRole('status').filter({ hasText: /^Correct$/ })).toBeAttached()
    await expect(page.getByRole('img', { name: 'Your answer, correct' })).toHaveCount(3)
  })
})

// A Fill in the Blank item (docs/question-formats.md §3.2): a box where each
// blank stands in the stem, Enter moves to the next, and Check marks every
// blank, the set all or nothing, a wrong blank shown beside its key. masii-an-034's key is 16, 0.20 and 324;
// masii-an-035's is 61.4, 61.9 and 60.
test.describe('fill in the blank', () => {
  test('types into each blank, marks a wrong one with its key, and reads 0.2 as 0.20', async ({ page }) => {
    await page.goto('/quiz?ids=masii-an-034&reveal=during')
    const startQuiz = page.getByRole('button', { name: 'Start Quiz' })
    const first = page.getByRole('textbox', { name: 'Blank 1' })
    await expect(startQuiz.or(first).first()).toBeVisible()
    if (await startQuiz.isVisible()) await startQuiz.click()

    await first.fill('16')
    await first.press('Enter')
    await expect(page.getByRole('textbox', { name: 'Blank 2' })).toBeFocused()
    await page.getByRole('textbox', { name: 'Blank 2' }).fill('0.2')
    await page.getByRole('textbox', { name: 'Blank 3' }).fill('300')

    await page.getByRole('button', { name: 'Check' }).click()
    await expect(page.getByRole('status').filter({ hasText: /^Incorrect$/ })).toBeAttached()
    // The feedback folds the stem and lists each blank as an answer row.
    await expect(page.getByRole('img', { name: 'Your answer, correct' })).toHaveCount(2)
    await expect(page.getByRole('img', { name: 'Your answer, incorrect' })).toHaveCount(1)
    await expect(page.getByRole('img', { name: 'Correct answer', exact: true })).toHaveCount(1)

  })

  test('all blanks right is Correct', async ({ page }) => {
    await page.goto('/quiz?ids=masii-an-035&reveal=during')
    const startQuiz = page.getByRole('button', { name: 'Start Quiz' })
    const first = page.getByRole('textbox', { name: 'Blank 1' })
    await expect(startQuiz.or(first).first()).toBeVisible()
    if (await startQuiz.isVisible()) await startQuiz.click()

    const answers = ['61.4', '61.9', '60']
    for (const [i, value] of answers.entries()) {
      await page.getByRole('textbox', { name: `Blank ${i + 1}` }).fill(value)
    }
    await page.getByRole('button', { name: 'Check' }).click()
    await expect(page.getByRole('status').filter({ hasText: /^Correct$/ })).toBeAttached()
  })
})

// A Matching item (docs/question-formats.md §3.3): each item picks one
// lettered match, a second tap clears it, and Check marks every item or
// nothing. cas5-an-005's key is 1A 2C 3D 4B.
test.describe('matching', () => {
  test('picks a letter per item, a letter used once moving, and marks wrong items', async ({ page }) => {
    await page.goto('/quiz?ids=cas5-an-005&reveal=during')
    const startQuiz = page.getByRole('button', { name: 'Start Quiz' })
    const item = (n: number) => page.getByRole('radiogroup', { name: `Item ${n}` })
    await expect(startQuiz.or(item(1)).first()).toBeVisible()
    if (await startQuiz.isVisible()) await startQuiz.click()

    await item(1).getByRole('radio', { name: 'B' }).click()
    await item(1).getByRole('radio', { name: 'B' }).click()
    await expect(item(1).getByRole('radio', { name: 'B' })).toHaveAttribute('aria-checked', 'false')
    for (const [n, letter] of [[1, 'A'], [2, 'C'], [3, 'D'], [4, 'A']] as const) {
      await item(n).getByRole('radio', { name: letter }).click()
    }
    // Each letter is used once, so A moved from item 1 to item 4.
    await expect(item(4).getByRole('radio', { name: 'A' })).toHaveAttribute('aria-checked', 'true')
    await expect(item(1).getByRole('radio', { name: 'A' })).toHaveAttribute('aria-checked', 'false')
    await item(1).getByRole('radio', { name: 'B' }).click()

    // The key is 1A 2C 3D 4B: no credit.
    await page.getByRole('button', { name: 'Check' }).click()
    await expect(page.getByRole('status').filter({ hasText: /^Incorrect$/ })).toBeAttached()
    await expect(page.getByRole('img', { name: 'Your answer, correct' })).toHaveCount(2)
    await expect(page.getByRole('img', { name: 'Your answer, incorrect' })).toHaveCount(2)
    await expect(page.getByRole('img', { name: 'Correct answer', exact: true })).toHaveCount(2)
  })

  test('every item right is Correct', async ({ page }) => {
    await page.goto('/quiz?ids=cas6c-an-021&reveal=during')
    const startQuiz = page.getByRole('button', { name: 'Start Quiz' })
    const item = (n: number) => page.getByRole('radiogroup', { name: `Item ${n}` })
    await expect(startQuiz.or(item(1)).first()).toBeVisible()
    if (await startQuiz.isVisible()) await startQuiz.click()

    for (const [n, letter] of [[1, 'C'], [2, 'A'], [3, 'D'], [4, 'B']] as const) {
      await item(n).getByRole('radio', { name: letter }).click()
    }
    await page.getByRole('button', { name: 'Check' }).click()
    await expect(page.getByRole('status').filter({ hasText: /^Correct$/ })).toBeAttached()
  })
})
