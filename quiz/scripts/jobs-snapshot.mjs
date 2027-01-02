// The day's Jobs list: reads every source in api/_jobs/sources.js, with the
// time a serverless function doesn't have, and writes the answer
// /api/jobs-feed hands on (docs/jobs.md, "The daily list").
//
//   node scripts/jobs-snapshot.mjs --out jobs-feed.json [--previous old.json] [--seed urls.txt] [--minutes 12]
//
// --previous is yesterday's list: its Workday addresses are asked again, since
// Workday's sitemaps name only the newest postings, and its postings stand in
// for a source that is down or, on Workday, waiting its turn (`workdayTurn`,
// `keptPostings`). --seed is more Workday posting
// addresses to ask, one a line. A read that lost half of yesterday's postings
// writes nothing and fails, so a bad day leaves the last good list up. When most
// sources of one kind couldn't be read the list is written and the workflow is
// told (`alert`), which fails the run once the list is published.

import { appendFileSync, existsSync, readFileSync, writeFileSync } from 'node:fs'
import { assemble, sourcesOf } from '../api/jobs-feed.js'
import { brokenKinds, isSnapshot, keptPostings, workdayTurn } from '../api/_jobs/snapshot.js'
import { READ_SOURCES, readSource } from '../api/_jobs/sources.js'

const arg = name => { const i = process.argv.indexOf(`--${name}`); return i > 0 ? process.argv[i + 1] : null }
const out = arg('out') ?? 'jobs-feed.json'
const deadline = Date.now() + Number(arg('minutes') ?? 12) * 60000

let previous = null
if (arg('previous') && existsSync(arg('previous'))) {
  try { previous = JSON.parse(readFileSync(arg('previous'), 'utf8')) } catch { /* no usable list: as on the first day */ }
  if (!isSnapshot(previous)) previous = null
}
const seeds = arg('seed') ? readFileSync(arg('seed'), 'utf8').split(/\s+/).filter(u => u.startsWith('https://')) : []

async function readOne(source) {
  const known = (previous?.jobs ?? []).filter(j => j.source === source.id).map(j => j.url)
  if (source.kind === 'workday') known.push(...seeds.filter(u => new URL(u).hostname === `${source.tenant}.myworkdayjobs.com`))
  return { ...(await readSource(source, { deadline, env: process.env, known })), source }
}

// Workday's turn is read a few employers at a time, so a run short of time has whole employers rather
// than a piece of each. One not reached, like one whose turn it isn't, rests and keeps its place.
const turn = workdayTurn(READ_SOURCES, previous)
const workday = new Map()
async function readTurn() {
  while (turn.length && Date.now() < deadline - 5000) {
    const source = turn.shift()
    workday.set(source.id, await readOne(source))
  }
}
const [others] = await Promise.all([
  Promise.all(READ_SOURCES.filter(s => s.kind !== 'workday').map(readOne)),
  ...Array.from({ length: 3 }, readTurn),
])
const otherById = new Map(others.map(r => [r.source.id, r]))
const read = READ_SOURCES.map(source => otherById.get(source.id) ?? workday.get(source.id) ?? { jobs: [], ok: true, resting: true, source })
const results = read.filter(r => !r.skipped)
const fresh = assemble(results)
const kept = keptPostings(previous, results, fresh)
const jobs = [...fresh, ...kept].sort((a, b) => (b.posted ?? '').localeCompare(a.posted ?? ''))

const asOf = new Date().toISOString()
const before = new Map((previous?.sources ?? []).map(s => [s.id, { ...s, readAt: s.readAt ?? previous.asOf }]))
const resting = new Set(results.filter(r => r.resting).map(r => r.source.id))
const sources = sourcesOf(results, jobs).map(s => {
  const last = before.get(s.id)
  if (resting.has(s.id)) return { ...s, ok: last?.ok ?? false, readAt: last?.readAt ?? null, triedAt: last?.triedAt ?? last?.readAt ?? null }
  return { ...s, readAt: s.ok ? asOf : last?.readAt ?? null, triedAt: asOf }
})

const why = new Map(results.map(r => [r.source.id, r.error]))
const asked = sources.filter(s => !resting.has(s.id))
const down = asked.filter(s => !s.ok), short = asked.filter(s => s.ok && s.partial)
console.log(`${jobs.length} postings from ${sources.filter(s => s.count).length} of ${sources.length} sources (${kept.length} kept from the last list); ${jobs.filter(j => j.places.length).length} on the map`)
for (const s of [...sources].sort((a, b) => b.count - a.count)) if (s.count) console.log(`  ${String(s.count).padStart(4)}  ${s.name}`)
console.log(`Asked ${asked.length} sources, ${asked.length - down.length} read; ${resting.size} employers on Workday wait their turn`)
if (down.length) console.log(`::warning::Could not be read: ${down.map(s => `${s.name} (${why.get(s.id)})`).join(', ')}`)
if (short.length) console.log(`::warning::Not read whole: ${short.map(s => s.name).join(', ')}`)
if (read.some(r => r.skipped)) console.log('Adzuna was skipped: no ADZUNA_APP_ID and ADZUNA_APP_KEY')

if (jobs.length === 0 || (previous && jobs.length < previous.jobs.length / 2)) {
  console.log(`::error::Only ${jobs.length} postings, against ${previous?.jobs.length ?? 0} last time: the list is left as it was`)
  process.exit(1)
}
writeFileSync(out, JSON.stringify({ jobs, sources, asOf }))
const alert = brokenKinds(results).map(k => `${k.down} of ${k.asked} ${k.kind} sources could not be read`).join('; ')
if (alert) console.log(`::warning::${alert}`)
if (alert && process.env.GITHUB_OUTPUT) appendFileSync(process.env.GITHUB_OUTPUT, `alert=${alert}\n`)
