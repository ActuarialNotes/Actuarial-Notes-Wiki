import { readFileSync, readdirSync, statSync } from 'node:fs'
import { dirname, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
import { expect, test, type Page } from './test'
import { PLACEHOLDER, signIn } from './fixtures/signedIn'
import { CLASS_BRIDGES, podcastClipKey, podcastIndexFile, scriptHash, type PodcastClip } from '../src/lib/podcast'
import { briefScript, exampleScript, refresherScript } from '../src/lib/podcastScripts'

// An exam's class, taught by Ami (docs/classes.md): a Pro reader opens the
// exam's one class from Today, starts it and votes on where it begins; a
// second reader joins the same sitting; they chat, the room counts their
// answers at the check, and both vote on what comes next.
//
// The recordings are the podcast spec's fixture: every clip the same three-
// second tone, indexed under the real vault's script hashes. The room is the
// local build's BroadcastChannel (`VITE_BATTLE_TRANSPORT=local`), so two
// pages of one browser share it.

const HERE = dirname(fileURLToPath(import.meta.url))
const CLIP = readFileSync(resolve(HERE, 'fixtures/podcast-clip.mp3'))
const CLIP_SECONDS = (statSync(resolve(HERE, 'fixtures/podcast-clip.mp3')).size * 8) / 64000

function indexForVault(): string {
  const clips: Record<string, PodcastClip> = {}
  const clip = (h: string): PodcastClip => ({ h, a: '', d: CLIP_SECONDS, b: CLIP.length, voice: 'af_heart', model: 'kokoro-82m' })
  for (const [id, text] of Object.entries(CLASS_BRIDGES)) clips[podcastClipKey('bridge', id)] = clip(scriptHash(text))
  const dir = resolve(HERE, '../../Concepts')
  for (const file of readdirSync(dir)) {
    if (!file.endsWith('.md')) continue
    const name = file.slice(0, -3)
    const markdown = readFileSync(resolve(dir, file), 'utf8')
    const brief = briefScript(name, markdown)
    const refresher = refresherScript(name, markdown)
    const example = exampleScript(markdown)
    if (brief) clips[podcastClipKey('brief', name)] = clip(scriptHash(brief))
    if (refresher) clips[podcastClipKey('refresher', name)] = clip(scriptHash(refresher))
    if (example) clips[podcastClipKey('example', name)] = clip(scriptHash(example))
  }
  return JSON.stringify(podcastIndexFile(clips))
}

const INDEX = indexForVault()
const CLASS = '/class/Exam+5+(CAS)'

async function setUp(page: Page, name: string) {
  await signIn(page, { pro: true, displayName: name, examProgress: [{ exam_id: 'CAS-5', status: 'in_progress', target_date: '2027-05-01' }] })
  await page.route(`${PLACEHOLDER}/storage/v1/object/public/podcast/index.json`, route =>
    route.fulfill({ status: 200, contentType: 'application/json', body: INDEX }))
  await page.route(`${PLACEHOLDER}/storage/v1/object/public/podcast/**/*.mp3`, route =>
    route.fulfill({ status: 200, contentType: 'audio/mpeg', body: CLIP }))
}

test('an exam\'s class is opened from Today, steered by votes, in a room two readers share', async ({ page, context }) => {
  test.setTimeout(150_000)
  await setUp(page, 'Ada')
  await page.goto('/dashboard')

  // Today carries the exam's class.
  const row = page.getByTestId('class-today')
  await expect(row).toBeVisible({ timeout: 20_000 })
  await expect(row).toContainText('Class with Ami')
  await expect(row).toContainText("No one's in class yet")
  await row.click()

  // Before it starts: an empty room is the reader's to start.
  await expect(page).toHaveURL(/\/class\/Exam\+5\+\(CAS\)$/)
  const status = page.getByTestId('class-room-status')
  await expect(status).toHaveText(/^No one's in the class/, { timeout: 20_000 })
  await page.screenshot({ path: 'test-results/class-join.png' })
  await page.getByRole('button', { name: 'Start the class' }).click()

  // The first vote: where to start. Alone in the room, a vote closes it.
  const vote = page.getByTestId('class-vote')
  await expect(vote).toBeVisible({ timeout: 30_000 })
  await expect(vote).toContainText('Where do we start?')
  await page.screenshot({ path: 'test-results/class-vote.png' })
  await vote.getByRole('radio').first().click()
  await expect(page.getByRole('img', { name: /^Ami, (speaking|reading a formula)$/ })).toBeVisible({ timeout: 15_000 })
  // Following the room there is no Pause: a hand stops the class.
  await expect(page.getByTestId('class-hand')).toHaveText(/Raise hand/)
  await page.screenshot({ path: 'test-results/class-speaking.png' })

  // A second reader sees the class running on Today, and joins it where it is.
  const other = await context.newPage()
  await setUp(other, 'Ben')
  await other.goto('/dashboard')
  await expect(other.getByTestId('class-today')).toContainText(/LIVE[\s\S]*1in it/, { timeout: 20_000 })
  await other.goto(CLASS)
  await expect(other.getByTestId('class-room-status')).toHaveText(/^1 other is (starting now|in it)/, { timeout: 20_000 })
  await other.getByRole('button', { name: 'Join the class' }).click()

  // They talk, in the chat that opens over the class from the header.
  const openChat = (p: typeof page) => p.getByRole('button', { name: /^Chat,/ }).click()
  const closeChat = (p: typeof page) => p.getByRole('button', { name: 'Close the chat' }).click()
  await openChat(page)
  const input = page.getByRole('textbox', { name: 'Message the class' })
  await input.fill('Is LAE in the pure premium here?')
  await page.getByRole('button', { name: 'Send' }).click()
  await closeChat(page)
  await expect(other.getByRole('button', { name: /^Chat,.*1 new/ })).toBeVisible({ timeout: 10_000 })
  await openChat(other)
  await expect(other.getByTestId('class-chat')).toContainText('Is LAE in the pure premium here?', { timeout: 10_000 })
  await closeChat(other)

  // A hand: with two in the room, one is not enough; the second stops the class for both.
  // (The two pages share one browser's sign-in, so both go by the second reader's name.)
  const hand = page.getByTestId('class-hand')
  if (await hand.isVisible()) {
    await hand.click()
    await expect(hand).toHaveText(/Lower hand · 1 of 2/)
    await openChat(other)
    await expect(other.getByTestId('class-chat')).toContainText(/raised a hand/, { timeout: 10_000 })
    await closeChat(other)
    await other.getByTestId('class-hand').click()
    const hold = page.getByTestId('class-hold')
    await expect(hold).toContainText('What should Ami go over?', { timeout: 10_000 })
    await expect(other.getByTestId('class-hold')).toContainText(/has a question/, { timeout: 10_000 })
    await page.screenshot({ path: 'test-results/class-hold.png' })
    await hold.getByRole('button', { name: 'Never mind, carry on' }).click()
    await expect(hold).toBeHidden({ timeout: 10_000 })
    await expect(other.getByTestId('class-hold')).toBeHidden({ timeout: 10_000 })
  }

  // Not every concept has a multiple-choice check (most of Exam 5's bank is written answers):
  // the room votes on, both taking the first option, until a check comes up.
  const check = page.getByTestId('class-check')
  for (let i = 0; i < 12; i++) {
    await expect(check.or(page.getByTestId('class-vote'))).toBeVisible({ timeout: 45_000 })
    if (await check.isVisible()) break
    for (const p of [page, other]) {
      const radio = p.getByTestId('class-vote').getByRole('radio').first()
      if (await radio.isVisible()) await radio.click().catch(() => {})
    }
    await expect(page.getByTestId('class-vote')).toBeHidden({ timeout: 30_000 })
  }

  // The check: the room's answers are counted.
  await expect(check).toBeVisible()
  await expect(page.getByRole('img', { name: 'Ami, waiting for your answer' })).toBeVisible()
  await check.getByRole('radio').first().click()
  await check.getByRole('button', { name: 'Check' }).click()
  await expect(other.getByTestId('class-check')).toContainText(/1 of 2 answered/, { timeout: 15_000 })
  await page.screenshot({ path: 'test-results/class-check.png' })

  // What next: each sees the other's vote counted, and Finish is offered.
  const next = other.getByTestId('class-vote')
  await expect(next).toBeVisible({ timeout: 60_000 })
  await expect(next).toContainText('What next?')
  await expect(next).toContainText('Finish the class')
  await next.getByRole('radio').first().click()
  await expect(page.getByTestId('class-vote')).toContainText(/1 of 2 voted/, { timeout: 10_000 })
})

test('a reader without Pro is shown the way to it', async ({ page }) => {
  await signIn(page, { examProgress: [{ exam_id: 'CAS-5', status: 'in_progress', target_date: '2027-05-01' }] })
  await page.goto(CLASS)
  await expect(page.getByRole('heading', { name: 'Classes with Ami' })).toBeVisible({ timeout: 20_000 })
  await expect(page.getByRole('link', { name: 'Upgrade to Pro' })).toBeVisible()
})
