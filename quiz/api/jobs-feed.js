// Vercel serverless function — the Jobs map's postings (lib/jobs.ts,
// pages/Jobs.tsx): actuarial jobs from the sources in api/_jobs/sources.js,
// each placed in its city by api/_jobs/locate.js.
//
// The list is made once a day by .github/workflows/jobs-snapshot.yml
// (scripts/jobs-snapshot.mjs), which has the time to read every source, and
// this function hands it on (api/_jobs/snapshot.js). With no list from the last
// three days it reads the sources itself, as many as fit in a minute.
//
//   GET /api/jobs-feed
//   → { jobs: [{ id, title, employer, source, url, posted, location,
//                places: [{ lat, lng, label, country }],
//                tags: { level, area?, exams?, designations?, examCount?, french? } }],
//       sources: [{ id, name, ok, partial?, count }], asOf }
//
// A posting with no city the gazetteer knows (Remote, Nationwide, a state
// alone) keeps `places: []`: the app lists it under Remote and elsewhere,
// never on the map. Why a function: none of the sources sends CORS headers,
// the gazetteer is a megabyte the browser shouldn't fetch, and a CDN entry
// means the sources are read a few times a day rather than once a reader.

import { createRequire } from 'node:module'
import { READ_SOURCES, readSource } from './_jobs/sources.js'
import { freshSnapshot } from './_jobs/snapshot.js'
import { findCity, locate } from './_jobs/locate.js'

const require = createRequire(import.meta.url)
const { places: GAZETTEER } = require('./_jobs/gazetteer.json')

// Six hours at the edge, a day stale while the next is read. A read that ran out
// of time (most sources are fetched a page at a time) or lost a source is kept
// a quarter of an hour, so a short list isn't served for six hours, and is
// still served stale while the next is read: with this many sources one is
// often down, and no reader should wait a read out. A failure only briefly.
const CACHE_FOUND = 'public, max-age=0, s-maxage=21600, stale-while-revalidate=86400'
const CACHE_INCOMPLETE = 'public, max-age=0, s-maxage=900, stale-while-revalidate=86400'
// The daily job's list is only fetched, not read again: an hour, so a new one is out within the hour.
const CACHE_SNAPSHOT = 'public, max-age=0, s-maxage=3600, stale-while-revalidate=86400'
const CACHE_FAILED = 'public, max-age=0, s-maxage=120'

/** How long the edge keeps this answer: long only when every source was read whole. */
export function cacheControl(results) {
  if (!results.some(r => r.ok)) return CACHE_FAILED
  if (results.some(r => !r.ok || r.partial)) return CACHE_INCOMPLETE
  return CACHE_FOUND
}
// The sources are many, and most are read a page at a time: the function is given a minute
// (vercel.json, `maxDuration`) and stops reading well inside it. Readers never wait on it:
// the edge answers from its copy and reads again behind it.
const BUDGET_MS = 45000

/**
 * The postings of every source, placed, one per job. One job listed twice is
 * the same id, the same employer and requisition, or (where a source names no
 * requisition) the same title, employer and place.
 */
export function assemble(results, gazetteer = GAZETTEER) {
  const seen = new Set()
  const jobs = []
  for (const r of results) for (const job of r.jobs) {
    const places = []
    for (const parts of job.parts) {
      const at = locate(parts, gazetteer)
      if (at && !places.some(p => p.label === at.label)) places.push(at)
    }
    // An office named the employer's way (Workday) is read for its city.
    for (const office of job.find ?? []) {
      const at = findCity(office, gazetteer)
      if (at && !places.some(p => p.label === at.label)) places.push(at)
    }
    const employer = (job.employer ?? '').toLowerCase()
    const keys = [job.id, `${job.title.toLowerCase()}|${employer}|${(job.location ?? '').toLowerCase()}`]
    // A search engine's copy of an employer's own posting: the same title and employer in the same city.
    const city = job.parts[0] ? `${job.parts[0].country}|${job.parts[0].region ?? ''}|${job.parts[0].city.toLowerCase()}` : null
    const same = `at|${job.title.toLowerCase()}|${employer.replace(/[^a-z0-9]/g, '')}`
    if (employer && city) keys.push(`${same}|${city}`)
    if (employer && places.length) keys.push(`${same}|${places[0].label.toLowerCase()}`)
    if (job.reqId && employer) keys.push(`req|${employer}|${job.reqId.toLowerCase()}`)
    if (keys.some(k => seen.has(k))) continue
    for (const k of keys) seen.add(k)
    // A source that states the posting's own coordinates (Adzuna) places it where the gazetteer has no such city.
    if (places.length === 0 && job.at) places.push(job.at)
    const { parts: _parts, reqId: _reqId, at: _at, find, ...rest } = job
    // Shown where the city is known, the city rather than the office's own name ("Center Bldg OR").
    if (find && places.length) rest.location = places.map(p => p.label).join(' · ')
    jobs.push({ ...rest, remote: rest.remote === true, tags: rest.tags ?? { level: 'experienced' }, places })
  }
  return jobs.sort((a, b) => (b.posted ?? '').localeCompare(a.posted ?? ''))
}

/** Each source read, whether it could be, and how many of the postings are its own. */
export function sourcesOf(results, jobs) {
  return results.map(r => ({ id: r.source.id, name: r.source.name, ok: r.ok, ...(r.partial ? { partial: true } : {}), count: jobs.filter(j => j.source === r.source.id).length }))
}

export default async function handler(req, res) {
  if (req.method !== 'GET' && req.method !== 'HEAD') {
    res.setHeader('Allow', 'GET, HEAD')
    return res.status(405).json({ error: 'Method not allowed' })
  }
  // The daily job's list, when it is a recent one; else the sources are read here, less those only it has time for.
  const snapshot = await freshSnapshot()
  if (snapshot) {
    res.setHeader('Cache-Control', CACHE_SNAPSHOT)
    return res.status(200).json(snapshot)
  }
  const deadline = Date.now() + BUDGET_MS
  const read = await Promise.all(READ_SOURCES.filter(s => !s.daily).map(s => readSource(s, { deadline, env: process.env }).then(r => ({ ...r, source: s }))))
  // A source whose key this deployment doesn't hold was not read: it is no part of the answer.
  const results = read.filter(r => !r.skipped)
  const jobs = assemble(results)
  const sources = sourcesOf(results, jobs)
  res.setHeader('Cache-Control', cacheControl(results))
  return res.status(200).json({ jobs, sources, asOf: new Date().toISOString() })
}
