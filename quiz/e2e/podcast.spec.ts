import { readFileSync, readdirSync, statSync } from 'node:fs'
import { dirname, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
import { expect, test, type Page } from './test'
import { PLACEHOLDER, USER_ID, signIn } from './fixtures/signedIn'
import { PODCAST_BRIDGES, podcastClipKey, podcastIndexFile, scriptHash, type PodcastClip } from '../src/lib/podcast'
import { todaySessionKey } from '../src/lib/todayConcepts'
import { briefScript, refresherScript } from '../src/lib/podcastScripts'

// The daily podcast (docs/daily-podcast.md): a Pro reader with a study plan
// finds today's episode on the plan card, plays it, keeps it playing while
// moving around the app, and the daily email's link opens it.
//
// The recordings are a fixture: every clip in the index is the same three-
// second tone (CBR MP3, no headers, as the recorder writes them), but the
// index is built from the real vault's script hashes, so the app's check that
// a clip is current with the page it reads is exercised for real.

const HERE = dirname(fileURLToPath(import.meta.url))
const CLIP = readFileSync(resolve(HERE, 'fixtures/podcast-clip.mp3'))
const CLIP_SECONDS = (statSync(resolve(HERE, 'fixtures/podcast-clip.mp3')).size * 8) / 64000

function indexForVault(): string {
  const clips: Record<string, PodcastClip> = {}
  const clip = (h: string): PodcastClip => ({ h, a: '', d: CLIP_SECONDS, b: CLIP.length, voice: 'af_heart', model: 'kokoro-82m' })
  for (const [id, text] of Object.entries(PODCAST_BRIDGES)) clips[podcastClipKey('bridge', id)] = clip(scriptHash(text))
  // The intro is recorded with word timings (served by INTRO_TIMINGS below).
  clips['bridge/intro'] = { ...clips['bridge/intro'], enc: '48k', timed: true }
  const dir = resolve(HERE, '../../Concepts')
  for (const file of readdirSync(dir)) {
    if (!file.endsWith('.md')) continue
    const name = file.slice(0, -3)
    const markdown = readFileSync(resolve(dir, file), 'utf8')
    const brief = briefScript(name, markdown)
    const refresher = refresherScript(name, markdown)
    if (brief) clips[podcastClipKey('brief', name)] = clip(scriptHash(brief))
    if (refresher) clips[podcastClipKey('refresher', name)] = clip(scriptHash(refresher))
  }
  return JSON.stringify(podcastIndexFile(clips))
}

const INDEX = indexForVault()
// The intro's timings say every word starts at once, so the word marked at its
// start is its last, "plan." — where the estimate would mark the first.
const INTRO_TIMINGS = JSON.stringify({ v: 1, lines: [[0, PODCAST_BRIDGES.intro.split(/\s+/).map(() => 0)]] })

async function setUp(page: Page) {
  await page.clock.setFixedTime(new Date('2026-10-31T10:00:00'))
  await signIn(page, { pro: true, examProgress: [{ exam_id: 'P', status: 'in_progress', target_date: '2027-01-15' }] })
  await page.addInitScript(() => {
    localStorage.setItem('actuarial_study_plan_config_v1_P', JSON.stringify({
      targetReadyDate: '2026-12-15', targetStrengthLevel: 'strong_all', planStartDate: '2026-10-20',
    }))
  })
  // Registered after signIn, so these win over its catch-all.
  await page.route(`${PLACEHOLDER}/storage/v1/object/public/podcast/index.json`, route =>
    route.fulfill({ status: 200, contentType: 'application/json', body: INDEX }))
  await page.route(`${PLACEHOLDER}/storage/v1/object/public/podcast/**/*.mp3`, route =>
    route.fulfill({ status: 200, contentType: 'audio/mpeg', body: CLIP }))
  await page.route(`${PLACEHOLDER}/storage/v1/object/public/podcast/bridge/intro-*.json`, route =>
    route.fulfill({ status: 200, contentType: 'application/json', body: INTRO_TIMINGS }))
  // The read-along asks GitHub for a concept page until the vault's chunk is
  // in; it is served from the repo, so the test never waits on the network.
  await page.route('https://raw.githubusercontent.com/**/Concepts/*.md', route => {
    const file = decodeURIComponent(new URL(route.request().url()).pathname.split('/').pop()!)
    return route.fulfill({ status: 200, contentType: 'text/plain', headers: { 'access-control-allow-origin': '*' }, body: readFileSync(resolve(HERE, '../../Concepts', file), 'utf8') })
  })
}

test('Today plays today\'s episode, and it keeps playing across the app', async ({ page }) => {
  await setUp(page)
  await page.goto('/dashboard')
  const button = page.getByTestId('podcast-play')
  await expect(button).toBeVisible({ timeout: 30_000 })
  await expect(button).toContainText("Listen to today's plan")
  await expect(button).toContainText(/· \d+ min/)
  await button.screenshot({ path: 'test-results/podcast-plan-card.png' })
  await page.screenshot({ path: 'test-results/podcast-today.png' })
  await button.click()

  const panel = page.getByRole('dialog', { name: /Today's episode · Exam P/ })
  await expect(panel).toBeVisible()
  await expect(panel).toContainText('Day 12 of')
  const chapters = panel.getByRole('list', { name: 'Chapters' }).getByRole('listitem')
  await expect(chapters.first()).toContainText('Intro')
  await expect(chapters.last()).toContainText('Wrap-up')
  const count = await chapters.count()
  expect(count).toBeGreaterThan(2)

  // Loaded: the clips joined into one track as long as the chapters say.
  await expect(panel.getByRole('button', { name: /^(Play|Pause)$/ })).toBeEnabled({ timeout: 15_000 })
  await expect(panel.getByRole('slider', { name: 'Position' })).toHaveAttribute('max', String(Math.round(count * CLIP_SECONDS)))
  // And it plays: the browser decodes the joined clips and the clock moves.
  const position = panel.getByRole('slider', { name: 'Position' })
  await expect.poll(async () => Number(await position.inputValue()), { timeout: 15_000 }).toBeGreaterThan(0)
  await panel.getByRole('button', { name: 'Pause' }).click()
  await panel.screenshot({ path: 'test-results/podcast-panel.png' })

  // A chapter jumps there; its Read link goes to the concept's page.
  await chapters.nth(1).getByRole('button').click()
  await expect(chapters.nth(1).getByRole('button')).toHaveAttribute('aria-current', 'true')

  // Leave the Dashboard: the pill stays, the episode with it.
  await page.keyboard.press('Escape')
  await expect(panel).toBeHidden()
  await page.goto('/wiki')
  await expect(page.getByTestId('podcast-player')).toBeHidden() // a full load ends playback…
})

test('Listen reads the concepts on the card, not the plan rebuilt under it', async ({ page }) => {
  await setUp(page)
  // Today's session was built earlier in the day, from a plan since replaced.
  const learn = ['Percentile', 'Variance']
  await page.addInitScript(({ key, names }) => {
    localStorage.setItem(key, JSON.stringify({ day: '2026-10-31', choice: 'plan', minutes: 20, fix: [], fixOf: 0, learn: names, review: [] }))
  }, { key: todaySessionKey(USER_ID, 'P'), names: learn })
  await page.goto('/dashboard')
  await page.getByTestId('podcast-play').click({ timeout: 30_000 })
  const panel = page.getByRole('dialog', { name: /Today's episode/ })
  const chapters = panel.getByRole('list', { name: 'Chapters' }).getByRole('listitem')
  await expect(chapters).toHaveCount(learn.length + 2)
  for (const [i, name] of learn.entries()) await expect(chapters.nth(i + 1)).toContainText(name)
  await page.screenshot({ path: 'test-results/podcast-matches-card.png' })
  await page.keyboard.press('Escape')
  await page.screenshot({ path: 'test-results/podcast-card.png' })
})

test('the pill follows the reader around the app', async ({ page }) => {
  await setUp(page)
  await page.goto('/dashboard')
  await page.getByTestId('podcast-play').click({ timeout: 30_000 })
  const player = page.getByTestId('podcast-player')
  await expect(page.getByRole('dialog', { name: /Today's episode/ })).toBeVisible()
  await page.keyboard.press('Escape')
  // …but moving within the app keeps it.
  await page.getByRole('navigation', { name: 'Places' }).getByRole('link', { name: 'Learn' }).first().click()
  await expect(page).toHaveURL(/\/wiki/)
  await expect(player).toBeVisible()
  await expect(player.getByRole('button', { name: /^(Play|Pause)$/ })).toBeEnabled()
  await player.screenshot({ path: 'test-results/podcast-pill.png' })
  await player.getByRole('button', { expanded: false }).click()
  await page.getByRole('button', { name: 'End episode' }).click()
  await expect(player).toBeHidden()
})

test('closing the player minimises it, and the episode plays on', async ({ page }) => {
  await setUp(page)
  await page.goto('/dashboard')
  await page.getByTestId('podcast-play').click({ timeout: 30_000 })
  const panel = page.getByRole('dialog', { name: /Today's episode/ })
  await expect(panel.getByRole('button', { name: 'Pause' })).toBeVisible({ timeout: 15_000 })
  await panel.getByRole('button', { name: 'Minimise the player' }).click()
  await expect(panel).toBeHidden()
  const player = page.getByTestId('podcast-player')
  await expect(player).toBeVisible()
  await expect(player.getByRole('button', { name: 'Pause' })).toBeVisible()
  // The pill's own buttons: open the player again, or end the episode outright.
  await player.getByRole('button', { name: 'Open the player' }).click()
  await expect(panel).toBeVisible()
  await page.keyboard.press('Escape')
  await expect(panel).toBeHidden()
  await player.getByRole('button', { name: 'Stop and close the player' }).click()
  await expect(player).toBeHidden()
})

test('the player opens on the read-along, the words being read', async ({ page }) => {
  await setUp(page)
  await page.goto('/dashboard')
  await page.getByTestId('podcast-play').click({ timeout: 30_000 })
  const panel = page.getByRole('dialog', { name: /Today's episode/ })
  await expect(panel.getByRole('button', { name: 'Pause' })).toBeVisible({ timeout: 15_000 })
  // No second screen: the words are in the player itself.
  const readAlong = panel.getByTestId('podcast-read-along')
  await expect(readAlong).toBeVisible()
  await expect(panel.getByRole('button', { name: 'Read along' })).toHaveCount(0)
  // The first concept, held still so the test isn't racing three-second clips.
  await panel.getByRole('list', { name: 'Chapters' }).getByRole('listitem').nth(1).getByRole('button').first().click()
  await panel.getByRole('button', { name: 'Pause' }).click()
  // The concept's name, its page's words, and the word at the playhead marked.
  await expect(readAlong.locator('[data-tok]').first()).toBeVisible({ timeout: 10_000 })
  await expect(readAlong.locator('.tts-tok--active')).toHaveCount(1)
  await page.screenshot({ path: 'test-results/podcast-read-along.png' })
  // Back to the start: the intro's fixed sentence.
  await panel.getByRole('list', { name: 'Chapters' }).getByRole('listitem').first().getByRole('button').click()
  await panel.getByRole('button', { name: 'Pause' }).click()
  await expect(readAlong).toContainText("Welcome to today's study session")
  // The intro has the recorder's timings, and the word marked is the one they name.
  await expect(readAlong.locator('.tts-tok--active')).toHaveText('plan.')
  // Minimised, the pill stays.
  await panel.getByRole('button', { name: 'Minimise the player' }).click()
  await expect(panel).toBeHidden()
  await expect(page.getByTestId('podcast-player').getByRole('button', { name: /^(Play|Pause)$/ })).toBeVisible()
})

test('focus mode lays the read-along alone over the screen, and Esc comes back', async ({ page }) => {
  await setUp(page)
  await page.goto('/dashboard')
  await page.getByTestId('podcast-play').click({ timeout: 30_000 })
  const panel = page.getByRole('dialog', { name: /^Today's episode/ })
  await expect(panel.getByRole('button', { name: 'Pause' })).toBeVisible({ timeout: 15_000 })
  await panel.getByRole('button', { name: 'Pause' }).click()
  await panel.getByRole('button', { name: 'Focus mode' }).click()
  const focus = page.getByTestId('podcast-focus')
  await expect(focus).toBeVisible()
  // The words move into focus mode, with the player's controls at its foot.
  await expect(focus.getByTestId('podcast-read-along')).toBeVisible()
  await expect(focus.getByRole('button', { name: 'Play' })).toBeVisible()
  await expect(panel.getByTestId('podcast-read-along')).toHaveCount(0)
  await page.screenshot({ path: 'test-results/podcast-focus.png' })
  // Space plays from anywhere on the page.
  await focus.click({ position: { x: 5, y: 200 } })
  await page.keyboard.press(' ')
  await expect(focus.getByRole('button', { name: 'Pause' })).toBeVisible()
  await page.keyboard.press('Escape')
  await expect(focus).toBeHidden()
  // Back in the popup, which Esc didn't close.
  await expect(panel.getByTestId('podcast-read-along')).toBeVisible()
  // F opens it again; the X leaves it.
  await page.keyboard.press('f')
  await expect(focus).toBeVisible()
  await focus.getByRole('button', { name: 'Exit focus mode' }).click()
  await expect(focus).toBeHidden()
  await expect(panel).toBeVisible()
})

test('the player is held at the foot, and Play stays put going into focus mode', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 })
  await setUp(page)
  await page.goto('/dashboard')
  await page.getByTestId('podcast-play').click({ timeout: 30_000 })
  const panel = page.getByRole('dialog', { name: /^Today's episode/ })
  await expect(panel.getByRole('button', { name: 'Pause' })).toBeVisible({ timeout: 15_000 })
  await panel.getByRole('list', { name: 'Chapters' }).getByRole('listitem').nth(1).getByRole('button').first().click()
  await panel.getByRole('button', { name: 'Pause' }).click()
  await expect(panel.locator('.tts-tok--active')).toHaveCount(1, { timeout: 10_000 })
  const foot = panel.getByTestId('podcast-foot')
  const atFoot = async () => {
    const box = (await foot.boundingBox())!
    return Math.round(box.y + box.height)
  }
  await expect.poll(atFoot).toBe(844)
  await page.screenshot({ path: 'test-results/podcast-foot.png' })
  const play = (await panel.getByRole('button', { name: 'Play', exact: true }).boundingBox())!
  const back = (await panel.getByRole('button', { name: 'Back 15 seconds' }).boundingBox())!
  await panel.getByRole('button', { name: 'Focus mode' }).click()
  const focus = page.getByTestId('podcast-focus')
  const near = (a: { x: number; y: number }, b: { x: number; y: number }) => {
    expect(Math.abs(a.x - b.x)).toBeLessThanOrEqual(1)
    expect(Math.abs(a.y - b.y)).toBeLessThanOrEqual(1)
  }
  near((await focus.getByRole('button', { name: 'Play', exact: true }).boundingBox())!, play)
  near((await focus.getByRole('button', { name: 'Back 15 seconds' }).boundingBox())!, back)
  await page.screenshot({ path: 'test-results/podcast-foot-focus.png' })
  await page.keyboard.press('Escape')
  // Scrolled to the end, End episode clears the held player.
  await panel.evaluate(el => el.scrollTo({ top: el.scrollHeight }))
  await expect.poll(atFoot).toBe(844)
  const end = (await panel.getByRole('button', { name: 'End episode' }).boundingBox())!
  expect(end.y + end.height).toBeLessThanOrEqual((await foot.boundingBox())!.y)
  await page.screenshot({ path: 'test-results/podcast-foot-end.png' })
})

// The last chapter, played out: the episode ends on its own.
async function playToEnd(page: Page) {
  const panel = page.getByRole('dialog', { name: /^Today's episode/ })
  await expect(panel.getByRole('button', { name: 'Pause' })).toBeVisible({ timeout: 15_000 })
  await expect(page.getByTestId('podcast-take-quiz')).toHaveCount(0)
  await panel.getByRole('list', { name: 'Chapters' }).getByRole('listitem').last().getByRole('button').first().click()
  await expect(panel.getByTestId('podcast-take-quiz')).toBeVisible({ timeout: 15_000 })
  return panel
}

test('at the end of the episode, Take today\'s quiz starts the session', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 })
  await setUp(page)
  await page.goto('/dashboard')
  await page.getByTestId('podcast-play').click({ timeout: 30_000 })
  const panel = await playToEnd(page)
  await page.screenshot({ path: 'test-results/podcast-end.png' })
  // Scrubbed back, the episode isn't over: the button goes.
  await panel.getByRole('button', { name: 'Back 15 seconds' }).click()
  await expect(panel.getByTestId('podcast-take-quiz')).toHaveCount(0)
  await panel.getByRole('list', { name: 'Chapters' }).getByRole('listitem').last().getByRole('button').first().click()
  await expect(panel.getByTestId('podcast-take-quiz')).toBeVisible({ timeout: 15_000 })
  // In focus mode it is under the words, and starts the same quiz.
  await panel.getByRole('button', { name: 'Focus mode' }).click()
  const focus = page.getByTestId('podcast-focus')
  await expect(focus.getByTestId('podcast-take-quiz')).toBeVisible()
  await page.screenshot({ path: 'test-results/podcast-end-focus.png' })
  await focus.getByTestId('podcast-take-quiz').click()
  await expect(page.getByTestId('podcast-player')).toHaveCount(0)
  await expect(page).toHaveURL(/\/quiz\?/, { timeout: 30_000 })
})

test('Take today\'s quiz starts the session from another page', async ({ page }) => {
  await setUp(page)
  await page.goto('/dashboard')
  await page.getByTestId('podcast-play').click({ timeout: 30_000 })
  await expect(page.getByRole('dialog', { name: /^Today's episode/ })).toBeVisible()
  await page.keyboard.press('Escape')
  await page.getByRole('navigation', { name: 'Places' }).getByRole('link', { name: 'Learn' }).first().click()
  await expect(page).toHaveURL(/\/wiki/)
  await page.getByTestId('podcast-player').getByRole('button', { name: 'Open the player' }).click()
  await playToEnd(page)
  await page.getByTestId('podcast-take-quiz').click()
  await expect(page).toHaveURL(/\/quiz\?/, { timeout: 30_000 })
})
