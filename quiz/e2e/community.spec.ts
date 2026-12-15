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

test.describe('community', () => {
  test('is a row of You and opens on Events, asking for a city', async ({ page }) => {
    await stubFeed(page)
    await page.goto('/you')
    await page.getByTestId('you-community').click()
    await expect(page).toHaveURL(/\/community$/)
    await expect(page.getByRole('heading', { name: 'Community', level: 1 })).toBeVisible()
    await expect(page.getByRole('tab', { name: 'Events' })).toHaveAttribute('aria-selected', 'true')
    await expect(page.getByTestId('community-ask-city')).toBeVisible()
    // With no city, the map is a small turning globe, grown in place by a tap.
    // The map opens grown; shrunk, it is a tile that grows again by a tap, and stays as the reader left it.
    await expect(page.getByTestId('community-map')).toHaveAttribute('data-view', 'globe')
    await page.getByTestId('community-map-collapse').click()
    await expect(page.getByTestId('community-map-mini')).toHaveAttribute('data-view', 'globe')
    await page.reload()
    await expect(page.getByTestId('community-map-mini')).toBeVisible()
    await page.getByTestId('community-map-open').click()
    await expect(page.getByTestId('community-map')).toHaveAttribute('data-view', 'globe')
  })

  test('sets the city once, and lists the CAS affiliate serving it under Groups', async ({ page }) => {
    await stubFeed(page)
    await page.goto('/community?tab=groups')
    await page.getByTestId('community-city-button').click()
    await page.getByTestId('community-city-search').fill('Toronto')
    await page.getByTestId('community-city').filter({ hasText: 'Toronto, ON' }).click()
    await expect(page.getByTestId('community-city-button')).toContainText('Toronto')
    // With a city the map is grown above the Near list.
    const map = page.getByTestId('community-map')
    await expect(map).toHaveAttribute('data-view', 'city')
    await expect(map.getByRole('img')).toHaveAttribute('aria-label', /^Map of Toronto, ON, with \d+ cit/)
    const near = page.getByRole('region', { name: 'Near Toronto, ON' })
    await expect(near.getByTestId('community-map')).toBeVisible()
    // Full screen covers the window; Esc puts it back in place.
    await map.getByTestId('community-map-full').click()
    await expect(map).toHaveAttribute('data-full', 'true')
    const box = await map.boundingBox()
    const viewport = page.viewportSize()!
    expect(box).toMatchObject({ x: 0, y: 0, width: viewport.width, height: viewport.height })
    await expect(map.getByTestId('community-map-collapse')).toHaveCount(0)
    await page.keyboard.press('Escape')
    await expect(map).not.toHaveAttribute('data-full', 'true')
    await map.getByTestId('community-map-collapse').click()
    await expect(page.getByTestId('community-map-open')).toBeVisible()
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

  test('shows an event on a map in its popup, and opens its organiser over it with a way back', async ({ page }) => {
    await stubFeed(page)
    await page.goto('/community?tab=events')
    await page.getByTestId('community-city-button').click()
    await page.getByTestId('community-city-search').fill('Toronto')
    await page.getByTestId('community-city').filter({ hasText: 'Toronto, ON' }).click()
    await expect(page.getByTestId('community-map')).toHaveAttribute('data-view', 'city')

    // Where unfolds the venue's map inside the popup: the popup stays open.
    await page.getByRole('button', { name: /^Farther away/ }).click()
    await page.getByTestId('community-event').filter({ hasText: 'ANÉA-ASNA 2027' }).first().click()
    const popup = page.getByRole('dialog')
    const title = await popup.getByRole('heading').first().textContent()
    await popup.getByTestId('community-view-in-map').click()
    await expect(popup).toBeVisible()
    await expect(popup.getByTestId('community-view-in-map')).toHaveAttribute('aria-expanded', 'true')
    const inPopup = popup.getByTestId('community-popup-map').getByTestId('community-map')
    await expect(inPopup).toHaveAttribute('data-view', 'place')
    await expect(inPopup.getByRole('img')).toHaveAttribute('aria-label', /^Map of /)
    // The page's own map is left on the city.
    await expect(page.getByRole('region', { name: 'Near Toronto, ON' }).getByTestId('community-map')).toHaveAttribute('data-view', 'city')

    // The organiser opens over the event, with a row back to it.
    await popup.getByTestId('community-event-host').click()
    const back = page.getByRole('dialog').getByTestId('popup-back')
    await expect(back).toHaveText(title!.trim())
    await back.click()
    await expect(page.getByRole('dialog').getByRole('heading', { name: title!.trim() })).toBeVisible()
    await expect(page.getByRole('dialog').getByTestId('popup-back')).toHaveCount(0)
  })

  test('zooms and moves the map, and goes back to the city', async ({ page }) => {
    await stubFeed(page)
    await page.goto('/community?tab=events')
    // On the whole globe there is nothing further out.
    await expect(page.getByTestId('community-map-zoom-out')).toBeDisabled()
    await page.getByTestId('community-city-button').click()
    await page.getByTestId('community-city-search').fill('Toronto')
    await page.getByTestId('community-city').filter({ hasText: 'Toronto, ON' }).click()
    const map = page.getByTestId('community-map')
    await expect(map).toHaveAttribute('data-view', 'city')
    await expect(map.getByTestId('community-map-recentre')).toHaveCount(0)

    await map.getByTestId('community-map-zoom-in').click()
    await expect(map.getByTestId('community-map-recentre')).toBeVisible()
    await map.getByTestId('community-map-recentre').click()
    await expect(map.getByTestId('community-map-recentre')).toHaveCount(0)

    // The keys work once the map has focus.
    await map.focus()
    await page.keyboard.press('ArrowLeft')
    await expect(map.getByTestId('community-map-recentre')).toBeVisible()
    await page.keyboard.press('0')
    await expect(map.getByTestId('community-map-recentre')).toHaveCount(0)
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

  test('opens a post with its top replies and where it leads in the app', async ({ page }) => {
    await stubFeed(page)
    await page.goto('/community?tab=posts&topic=all')
    await page.getByTestId('community-post').filter({ hasText: 'Passed Exam FM' }).click()
    const popup = page.getByRole('dialog', { name: 'Passed Exam FM on the second try' })
    await expect(popup.getByTestId('community-post-replies')).toContainText('The second sitting is where it clicks.')
    const links = popup.getByTestId('community-post-links')
    await expect(links.getByRole('link', { name: /Exam FM study guide/ })).toHaveAttribute('href', /\/wiki\/exam\//)
    await expect(links.getByRole('link', { name: /Exam FM questions/ })).toBeVisible()
  })

  test('sorts posts by Top', async ({ page }) => {
    await stubFeed(page)
    await page.goto('/community?tab=posts&topic=all')
    await page.getByRole('button', { name: /Sorted by newest/ }).click()
    await expect(page).toHaveURL(/sort=top/)
    await expect(page.getByTestId('community-post').first()).toContainText('52 points')
  })

  test('sends an old topic page to Posts on that topic', async ({ page }) => {
    await stubFeed(page)
    await page.goto('/community/topic/exams')
    await expect(page).toHaveURL(/\/community\?tab=posts&topic=exams$/)
    await expect(page.getByRole('radio', { name: 'Exams', exact: true })).toHaveAttribute('aria-checked', 'true')
  })

  test('filters Groups by kind and shows what a group costs and how to join', async ({ page }) => {
    await stubFeed(page)
    await page.goto('/community?tab=groups')
    const kinds = page.getByTestId('community-group-filter')
    await kinds.getByRole('radio', { name: /^Affinity groups/ }).click()
    await expect(page).toHaveURL(/kind=affinity/)
    await expect(page.getByTestId('community-group').filter({ hasText: 'Network of Actuarial Women and Allies' })).toBeVisible()
    await expect(page.getByTestId('community-group').filter({ hasText: 'Actuarial Outpost' })).toHaveCount(0)

    await kinds.getByRole('radio', { name: /^Local clubs/ }).click()
    await page.getByRole('button', { name: /^In person/ }).click()
    await page.getByTestId('community-group').filter({ hasText: 'Bristol Actuarial Society' }).click()
    const popup = page.getByRole('dialog', { name: 'Bristol Actuarial Society' })
    await expect(popup).toContainText('How often')
    await expect(popup).toContainText('Free')
  })

  test('replies to an event, follows a group, and puts them on a calendar', async ({ page }) => {
    await stubFeed(page)
    await page.goto('/community?tab=events')
    await expect(page.getByRole('region', { name: 'Following' })).toHaveCount(0)

    // Reply Going to one event; its popup offers the calendars. With no city, in-person events are folded.
    await page.getByRole('button', { name: /^In person/ }).click()
    await page.getByTestId('community-event').filter({ hasText: 'Seminar on Reinsurance' }).first().click()
    const popup = page.getByRole('dialog', { name: /Seminar on Reinsurance/ })
    await popup.getByTestId('community-rsvp-going').click()
    await expect(popup.getByTestId('community-rsvp-going')).toHaveAttribute('aria-checked', 'true')
    await popup.getByTestId('community-add-calendar').click()
    const choices = popup.getByTestId('community-calendar-choices')
    await expect(choices.getByRole('link', { name: 'Google Calendar' })).toHaveAttribute('href', /calendar\.google\.com.*dates=20270601%2F20270604/)
    const download = page.waitForEvent('download')
    await choices.getByTestId('community-calendar-ics').click()
    expect((await download).suggestedFilename()).toMatch(/\.ics$/)
    await page.keyboard.press('Escape')

    const following = page.getByRole('region', { name: 'Following' })
    await expect(following.getByTestId('community-event')).toHaveCount(1)
    await expect(following.getByTestId('community-event')).toContainText('Going')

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

  test('shows your calendar, a group’s, and filters by reply', async ({ page }) => {
    await stubFeed(page)
    await page.goto('/community?tab=calendar')
    const calendar = page.getByTestId('community-calendar')
    await expect(calendar).toContainText('Reply to an event or follow a group')

    // Interested in the Seminar on Reinsurance: your calendar opens on its month, its days ringed.
    await page.getByRole('tab', { name: 'Events' }).click()
    await page.getByRole('button', { name: /^In person/ }).click()
    await page.getByTestId('community-event').filter({ hasText: 'Seminar on Reinsurance' }).first().click()
    await page.getByRole('dialog', { name: /Seminar on Reinsurance/ }).getByTestId('community-rsvp-interested').click()
    await page.keyboard.press('Escape')
    await page.getByRole('tab', { name: 'Calendar' }).click()
    await expect(page.getByTestId('community-calendar-month')).toHaveText('June 2027')
    await expect(page.locator('[data-testid="community-calendar-day"][data-mark="interested"]')).toHaveCount(3)
    await expect(calendar.getByTestId('community-event')).toContainText('Interested')

    // A day tapped lists its events; the reply filter narrows the calendar.
    await page.locator('[data-day="2027-06-02"]').click()
    await expect(calendar.getByRole('heading', { name: /Wednesday, June 2/ })).toBeVisible()
    await page.getByTestId('community-calendar-rsvp').getByRole('radio', { name: /^Interested/ }).click()
    await expect(page).toHaveURL(/rsvp=interested/)
    await expect(calendar.getByTestId('community-event')).toHaveCount(1)

    // A group's calendar, from its popup.
    await page.getByRole('tab', { name: 'Groups' }).click()
    await page.getByRole('button', { name: /^In person/ }).click()
    await page.getByTestId('community-group').filter({ hasText: 'Chicago Actuarial Association' }).first().click()
    await page.getByRole('dialog', { name: 'Chicago Actuarial Association' }).getByTestId('community-group-view-calendar').click()
    await expect(page).toHaveURL(/cal=chicago-actuarial-association/)
    await expect(page).not.toHaveURL(/rsvp=/)
    await expect(page.getByTestId('community-calendar-source').getByRole('radio', { name: 'CAA' })).toHaveAttribute('aria-checked', 'true')
    await expect(page.getByTestId('community-calendar-month')).toHaveText('May 2027')
    await expect(page.locator('[data-day="2027-05-11"]')).toHaveAttribute('data-mark', 'event')

    // The day's events are on the map above the list, the event pinned.
    await page.locator('[data-day="2027-05-11"]').click()
    await expect(calendar.getByTestId('community-map')).toHaveAttribute('data-view', 'place')
    await expect(calendar.getByTestId('community-map').getByRole('img')).toHaveAttribute('aria-label', 'Map of Chicago')
    // An event's map opens in its popup, and the page stays on Calendar.
    await calendar.getByTestId('community-event').first().click()
    await page.getByRole('dialog').getByTestId('community-view-in-map').click()
    await expect(page.getByRole('dialog').getByTestId('community-popup-map').getByTestId('community-map')).toHaveAttribute('data-view', 'place')
    await expect(page).toHaveURL(/tab=calendar/)
  })

  test('People is off the tab row, its address opens Events, and posts lead with their author’s pattern', async ({ page }) => {
    await stubFeed(page)
    await page.goto('/community?tab=people')
    await expect(page.getByRole('tab', { name: 'People' })).toHaveCount(0)
    await expect(page.getByRole('tab', { name: 'Events' })).toHaveAttribute('aria-selected', 'true')
    await page.getByRole('tab', { name: 'Posts' }).click()
    await expect(page.getByTestId('community-post').first().getByTestId('community-identicon')).toBeVisible()
  })

  test('Media plays an episode, plays a video muted, reads an article, and a group lists its latest', async ({ page }) => {
    await stubFeed(page)
    await page.route('**/api/community-media', route => route.fulfill({ json: MEDIA }))
    await page.goto('/community?tab=media')
    await expect(page.getByRole('tab', { name: 'Media' })).toHaveAttribute('aria-selected', 'true')
    const filter = page.getByTestId('community-media-filter')
    await expect(filter.getByRole('radio', { name: /^All/ })).toHaveAttribute('aria-checked', 'true')
    await expect(page.getByTestId('community-media')).toHaveCount(3)

    // An episode plays in the app's podcast player, on the feed's own audio file.
    await page.route('https://traffic.libsyn.com/**', route => route.fulfill({ status: 404 }))
    await filter.getByRole('radio', { name: /^Podcasts/ }).click()
    await expect(page).toHaveURL(/media=episode/)
    await page.getByTestId('community-media').first().click()
    const episode = page.getByRole('dialog', { name: 'Asset Liability Management' })
    await expect(episode.getByTestId('community-media-audio')).toHaveAttribute('data-audio', 'https://traffic.libsyn.com/secure/soapodcasts/alm.mp3')
    await expect(episode.getByRole('link', { name: /Open the episode’s page/ })).toHaveAttribute('href', 'https://soapodcasts.libsyn.com/alm')
    await episode.getByTestId('community-media-listen').click()
    const panel = page.getByTestId('podcast-panel')
    await expect(panel).toBeVisible()
    await expect(page.getByRole('dialog', { name: 'Asset Liability Management' })).toHaveCount(1)
    await expect(panel.getByRole('link', { name: 'Open the episode’s page' })).toHaveAttribute('href', 'https://soapodcasts.libsyn.com/alm')
    await expect(panel.getByTestId('show-notes')).toContainText('About ALM.')
    // Minimised, it is the pill in the dock; End episode there takes it away.
    await page.keyboard.press('Escape')
    await expect(panel).toHaveCount(0)
    const pill = page.getByTestId('podcast-player')
    await expect(pill).toBeVisible()
    await pill.getByRole('button', { name: 'Stop and close the player' }).click()
    await expect(pill).toHaveCount(0)

    // A video plays as soon as its popup opens, muted.
    await filter.getByRole('radio', { name: /^Videos/ }).click()
    await page.getByTestId('community-media').first().click()
    const video = page.getByRole('dialog', { name: 'Brand refresh' })
    await expect(video.locator('iframe')).toHaveAttribute('src', /^https:\/\/www\.youtube-nocookie\.com\/embed\/N4tGrUJPOuc\?autoplay=1&mute=1&controls=0/)
    await expect(video.getByTestId('community-media-sound')).toHaveText('Sound on')
    await page.keyboard.press('Escape')

    // An article is read in the app.
    await filter.getByRole('radio', { name: /^Articles/ }).click()
    await page.getByTestId('community-media').first().click()
    await expect(page.getByRole('dialog', { name: 'Volcanic risk' }).getByTestId('community-media-body')).toContainText('Second paragraph.')
    await page.keyboard.press('Escape')

    // The search and the Source filter narrow the list, and both ride the address.
    await filter.getByRole('radio', { name: /^All/ }).click()
    const search = page.getByTestId('community-media-search')
    await search.fill('volcanic')
    await expect(page.getByTestId('community-media')).toHaveCount(1)
    await expect(page).toHaveURL(/q=volcanic/)
    await search.fill('zzzz')
    await expect(page.getByTestId('community-media-none')).toContainText('Nothing matches “zzzz”.')
    await page.getByRole('button', { name: 'Clear the search and filters' }).click()
    await expect(page.getByTestId('community-media')).toHaveCount(3)
    const source = page.getByTestId('community-media-source')
    await source.getByRole('button', { name: 'Source' }).click()
    await source.getByRole('button', { name: /SOA Podcasts/ }).click()
    await expect(page).toHaveURL(/source=soa-podcasts/)
    await expect(page.getByTestId('community-media')).toHaveCount(1)
    await expect(filter.getByRole('radio', { name: /^Videos/ })).toHaveCount(0)
    await page.keyboard.press('Escape')
    await page.goto('/community?tab=media')

    // A group that publishes a feed lists its latest.
    await page.getByRole('tab', { name: 'Groups' }).click()
    await page.getByTestId('community-group').filter({ hasText: 'Society of Actuaries' }).first().click()
    const group = page.getByRole('dialog', { name: 'Society of Actuaries' })
    await expect(group.getByTestId('community-group-media').getByTestId('community-media')).toHaveCount(1)
  })
})
