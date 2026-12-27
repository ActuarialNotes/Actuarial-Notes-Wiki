import { readFileSync, statSync } from 'node:fs'
import { dirname, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
import { expect, test, type Page } from './test'
import { PLACEHOLDER, signIn } from './fixtures/signedIn'
import { buildListenContent, toSegments } from '../src/lib/listenTokens'
import { buildNarration, narrationHash } from '../src/lib/listenNarration'

// Listen's recorded voice, the podcast's (docs/listen-recordings.md): a Pro
// reader hears a page's recording, anyone else the browser's voice. The audio is
// the podcast's three-second tone; the manifest is made from the real page's script.

const HERE = dirname(fileURLToPath(import.meta.url))
const CLIP = readFileSync(resolve(HERE, 'fixtures/podcast-clip.mp3'))
const CLIP_SECONDS = (statSync(resolve(HERE, 'fixtures/podcast-clip.mp3')).size * 8) / 64000
const narration = buildNarration(toSegments(buildListenContent(
  readFileSync(resolve(HERE, '../../Concepts/Conditional Probability.md'), 'utf8')).blocks))
const MANIFEST = {
  v: 1,
  hash: narrationHash(narration.text),
  audio: 'conditional-probability-x-af-heart.mp3',
  duration: CLIP_SECONDS,
  voice: { id: 'af_heart+bf_emma', name: 'af_heart+bf_emma' },
  model: 'kokoro-82m',
  // The first word, then the second for the rest of the clip.
  marks: narration.tokens.map((t, i) => [t.index, i === 0 ? 0 : i === 1 ? 0.2 : 1000]),
}

async function listen(page: Page, pro: boolean, manifest: object = MANIFEST) {
  const asked: string[] = []
  await signIn(page, { pro })
  await page.addInitScript(() => {
    window.speechSynthesis.speak = u => { setTimeout(() => u.onstart?.(new Event('start') as SpeechSynthesisEvent), 0) }
    window.speechSynthesis.cancel = () => {}
  })
  await page.route(`${PLACEHOLDER}/storage/v1/object/public/listen/**`, route => {
    const url = route.request().url()
    asked.push(url)
    return url.endsWith('.mp3')
      ? route.fulfill({ status: 200, contentType: 'audio/mpeg', body: CLIP })
      : route.fulfill({ status: 200, contentType: 'application/json', body: JSON.stringify(manifest) })
  })
  await page.goto('/wiki/concept/Conditional+Probability')
  const concept = page.getByTestId('concept-page')
  await concept.getByRole('button', { name: 'More for Conditional Probability' }).click()
  await page.locator('[data-play-menu]').getByRole('menuitem', { name: 'Listen' }).click()
  return { concept, asked }
}

test('a Pro reader hears the recording, the word marked off its clock', async ({ page }) => {
  const { concept } = await listen(page, true)
  await expect(concept.getByText('Recorded voice')).toBeVisible()
  await expect(concept.locator('.tts-tok--active')).toHaveAttribute('data-tok', String(narration.tokens[1].index))
})

test('a free reader hears the browser voice, and no recording is fetched', async ({ page }) => {
  const { concept, asked } = await listen(page, false)
  await expect(concept.getByText('Browser voice')).toBeVisible()
  await expect(concept.locator('.tts-tok--active')).toHaveCount(1)
  expect(asked).toEqual([])
})

test('a recording of an older page is not played', async ({ page }) => {
  const { concept, asked } = await listen(page, true, { ...MANIFEST, hash: 'older' })
  await expect(concept.getByText('Browser voice')).toBeVisible()
  expect(asked.filter(u => u.endsWith('.mp3'))).toEqual([])
})
