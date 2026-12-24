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
//   node scripts/listen-recording.mjs upload  ["Probability"]
//       Put what the two commands above wrote into object storage — the public
//       Supabase Storage bucket `listen` — all of it, or one concept's. Needs
//       SUPABASE_URL (or VITE_SUPABASE_URL) and SUPABASE_SERVICE_ROLE_KEY.
//
//   node scripts/listen-recording.mjs sync [--plans] [--concepts "A,B"] [--all]
//                                          [--limit-mb 950] [--budget-minutes 300]
//                                          [--voice af_heart] [--formula-voice bf_emma]
//                                          [--local] [--dry-run]
//       Record whole pages in the podcast's voices (Kokoro, docs/daily-podcast.md)
//       straight into the bucket: --plans, the concepts on Pro readers' plans in
//       the next 7 days, soonest first; then --concepts; then --all, the rest of
//       the vault. A page whose script or voice has changed is recorded again.
//       --limit-mb is the most the project's storage may hold, every bucket
//       counted: at the limit, the oldest pages on nobody's plan make way for
//       one that is, and --all only ever fills what is free. Needs
//       KOKORO_MODEL and KOKORO_VOICES, and SUPABASE_URL and
//       SUPABASE_SERVICE_ROLE_KEY unless --local.
//
// `generate` and `build` write quiz/public/listen/<slug>-<hash>.mp3 and <slug>.json
// — a folder git ignores: recordings live in object storage, not the repo. The
// manifest carries a hash of the script it was made from; edit the page and the
// recording is ignored (the live voices read the page instead) until it is made
// again. The audio's name carries the hash too, so a re-recording is a new URL
// and the old one can be cached for good.

import { execFile } from 'node:child_process'
import { copyFile, mkdir, mkdtemp, readdir, readFile, rm, stat, writeFile } from 'node:fs/promises'
import os from 'node:os'
import path from 'node:path'
import { promisify } from 'node:util'
import { fileURLToPath, pathToFileURL } from 'node:url'
import { build } from 'esbuild'
import { authHeaders, conceptPages, FORMULA_VOICE, kokoroVoice, parseArgs as parseSyncArgs, planConcepts } from './podcast-segments.mjs'

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const VAULT = path.resolve(ROOT, '..')
const OUT_DIR = path.join(ROOT, 'public', 'listen')

// `sync`'s encoding. A page is played on its own, never joined to another, so
// it needn't match the podcast's clips: Kokoro's own 24 kHz at 32 kb/s is
// two thirds of their size. The encoding and voice are in the audio's name.
const PAGE_KBPS = 32
const PAGE_ENCODING = `${PAGE_KBPS}k`
// How far LAME's encoder delay moves the audio at 24 kHz (measured).
const PAGE_ENCODER_DELAY = 0.046
const PAGE_INDEX = '_index.json'
// Supabase's free plan holds 1 GB; the rest is room for the podcast's own turnover.
const DEFAULT_LIMIT_MB = 950

// The app's own TypeScript, bundled so this script reads a page the way the app does.
async function loadApp() {
  const dir = await mkdtemp(path.join(os.tmpdir(), 'listen-recording-'))
  const outfile = path.join(dir, 'app.mjs')
  await build({
    stdin: {
      contents: `
        export { buildListenContent, toSegments } from '@/lib/listenTokens'
        export { alignTranscript, buildNarration, listenSlug, marksFromCharacterAlignment, marksFromLineTimings, narrationHash, narrationLines, pagesToEvict, recordingAudioFile, recordingManifestFile } from '@/lib/listenNarration'
        export { deriveTodaysConcepts } from '@/lib/dailyEmail'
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
  const [command, name, ...rest] = argv
  const flags = {}
  for (let i = 0; i < rest.length; i++) {
    if (!rest[i].startsWith('--')) throw new Error(`Unexpected argument: ${rest[i]}`)
    flags[rest[i].slice(2)] = rest[++i]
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
      Authorization: `Bearer ${key}`,
      apikey: key,
      'Content-Type': contentType,
      'Cache-Control': cacheControl,
      'x-upsert': 'true',
    },
    body: await readFile(path.join(OUT_DIR, file)),
  })
  if (!res.ok) throw new Error(`Upload of ${file} failed: ${res.status} ${await res.text()}`)
  console.log(`Uploaded ${file}`)
}

async function upload(app, name) {
  const base = (process.env.SUPABASE_URL ?? process.env.VITE_SUPABASE_URL ?? '').replace(/\/+$/, '')
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY
  if (!base || !key) throw new Error('Set SUPABASE_URL and SUPABASE_SERVICE_ROLE_KEY to upload.')
  const only = name ? app.recordingManifestFile(app.listenSlug(name)) : null
  const manifests = (await readdir(OUT_DIR).catch(() => [])).filter(f => f.endsWith('.json') && f !== PAGE_INDEX && (!only || f === only))
  if (!manifests.length) throw new Error(`Nothing to upload in public/listen/${only ? ` for ${name}` : ''} — make a recording first.`)
  for (const file of manifests) {
    const manifest = JSON.parse(await readFile(path.join(OUT_DIR, file), 'utf8'))
    // Audio first: a manifest must never name a file that isn't there yet.
    await uploadObject(base, key, manifest.audio, 'audio/mpeg', 'public, max-age=31536000, immutable')
    await uploadObject(base, key, file, 'application/json', 'public, max-age=60')
  }
  console.log(`Done. Served from ${base}/storage/v1/object/public/listen/`)
}

// ── sync: whole pages in the podcast's voices ───────────────────────────────

/** The `listen` bucket, or public/listen/ with --local. */
function pageStore(local) {
  if (local) {
    return {
      readIndex: async () => JSON.parse(await readFile(path.join(OUT_DIR, PAGE_INDEX), 'utf8').catch(() => 'null')),
      put: async (file, body) => { await mkdir(OUT_DIR, { recursive: true }); await writeFile(path.join(OUT_DIR, file), body) },
      remove: async files => { for (const f of files) await rm(path.join(OUT_DIR, f), { force: true }) },
      usedBytes: async () => 0,
    }
  }
  const base = (process.env.SUPABASE_URL ?? process.env.VITE_SUPABASE_URL ?? '').replace(/\/+$/, '')
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY
  if (!base || !key) throw new Error('Set SUPABASE_URL and SUPABASE_SERVICE_ROLE_KEY, or pass --local.')
  const api = async (method, route, body, headers = {}) => {
    const res = await fetch(`${base}/storage/v1/${route}`, { method, headers: { ...authHeaders(key), ...headers }, body })
    if (!res.ok) throw new Error(`${method} ${route} failed: ${res.status} ${await res.text()}`)
    return res.json()
  }
  const json = { 'Content-Type': 'application/json' }
  const folderBytes = async (bucket, prefix) => {
    let total = 0
    for (let offset = 0; ; offset += 1000) {
      const items = await api('POST', `object/list/${bucket}`, JSON.stringify({ prefix, limit: 1000, offset, sortBy: { column: 'name', order: 'asc' } }), json)
      for (const item of items) {
        total += item.id == null ? await folderBytes(bucket, prefix ? `${prefix}/${item.name}` : item.name) : (item.metadata?.size ?? 0)
      }
      if (items.length < 1000) return total
    }
  }
  return {
    // A failed read must not look like an empty bucket: every page would be recorded over again.
    async readIndex() {
      const items = await api('POST', 'object/list/listen', JSON.stringify({ prefix: '', search: PAGE_INDEX, limit: 1 }), json)
      return items.length ? api('GET', `object/listen/${PAGE_INDEX}?t=${Date.now()}`) : null
    },
    put: (file, body) => api('POST', `object/listen/${file}`, body, {
      'Content-Type': file.endsWith('.mp3') ? 'audio/mpeg' : 'application/json',
      'Cache-Control': file.endsWith('.mp3') ? 'public, max-age=31536000, immutable' : 'public, max-age=60',
      'x-upsert': 'true',
    }),
    remove: files => api('DELETE', 'object/listen', JSON.stringify({ prefixes: files }), json),
    async usedBytes() {
      let total = 0
      for (const bucket of await api('GET', 'bucket')) total += await folderBytes(bucket.id, '')
      return total
    },
  }
}

async function sync(app, flags) {
  const started = Date.now()
  const budgetMs = Number(flags['budget-minutes'] ?? 300) * 60_000
  const limit = Number(flags['limit-mb'] ?? DEFAULT_LIMIT_MB) * 1e6
  if (!(budgetMs > 0) || !(limit > 0)) throw new Error('--budget-minutes and --limit-mb must be numbers above 0.')
  const voiceId = flags.voice ?? 'af_heart'
  const formulaVoice = flags['formula-voice'] ?? FORMULA_VOICE
  const voiceName = formulaVoice === voiceId ? voiceId : `${voiceId}+${formulaVoice}`
  const suffix = app.listenSlug(`${voiceName} ${PAGE_ENCODING}`)
  const store = pageStore(Boolean(flags.local))

  const pages = new Map()
  for (const { name, markdown } of await conceptPages()) {
    const { blocks } = app.buildListenContent(markdown)
    const narration = app.buildNarration(app.toSegments(blocks))
    if (!narration.tokens.length) continue
    const slug = app.listenSlug(name)
    const hash = app.narrationHash(narration.text)
    pages.set(slug, { name, narration, hash, lines: app.narrationLines(blocks, narration), audio: app.recordingAudioFile(slug, hash, suffix) })
  }

  const recorded = (await store.readIndex())?.pages ?? {}
  let used = await store.usedBytes()
  const dry = Boolean(flags['dry-run'])
  const saveIndex = () => store.put(PAGE_INDEX, JSON.stringify({ v: 1, pages: recorded }) + '\n')
  const drop = async slugs => {
    if (!slugs.length) return
    if (!dry) await store.remove(slugs.flatMap(s => [app.recordingManifestFile(s), recorded[s].audio]))
    for (const s of slugs) { used -= recorded[s].bytes; delete recorded[s] }
    if (!dry) await saveIndex()
  }

  // A recording of an edited page is never played (readRecording): make its room free.
  const stale = Object.keys(recorded).filter(s => pages.get(s)?.audio !== recorded[s].audio)
  const outOfDate = stale.length
  await drop(stale)

  const planned = new Set()
  const wanted = new Set()
  const want = (names, ...sets) => {
    for (const n of names) {
      const slug = app.listenSlug(n)
      if (pages.has(slug)) for (const s of sets) s.add(slug)
    }
  }
  if (flags.plans) {
    const { briefs, refreshers } = await planConcepts(app)
    want([...briefs, ...refreshers], wanted, planned)
  }
  if (typeof flags.concepts === 'string') want(flags.concepts.split(',').map(s => s.trim()).filter(Boolean), wanted, planned)
  // A page that was recorded until it was edited, then the rest.
  if (flags.all) for (const slug of [...stale.filter(s => pages.has(s)), ...pages.keys()]) wanted.add(slug)

  // Over the limit already (the podcast grew): give room back first.
  await drop(app.pagesToEvict(recorded, planned, used, limit))
  const todo = [...wanted].filter(s => !recorded[s])
  console.log(`${Object.keys(recorded).length} page(s) current, ${outOfDate} out of date, ${todo.length} to record (${voiceName}); storage ${(used / 1e6).toFixed(0)} of ${(limit / 1e6).toFixed(0)} MB.`)
  if (dry) { for (const s of todo) console.log(`  ${pages.get(s).name}`); return }
  if (!todo.length) return

  const voice = await kokoroVoice()
  const tmp = await mkdtemp(path.join(os.tmpdir(), 'listen-page-'))
  let made = 0
  let failed = 0
  try {
    for (const slug of todo) {
      if (Date.now() - started > budgetMs) { console.log(`Budget reached; ${todo.length - made - failed} left for the next run.`); break }
      const page = pages.get(slug)
      // About 15 characters a second, measured high so a page never overshoots the limit.
      const estimate = (page.narration.text.length / 12) * PAGE_KBPS * 125
      if (used + estimate > limit) {
        if (planned.has(slug)) await drop(app.pagesToEvict(recorded, planned, used + estimate, limit))
        if (used + estimate > limit) { console.log(`Storage limit reached; ${todo.length - made - failed} page(s) not recorded.`); break }
      }
      try {
        const spoken = page.lines.map(l => ({ text: l.text, voice: l.formula ? formulaVoice : voiceId }))
        const said = await voice.speak(spoken, path.join(tmp, 'page.wav'))
        const marks = app.marksFromLineTimings(page.narration, said.timings)
        if (!marks) throw new Error('the word timings do not fit the script')
        const out = path.join(tmp, 'page.mp3')
        await promisify(execFile)('ffmpeg', [
          '-loglevel', 'error', '-y', '-i', said.file, '-ar', '24000', '-ac', '1', '-c:a', 'libmp3lame', '-b:a', PAGE_ENCODING,
          '-write_xing', '0', '-id3v2_version', '0', '-map_metadata', '-1', out,
        ])
        const bytes = (await stat(out)).size
        const manifest = JSON.stringify({
          v: 1,
          hash: page.hash,
          audio: page.audio,
          duration: Math.round((bytes * 8) / PAGE_KBPS) / 1000,
          voice: { id: voiceName, name: voiceName },
          model: voice.model,
          marks: marks.map(([i, t]) => [i, Math.round((t + PAGE_ENCODER_DELAY) * 1000) / 1000]),
        }) + '\n'
        // Audio first: a manifest must never name a file that isn't there.
        await store.put(page.audio, await readFile(out))
        await store.put(app.recordingManifestFile(slug), manifest)
        recorded[slug] = { audio: page.audio, bytes: bytes + Buffer.byteLength(manifest), at: new Date().toISOString() }
        used += recorded[slug].bytes
        await saveIndex()
        made++
        console.log(`  ${page.name} — ${((bytes * 8) / PAGE_KBPS / 1000).toFixed(0)} s`)
      } catch (err) {
        failed++
        console.error(`  ${page.name} failed: ${err.message}`)
      }
    }
  } finally {
    voice.close()
    await rm(tmp, { recursive: true, force: true })
  }
  console.log(`Recorded ${made} page(s)${failed ? `, ${failed} failed` : ''}; ${Object.keys(recorded).length} recorded in all, storage ${(used / 1e6).toFixed(0)} MB.`)
  if (failed && !made) process.exitCode = 1
}

async function main() {
  if (process.argv[2] === 'sync') { await sync(await loadApp(), parseSyncArgs(process.argv.slice(2)).flags); return }
  const { command, name, flags } = parseArgs(process.argv.slice(2))
  if (!command || (!name && command !== 'upload')) {
    console.error('Usage: listen-recording.mjs <script|generate|build> "<Concept Name>" [--flag value …]\n       listen-recording.mjs upload ["<Concept Name>"]\n       listen-recording.mjs sync [--plans] [--concepts "A,B"] [--all] [--limit-mb 950] [--local] [--dry-run]')
    process.exit(2)
  }
  const app = await loadApp()
  if (command === 'upload') { await upload(app, name); return }
  const narration = await narrationFor(app, name)

  if (command === 'script') {
    process.stdout.write(narration.text + '\n')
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
