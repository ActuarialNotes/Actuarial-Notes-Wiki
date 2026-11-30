import { test, expect, type Page } from './test'
import { PLACEHOLDER, signIn } from './fixtures/signedIn'

/**
 * Workflows for a reader who can't use it yet (roadmap A15): a card on Apply
 * under the In Development tag, and at /workflows a page saying what it will
 * be, one template as its list of steps, and a sign-up for updates. The suite's
 * build opens Workflows to everyone (`VITE_COWORK_PREVIEW`), so these pages ask
 * for the reader-without-access view with `actuarial_workflows_preview=off`.
 * The list itself is tested in supabase/tests/workflow_updates.sql.
 */

const TOKEN = '3f2b8c1e-9a4d-4e6f-8b2a-1c3d5e7f9a0b'

async function withoutAccess(page: Page) {
  await page.addInitScript(() => window.localStorage.setItem('actuarial_workflows_preview', 'off'))
}

/** A signed-out browser's calls to the list, answered here; returns what was sent. */
async function answerList(page: Page) {
  const calls: { name: string; args: Record<string, unknown> }[] = []
  await page.route(`${PLACEHOLDER}/rest/v1/rpc/**`, async route => {
    const name = new URL(route.request().url()).pathname.split('/').pop()!
    const args = (route.request().postDataJSON() ?? {}) as Record<string, unknown>
    calls.push({ name, args })
    const body = name === 'join_workflow_updates' ? { email: String(args.p_email), token: TOKEN } : name === 'leave_workflow_updates' ? true : null
    await route.fulfill({ status: 200, contentType: 'application/json', body: JSON.stringify(body) })
  })
  return calls
}

test.describe('workflows, in development', () => {
  test('is a card on Apply that opens what it will be', async ({ page }) => {
    await withoutAccess(page)
    await page.goto('/apply')
    await expect(page.getByRole('main').getByRole('heading', { level: 2 })).toHaveText(['Workflows', 'Tools', 'Data Sources'])
    const card = page.getByTestId('apply-workflows-soon')
    await expect(card).toContainText('In Development')
    await expect(page.getByTestId('apply-workflows')).toHaveCount(0)
    await page.getByTestId('apply-workflows-soon-open').click()
    await expect(page).toHaveURL(/\/workflows$/)
    await expect(page.getByRole('heading', { name: 'Workflows', level: 1 })).toBeVisible()
    await expect(page.getByTestId('workflows-soon-example')).toContainText('Reserve review')
    await expect(page.getByTestId('workflows-soon-step')).toHaveCount(5)
    await expect(page.getByTestId('workflows-soon-step').nth(1)).toContainText('Uses Chain Ladder Method')
    // No board, and no way to open one by its address.
    await expect(page.locator('[data-workflow-step]')).toHaveCount(0)
    await page.goto('/workflows/some-id')
    await expect(page).toHaveURL(/\/workflows$/)
    await expect(page.getByTestId('workflows-soon-join')).toBeVisible()
  })

  test('takes a visitor’s address, remembers it, and takes it off again', async ({ page }) => {
    await withoutAccess(page)
    const calls = await answerList(page)
    await page.goto('/workflows')
    await page.getByTestId('workflows-soon-join').click()
    await expect(page.getByText('Enter an email address, like name@example.com.')).toBeVisible()
    expect(calls).toHaveLength(0)

    await page.getByTestId('workflows-soon-email').fill(' Grace@Example.com ')
    await page.getByTestId('workflows-soon-join').click()
    await expect(page.getByTestId('workflows-soon-joined')).toHaveText('We’ll email you at grace@example.com when Workflows is ready.')
    expect(calls).toEqual([{ name: 'join_workflow_updates', args: { p_email: 'grace@example.com' } }])

    await page.reload()
    await expect(page.getByTestId('workflows-soon-joined')).toBeVisible()
    await page.getByTestId('workflows-soon-leave').click()
    await expect(page.getByTestId('workflows-soon-left')).toHaveText('Your address is off the list.')
    await expect(page.getByTestId('workflows-soon-email')).toBeVisible()
    expect(calls.at(-1)).toEqual({ name: 'leave_workflow_updates', args: { p_token: TOKEN } })
  })

  test('takes an address off from an email’s link', async ({ page }) => {
    await withoutAccess(page)
    const calls = await answerList(page)
    await page.goto(`/workflows?leave=${TOKEN}`)
    await expect(page.getByTestId('workflows-soon-left')).toHaveText('Your address is off the list.')
    await expect(page).toHaveURL(/\/workflows$/)
    expect(calls).toEqual([{ name: 'leave_workflow_updates', args: { p_token: TOKEN } }])
  })

  test('signs a reader up with their account’s address in one tap', async ({ page }) => {
    await withoutAccess(page)
    let onList: string | null = null
    await signIn(page, {
      rpc: {
        workflow_updates_status: () => onList,
        join_workflow_updates: () => { onList = 'ada@example.com'; return { email: onList, token: null } },
        leave_workflow_updates: () => { onList = null; return true },
      },
    })
    await page.goto('/workflows')
    await expect(page.getByTestId('workflows-soon-email')).toHaveCount(0)
    await expect(page.getByText('We’ll use ada@example.com.')).toBeVisible()
    await page.getByTestId('workflows-soon-join').click()
    await expect(page.getByTestId('workflows-soon-joined')).toHaveText('We’ll email you at ada@example.com when Workflows is ready.')
    await page.reload()
    await expect(page.getByTestId('workflows-soon-joined')).toBeVisible()
    await page.getByTestId('workflows-soon-leave').click()
    await expect(page.getByTestId('workflows-soon-join')).toBeVisible()
  })
})
