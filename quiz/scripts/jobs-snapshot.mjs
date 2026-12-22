// The day's Jobs list: reads every source in api/_jobs/sources.js, with the
// time a serverless function doesn't have, and writes the answer
// /api/jobs-feed hands on (docs/jobs.md, "The daily list").
//
//   node scripts/jobs-snapshot.mjs --out jobs-feed.json [--previous old.json] [--seed urls.txt] [--minutes 12]
//
// --previous is yesterday's list: its Workday addresses are asked again, since
// Workday's sitemaps name only the newest postings, and its postings stand in
// for a source that is down (`keptPostings`). --seed is more Workday posting
// addresses to ask, one a line. A read that lost half of yesterday's postings
// writes nothing and fails, so a bad day leaves the last good list up.

import { existsSync, readFileSync, writeFileSync } from 'node:fs'
import { assemble, sourcesOf } from '../api/jobs-feed.js'
import { isSnapshot, keptPostings } from '../api/_jobs/snapshot.js'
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

const read = await Promise.all(READ_SOURCES.map(async source => {
  const known = (previous?.jobs ?? []).filter(j => j.source === source.id).map(j => j.url)
  if (source.kind === 'workday') known.push(...seeds.filter(u => new URL(u).hostname === `${source.tenant}.myworkdayjobs.com`))
  return { ...(await readSource(source, { deadline, env: process.env, known })), source }
}))
const results = read.filter(r => !r.skipped)
const fresh = assemble(results)
const kept = keptPostings(previous, results, fresh)
const jobs = [...fresh, ...kept].sort((a, b) => (b.posted ?? '').localeCompare(a.posted ?? ''))

const asOf = new Date().toISOString()
const before = new Map((previous?.sources ?? []).map(s => [s.id, s.readAt ?? previous.asOf]))
const sources = sourcesOf(results, jobs).map(s => ({ ...s, readAt: s.ok ? asOf : before.get(s.id) ?? null }))

const why = new Map(results.map(r => [r.source.id, r.error]))
const down = sources.filter(s => !s.ok), short = sources.filter(s => s.ok && s.partial)
console.log(`${jobs.length} postings from ${sources.filter(s => s.count).length} of ${sources.length} sources (${kept.length} kept from the last list); ${jobs.filter(j => j.places.length).length} on the map`)
for (const s of [...sources].sort((a, b) => b.count - a.count)) if (s.count) console.log(`  ${String(s.count).padStart(4)}  ${s.name}`)
if (down.length) console.log(`::warning::Could not be read: ${down.map(s => `${s.name} (${why.get(s.id)})`).join(', ')}`)
if (short.length) console.log(`::warning::Not read whole: ${short.map(s => s.name).join(', ')}`)
if (read.some(r => r.skipped)) console.log('Adzuna was skipped: no ADZUNA_APP_ID and ADZUNA_APP_KEY')

if (jobs.length === 0 || (previous && jobs.length < previous.jobs.length / 2)) {
  console.log(`::error::Only ${jobs.length} postings, against ${previous?.jobs.length ?? 0} last time: the list is left as it was`)
  process.exit(1)
}
writeFileSync(out, JSON.stringify({ jobs, sources, asOf }))
