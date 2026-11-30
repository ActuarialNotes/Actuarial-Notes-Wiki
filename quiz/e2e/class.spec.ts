import { readFileSync, readdirSync, statSync } from 'node:fs'
import { dirname, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
import { expect, test, type Page } from './test'
import { PLACEHOLDER, signIn } from './fixtures/signedIn'
import { CLASS_BRIDGES, podcastClipKey, podcastIndexFile, scriptHash, type PodcastClip } from '../src/lib/podcast'
import { briefScript, exampleScript, refresherScript } from '../src/lib/podcastScripts'

// A class, taught by Ami (docs/classes.md): a Pro reader opens an objective's
// class from the exam page, starts it, and a second reader joins the same
// sitting; they chat, and the room counts their answers at the check.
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
const EXAM = '/wiki/exam/Exam+5+(CAS)'

async function setUp(page: Page, name: string) {
  await signIn(page, { pro: true, displayName: name, examProgress: [{ exam_id: 'CAS-5', status: 'in_progress', target_date: '2027-05-01' }] })
  await page.route(`${PLACEHOLDER}/storage/v1/object/public/podcast/index.json`, route =>
    route.fulfill({ status: 200, contentType: 'application/json', body: INDEX }))
  await page.route(`${PLACEHOLDER}/storage/v1/object/public/podcast/**/*.mp3`, route =>
    route.fulfill({ status: 200, contentType: 'audio/mpeg', body: CLIP }))
}

test('an objective\'s class is taught by Ami, in a room two readers share', async ({ page, context }) => {
  test.setTimeout(120_000)
  await setUp(page, 'Ada')
  await page.goto(EXAM)

  // The objective's card carries its class.
  const objective = page.locator('[data-objective]').first()
  await objective.getByRole('button').first().click()
  const row = page.getByTestId('class-row')
  await expect(row).toBeVisible()
  await expect(row).toContainText('Class with Ami')
  await row.click()

  // Before it starts: what it covers, and who is in the room.
  await expect(page).toHaveURL(/\/class\/Exam\+5\+\(CAS\)\/a-ratemaking/)
  const status = page.getByTestId('class-room-status')
  await expect(status).toHaveText("You're the first here", { timeout: 20_000 })
  await page.screenshot({ path: 'test-results/class-join.png' })
  await page.getByRole('button', { name: 'Start the class' }).click()
  await expect(page.getByRole('button', { name: 'Pause' })).toBeVisible({ timeout: 20_000 })
  await expect(page.getByRole('img', { name: /^Ami, (speaking|reading a formula)$/ })).toBeVisible({ timeout: 15_000 })
  await page.screenshot({ path: 'test-results/class-speaking.png' })

  // A second reader arrives and lands in the same sitting.
  const other = await context.newPage()
  await setUp(other, 'Ben')
  await other.goto(page.url())
  await expect(other.getByTestId('class-room-status')).toHaveText(/^1 other is (starting now|.+ in)$/, { timeout: 20_000 })
  await other.getByRole('button', { name: /^(Start|Join) the class$/ }).click()

  // They talk.
  const input = page.getByRole('textbox', { name: 'Message the class' })
  await input.fill('Is LAE in the pure premium here?')
  await page.getByRole('button', { name: 'Send' }).click()
  await expect(other.getByTestId('class-chat')).toContainText('Is LAE in the pure premium here?', { timeout: 10_000 })

  // The first check: Ami waits, the room's answers are counted.
  const check = page.getByTestId('class-check')
  await expect(check).toBeVisible({ timeout: 45_000 })
  await expect(page.getByRole('img', { name: 'Ami, waiting for your answer' })).toBeVisible()
  await check.getByRole('radio').first().click()
  await check.getByRole('button', { name: 'Check' }).click()
  await expect(other.getByTestId('class-check')).toContainText(/1 of 2 answered/, { timeout: 15_000 })
  await page.screenshot({ path: 'test-results/class-check.png' })
})

test('a reader without Pro is shown the way to it', async ({ page }) => {
  await signIn(page, { examProgress: [{ exam_id: 'CAS-5', status: 'in_progress', target_date: '2027-05-01' }] })
  await page.goto('/class/Exam+5+(CAS)/a-ratemaking')
  await expect(page.getByRole('heading', { name: 'Classes with Ami' })).toBeVisible({ timeout: 20_000 })
  await expect(page.getByRole('link', { name: 'Upgrade to Pro' })).toBeVisible()
})
