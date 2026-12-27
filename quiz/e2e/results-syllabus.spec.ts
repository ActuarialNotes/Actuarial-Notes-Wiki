import { test, expect } from './test'
import { USER_ID, signIn } from './fixtures/signedIn'

// A quiz finished signed in opens its results before the account has the new
// levels: neither the database nor the browser's copy of mastery holds them yet.
// The Syllabus card must count the quiz's own moves, not wait for the save.
test('the syllabus counts a quiz whose levels are not saved yet', async ({ page }) => {
  await signIn(page, { examProgress: [{ exam_id: 'CAS-5', status: 'in_progress', target_date: null }] })
  const concepts = ['Complement of Credibility', 'Age to Age Factor', 'Loss Development', 'Loss Ratio Method']
  await page.addInitScript(({ userId, names }) => {
    const moves = names.map(conceptSlug => ({ conceptSlug, examId: 'CAS-5', from: 'new', to: 'level1' }))
    localStorage.setItem('actuarial_last_session', JSON.stringify({
      questions: [{
        id: 'e2e-q1', exam: 'Exam 5', topic: names[0], learning_objective: 'Ratemaking', difficulty: 'hard',
        type: 'multiple-choice', wiki_link: names.map(n => `Concepts/${n.replace(/ /g, '+')}`), points: 1,
        stem: 'A question', options: [{ key: 'A', text: 'Yes' }, { key: 'B', text: 'No' }], answer: 'A', explanation: '',
      }],
      responses: { 'e2e-q1': { chosen: 'A', timeSpent: 10 } },
      mode: 'quiz', correctCount: 1, totalQuestions: 1, timeTakenSeconds: 10,
      completedAt: new Date().toISOString(), masteryTransitions: moves,
      conceptOutcomes: moves.map(m => ({ ...m, pointsBefore: 0, pointsAfter: 1, missed: false })),
      needsCloudSync: false, savedBy: userId,
    }))
  }, { userId: USER_ID, names: concepts })
  await page.goto('/review')

  // Nothing was covered before; four concepts at Level 1 are 1% of Exam 5.
  await expect(page.getByTestId('results-syllabus')).toHaveAttribute('aria-label', 'Syllabus: 1% covered, up 1')
})
