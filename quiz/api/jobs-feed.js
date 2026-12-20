// Vercel serverless function — the Jobs map's postings (lib/jobs.ts,
// pages/Jobs.tsx): actuarial jobs from the sources in api/_jobs/sources.js,
// each placed in its city by api/_jobs/locate.js.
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
import { locate } from './_jobs/locate.js'

const require = createRequire(import.meta.url)
const { places: GAZETTEER } = require('./_jobs/gazetteer.json')

// Six hours at the edge, a day stale while the next is read. A read that ran out
// of time (DW Simpson's pages are fetched one by one) or lost a source is kept
// only a few minutes, so a short list isn't served for six hours; a failure
// only briefly.
const CACHE_FOUND = 'public, max-age=0, s-maxage=21600, stale-while-revalidate=86400'
const CACHE_INCOMPLETE = 'public, max-age=0, s-maxage=300'
const CACHE_FAILED = 'public, max-age=0, s-maxage=120'

/** How long the edge keeps this answer: long only when every source was read whole. */
export function cacheControl(results) {
  if (!results.some(r => r.ok)) return CACHE_FAILED
  if (results.some(r => !r.ok || r.partial)) return CACHE_INCOMPLETE
  return CACHE_FOUND
}
const BUDGET_MS = 8500

/**
 * The postings of every source, placed, one per job. One job listed twice is
 * the same id, the same employer and requisition, or (where a source names no
 * requisition) the same title, employer and place.
 */
export function assemble(results, gazetteer = GAZETTEER) {
  const seen = new Set()
  const jobs = []
  for (const r of results) for (const job of r.jobs) {
    const employer = (job.employer ?? '').toLowerCase()
    const keys = [job.id, `${job.title.toLowerCase()}|${employer}|${(job.location ?? '').toLowerCase()}`]
    if (job.reqId && employer) keys.push(`req|${employer}|${job.reqId.toLowerCase()}`)
    if (keys.some(k => seen.has(k))) continue
    for (const k of keys) seen.add(k)
    const places = []
    for (const parts of job.parts) {
      const at = locate(parts, gazetteer)
      if (at && !places.some(p => p.label === at.label)) places.push(at)
    }
    const { parts: _parts, reqId: _reqId, ...rest } = job
    jobs.push({ ...rest, remote: rest.remote === true, tags: rest.tags ?? { level: 'experienced' }, places })
  }
  return jobs.sort((a, b) => (b.posted ?? '').localeCompare(a.posted ?? ''))
}

export default async function handler(req, res) {
  if (req.method !== 'GET' && req.method !== 'HEAD') {
    res.setHeader('Allow', 'GET, HEAD')
    return res.status(405).json({ error: 'Method not allowed' })
  }
  const deadline = Date.now() + BUDGET_MS
  const results = await Promise.all(READ_SOURCES.map(s => readSource(s, { deadline }).then(r => ({ ...r, source: s }))))
  const jobs = assemble(results)
  const sources = results.map(r => ({ id: r.source.id, name: r.source.name, ok: r.ok, ...(r.partial ? { partial: true } : {}), count: jobs.filter(j => j.source === r.source.id).length }))
  res.setHeader('Cache-Control', cacheControl(results))
  return res.status(200).json({ jobs, sources, asOf: new Date().toISOString() })
}
