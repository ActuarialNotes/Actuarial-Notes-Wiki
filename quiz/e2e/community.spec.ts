import { test, expect, type Page } from './test'
import { studying } from './fixtures/visitor'

/**
 * Community, from a signed-out browser: the globe, with the title and the city
 * over it and three tabs on the list beside it or in the sheet over its foot
 * (Nearby, Following, Feed). The tab is open to one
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

const REPLIES = {
  asOf: new Date(now).toISOString(),
  replies: [
    {
      id: 'ccc333',
      author: 'helper',
      createdAt: new Date(now - 2 * 3600_000).toISOString(),
      score: 9,
      body: 'Congrats! The second sitting is where it clicks.',
      url: 'https://www.reddit.com/r/actuary/comments/aaa111/passed_exam_fm/ccc333/',
    },
  ],
}

const MEDIA = {
  asOf: new Date(now).toISOString(),
  feeds: [
    { id: 'soa-podcasts', title: 'SOA Podcasts', kind: 'podcast', place: 'soa', home: 'https://www.soa.org/resources/podcasts/', source: 'https://www.soa.org/resources/podcasts/', checked: '2026-12-15', feedUrl: 'https://soapodcasts.libsyn.com/rssfeed', ok: true },
    { id: 'cas-youtube', title: 'Casualty Actuarial Society on YouTube', kind: 'video', place: 'cas', home: 'https://www.youtube.com/user/CASwebmaster', source: 'https://www.casact.org/', checked: '2026-12-15', feedUrl: null, ok: true },
    { id: 'actuarial-review', title: 'Actuarial Review', kind: 'article', place: 'actuarial-review', home: 'https://ar.casact.org/', source: 'https://ar.casact.org/', checked: '2026-12-15', feedUrl: null, ok: true },
  ],
  items: [
    { id: 'soa-podcasts:a', feed: 'soa-podcasts', kind: 'episode', title: 'Asset Liability Management', publishedAt: new Date(now - 3 * 86400_000).toISOString(), url: 'https://soapodcasts.libsyn.com/alm', image: null, seconds: 924, audio: { url: 'https://traffic.libsyn.com/secure/soapodcasts/alm.mp3', type: 'audio/mpeg' }, youtubeId: null, excerpt: 'About ALM.', body: ['About ALM.'] },
    { id: 'cas-youtube:b', feed: 'cas-youtube', kind: 'video', title: 'Brand refresh', publishedAt: new Date(now - 4 * 86400_000).toISOString(), url: 'https://www.youtube.com/watch?v=N4tGrUJPOuc', image: null, seconds: null, audio: null, youtubeId: 'N4tGrUJPOuc', excerpt: null, body: [] },
    { id: 'actuarial-review:c', feed: 'actuarial-review', kind: 'article', title: 'Volcanic risk', publishedAt: new Date(now - 9 * 86400_000).toISOString(), url: 'https://ar.casact.org/volcanic-risk/', image: null, seconds: null, audio: null, youtubeId: null, excerpt: 'First paragraph.', body: ['First paragraph.', 'Second paragraph.'] },
  ],
}

async function stubFeed(page: Page) {
  await page.route('**/api/community-feed', route => route.fulfill({ json: FEED }))
  await page.route('**/api/community-replies*', route => route.fulfill({ json: REPLIES }))
}

async function chooseToronto(page: Page) {
  await page.getByTestId('community-city-button').click()
  await page.getByTestId('community-city-search').fill('Toronto')
  await page.getByTestId('community-city').filter({ hasText: 'Toronto, ON' }).click()
  await expect(page.getByTestId('community-map')).toHaveAttribute('data-view', 'city')
}

test.describe('community', () => {
  // A time zone the catalogue has no city for, so no city is guessed.
  test.use({ timezoneId: 'UTC' })

  test('opens from You on the map and Nearby, asking for a city', async ({ page }) => {
    await stubFeed(page)
    await page.goto('/you')
    await page.getByTestId('you-community').click()
    await expect(page).toHaveURL(/\/community$/)
    await expect(page.getByRole('heading', { name: 'Community', level: 1 })).toBeVisible()
    await expect(page.getByRole('tab')).toHaveText(['Nearby', 'Following', 'Feed'])
    await expect(page.getByRole('tab', { name: 'Nearby' })).toHaveAttribute('aria-selected', 'true')
    await expect(page.getByTestId('community-map')).toHaveAttribute('data-view', 'globe')
    await expect(page.getByTestId('community-ask-city')).toBeVisible()
    // A visitor has no exam, so there is no sitting layer.
    await expect(page.getByTestId('community-layer-sitting')).toHaveCount(0)
  })

  test('Today has a Community card that opens it', async ({ page }) => {
    await stubFeed(page)
    await studying(page, [{ exam_id: 'P', target_date: '2027-01-14' }])
    await page.goto('/dashboard')
    const card = page.getByTestId('community-today')
    await expect(card).toContainText('Meetings and groups of actuaries near you')
    await card.click()
    await expect(page).toHaveURL(/\/community$/)
  })

  test('sends the old tabs to the new ones', async ({ page }) => {
    await stubFeed(page)
    await page.goto('/community?tab=groups')
    await expect(page.getByRole('tab', { name: 'Nearby' })).toHaveAttribute('aria-selected', 'true')
    await page.goto('/community?tab=calendar')
    await expect(page.getByRole('tab', { name: 'Following' })).toHaveAttribute('aria-selected', 'true')
    await page.goto('/community?tab=media')
    await expect(page.getByRole('tab', { name: 'Feed' })).toHaveAttribute('aria-selected', 'true')
    await page.goto('/community/topic/exams')
    await expect(page).toHaveURL(/tab=feed&feed=all&q=Exams/)
    await expect(page.getByTestId('community-feed-search')).toHaveValue('Exams')
  })

  test.describe('in Toronto', () => {
    test.use({ timezoneId: 'America/Toronto' })

    test('guesses the city from the time zone, and keeps a city once chosen', async ({ page }) => {
      await stubFeed(page)
      await page.goto('/community')
      await expect(page.getByTestId('community-city-button')).toContainText('Toronto, ON')
      await expect(page.getByTestId('community-city-guessed')).toBeVisible()
      await expect(page.getByTestId('community-map')).toHaveAttribute('data-view', 'city')
      await chooseToronto(page)
      await expect(page.getByTestId('community-city-guessed')).toHaveCount(0)
    })
  })

  test('lists Toronto’s events and groups under the map, and the layers change both', async ({ page }) => {
    await stubFeed(page)
    await page.goto('/community')
    await chooseToronto(page)
    const near = page.getByRole('region', { name: 'Near Toronto, ON' })
    await expect(near.getByTestId('community-group').filter({ hasText: 'Ontario Conference of Casualty Actuaries' })).toBeVisible()

    // Events off: the map and the list show groups alone, and the address keeps it.
    await page.getByTestId('community-layer-events').click()
    await expect(page).toHaveURL(/layers=groups/)
    await expect(page.getByTestId('community-near-events')).toHaveCount(0)
    await expect(page.getByTestId('community-soon')).toHaveCount(0)
    // Turning groups off as well turns events back on: something is always on the map.
    await page.getByTestId('community-layer-groups').click()
    await expect(page.getByTestId('community-layer-events')).toHaveAttribute('aria-pressed', 'true')
    await expect(page.getByTestId('community-soon')).toHaveAttribute('aria-pressed', 'true')
    await page.getByTestId('community-layer-groups').click()

    // A group's popup ends on Follow, with a link to copy; its page is a link of its own.
    await near.getByTestId('community-group').filter({ hasText: 'Ontario Conference of Casualty Actuaries' }).click()
    const popup = page.getByRole('dialog', { name: 'Ontario Conference of Casualty Actuaries' })
    await expect(popup.getByRole('link', { name: /Visit OCCA/ })).toBeVisible()
    await expect(popup.getByTestId('community-copy-link')).toBeVisible()
    await expect(popup.getByTestId('community-follow')).toBeVisible()
  })

  test('Online shows what is held online alone', async ({ page }) => {
    await stubFeed(page)
    await page.goto('/community')
    await chooseToronto(page)
    await page.getByTestId('community-online-only').click()
    await expect(page).toHaveURL(/online=1/)
    await expect(page.getByRole('region', { name: 'Online' })).toBeVisible()
    await expect(page.getByRole('region', { name: 'Near Toronto, ON' })).toHaveCount(0)
    await page.getByTestId('community-online-only').click()
    await expect(page.getByRole('region', { name: 'Near Toronto, ON' })).toBeVisible()
  })

  test('a city on the map has its photo and its own list, and Every city goes back', async ({ page }) => {
    await stubFeed(page)
    await page.goto('/community')
    await chooseToronto(page)
    // The reader's own city is the pin in the middle of the map.
    // The city popup closes before the map under it can be tapped.
    await expect(page.getByRole('dialog')).toHaveCount(0)
    const box = (await page.getByTestId('community-map').boundingBox())!
    // The map flies there first, so the tap waits until it has landed.
    await expect(async () => {
      await page.mouse.click(box.x + box.width / 2, box.y + box.height / 2)
      await expect(page).toHaveURL(/at=Toronto/, { timeout: 500 })
    }).toPass({ timeout: 15_000 })
    const city = page.getByRole('region', { name: 'In Toronto' })
    await expect(city.getByTestId('community-group').filter({ hasText: 'Actuarial Club of Toronto' })).toBeVisible()
    await expect(page.getByTestId('community-city-photo')).toBeVisible()
    await page.getByTestId('community-city-photo-close').click()
    await expect(page.getByTestId('community-city-photo')).toHaveCount(0)
    await page.getByTestId('community-at-clear').click()
    await expect(page.getByRole('region', { name: 'Near Toronto, ON' })).toBeVisible()
    await expect(page.getByTestId('community-map')).toHaveAttribute('data-view', 'city')
  })

  test.describe('on a phone', () => {
    test.use({ viewport: { width: 390, height: 844 }, hasTouch: true })

    test('the list is a sheet over the globe: half for Nearby, full for the Feed', async ({ page }) => {
      await stubFeed(page)
      await page.goto('/community')
      const sheet = page.getByTestId('community-sheet')
      await expect(sheet).toHaveAttribute('data-sheet', 'half')
      await expect(page.getByTestId('community-map')).toBeVisible()
      await page.getByTestId('community-sheet-handle').click()
      await expect(sheet).toHaveAttribute('data-sheet', 'full')
      await page.getByTestId('community-sheet-handle').click()
      await expect(sheet).toHaveAttribute('data-sheet', 'half')
      await page.getByRole('tab', { name: 'Feed' }).click()
      await expect(sheet).toHaveAttribute('data-sheet', 'full')
      await page.getByRole('tab', { name: 'Nearby' }).click()
      await expect(sheet).toHaveAttribute('data-sheet', 'half')
    })
  })

  test('opens an event or a group from its own address', async ({ page }) => {
    await stubFeed(page)
    await page.goto('/community/group/occa')
    await expect(page.getByRole('dialog', { name: 'Ontario Conference of Casualty Actuaries' })).toBeVisible()
    await page.keyboard.press('Escape')
    await expect(page).toHaveURL(/\/community$/)
  })

  test('shows an event on a map in its popup, and opens its organiser over it with a way back', async ({ page }) => {
    await stubFeed(page)
    await page.goto('/community')
    await chooseToronto(page)
    await page.getByRole('button', { name: /^Events farther away/ }).click()
    await page.getByTestId('community-event').filter({ hasText: 'ANÉA-ASNA 2027' }).first().click()
    const popup = page.getByRole('dialog')
    const title = await popup.getByRole('heading').first().textContent()
    await popup.getByTestId('community-view-in-map').click()
    await expect(popup).toBeVisible()
    const inPopup = popup.getByTestId('community-popup-map').getByTestId('community-map')
    await expect(inPopup).toHaveAttribute('data-view', 'place')

    await popup.getByTestId('community-event-host').click()
    const back = page.getByRole('dialog').getByTestId('popup-back')
    await expect(back).toHaveText(title!.trim())
    await back.click()
    await expect(page.getByRole('dialog').getByRole('heading', { name: title!.trim() })).toBeVisible()
  })

  test('zooms and moves the map, and goes back to the city', async ({ page }) => {
    await stubFeed(page)
    await page.goto('/community')
    await expect(page.getByTestId('community-map-zoom-out')).toBeDisabled()
    await chooseToronto(page)
    const map = page.getByTestId('community-map')
    await expect(map.getByTestId('community-map-recentre')).toHaveCount(0)
    await map.getByTestId('community-map-zoom-in').click()
    await expect(map.getByTestId('community-map-recentre')).toBeVisible()
    await map.getByTestId('community-map-recentre').click()
    await expect(map.getByTestId('community-map-recentre')).toHaveCount(0)
  })

  test('Following counts what is followed, lists it in one place and unfollows in place', async ({ page }) => {
    await stubFeed(page)
    await page.goto('/community?tab=following')
    await expect(page.getByTestId('community-follow-events')).toContainText('0')
    await expect(page.getByRole('button', { name: 'Find events nearby' })).toBeVisible()

    // Reply Going to an event: it is on Following, and on a calendar.
    await page.getByRole('tab', { name: 'Nearby' }).click()
    // The seminar is in June: past the next three months, so the filter comes off.
    await page.getByTestId('community-soon').click()
    await page.getByRole('button', { name: /^Events in person/ }).click()
    await page.getByTestId('community-event').filter({ hasText: 'Seminar on Reinsurance' }).first().click()
    const popup = page.getByRole('dialog', { name: /Seminar on Reinsurance/ })
    await popup.getByTestId('community-rsvp-going').click()
    await popup.getByTestId('community-add-calendar').click()
    await expect(popup.getByTestId('community-calendar-choices').getByRole('link', { name: 'Google Calendar' }))
      .toHaveAttribute('href', /calendar\.google\.com.*dates=20270601%2F20270604/)
    await page.keyboard.press('Escape')

    // Follow a group from its popup.
    await page.getByRole('button', { name: /^Groups in person and national/ }).click()
    await page.getByTestId('community-group').filter({ hasText: 'Chicago Actuarial Association' }).first().click()
    await page.getByRole('dialog', { name: 'Chicago Actuarial Association' }).getByTestId('community-follow').click()
    await page.keyboard.press('Escape')

    await page.getByRole('tab', { name: /^Following/ }).click()
    await expect(page.getByRole('tab', { name: /^Following/ })).not.toHaveText('Following')
    await expect(page.getByTestId('community-follow-groups')).toContainText('1')
    const events = page.getByRole('region', { name: 'Events you follow' })
    await expect(events.getByTestId('community-event').filter({ hasText: 'Seminar on Reinsurance' })).toContainText('Going')
    await expect(events.getByTestId('community-event').filter({ hasText: 'Chicago' })).not.toHaveCount(0)

    // Month shows the same events on a calendar.
    await page.getByTestId('community-follow-view').getByRole('radio', { name: 'Month' }).click()
    await expect(page.getByTestId('community-calendar')).toBeVisible()

    // Groups lists it, and X stops following it there.
    await page.getByTestId('community-follow-groups').click()
    await page.getByRole('button', { name: 'Stop following Chicago Actuarial Association' }).click()
    await expect(page.getByTestId('community-follow-groups')).toContainText('0')
    await expect(page.getByRole('button', { name: 'Find groups nearby' })).toBeVisible()

    // People needs an account.
    await page.getByTestId('community-follow-people').click()
    await expect(page.getByText('Sign in to follow other readers.')).toBeVisible()
  })

  test('the Feed mixes posts and media, is searched, and a feed is followed from an item', async ({ page }) => {
    await stubFeed(page)
    await page.route('**/api/community-media', route => route.fulfill({ json: MEDIA }))
    await page.route('https://traffic.libsyn.com/**', route => route.fulfill({ status: 404 }))
    await page.goto('/community?tab=feed')
    // A visitor has no exams, so the Feed opens on All.
    const filter = page.getByTestId('community-feed-filter')
    await expect(filter.getByRole('radio', { name: 'All' })).toHaveAttribute('aria-checked', 'true')
    await expect(page.getByTestId('community-post')).toHaveCount(2)
    await expect(page.getByTestId('community-media')).toHaveCount(3)

    await filter.getByRole('radio', { name: 'Posts' }).click()
    await expect(page.getByTestId('community-media')).toHaveCount(0)
    await page.getByTestId('community-post').filter({ hasText: 'Passed Exam FM' }).click()
    const post = page.getByRole('dialog', { name: 'Passed Exam FM on the second try' })
    await expect(post.getByTestId('community-post-replies')).toContainText('The second sitting is where it clicks.')
    await page.keyboard.press('Escape')

    await filter.getByRole('radio', { name: 'Listen and watch' }).click()
    await expect(page.getByTestId('community-post')).toHaveCount(0)
    await page.getByTestId('community-media').filter({ hasText: 'Asset Liability Management' }).click()
    const episode = page.getByRole('dialog', { name: 'Asset Liability Management' })
    await expect(episode.getByTestId('community-media-audio')).toHaveAttribute('data-audio', 'https://traffic.libsyn.com/secure/soapodcasts/alm.mp3')
    await episode.getByTestId('community-follow').click()
    await page.keyboard.press('Escape')

    await page.getByTestId('community-feed-search').fill('volcanic')
    await expect(page).toHaveURL(/q=volcanic/)
    await expect(page.getByTestId('community-media')).toHaveCount(1)

    await page.getByRole('tab', { name: /^Following/ }).click()
    await page.getByTestId('community-follow-feeds').click()
    await expect(page.getByTestId('community-followed-feed')).toHaveText(/SOA Podcasts/)
  })

  test('a concept’s More menu leads to the Feed on it', async ({ page }) => {
    await stubFeed(page)
    await page.goto('/wiki/concept/Loss+Ratio')
    await page.getByRole('button', { name: /^More for / }).first().click()
    await page.getByRole('menuitem', { name: 'Discussed on r/actuary' }).click()
    await expect(page).toHaveURL(/\/community\?tab=feed&feed=all&q=Loss%20Ratio/)
  })
})
