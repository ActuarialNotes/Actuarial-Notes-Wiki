import { expect, test } from './test'
import { account } from './fixtures/account'
import { PLACEHOLDER } from './fixtures/signedIn'

// You (docs/redesign-spec.md §7b): the profile, the league and Settings, for
// an account and for a visitor, and the two ways in: the profile button on a
// phone and the foot of the rail on a wide screen.

test.describe('You, on a phone', () => {
  test.use({ viewport: { width: 390, height: 844 } })

  test('the profile shows who, how far, the streak, gems, the day’s goal and the stickers', async ({ page }) => {
    await account(page)
    await page.goto('/you')
    const you = page.getByTestId('you')
    await expect(you.getByTestId('you-name')).toHaveText('Ada', { timeout: 30_000 })
    await expect(you.getByText('Pro', { exact: true })).toBeVisible()
    await expect(you.getByText(/^Level \d+$/)).toBeVisible()
    await expect(you.getByTestId('you-streak')).toContainText('12days')
    await expect(you.getByTestId('you-gems')).toContainText('86gems')
    await expect(you.getByRole('button', { name: 'Daily goal, 60 of 100 XP. Change' })).toBeVisible()

    // No quests: the stickers are one row, counting what is unlocked.
    await expect(you.locator('[data-quest]')).toHaveCount(0)
    await expect(you.getByTestId('you-stickers')).toContainText(/3 of \d+/)

    // No app header above it: the cross is the way out.
    await expect(page.getByRole('link', { name: 'Close' })).toBeVisible()
    await expect(page.getByTestId('place-bar')).toHaveCount(0)
  })

  test('the sticker book shows what is unlocked and how far the rest are', async ({ page }) => {
    await account(page)
    await page.goto('/you')
    await page.getByTestId('you-stickers').click({ timeout: 30_000 })
    await expect(page).toHaveURL(/\/you\/stickers$/)
    const book = page.getByTestId('stickers')
    await expect(book.getByTestId('stickers-count')).toHaveText(/^3 of \d+$/)
    await expect(book.locator('[data-sticker="streak-7"][data-unlocked="true"]')).toHaveCount(1)

    // A sticker not yet unlocked says what earns it and how far the reader is.
    await book.getByRole('button', { name: 'Ten Right, 5 of 10' }).click()
    const sheet = page.getByRole('dialog', { name: 'Ten Right' })
    await expect(sheet).toContainText('Answer 10 questions right')
    await expect(sheet).toContainText('5/10')
    await sheet.getByRole('button', { name: 'Close' }).click()

    // An unlocked one says when.
    await book.getByRole('button', { name: 'Week Strong, unlocked' }).click()
    await expect(page.getByRole('dialog', { name: 'Week Strong' })).toContainText('Unlocked Nov 20, 2026')
  })

  test('the goal and Help open as popups', async ({ page }) => {
    await account(page)
    await page.goto('/you')
    await page.getByRole('button', { name: /^Daily goal, 60 of 100 XP/ }).click({ timeout: 30_000 })
    const goal = page.getByRole('dialog', { name: 'Daily goal' })
    await expect(goal.getByRole('radio')).toHaveCount(4)
    await expect(goal.getByRole('radio', { name: /Regular/ })).toBeChecked()
    await goal.getByRole('button', { name: 'Done' }).click()
    await expect(goal).toHaveCount(0)

    await page.getByTestId('you-help').click()
    const help = page.getByRole('dialog', { name: 'Help' })
    await expect(help.getByRole('button', { name: 'How Today works' })).toBeVisible()
    await expect(help.getByRole('button', { name: 'Contact us' })).toBeVisible()
    // Restore purchase is for an account without Pro.
    await expect(help.getByRole('button', { name: /Restore purchase/ })).toHaveCount(0)
  })

  test('the League row says the tier and rank, and opens the week’s table', async ({ page }) => {
    await account(page)
    await page.goto('/you')
    const row = page.getByTestId('you-league')
    await expect(row).toContainText('Silver · 3rd', { timeout: 30_000 })
    await row.click()
    // The league is the exam Today shows.
    await expect(page).toHaveURL(/\/you\/league\?exam=(P|FM)$/)
    const shown = new URL(page.url()).searchParams.get('exam')!
    const other = shown === 'P' ? 'FM' : 'P'
    await expect(page.getByRole('heading', { name: 'Silver league' })).toBeVisible()
    await expect(page.getByTestId('league')).toContainText('4 days left')

    // Ten rows, the reader's filled, and a labelled line each way.
    const table = page.getByTestId('league-table')
    await expect(table.locator('li:not([data-line])')).toHaveCount(10)
    await expect(table.locator('li[aria-current="true"]')).toContainText('Ada')
    const order = await table.locator('li').evaluateAll(els => els.map(e => e.getAttribute('data-line') ?? e.textContent?.match(/^\d+/)?.[0]))
    expect(order).toEqual(['1', '2', '3', '4', 'promoted', '5', '6', '7', '8', 'relegated', '9', '10'])
    await expect(table.locator('[data-line="promoted"]')).toHaveText('Promoted')
    await expect(table.locator('[data-line="relegated"]')).toHaveText('Relegated')

    // The exam is switched in place.
    await page.getByTestId('league-exam').click()
    await page.getByRole('dialog', { name: 'Your exams' }).getByRole('button', { name: new RegExp(`Exam ${other}\\b`) }).click()
    await expect(page).toHaveURL(new RegExp(`exam=${other}$`))

    // Leaving asks first.
    await page.getByRole('button', { name: 'Leave the league' }).click()
    const leave = page.getByRole('dialog', { name: 'Leave the league?' })
    await expect(leave.getByRole('button', { name: 'Leave the league' })).toBeVisible()
    await leave.getByRole('button', { name: 'Stay' }).click()
    await expect(leave).toHaveCount(0)

    // Back goes up to the profile.
    await page.getByRole('link', { name: 'Back to You' }).click()
    await expect(page).toHaveURL(/\/you$/)
  })

  test('a reader in no league is shown how they will appear, and Join', async ({ page }) => {
    await account(page, { joined: false })
    await page.goto('/you')
    await expect(page.getByTestId('you-league')).toContainText('Join', { timeout: 30_000 })
    await page.getByTestId('you-league').click()
    await expect(page.getByRole('heading', { name: 'League', exact: true })).toBeVisible()
    await expect(page.getByTestId('league-appear-as')).toHaveText('Ada')
    await expect(page.getByTestId('league-join')).toHaveText('Join the league')
    await expect(page.getByRole('button', { name: 'Leave the league' })).toHaveCount(0)
  })

  test('Settings is one grouped screen with every value on its row, and no quiz settings', async ({ page }) => {
    await account(page)
    await page.goto('/you')
    await page.getByTestId('you-settings').click({ timeout: 30_000 })
    await expect(page).toHaveURL(/\/settings$/)
    const settings = page.getByTestId('settings')
    await expect(settings.getByRole('heading', { name: 'Settings' })).toBeVisible()
    for (const group of ['Studying', 'Your path', 'App', 'Account', 'Your data']) {
      await expect(settings.getByRole('region', { name: group })).toBeVisible()
    }
    // Your path is one row that names itself, with no heading over it.
    await expect(settings.getByRole('heading', { level: 2 })).toHaveCount(4)
    await expect(settings.getByText(/Timed|Show answers|Tap concepts/)).toHaveCount(0)

    await expect(settings.getByTestId('settings-exam-P')).toContainText('Jan 14, 2027')
    await expect(settings.getByTestId('settings-exam-FM')).toContainText('Apr 14, 2027')
    // A Pro account's session runs as long as today's plan until a length is picked.
    await expect(settings.getByTestId('settings-length')).toContainText("Today's plan")
    await expect(settings.getByTestId('settings-goal')).toContainText('100 XP')
    await expect(settings.getByTestId('settings-daily-email')).toContainText('Off')
    await expect(settings.getByTestId('settings-name')).toContainText('Ada')
    await expect(settings.getByTestId('settings-email')).toContainText('ada@example.com')
    await expect(settings.getByTestId('settings-pro')).toContainText('Manage')

    // Theme is flipped in place.
    const wasDark = await page.evaluate(() => document.documentElement.classList.contains('dark'))
    await settings.getByRole('button', { name: wasDark ? 'Light' : 'Dark', exact: true }).click()
    await expect.poll(() => page.evaluate(() => document.documentElement.classList.contains('dark'))).toBe(!wasDark)

    // Usage analytics is a switch, in place.
    const analytics = settings.getByRole('switch', { name: 'Usage analytics' })
    await expect(analytics).toBeChecked()
    await analytics.click()
    await expect(analytics).not.toBeChecked()

    // Sound opens a popup with the switch and the volume.
    await settings.getByTestId('settings-sound').click()
    const sound = page.getByRole('dialog', { name: 'Sound' })
    await expect(sound.getByRole('switch', { name: 'Sound effects' })).toBeVisible()
    await expect(sound.getByRole('slider', { name: 'Volume' })).toBeVisible()
    await sound.getByRole('button', { name: 'Done' }).click()

    // An exam's row opens its date and the two ways it leaves the list.
    await settings.getByTestId('settings-exam-P').click()
    const exam = page.getByRole('dialog', { name: /P/ })
    await expect(exam.getByLabel('Exam date')).toHaveValue('2027-01-14')
    await expect(exam.getByRole('button', { name: 'Mark as passed' })).toBeVisible()
    await expect(exam.getByRole('button', { name: 'Remove from my exams' })).toBeVisible()
    await page.keyboard.press('Escape')

    // Session length is the Today sheet, kept for every day.
    await settings.getByTestId('settings-length').click()
    const length = page.getByRole('dialog', { name: 'Session length' })
    await length.getByRole('radio', { name: '45 minutes' }).click()
    await length.getByRole('button', { name: 'Done' }).click()
    await expect(settings.getByTestId('settings-length')).toContainText('45 min')

    // Sign out is outlined; Delete account is plain red text that asks first.
    await expect(settings.getByRole('button', { name: 'Sign out' })).toBeVisible()
    await settings.getByRole('button', { name: 'Delete account' }).click()
    const del = page.getByRole('dialog', { name: 'Delete account' })
    const confirm = del.getByRole('button', { name: 'Delete account' })
    await expect(confirm).toBeDisabled()
    await del.getByLabel('Type DELETE to confirm').fill('DELETE')
    await expect(confirm).toBeEnabled()
    await del.getByRole('button', { name: 'Keep my account' }).click()
    await expect(del).toHaveCount(0)
  })

  test('a free account’s Pro row goes to Upgrade, and Help can check a purchase', async ({ page }) => {
    await account(page, { pro: false })
    await page.goto('/settings')
    await expect(page.getByTestId('settings-pro')).toContainText('Get Pro', { timeout: 30_000 })
    await expect(page.getByTestId('settings-daily-email')).toContainText('Pro')
    await page.getByTestId('settings-pro').click()
    await expect(page).toHaveURL(/\/upgrade$/)

    await page.goto('/you')
    await expect(page.getByTestId('you-name')).toBeVisible({ timeout: 30_000 })
    await expect(page.getByTestId('you').getByText('Pro', { exact: true })).toHaveCount(0)
    await page.getByTestId('you-help').click()
    await expect(page.getByRole('dialog', { name: 'Help' }).getByRole('button', { name: 'Restore purchase' })).toBeVisible()
  })

  test('the Pro sheet says whether Pro renews, ends, or is waiting on a payment', async ({ page }) => {
    await account(page)
    let row: Record<string, unknown> = {}
    await page.route(`${PLACEHOLDER}/rest/v1/user_subscriptions*`, route => {
      const single = (route.request().headers()['accept'] ?? '').includes('vnd.pgrst.object')
      return route.fulfill({ status: 200, contentType: 'application/json', body: JSON.stringify(single ? row : [row]) })
    })
    const paid = { tier: 'premium', status: 'active', current_period_end: '2099-03-03T00:00:00Z', stripe_subscription_id: 'sub_e2e', cancel_at_period_end: false }
    const sheet = page.getByRole('dialog', { name: 'Pro' })

    // Cancelled on the billing page: paid to the end, and says so.
    row = { ...paid, cancel_at_period_end: true }
    await page.goto('/settings')
    await expect(page.getByTestId('settings-pro')).toContainText('Manage', { timeout: 30_000 })
    await page.getByTestId('settings-pro').click()
    await expect(sheet).toContainText('Pro ends')
    await expect(sheet).toContainText('You won’t be charged again.')
    await expect(sheet).not.toContainText('Renews')
    await expect(sheet.getByRole('button', { name: 'Manage subscription' })).toBeVisible()

    // A renewal being retried: still Pro, asked to update the card.
    row = { ...paid, status: 'past_due' }
    await page.goto('/settings')
    await expect(page.getByTestId('settings-pro')).toContainText('Payment failed', { timeout: 30_000 })
    await expect(page.getByTestId('settings-daily-email')).not.toContainText('Pro')
    await page.getByTestId('settings-pro').click()
    await expect(sheet).toContainText('Update your card on the billing page to keep Pro.')
    await expect(sheet.getByRole('button', { name: 'Manage subscription' })).toBeVisible()

    // Pro from a code: nothing to bill, so no billing page.
    row = { ...paid, stripe_subscription_id: null }
    await page.goto('/settings')
    await expect(page.getByTestId('settings-pro')).toContainText('Until ', { timeout: 30_000 })
    await page.getByTestId('settings-pro').click()
    await expect(sheet).toContainText('It came from a code, so it doesn’t renew and you won’t be charged.')
    await expect(sheet.getByRole('button', { name: 'Manage subscription' })).toHaveCount(0)

    // Retries over, subscription left open: Upgrade offers the bill, not a second checkout.
    row = { ...paid, status: 'inactive' }
    await page.goto('/upgrade')
    await expect(page.getByTestId('upgrade-payment-failed')).toContainText('Pro is off', { timeout: 30_000 })
    await expect(page.getByTestId('upgrade-get-pro')).toHaveCount(0)
    await expect(page.getByRole('heading', { name: 'Have a code?' })).toHaveCount(0)
  })

  test('the Pro tag thanks the reader for how long they have had Pro', async ({ page }) => {
    await account(page)
    await page.clock.setFixedTime(new Date('2026-12-20T10:00:00Z'))
    const row = {
      tier: 'premium', status: 'active', current_period_end: '2099-03-03T00:00:00Z',
      stripe_subscription_id: 'sub_e2e', cancel_at_period_end: false, pro_since: '2025-10-01T12:00:00Z',
    }
    await page.route(`${PLACEHOLDER}/rest/v1/user_subscriptions*`, route => {
      const single = (route.request().headers()['accept'] ?? '').includes('vnd.pgrst.object')
      return route.fulfill({ status: 200, contentType: 'application/json', body: JSON.stringify(single ? row : [row]) })
    })
    const popup = page.getByTestId('pro-tag-popup')

    // On You.
    await page.goto('/you')
    await page.getByTestId('you').getByTestId('pro-tag').click({ timeout: 30_000 })
    await expect(popup).toContainText('Thank you for having Pro for 1 year and 2 months.')
    await expect(popup.getByRole('button', { name: 'Manage subscription' })).toBeVisible()
    await page.keyboard.press('Escape')
    await expect(popup).toHaveCount(0)

    // At the foot of the rail: the tag opens the popup, not the profile.
    await page.setViewportSize({ width: 1440, height: 900 })
    await page.goto('/dashboard')
    await page.getByTestId('place-rail').getByTestId('pro-tag').click({ timeout: 30_000 })
    await expect(popup).toContainText('1 year and 2 months')
    await expect(page).toHaveURL(/\/dashboard$/)
  })

  test('Pro extended through a sitting: a notice on Today, and the date on the Pro row', async ({ page }) => {
    await account(page)
    const sub = { tier: 'premium', status: 'active', current_period_end: '2027-02-16T11:59:59+00:00', stripe_subscription_id: null }
    await page.route(`${PLACEHOLDER}/rest/v1/user_subscriptions*`, route => {
      const single = (route.request().headers()['accept'] ?? '').includes('vnd.pgrst.object')
      return route.fulfill({ status: 200, contentType: 'application/json', body: JSON.stringify(single ? sub : [sub]) })
    })
    const extension = {
      id: 'ext-e2e', new_end: '2027-02-16T11:59:59+00:00', through_date: '2027-02-15', exam_id: 'FM',
      sitting_start: '2027-02-04', sitting_end: '2027-02-15', note: 'Good luck in February.',
      created_at: '2026-12-18T10:00:00+00:00', seen_at: null as string | null,
    }
    await page.route(`${PLACEHOLDER}/rest/v1/pro_extensions*`, route =>
      route.fulfill({ status: 200, contentType: 'application/json', body: JSON.stringify([extension]) }))
    let seen = ''
    await page.route(`${PLACEHOLDER}/rest/v1/rpc/mark_pro_extension_seen*`, route => {
      seen = (route.request().postDataJSON() as { p_id: string }).p_id
      extension.seen_at = '2026-12-18T11:00:00+00:00'
      return route.fulfill({ status: 204, body: '' })
    })

    await page.goto('/dashboard')
    const notice = page.getByTestId('notification-notice').filter({ hasText: 'Pro subscription' }).first()
    await expect(notice).toContainText('Congratulations! Your Pro subscription has been extended to February 15, 2027.', { timeout: 30_000 })
    await expect(notice).toContainText('cover your Exam FM sitting, February 4 to 15, 2027')
    await expect(notice).toContainText('Thank you for your support.')
    await expect(notice).toContainText('Good luck in February.')
    await notice.getByRole('button', { name: 'Dismiss' }).click()
    await expect(page.getByTestId('notification-notice').filter({ hasText: 'Pro subscription' })).toHaveCount(0)
    await expect.poll(() => seen).toBe('ext-e2e')

    // Read, it stays in the notifications to read again.
    await page.goto('/you/notifications')
    await expect(page.getByTestId('notification').filter({ hasText: 'February 15, 2027' })).toBeVisible({ timeout: 30_000 })

    await page.goto('/settings')
    await expect(page.getByTestId('settings-pro')).toContainText('Until Feb 15, 2027', { timeout: 30_000 })
    await page.getByTestId('settings-pro').click()
    const sheet = page.getByRole('dialog', { name: 'Pro' })
    await expect(sheet).toContainText('Expires February 15, 2027.')
    await expect(sheet).toContainText('to cover your Exam FM sitting, February 4 to 15, 2027')
  })

  test('a change to the app: a notice on Today, a dot on the profile button, and the notifications to read again', async ({ page }) => {
    await account(page)
    // The account dates from January; the change is announced on December 18. The day is
    // that one, so the changes announced after it don't come first on Today.
    await page.clock.setFixedTime(new Date('2026-12-18T10:00:00Z'))
    await page.goto('/dashboard')
    const notice = page.getByTestId('notification-notice')
    await expect(notice).toContainText('Levels now move only for what a question tests', { timeout: 30_000 })
    await expect(page.getByTestId('profile-button').getByTestId('unread-dot')).toBeVisible()

    await notice.getByTestId('notification-notice-more').click()
    await expect(page).toHaveURL(/\/you\/notifications\?item=2026-12-levels/)
    const item = page.getByTestId('notification').filter({ hasText: 'Levels now move' })
    await expect(item).toHaveAttribute('data-new', 'true')
    await expect(item).toContainText('3 days at Level 1, 7 at Level 2 and 14 at Level 3')

    await page.goto('/dashboard')
    await expect(page.getByTestId('today')).toBeVisible({ timeout: 30_000 })
    await expect(page.getByTestId('notification-notice')).toHaveCount(0)
    await expect(page.getByTestId('profile-button').getByTestId('unread-dot')).toHaveCount(0)

    // Still there, no longer new.
    await page.goto('/you/notifications')
    await expect(page.getByTestId('notification').filter({ hasText: 'Levels now move' })).not.toHaveAttribute('data-new', 'true')
  })

  test('opened straight from its address, the notifications mark what was unread as New', async ({ page }) => {
    await account(page)
    await page.clock.setFixedTime(new Date('2026-12-20T10:00:00Z'))
    await page.goto('/you/notifications')
    await expect(page.getByTestId('notification').filter({ hasText: 'Levels now move' })).toHaveAttribute('data-new', 'true', { timeout: 30_000 })
  })

  test('a visitor who hasn’t answered anything isn’t told about a change', async ({ page }) => {
    await page.clock.setFixedTime(new Date('2026-12-20T10:00:00Z'))
    await page.goto('/you/notifications')
    await expect(page.getByTestId('notifications-empty')).toBeVisible({ timeout: 30_000 })
  })

  test('a visitor’s You works from the browser, with Sign in for what an account holds', async ({ page }) => {
    await page.goto('/you')
    const you = page.getByTestId('you')
    await expect(you.getByRole('link', { name: 'Sign in' })).toBeVisible()
    await expect(you.getByText(/^Level 1$/)).toBeVisible()
    await expect(you.getByTestId('you-streak')).toContainText('0days')
    await expect(you.getByTestId('you-gems')).toHaveCount(0)
    await expect(you.getByTestId('you-league')).toHaveCount(0)
    await expect(you.getByRole('button', { name: /^Daily goal, 0 of 100 XP/ })).toBeVisible()
    await expect(you.getByTestId('you-store')).toBeVisible()

    // The league needs an account.
    await page.goto('/you/league')
    await expect(page.getByTestId('league').getByRole('link', { name: 'Sign in' })).toBeVisible()
    await expect(page.getByTestId('league-table')).toHaveCount(0)
  })

  test('a visitor’s Settings keeps what the browser keeps', async ({ page }) => {
    await page.goto('/settings')
    const settings = page.getByTestId('settings')
    await expect(settings.getByRole('link', { name: 'Sign in' })).toBeVisible()
    for (const group of ['Studying', 'App', 'Your data']) {
      await expect(settings.getByRole('region', { name: group })).toBeVisible()
    }
    await expect(settings.getByRole('region', { name: 'Account' })).toHaveCount(0)
    await expect(settings.getByTestId('settings-length')).toBeVisible()
    await expect(settings.getByTestId('settings-goal')).toBeVisible()
    await expect(settings.getByTestId('settings-sound')).toBeVisible()
    await expect(settings.getByTestId('settings-ai')).toBeVisible()
    await expect(settings.getByRole('switch', { name: 'Usage analytics' })).toBeVisible()
    for (const id of ['settings-daily-email', 'settings-track', 'settings-export', 'settings-reset', 'settings-add-exam']) {
      await expect(settings.getByTestId(id)).toHaveCount(0)
    }
    await expect(settings.getByRole('button', { name: 'Sign out' })).toHaveCount(0)
    await expect(settings.getByRole('button', { name: 'Delete account' })).toHaveCount(0)

    // The daily goal is kept without an account.
    await settings.getByTestId('settings-goal').click()
    await page.getByRole('dialog', { name: 'Daily goal' }).getByRole('radio', { name: /Serious/ }).click()
    await page.getByRole('dialog', { name: 'Daily goal' }).getByRole('button', { name: 'Done' }).click()
    await expect(settings.getByTestId('settings-goal')).toContainText('200 XP')

    // AI assistants: the connector's address.
    await settings.getByTestId('settings-ai').click()
    await expect(page.getByRole('dialog', { name: 'AI assistants' })).toContainText('/api/mcp')
  })
})

test.describe('the ways in to You', () => {
  test('the profile button on a phone opens the account menu, and You from it', async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 })
    await account(page)
    await page.goto('/dashboard')
    const badge = page.getByTestId('profile-button')
    await expect(badge).toBeVisible({ timeout: 30_000 })
    await expect(badge).toHaveAccessibleName('Ada, account')
    await badge.click()
    const menu = page.getByTestId('profile-menu')
    await expect(menu.getByRole('radio', { name: 'Dark' })).toBeVisible()
    await menu.getByTestId('profile-menu-you').click()
    await expect(page).toHaveURL(/\/you$/)
    await expect(page.getByTestId('you-name')).toHaveText('Ada')
    // The cross goes back where the reader came from.
    await page.getByRole('link', { name: 'Close' }).click()
    await expect(page).toHaveURL(/\/dashboard$/)
  })

  test('the foot of the rail opens the account menu, and You from it', async ({ page }) => {
    await page.setViewportSize({ width: 1440, height: 900 })
    await account(page)
    await page.goto('/dashboard')
    const row = page.getByTestId('rail-you')
    await expect(row).toBeVisible({ timeout: 30_000 })
    await expect(page.getByRole('button', { name: /Switch to (light|dark) mode/ })).toHaveCount(0)
    await row.click()
    // The menu, not a page: the address stays, and the menu sits above the row.
    await expect(page).toHaveURL(/\/dashboard$/)
    const menu = page.getByTestId('profile-menu')
    await expect(menu.getByRole('radio', { name: 'Dark' })).toBeVisible()
    const [menuBox, rowBox] = [await menu.boundingBox(), await row.boundingBox()]
    expect(menuBox!.y + menuBox!.height).toBeLessThanOrEqual(rowBox!.y)
    await page.keyboard.press('Escape')
    await expect(menu).toHaveCount(0)
    await row.click()
    await menu.getByTestId('profile-menu-you').click()
    await expect(page).toHaveURL(/\/you$/)
    await expect(page.getByTestId('you-name')).toHaveText('Ada')
  })
})
