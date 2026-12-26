import { expect, test } from './test'
import { PLACEHOLDER, USER_ID, signIn } from './fixtures/signedIn'

// Reader reports (docs/verification.md, "The reader's write path"): a reader
// sees the reply to their report on You › Your reports and chooses whether to
// publish it; an admin reads every report in the inbox and replies. The
// database's own rules are tested in supabase/tests/content_report_replies.sql.

const REPORT = {
  id: '10000000-0000-4000-8000-000000000001',
  content_path: 'questions/exam-pa/pa-an-001.md',
  severity: 'wrong answer',
  body: 'Doesn’t make sense',
  reporter_name: 'Ada',
  created_at: '2026-12-14T07:35:00Z',
  synced_to_log: false,
  outcome: 'fixed',
  reply: 'The explanation skipped a step, so the answer seemed to come from nowhere. I’ve added it.',
  replied_at: '2026-12-15T09:00:00Z',
  ask_publish: true,
  publish_choice: null,
  reply_seen_at: null,
}

test('a reader reads the reply on You and chooses to publish their report', async ({ page }) => {
  const calls: { name: string; args: Record<string, unknown> }[] = []
  await signIn(page, {
    rpc: {
      is_report_admin: () => false,
      choose_report_publication: args => { calls.push({ name: 'choose', args }); return null },
      mark_report_reply_seen: args => { calls.push({ name: 'seen', args }); return null },
    },
  })
  await page.route(`${PLACEHOLDER}/rest/v1/content_reports*`, route =>
    route.fulfill({ status: 200, contentType: 'application/json', body: JSON.stringify([{ user_id: USER_ID, ...REPORT }]) }))

  await page.goto('/you')
  const row = page.getByTestId('you-reports')
  await expect(row).toContainText('1 reply')
  await row.click()

  await expect(page).toHaveURL(/\/you\/reports$/)
  await expect(page.getByTestId('your-report-row')).toContainText('New reply')
  await page.getByTestId('your-report-row').click()

  const dialog = page.getByRole('dialog')
  await expect(dialog).toContainText('We replied to your report')
  await expect(page.getByTestId('report-reply-card')).toContainText('Fixed')
  await expect(dialog).toContainText('Add this to the page’s Fact Check record?')
  await expect.poll(() => calls.some(c => c.name === 'seen')).toBe(true)

  await page.getByTestId('report-choice-anon').click()
  await expect(page.getByTestId('report-choice-done')).toContainText('Published as “A reader”')
  expect(calls.find(c => c.name === 'choose')?.args).toEqual({ p_id: REPORT.id, p_choice: 'anon' })
  await expect(dialog.getByRole('button', { name: 'Change my answer' })).toBeVisible()
})

test('an admin replies to a report from the inbox, and it is emailed', async ({ page }) => {
  const replies: Record<string, unknown>[] = []
  let emailed = 0
  await signIn(page, {
    rpc: {
      is_report_admin: () => true,
      admin_list_reports: () => [
        { ...REPORT, outcome: null, reply: null, replied_at: null, ask_publish: false, reply_emailed_at: null, has_account: true },
        { ...REPORT, id: '10000000-0000-4000-8000-000000000002', content_path: 'Concepts/Ratemaking.md', severity: 'outdated',
          body: 'There is a major issue still open.', created_at: '2026-09-28T10:00:00Z',
          outcome: null, reply: null, replied_at: null, ask_publish: false, reply_emailed_at: null, has_account: true },
      ],
      admin_reply_report: args => { replies.push(args); return null },
    },
  })
  await page.route(`${PLACEHOLDER}/functions/v1/report-reply`, route => {
    emailed++
    return route.fulfill({ status: 200, contentType: 'application/json', body: JSON.stringify({ emailed: true }) })
  })

  await page.goto('/you')
  await page.getByTestId('you-report-inbox').click()
  await expect(page).toHaveURL(/\/you\/reports\/inbox$/)
  const rows = page.getByTestId('report-inbox-row')
  await expect(rows).toHaveCount(2)
  await expect(rows.first()).toContainText('Exam PA · pa-an-001')
  await expect(rows.first()).toContainText('Not replied · not published')

  await rows.first().click()
  await expect(page.getByTestId('report-reply')).toContainText('Doesn’t make sense')
  await page.getByRole('radio', { name: 'Not a mistake' }).click()
  await page.getByLabel('Your reply').fill('B is right: the deviance drops by more than 2 per parameter.')
  await expect(page.getByRole('checkbox', { name: /Ask to publish/ })).toHaveAttribute('aria-checked', 'true')
  await page.getByTestId('report-send-reply').click()

  await expect(page).toHaveURL(/\/you\/reports\/inbox$/)
  expect(replies[0]).toEqual({
    p_id: REPORT.id,
    p_outcome: 'not a mistake',
    p_reply: 'B is right: the deviance drops by more than 2 per parameter.',
    p_ask_publish: true,
  })
  expect(emailed).toBe(1)
  await expect(rows).toHaveCount(1)
  await page.getByRole('radio', { name: /Replied/ }).click()
  await expect(rows.first()).toContainText('Replied · waiting for the reader')
})

test('the inbox is closed to anyone who is not an admin', async ({ page }) => {
  await signIn(page, { rpc: { is_report_admin: () => false } })
  await page.goto('/you/reports/inbox')
  await expect(page).toHaveURL(/\/you$/)
  await expect(page.getByTestId('you-report-inbox')).toHaveCount(0)
})

test('a reader sees their feedback beside their reports and starts a new one', async ({ page }) => {
  await signIn(page, { rpc: { is_report_admin: () => false } })
  await page.route(`${PLACEHOLDER}/rest/v1/content_reports*`, route =>
    route.fulfill({ status: 200, contentType: 'application/json', body: JSON.stringify([{ user_id: USER_ID, ...REPORT }]) }))
  await page.route(`${PLACEHOLDER}/rest/v1/app_feedback*`, route =>
    route.request().method() === 'GET'
      ? route.fulfill({ status: 200, contentType: 'application/json', body: JSON.stringify([{
          id: '20000000-0000-4000-8000-000000000001', kind: 'problem', body: 'My previous ticket isn’t displayed.',
          page: '/you/reports', created_at: '2026-12-16T08:00:00Z', handled: false,
        }]) })
      : route.fulfill({ status: 201, contentType: 'application/json', body: '' }))

  await page.goto('/you/reports')
  const feedbackRow = page.getByTestId('your-feedback-row')
  await expect(feedbackRow).toContainText('Feedback · A problem')
  await expect(feedbackRow).toContainText('Sent')
  // Newest first: the feedback (Dec 16) above the report (Dec 14).
  await expect(page.locator('[data-testid^="your-"][data-testid$="-row"]').first()).toHaveAttribute('data-testid', 'your-feedback-row')

  await feedbackRow.click()
  await expect(page.getByTestId('feedback-popup')).toContainText('My previous ticket isn’t displayed.')
  await page.keyboard.press('Escape')

  await page.getByTestId('your-reports-new').click()
  await expect(page.getByTestId('new-report')).toBeVisible()
  await page.getByTestId('new-report-content').click()
  await expect(page.getByTestId('new-report-page')).toContainText('then press Report')
  await page.keyboard.press('Escape')

  await page.getByTestId('your-reports-new').click()
  await page.getByTestId('new-report-app').click()
  await expect(page.getByTestId('feedback-sheet')).toBeVisible()
})
