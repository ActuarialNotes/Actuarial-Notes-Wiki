#!/usr/bin/env node
// Make a concept's recorded voice-over for the Listen view.
//
//   node scripts/listen-recording.mjs script   "Probability"
//       Print the narration — exactly what the voice is given. The same speech
//       the browser voice speaks (src/lib/listenTokens.ts), equations read by
//       src/lib/mathSpeech.ts.
//
//   node scripts/listen-recording.mjs generate "Probability" --voice <voice_id> [--model eleven_v4]
//       Record it with ElevenLabs' /with-timestamps endpoint, which returns the
//       audio with the time every character begins — a token starts when its
//       first character does. Needs ELEVENLABS_API_KEY.
//
//   node scripts/listen-recording.mjs build   "Probability" --audio take.mp3 --words words.json
//                                              [--voice-id <id>] [--voice-name <name>] [--model <id>]
//       Build the manifest for audio made some other way (the ElevenLabs app, the
//       MCP connector), from a word-level transcript of it — Scribe's `words`
//       ({text, start}) — which is lined up with the script word by word.
//
//   node scripts/listen-recording.mjs kokoro  "Probability" [--voice af_heart] [--upload]
//       Record it with Kokoro-82M (Apache-2.0, on the CPU, through
//       scripts/podcast_tts_kokoro.py — the podcast's voice), one paragraph a
//       line, each word timed by the model itself. Needs KOKORO_MODEL and
//       KOKORO_VOICES (and PODCAST_PYTHON, default python3) and ffmpeg.
//
//   node scripts/listen-recording.mjs sync    [--concepts "A,B"] [--budget-minutes 120] [--voice af_heart]
//       Record with Kokoro every concept page whose recording in the bucket is
//       missing or made from an older script, and upload each as it is made.
//       Run nightly by .github/workflows/listen-recordings.yml.
//
//   node scripts/listen-recording.mjs upload  ["Probability"]
//       Put what the two commands above wrote into object storage — the public
//       Supabase Storage bucket `listen` — all of it, or one concept's. Needs
//       SUPABASE_URL (or VITE_SUPABASE_URL) and SUPABASE_SERVICE_ROLE_KEY.
//
// `generate` and `build` write quiz/public/listen/<slug>-<hash>.mp3 and <slug>.json
// — a folder git ignores: recordings live in object storage, not the repo. The
// manifest carries a hash of the script it was made from; edit the page and the
// recording is ignored (the live voices read the page instead) until it is made
// again. The audio's name carries the hash too, so a re-recording is a new URL
// and the old one can be cached for good.

import { copyFile, mkdir, mkdtemp, readdir, readFile, rm, writeFile } from 'node:fs/promises'
import os from 'node:os'
import path from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'
import { build } from 'esbuild'
import { authHeaders, kokoroVoice, toClipMp3 } from './podcast-segments.mjs'

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const VAULT = path.resolve(ROOT, '..')
const OUT_DIR = path.join(ROOT, 'public', 'listen')

// The app's own TypeScript, bundled so this script reads a page the way the app does.
async function loadApp() {
  const dir = await mkdtemp(path.join(os.tmpdir(), 'listen-recording-'))
  const outfile = path.join(dir, 'app.mjs')
  await build({
    stdin: {
      contents: `
        export { buildListenContent, toSegments } from '@/lib/listenTokens'
        export { alignTranscript, buildNarration, listenSlug, marksFromCharacterAlignment, narrationHash, narrationLines, recordingAudioFile, recordingManifestFile, wordsFromLineTimings } from '@/lib/listenNarration'
      `,
      resolveDir: ROOT,
      loader: 'ts',
    },
    bundle: true,
    platform: 'node',
    format: 'esm',
    outfile,
    alias: { '@': path.join(ROOT, 'src') },
    loader: { '.css': 'empty', '.svg': 'empty' },
    // The app reads Vite's env at import time; nothing here depends on it.
    define: { 'import.meta.env': '{}' },
    logLevel: 'error',
  })
  return import(pathToFileURL(outfile).href)
}

function parseArgs(argv) {
  const [command, ...args] = argv
  const name = args[0] && !args[0].startsWith('--') ? args.shift() : undefined
  const flags = {}
  for (let i = 0; i < args.length; i++) {
    if (!args[i].startsWith('--')) throw new Error(`Unexpected argument: ${args[i]}`)
    const value = args[i + 1]
    flags[args[i].slice(2)] = value === undefined || value.startsWith('--') ? true : args[++i]
  }
  return { command, name, flags }
}

function need(flags, key) {
  if (!flags[key]) throw new Error(`Missing --${key}`)
  return flags[key]
}

async function narrationFor(app, name) {
  const file = path.join(VAULT, 'Concepts', `${name}.md`)
  const markdown = await readFile(file, 'utf8').catch(() => {
    throw new Error(`No concept page at ${path.relative(VAULT, file)}`)
  })
  const segments = app.toSegments(app.buildListenContent(markdown).blocks)
  return app.buildNarration(segments)
}

async function writeRecording(app, name, narration, audioFile, marks, extra) {
  const slug = app.listenSlug(name)
  await mkdir(OUT_DIR, { recursive: true })
  const hash = app.narrationHash(narration.text)
  const audio = app.recordingAudioFile(slug, hash)
  await copyFile(audioFile, path.join(OUT_DIR, audio))
  const manifest = {
    v: 1,
    hash,
    audio,
    duration: extra.duration,
    voice: extra.voice,
    model: extra.model,
    marks,
  }
  await writeFile(path.join(OUT_DIR, app.recordingManifestFile(slug)), JSON.stringify(manifest) + '\n')
  console.log(`Wrote public/listen/${audio} and ${app.recordingManifestFile(slug)} (${marks.length} tokens, ${extra.duration.toFixed(1)} s)`)
  console.log('Not in git: `node scripts/listen-recording.mjs upload` puts it in object storage.')
}

// Supabase Storage: POST /storage/v1/object/<bucket>/<path>, service role, upsert.
// Audio is named by its script hash, so it is cached for a year; the manifest is
// the one file that changes under a name, so it is cached for a minute.
async function uploadObject(base, key, file, contentType, cacheControl) {
  const res = await fetch(`${base}/storage/v1/object/listen/${file}`, {
    method: 'POST',
    headers: {
      ...authHeaders(key),
      'Content-Type': contentType,
      'Cache-Control': cacheControl,
      'x-upsert': 'true',
    },
    body: await readFile(path.join(OUT_DIR, file)),
  })
  if (!res.ok) throw new Error(`Upload of ${file} failed: ${res.status} ${await res.text()}`)
  console.log(`Uploaded ${file}`)
}

function storageCredentials() {
  const base = (process.env.SUPABASE_URL ?? process.env.VITE_SUPABASE_URL ?? '').replace(/\/+$/, '')
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY
  if (!base || !key) throw new Error('Set SUPABASE_URL and SUPABASE_SERVICE_ROLE_KEY to upload.')
  return { base, key }
}

async function upload(app, name) {
  const { base, key } = storageCredentials()
  const only = name ? app.recordingManifestFile(app.listenSlug(name)) : null
  const manifests = (await readdir(OUT_DIR).catch(() => [])).filter(f => f.endsWith('.json') && (!only || f === only))
  if (!manifests.length) throw new Error(`Nothing to upload in public/listen/${only ? ` for ${name}` : ''} — make a recording first.`)
  for (const file of manifests) {
    const manifest = JSON.parse(await readFile(path.join(OUT_DIR, file), 'utf8'))
    // Audio first: a manifest must never name a file that isn't there yet.
    await uploadObject(base, key, manifest.audio, 'audio/mpeg', 'public, max-age=31536000, immutable')
    await uploadObject(base, key, file, 'application/json', 'public, max-age=60')
  }
  console.log(`Done. Served from ${base}/storage/v1/object/public/listen/`)
}

const KOKORO_VOICE = 'af_heart'

// One page read by Kokoro: one line a paragraph, every word timed by the model,
// lined up with the script's tokens the way a transcript is.
async function recordWithKokoro(app, voice, name, narration, voiceId, tmp) {
  const lines = app.narrationLines(narration)
  const said = await voice.speak(lines.map(text => ({ text, voice: voiceId })), path.join(tmp, 'take.wav'))
  const words = app.wordsFromLineTimings(lines, said.timings)
  const { marks, unmatched, spokenTokens } = app.alignTranscript(narration, words)
  const coverage = 1 - unmatched.length / Math.max(1, spokenTokens)
  console.log(`${name}: matched ${spokenTokens - unmatched.length} of ${spokenTokens} spoken tokens (${(coverage * 100).toFixed(1)}%)`)
  if (coverage < 0.9) throw new Error(`only ${(coverage * 100).toFixed(1)}% of the script lined up with the words spoken`)
  const mp3 = path.join(tmp, 'take.mp3')
  const { seconds } = await toClipMp3(said.file, mp3)
  await writeRecording(app, name, narration, mp3, marks, {
    duration: seconds,
    voice: { id: voiceId, name: voiceId },
    model: voice.model,
  })
}

async function conceptNames() {
  const files = await readdir(path.join(VAULT, 'Concepts'))
  return files.filter(f => f.endsWith('.md')).map(f => f.slice(0, -3)).sort()
}

// The hash of the recording the bucket serves for a concept now, or null.
async function servedHash(base, file) {
  const res = await fetch(`${base}/storage/v1/object/public/listen/${file}?t=${Date.now()}`).catch(() => null)
  if (!res?.ok) return null
  const manifest = await res.json().catch(() => null)
  return typeof manifest?.hash === 'string' ? manifest.hash : null
}

async function sync(app, flags) {
  const started = Date.now()
  const budgetMs = Number(flags['budget-minutes'] ?? 120) * 60_000
  const voiceId = flags.voice ?? KOKORO_VOICE
  const { base } = storageCredentials()
  const names = flags.concepts ? flags.concepts.split(',').map(n => n.trim()).filter(Boolean) : await conceptNames()

  const todo = []
  for (const name of names) {
    const narration = await narrationFor(app, name).catch(() => null)
    if (!narration || !narration.text.trim()) continue
    const file = app.recordingManifestFile(app.listenSlug(name))
    if ((await servedHash(base, file)) === app.narrationHash(narration.text)) continue
    todo.push({ name, narration })
  }
  console.log(`${todo.length} of ${names.length} concept page(s) need a recording.`)
  if (!todo.length) return

  const voice = await kokoroVoice()
  const tmp = await mkdtemp(path.join(os.tmpdir(), 'listen-kokoro-'))
  let made = 0
  let failed = 0
  try {
    for (const { name, narration } of todo) {
      if (Date.now() - started > budgetMs) {
        console.log(`Budget reached; ${todo.length - made - failed} left for the next run.`)
        break
      }
      try {
        await recordWithKokoro(app, voice, name, narration, voiceId, tmp)
        await upload(app, name)
        made++
      } catch (err) {
        failed++
        console.error(`  ${name} failed: ${err.message}`)
      }
    }
  } finally {
    voice.close()
    await rm(tmp, { recursive: true, force: true })
  }
  console.log(`Recorded ${made} page(s)${failed ? `, ${failed} failed` : ''}.`)
  if (failed && made === 0) process.exitCode = 1
}

async function main() {
  const { command, name, flags } = parseArgs(process.argv.slice(2))
  if (!command || (!name && command !== 'upload' && command !== 'sync')) {
    console.error('Usage: listen-recording.mjs <script|kokoro|generate|build> "<Concept Name>" [--flag value …]\n       listen-recording.mjs upload ["<Concept Name>"]\n       listen-recording.mjs sync [--concepts "A,B"] [--budget-minutes 120]')
    process.exit(2)
  }
  const app = await loadApp()
  if (command === 'upload') { await upload(app, name); return }
  if (command === 'sync') { await sync(app, flags); return }
  const narration = await narrationFor(app, name)

  if (command === 'script') {
    process.stdout.write(narration.text + '\n')
    return
  }

  if (command === 'kokoro') {
    const voice = await kokoroVoice()
    const tmp = await mkdtemp(path.join(os.tmpdir(), 'listen-kokoro-'))
    try {
      await recordWithKokoro(app, voice, name, narration, flags.voice ?? KOKORO_VOICE, tmp)
    } finally {
      voice.close()
      await rm(tmp, { recursive: true, force: true })
    }
    if (flags.upload) await upload(app, name)
    return
  }

  if (command === 'build') {
    const words = JSON.parse(await readFile(need(flags, 'words'), 'utf8'))
    const list = (Array.isArray(words) ? words : words.words).filter(w => w.type !== 'spacing')
    const { marks, unmatched, spokenTokens } = app.alignTranscript(narration, list)
    const coverage = 1 - unmatched.length / Math.max(1, spokenTokens)
    console.log(`Matched ${spokenTokens - unmatched.length} of ${spokenTokens} spoken tokens (${(coverage * 100).toFixed(1)}%)`)
    if (unmatched.length) {
      const text = n => narration.text.slice(narration.tokens[n].start, narration.tokens[n].end)
      console.log(`Not heard: ${unmatched.map(text).join(' · ')}`)
    }
    if (coverage < 0.9) throw new Error('Less than 90% of the script was heard in this audio — it is not a recording of this page.')
    const duration = Number(flags.duration ?? list[list.length - 1].end ?? 0)
    await writeRecording(app, name, narration, need(flags, 'audio'), marks, {
      duration,
      voice: { id: flags['voice-id'] ?? '', name: flags['voice-name'] ?? '' },
      model: flags.model ?? '',
    })
    return
  }

  if (command === 'generate') {
    const key = process.env.ELEVENLABS_API_KEY
    if (!key) throw new Error('Set ELEVENLABS_API_KEY to generate; use `build` for audio made elsewhere.')
    if (narration.text.length > 4500) {
      throw new Error(`The script is ${narration.text.length} characters; one request takes at most 4,500. Splitting a long page is not built yet.`)
    }
    const voice = need(flags, 'voice')
    const model = flags.model ?? 'eleven_v4'
    const res = await fetch(
      `https://api.elevenlabs.io/v1/text-to-speech/${voice}/with-timestamps?output_format=mp3_44100_64`,
      {
        method: 'POST',
        headers: { 'xi-api-key': key, 'Content-Type': 'application/json' },
        body: JSON.stringify({ text: narration.text, model_id: model }),
      },
    )
    if (!res.ok) throw new Error(`ElevenLabs ${res.status}: ${await res.text()}`)
    const body = await res.json()
    const dir = await mkdtemp(path.join(os.tmpdir(), 'listen-take-'))
    const take = path.join(dir, 'take.mp3')
    await writeFile(take, Buffer.from(body.audio_base64, 'base64'))
    const ends = body.alignment.character_end_times_seconds
    await writeRecording(
      app,
      name,
      narration,
      take,
      app.marksFromCharacterAlignment(narration, body.alignment),
      { duration: ends[ends.length - 1], voice: { id: voice, name: flags['voice-name'] ?? '' }, model },
    )
    return
  }

  throw new Error(`Unknown command: ${command}`)
}

main().catch(err => {
  console.error(err.message)
  process.exit(1)
})
