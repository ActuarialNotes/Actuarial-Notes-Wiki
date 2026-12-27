#!/usr/bin/env node
// The Jobs popups' city photos (docs/jobs.md, "City photos"): a photo of the
// city a popup lists postings in, above its name. Each is the lead image of the
// city's own Wikipedia article, kept only when the file is on Wikimedia Commons
// under a free licence and is a photo (not a map, seal, flag or locator), copied
// into `public/job-photos/` (never hotlinked) and credited with its author and
// licence as Commons states them. The lookup is Community's
// (scripts/community-photos.mjs).
//
// The map's cities change with the postings, so the list below is the places
// actuaries work in most, plus every city the feed named when it was last run.
// A city with no photo here shows none: nothing is fetched at run time.
//
//   node scripts/job-city-photos.mjs                       # fetch, check and write
//   node scripts/job-city-photos.mjs --feed https://quiz.actuarialnotes.com/api/jobs-feed
//                                                          # add the feed's cities too
//   node scripts/job-city-photos.mjs --offline             # rewrite the JSON from the cache only
//
// Writes src/data/jobCityPhotos.json and public/job-photos/*.jpg. Never
// hand-edit the JSON: edit CITIES below and re-run.

import { createHash } from 'node:crypto'
import { execFileSync } from 'node:child_process'
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { dirname, join, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
import { tmpdir } from 'node:os'
import { FREE, UA, lookup, sleep, slug } from './community-photos.mjs'
import { CA_PROVINCES, US_STATES } from '../api/_jobs/locate.js'

const HERE = dirname(fileURLToPath(import.meta.url))
const ROOT = resolve(HERE, '..')
const OUT_DIR = join(ROOT, 'public/job-photos')
const OUT_JSON = join(ROOT, 'src/data/jobCityPhotos.json')
const CACHE = join(tmpdir(), 'job-city-photos-cache.json')

/** Cities as the map labels them (api/_jobs/locate.js). */
const CITIES = [
  // Where actuaries work most: insurers' and consultancies' home cities.
  'Hartford, CT', 'Des Moines, IA', 'West Des Moines, IA', 'Omaha, NE', 'Lincoln, NE', 'Bloomington, IL', 'Chicago, IL',
  'Northbrook, IL', 'Schaumburg, IL', 'Downers Grove, IL', 'Columbus, OH', 'Cincinnati, OH', 'Fairfield, OH', 'Cleveland, OH',
  'Philadelphia, PA', 'Pittsburgh, PA', 'Boston, MA', 'Quincy, MA', 'Springfield, MA', 'New York, NY', 'Jersey City, NJ',
  'Princeton, NJ', 'Newark, NJ', 'Stamford, CT', 'Providence, RI', 'Wilmington, DE', 'Baltimore, MD', 'Washington, DC',
  'McLean, VA', 'Richmond, VA', 'Charlotte, NC', 'Atlanta, GA', 'Alpharetta, GA', 'Jacksonville, FL', 'Tampa, FL',
  'St. Petersburg, FL', 'Miami, FL', 'Birmingham, AL', 'Nashville, TN', 'Louisville, KY', 'Indianapolis, IN',
  'Fort Wayne, IN', 'Detroit, MI', 'East Lansing, MI', 'Milwaukee, WI', 'Madison, WI', 'Minneapolis, MN', 'St. Paul, MN',
  'Kansas City, MO', 'Overland Park, KS', 'St. Louis, MO', 'Tulsa, OK', 'Dallas, TX', 'Houston, TX', 'Austin, TX',
  'San Antonio, TX', 'Denver, CO', 'Phoenix, AZ', 'Salt Lake City, UT', 'Seattle, WA', 'Portland, OR', 'Salem, OR',
  'San Francisco, CA', 'Walnut Creek, CA', 'Los Angeles, CA', 'Costa Mesa, CA', 'San Diego, CA',
  'Toronto, ON', 'Waterloo, ON', 'London, ON', 'Ottawa, ON', 'Montréal, QC', 'Québec, QC', 'Winnipeg, MB', 'Regina, SK',
  'Calgary, AB', 'Edmonton, AB', 'Vancouver, BC', 'Halifax, NS',
  'London, United Kingdom', 'Hamilton, Bermuda', 'Dublin, Ireland', 'Zurich, Switzerland', 'Amsterdam, Netherlands',
  'Madrid, Spain', 'Paris, France', 'Tokyo, Japan', 'Singapore, Singapore', 'Hong Kong, Hong Kong', 'Sydney, Australia',
]

/** A label whose article the rule below gets wrong. */
const ARTICLE = {
  'New York, NY': 'New York City',
  'Washington, DC': 'Washington, D.C.',
  'Québec, QC': 'Quebec City',
  'Montréal, QC': 'Montreal',
  'Hamilton, Bermuda': 'Hamilton, Bermuda',
  'London, United Kingdom': 'London',
  'London, ON': 'London, Ontario',
  'Waterloo, ON': 'Waterloo, Ontario',
  'Singapore, Singapore': 'Singapore',
  'Hong Kong, Hong Kong': 'Hong Kong',
  'Birmingham, AL': 'Birmingham, Alabama',
}

/** "Minneapolis, MN" → "Minneapolis, Minnesota"; "Toronto, ON" → "Toronto"; "Tokyo, Japan" → "Tokyo". */
function articleFor(label) {
  if (ARTICLE[label]) return ARTICLE[label]
  const [city, region] = label.split(', ')
  if (US_STATES[region]) return `${city}, ${US_STATES[region]}`
  if (CA_PROVINCES[region]) return city
  return city
}

/** A lead image that isn't a photo of the place. */
const NOT_A_PHOTO = /(map|locator|location|seal|flag|logo|coat[ _]of[ _]arms|emblem|\.svg$)/i

async function main() {
  const offline = process.argv.includes('--offline')
  const feedAt = process.argv.indexOf('--feed')
  const labels = new Set(CITIES)
  if (feedAt > 0 && !offline) {
    const feed = await (await fetch(process.argv[feedAt + 1], { headers: UA })).json()
    for (const job of feed.jobs ?? []) for (const p of job.places ?? []) labels.add(p.label)
  }
  // Offline, the cities an earlier run took from the feed stay.
  if (offline && existsSync(OUT_JSON)) for (const l of Object.keys(JSON.parse(readFileSync(OUT_JSON, 'utf8')).cities)) labels.add(l)
  const byLabel = Object.fromEntries([...labels].sort().map(l => [l, articleFor(l)]))
  const articles = [...new Set(Object.values(byLabel))]
  const cached = existsSync(CACHE) ? JSON.parse(readFileSync(CACHE, 'utf8')) : null
  const { leads, info } = offline ? cached : await lookup(articles)
  if (!offline) writeFileSync(CACHE, JSON.stringify({ leads, info }, null, 1))
  mkdirSync(OUT_DIR, { recursive: true })

  const photos = {}
  const skipped = []
  for (const article of articles) {
    const lead = leads[article]
    const rec = lead?.file ? info[lead.file] : null
    if (!rec) { skipped.push(`${article}: no lead image on Commons`); continue }
    if (NOT_A_PHOTO.test(lead.file)) { skipped.push(`${article}: lead image ${lead.file} is not a photo`); continue }
    if (!rec.license || !FREE.test(rec.license)) { skipped.push(`${article}: licence ${rec.license}`); continue }
    const name = `${slug(article)}.jpg`
    const path = join(OUT_DIR, name)
    if (!existsSync(path)) {
      if (offline) { skipped.push(`${article}: not downloaded`); continue }
      const res = await fetch(rec.thumb, { headers: UA })
      if (!res.ok) { skipped.push(`${article}: download ${res.status}`); continue }
      const raw = join(OUT_DIR, `.src-${name}`)
      writeFileSync(raw, Buffer.from(await res.arrayBuffer()))
      // A banner, 800 by 400, stripped of metadata.
      execFileSync('convert', [raw, '-auto-orient', '-resize', '800x400^', '-gravity', 'center', '-extent', '800x400', '-strip', '-interlace', 'Plane', '-quality', '64', path])
      execFileSync('rm', [raw])
      await sleep(800)
    }
    const [w, h] = execFileSync('identify', ['-format', '%w %h', path]).toString().split(' ').map(Number)
    photos[article] = {
      src: `/job-photos/${name}`,
      width: w,
      height: h,
      artist: rec.artist?.replace(/\s*\(talk\).*$/, '').replace(/^File:[^:]+:\s*/, '').slice(0, 80) || null,
      license: rec.license,
      file: `https://commons.wikimedia.org/wiki/File:${encodeURIComponent(lead.file.replace(/ /g, '_'))}`,
      sha256: createHash('sha256').update(readFileSync(path)).digest('hex'),
    }
  }

  const out = {
    read: new Date().toISOString().slice(0, 10),
    note: 'Generated by scripts/job-city-photos.mjs. Never hand-edit.',
    cities: Object.fromEntries(Object.entries(byLabel).filter(([, a]) => photos[a])),
    photos,
  }
  if (offline && existsSync(OUT_JSON)) out.read = JSON.parse(readFileSync(OUT_JSON, 'utf8')).read
  writeFileSync(OUT_JSON, JSON.stringify(out, null, 2) + '\n')
  console.log(`${Object.keys(photos).length} photos for ${Object.keys(out.cities).length} cities written`)
  for (const s of skipped) console.log(`  skipped ${s}`)
}

main().catch(e => { console.error(e); process.exit(1) })
