import { test, expect, type Page } from './test'

/**
 * The Community tab, from a signed-out browser. The tab is open to one
 * approved account while in Preview; the suite's build opens it to every
 * viewer (`VITE_COMMUNITY_PREVIEW=on`, `COMMUNITY_OPEN_TO_ALL`). The lock is
 * pinned by `src/lib/community/access.test.ts`. The discussion feed is stubbed
 * so the flow doesn't depend on the archive.
 */

const now = Date.now()
const FEED = {
  asOf: new Date(now).toISOString(),
  posts: [
    {
      id: 'aaa111',
      source: 'reddit',
      title: 'Passed Exam FM on the second try',
      author: 'tester',
      createdAt: new Date(now - 3 * 3600_000).toISOString(),
      url: 'https://www.reddit.com/r/actuary/comments/aaa111/passed_exam_fm/',
      comments: 14,
      score: 52,
      flair: 'Exams',
      excerpt: 'Studied about 300 hours.',
    },
    {
      id: 'bbb222',
      source: 'reddit',
      title: 'Entry level salary in Toronto?',
      author: 'another',
      createdAt: new Date(now - 26 * 3600_000).toISOString(),
      url: 'https://www.reddit.com/r/actuary/comments/bbb222/entry_level_salary/',
      comments: 30,
      score: 21,
      flair: null,
      excerpt: null,
    },
  ],
}

async function stubFeed(page: Page) {
  await page.route('**/api/community-feed', route => route.fulfill({ json: FEED }))
}

test.describe('community', () => {
  test('is a row of You and opens on Events, asking for a city', async ({ page }) => {
    await stubFeed(page)
    await page.goto('/you')
    await page.getByTestId('you-community').click()
    await expect(page).toHaveURL(/\/community$/)
    await expect(page.getByRole('heading', { name: 'Community', level: 1 })).toBeVisible()
    await expect(page.getByRole('tab', { name: 'Events' })).toHaveAttribute('aria-selected', 'true')
    await expect(page.getByTestId('community-ask-city')).toBeVisible()
    // With no city, the map is the turning globe.
    await expect(page.getByTestId('community-map')).toHaveAttribute('data-view', 'globe')
  })

  test('sets the city once, and lists the CAS affiliate serving it under Groups', async ({ page }) => {
    await stubFeed(page)
    await page.goto('/community?tab=groups')
    await page.getByTestId('community-city-button').click()
    await page.getByTestId('community-city-search').fill('Toronto')
    await page.getByTestId('community-city').filter({ hasText: 'Toronto, ON' }).click()
    await expect(page.getByTestId('community-city-button')).toContainText('Toronto')
    // The map flies in to the city, and says what is in reach.
    const map = page.getByTestId('community-map')
    await expect(map).toHaveAttribute('data-view', 'city')
    await expect(map.getByRole('img')).toHaveAttribute('aria-label', /^Map of Toronto, ON, with \d+ cit/)
    const near = page.getByRole('region', { name: 'Near Toronto, ON' })
    await expect(near.getByTestId('community-group').filter({ hasText: 'Ontario Conference of Casualty Actuaries' })).toBeVisible()

    // A row opens its popup, with one way out to the group's own page.
    await near.getByTestId('community-group').filter({ hasText: 'Ontario Conference of Casualty Actuaries' }).click()
    const popup = page.getByRole('dialog', { name: 'Ontario Conference of Casualty Actuaries' })
    await expect(popup.getByRole('link', { name: /Visit OCCA/ })).toBeVisible()

    // The city is kept: Events opens on it too.
    await page.keyboard.press('Escape')
    await page.getByRole('tab', { name: 'Events' }).click()
    await expect(page.getByRole('region', { name: 'Near Toronto, ON' })).toBeVisible()
  })

  test('filters posts by topic and opens one', async ({ page }) => {
    await stubFeed(page)
    await page.goto('/community?tab=posts')
    // A visitor has no exams, so Posts opens on All.
    await expect(page.getByRole('radio', { name: 'All' })).toHaveAttribute('aria-checked', 'true')
    await expect(page.getByTestId('community-post')).toHaveCount(2)
    await page.getByRole('radio', { name: 'Careers' }).click()
    await expect(page).toHaveURL(/topic=careers/)
    await expect(page.getByTestId('community-post')).toHaveCount(1)
    await page.getByTestId('community-post').click()
    const popup = page.getByRole('dialog', { name: 'Entry level salary in Toronto?' })
    await expect(popup.getByRole('link', { name: 'Read the thread on r/actuary' })).toHaveAttribute('href', FEED.posts[1].url)
  })

  test('sends an old topic page to Posts on that topic', async ({ page }) => {
    await stubFeed(page)
    await page.goto('/community/topic/exams')
    await expect(page).toHaveURL(/\/community\?tab=posts&topic=exams$/)
    await expect(page.getByRole('radio', { name: 'Exams', exact: true })).toHaveAttribute('aria-checked', 'true')
  })

  test('follows an event and a group, and puts them on a calendar', async ({ page }) => {
    await stubFeed(page)
    await page.goto('/community?tab=events')
    await expect(page.getByRole('region', { name: 'Following' })).toHaveCount(0)

    // Follow one event; its popup offers the calendars. With no city, in-person events are folded.
    await page.getByRole('button', { name: /^In person/ }).click()
    await page.getByTestId('community-event').filter({ hasText: 'Seminar on Reinsurance' }).first().click()
    const popup = page.getByRole('dialog', { name: /Seminar on Reinsurance/ })
    await popup.getByTestId('community-follow').click()
    await expect(popup.getByTestId('community-follow')).toHaveAttribute('aria-pressed', 'true')
    await popup.getByTestId('community-add-calendar').click()
    const choices = popup.getByTestId('community-calendar-choices')
    await expect(choices.getByRole('link', { name: 'Google Calendar' })).toHaveAttribute('href', /calendar\.google\.com.*dates=20270601%2F20270604/)
    const download = page.waitForEvent('download')
    await choices.getByTestId('community-calendar-ics').click()
    expect((await download).suggestedFilename()).toMatch(/\.ics$/)
    await page.keyboard.press('Escape')

    const following = page.getByRole('region', { name: 'Following' })
    await expect(following.getByTestId('community-event')).toHaveCount(1)

    // Follow a group: its meetings join Following on Events.
    await page.getByRole('tab', { name: 'Groups' }).click()
    await page.getByRole('button', { name: /^In person/ }).click()
    await page.getByTestId('community-group').filter({ hasText: 'Chicago Actuarial Association' }).first().click()
    await page.getByRole('dialog', { name: 'Chicago Actuarial Association' }).getByTestId('community-follow').click()
    await page.keyboard.press('Escape')
    await expect(page.getByRole('region', { name: 'Following' }).getByTestId('community-group')).toHaveCount(1)
    await page.getByRole('tab', { name: 'Events' }).click()
    await expect(following.getByTestId('community-event').filter({ hasText: 'Chicago' })).not.toHaveCount(0)

    // Following is kept across a reload, and goes on a calendar in one file.
    await page.reload()
    const all = page.waitForEvent('download')
    await page.getByTestId('community-following-calendar').click()
    expect((await all).suggestedFilename()).toBe('actuarial-events-i-follow.ics')
  })
})
