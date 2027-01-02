import type { Page } from '@playwright/test'
import { expect, test } from './test'
import { account } from './fixtures/account'
import { PLACEHOLDER } from './fixtures/signedIn'

// Pro's plans and invoices (docs/pro-plans.md): the price picked is the one
// checkout is asked for, and a paid invoice is a press away in Settings.

const CORS = { 'access-control-allow-origin': '*', 'access-control-allow-headers': '*' }

/** Answer one edge function, keeping the bodies it was sent. */
async function answer(page: Page, name: string, reply: (body: Record<string, unknown>) => unknown) {
  const sent: Record<string, unknown>[] = []
  await page.route(`${PLACEHOLDER}/functions/v1/${name}`, route => {
    if (route.request().method() === 'OPTIONS') return route.fulfill({ status: 200, headers: CORS })
    const body = route.request().postDataJSON() ?? {}
    sent.push(body)
    return route.fulfill({ status: 200, headers: CORS, contentType: 'application/json', body: JSON.stringify(reply(body)) })
  })
  return sent
}

test.describe('Pro’s plans', () => {
  test.use({ viewport: { width: 390, height: 844 } })

  test('the page opens on the plan that runs through the exam, and sells the one picked', async ({ page }) => {
    // Nov 25, 2026, with Exam P on Jan 14: a month is too short.
    await account(page, { pro: false })
    const sent = await answer(page, 'stripe-create-checkout', body => ({ url: '/about', plan: body.plan, renew: body.renew }))
    await page.goto('/upgrade')
    const picker = page.getByTestId('plan-picker')
    await expect(picker.getByRole('radio', { name: /3 months/ })).toBeChecked({ timeout: 30_000 })
    await expect(page.getByTestId('plan-three_months')).toContainText('Covers Exam P on Jan 14')
    await expect(page.getByTestId('upgrade-terms')).toContainText('$39, paid once. It won’t renew.')

    await expect(page.getByTestId('upgrade-every-exam')).toContainText('When you pass Exam P, you can go straight on to the next.')
    const table = page.getByTestId('tier-table')
    await expect(table.getByRole('row', { name: 'Question Bank Every practice question Included Included' })).toBeVisible()
    await expect(table.getByRole('row', { name: 'Today’s Study Plan Know what to study each day Not included Included' })).toBeVisible()
    await expect(table).toContainText('Everything in Free stays free.')
    await page.screenshot({ path: 'test-results/upgrade-plans.png', fullPage: true })

    await page.getByTestId('plan-six_months').click()
    await expect(page.getByTestId('upgrade-terms')).toContainText('$69, paid once.')
    await page.keyboard.press('ArrowDown')
    await expect(picker.getByRole('radio', { name: /1 year/ })).toBeChecked()
    await expect(page.getByTestId('upgrade-terms')).toContainText('$129, paid once.')

    // Renewing is off until it is turned on, and each plan says what it saves.
    const renew = page.getByRole('switch', { name: 'Auto-renew, save 33–35%' })
    await expect(page.getByTestId('saving-year')).toHaveText('Renewing saves $44')
    await expect(renew).not.toBeChecked()
    await renew.click()
    await expect(page.getByTestId('saving-year')).toHaveText('You save $44')
    await expect(page.getByTestId('upgrade-terms')).toContainText('$85 today, then every year until you cancel.')

    await page.getByTestId('upgrade-reimbursed').click()
    // It starts on the exam in focus, and any other can be chosen.
    const forExam = page.getByLabel('Exam you’re studying for')
    await expect(forExam).toHaveValue('Exam P (SOA)')
    await forExam.selectOption('Exam 5 (CAS)')
    await page.getByLabel('Your name').fill('Ada Lovelace')
    await page.getByLabel('Employer', { exact: true }).fill('Analytical Mutual')
    await page.getByLabel('Reference (optional)').fill('PO 1843')
    await page.screenshot({ path: 'test-results/upgrade-reimbursed.png' })
    await page.getByTestId('upgrade-get-pro').click()
    await expect(page).toHaveURL(/\/about/)
    expect(sent).toEqual([{ plan: 'year', renew: true, invoice: { exam: 'Exam 5 (CAS)', name: 'Ada Lovelace', employer: 'Analytical Mutual', reference: 'PO 1843' } }])
  })

  test('the headline follows where the reader came from, and its feature is the one open', async ({ page }) => {
    await account(page)
    for (const [from, headline, row] of [
      ['', 'Pace your Exam P study plan to your exam date.', 'plan'],
      ['?for=analytics', 'See where you’re losing marks on Exam P.', 'analytics'],
      ['?for=history', 'Look back at every Exam P quiz you’ve taken.', 'history'],
    ]) {
      await page.goto(`/upgrade${from}`)
      await expect(page.getByTestId('upgrade-headline')).toHaveText(headline, { timeout: 30_000 })
      await expect(page.getByTestId('tier-pro').getByRole('button', { expanded: true })).toHaveCount(1)
      await expect(page.getByTestId(`tier-${row}-detail`)).toBeVisible()
      await expect(page.getByTestId('tier-pro').getByRole('row').first()).toHaveAttribute('data-testid', `tier-${row}`)
    }
    await expect(page).toHaveTitle(/Pro Plans and Prices/)

    // Every one of Pro's rows opens on what it does.
    for (const row of await page.getByTestId('tier-pro').getByRole('button', { expanded: false }).all()) await expect(row).toBeVisible()
    await page.getByTestId('tier-email').getByRole('button').click()
    await expect(page.getByTestId('tier-email-detail')).toContainText('at the hour you choose')
    await page.getByTestId('tier-voices').getByRole('button').click()
    await expect(page.getByTestId('tier-voices-detail')).toContainText('a more natural voice')
    await page.screenshot({ path: 'test-results/upgrade-open.png', fullPage: true })
    await page.getByTestId('tier-email').getByRole('button').click()
    await expect(page.getByTestId('tier-email-detail')).toHaveCount(0)
  })

  test('a checkout for another plan than the one picked is not opened', async ({ page }) => {
    await account(page, { pro: false })
    await answer(page, 'stripe-create-checkout', () => ({ url: '/about' }))
    await page.goto('/upgrade?plan=year')
    await page.getByTestId('upgrade-get-pro').click({ timeout: 30_000 })
    await expect(page.getByRole('alert')).toContainText('Checkout didn’t open.')
    await expect(page).toHaveURL(/\/upgrade/)
  })

  test('with a pass, another one is sold, and never a subscription on top', async ({ page }) => {
    await account(page)
    const ends = '2027-02-28T15:00:00+00:00'
    const row = { tier: 'premium', status: 'active', current_period_end: ends, pass_ends_at: ends, stripe_subscription_id: null, stripe_customer_id: 'cus_e2e' }
    await page.route(`${PLACEHOLDER}/rest/v1/user_subscriptions*`, route => {
      const single = (route.request().headers()['accept'] ?? '').includes('vnd.pgrst.object')
      return route.fulfill({ status: 200, contentType: 'application/json', body: JSON.stringify(single ? row : [row]) })
    })
    const sent = await answer(page, 'stripe-create-checkout', body => ({ url: '/about', plan: body.plan, renew: body.renew }))
    await page.goto('/settings')
    await expect(page.getByTestId('settings-pro')).toContainText('Until Feb 28, 2027', { timeout: 30_000 })
    await page.getByTestId('settings-pro').click()
    await page.getByRole('link', { name: 'Get another pass' }).click()
    await expect(page.getByTestId('upgrade-pass-ends')).toHaveText('Your pass ends February 28, 2027. If you get another one now, it starts that day.')
    await expect(page.getByTestId('upgrade-renew')).toHaveCount(0)
    await page.getByTestId('plan-month').click()
    await page.getByTestId('upgrade-get-pro').click()
    await expect(page).toHaveURL(/\/about/)
    expect(sent).toEqual([{ plan: 'month', renew: false }])
  })

  test('Settings lists the paid invoices and saves what the next ones say', async ({ page }) => {
    await account(page)
    const row = { tier: 'premium', status: 'active', current_period_end: '2099-03-03T00:00:00Z', stripe_subscription_id: 'sub_e2e', stripe_customer_id: 'cus_e2e' }
    await page.route(`${PLACEHOLDER}/rest/v1/user_subscriptions*`, route => {
      const single = (route.request().headers()['accept'] ?? '').includes('vnd.pgrst.object')
      return route.fulfill({ status: 200, contentType: 'application/json', body: JSON.stringify(single ? row : [row]) })
    })
    const invoices = [
      { id: 'in_2', number: 'AN-0002', paidAt: '2026-11-20T15:00:00Z', amount: 4500, currency: 'usd', periodStart: '2026-11-20T15:00:00Z', periodEnd: '2027-05-20T15:00:00Z', pdf: 'https://pay.stripe.com/invoice/in_2/pdf' },
    ]
    const sent = await answer(page, 'stripe-invoices', body => ({ invoices, details: body.details ?? { exam: 'Exam P (SOA)', name: '', employer: '', reference: '' } }))
    await page.goto('/settings')
    await page.getByTestId('settings-invoices').click({ timeout: 30_000 })
    const sheet = page.getByRole('dialog', { name: 'Invoices' })
    await expect(sheet.getByRole('link', { name: 'Download the invoice for $45.00, paid Nov 20, 2026' })).toHaveAttribute('href', invoices[0].pdf)
    await expect(sheet.getByTestId('invoice-list')).toContainText('Pro, Nov 20, 2026 to May 20, 2027')
    await page.screenshot({ path: 'test-results/invoices.png' })
    await sheet.getByLabel('Employer', { exact: true }).fill('Analytical Mutual')
    await sheet.getByRole('button', { name: 'Save details' }).click()
    await expect(sheet.getByRole('status')).toHaveText('Saved.')
    expect(sent.at(-1)).toEqual({ details: { exam: 'Exam P (SOA)', name: '', employer: 'Analytical Mutual', reference: '' } })
  })
})
