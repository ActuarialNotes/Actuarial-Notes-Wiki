#!/usr/bin/env node
// The Community popups' photos (docs/community.md, "Photos"): a real photo of
// where an event is held, or of the city when the organiser names no venue we
// can picture, and of a local group's city. Every photo is the lead image of
// the place's own Wikipedia article, kept only when the file is on Wikimedia
// Commons under a free licence (CC BY, CC BY-SA, CC0 or public domain), copied
// into `public/community-photos/` (never hotlinked) and credited with its
// author, licence and file page as Commons states them. A photo shows the
// place, never the event: nothing here is a picture of a meeting.
//
//   node scripts/community-photos.mjs              # fetch, check and write
//   node scripts/community-photos.mjs --offline    # rewrite the JSON from the cache only
//
// Writes src/data/communityPhotos.json and public/community-photos/*.jpg.
// Never hand-edit the JSON: edit VENUES or CITIES below and re-run.
// A venue with no article of its own (most hotels) is left out of VENUES and
// the event takes its city's photo. Re-encoded to 960 px wide with ImageMagick.

import { createHash } from 'node:crypto'
import { execFileSync } from 'node:child_process'
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { dirname, join, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
import { tmpdir } from 'node:os'

const HERE = dirname(fileURLToPath(import.meta.url))
const ROOT = resolve(HERE, '..')
const OUT_DIR = join(ROOT, 'public/community-photos')
const OUT_JSON = join(ROOT, 'src/data/communityPhotos.json')
const CACHE = join(tmpdir(), 'community-photos-cache.json')
export const UA = { 'User-Agent': 'ActuarialNotesCommunityPhotos/1.0 (https://actuarialnotes.com; static photo credits)' }

/** An event's venue, as the catalogue spells it → the venue's Wikipedia article. */
const VENUES = {
  'David L. Lawrence Convention Center': 'David L. Lawrence Convention Center',
  'Hilton Hawaiian Village Waikiki Beach Resort': 'Hilton Hawaiian Village',
  'Connecticut Convention Center': 'Connecticut Convention Center',
  'Winnipeg Art Gallery': 'Winnipeg Art Gallery',
  'Le Centre Sheraton Montreal Hotel': 'Le Centre Sheraton Hotel',
  'Signia by Hilton Indianapolis': 'Signia Hilton Indianapolis',
  'The Battle House Renaissance': 'Battle House Hotel',
  'Omni Shoreham': 'Omni Shoreham Hotel',
  'ICC Sydney': 'International Convention Centre Sydney',
  'Westin Bonaventure Hotel & Suites': 'Westin Bonaventure Hotel',
  'Staple Inn': 'Staple Inn',
}

/** A city, as `city|country` in the catalogue → its Wikipedia article. */
const CITIES = {
  'Pittsburgh|US': 'Pittsburgh',
  'Honolulu|US': 'Honolulu',
  'Chattanooga|US': 'Chattanooga, Tennessee',
  'Hartford|US': 'Hartford, Connecticut',
  'Columbus|US': 'Columbus, Ohio',
  'Winnipeg|CA': 'Winnipeg',
  'Montréal|CA': 'Montreal',
  'Beijing|CN': 'Beijing',
  'Las Vegas|US': 'Las Vegas',
  'Indianapolis|US': 'Indianapolis',
  'Chicago|US': 'Chicago',
  'Washington|US': 'Washington, D.C.',
  'Charlottetown|CA': 'Charlottetown',
  'Punta Gorda|US': 'Punta Gorda, Florida',
  'Phoenix|US': 'Phoenix, Arizona',
  'Orlando|US': 'Orlando, Florida',
  'Toronto|CA': 'Toronto',
  'Mobile|US': 'Mobile, Alabama',
  'London|GB': 'London',
  'Sydney|AU': 'Sydney',
  'Luxembourg|LU': 'Luxembourg City',
  'Dublin|IE': 'Dublin',
  'Los Angeles|US': 'Los Angeles',
  'Nairobi|KE': 'Nairobi',
  'Alpharetta|US': 'Alpharetta, Georgia',
  'Baltimore|US': 'Baltimore',
  'Birmingham|GB': 'Birmingham',
  'Bristol|GB': 'Bristol',
  'Des Moines|US': 'Des Moines, Iowa',
  'Edinburgh|GB': 'Edinburgh',
  'Galveston|US': 'Galveston, Texas',
  'Hamilton|BM': 'Hamilton, Bermuda',
  'Manchester|GB': 'Manchester',
  'New York|US': 'New York City',
  'Québec|CA': 'Quebec City',
  'St. Louis|US': 'St. Louis',
  'Vancouver|CA': 'Vancouver',
  'Waterloo|CA': 'Waterloo, Ontario',
  'Boston|US': 'Boston',
  'Ottawa|CA': 'Ottawa',
  'Iowa City|US': 'Iowa City, Iowa',
  'Storrs|US': 'Storrs, Connecticut',
  'Guelph|CA': 'Guelph',
  'Brussels|BE': 'Brussels',
  'Rome|IT': 'Rome',
}

/** A credit Commons writes as a paragraph, cut to the photographer's name as the file page gives it. */
const ARTIST = {
  'Chicago': 'John Picken, derivative work by Georgfotoart',
  'Washington, D.C.': 'Ralf Roletschek',
}

/** Licences a photo may carry, as Commons' LicenseShortName spells them. */
export const FREE = /^(CC BY(-SA)? \d(\.\d)?( [a-z]{2,})?|CC0|Public domain|PD.*)$/i

export const sleep = ms => new Promise(r => setTimeout(r, ms))

async function api(host, params) {
  const url = `https://${host}/w/api.php?` + new URLSearchParams({ format: 'json', formatversion: '2', ...params })
  for (let attempt = 0; ; attempt++) {
    const res = await fetch(url, { headers: UA })
    const text = await res.text()
    if (res.ok && text.startsWith('{')) return JSON.parse(text)
    if (attempt >= 4) throw new Error(`${host}: ${res.status} ${text.slice(0, 120)}`)
    await sleep(5000 * (attempt + 1))
  }
}

const plain = html => (html ?? '').replace(/<[^>]*>/g, '').replace(/&amp;/g, '&').replace(/&quot;/g, '"').replace(/&#0?39;/g, "'").replace(/\s+/g, ' ').trim()

export const slug = s => s.normalize('NFKD').replace(/[̀-ͯ]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')

export async function lookup(articles) {
  // Article → its lead image's file name.
  const leads = {}
  for (let i = 0; i < articles.length; i += 40) {
    const batch = articles.slice(i, i + 40)
    const j = await api('en.wikipedia.org', { action: 'query', redirects: '1', prop: 'pageimages', piprop: 'name', titles: batch.join('|') })
    const back = {}
    for (const r of [...(j.query.normalized ?? []), ...(j.query.redirects ?? [])]) back[r.to] = back[r.from] ?? r.from
    for (const p of j.query.pages) leads[back[p.title] ?? p.title] = { article: p.title, file: p.pageimage ?? null }
    await sleep(1500)
  }
  // File → its Commons record.
  const files = [...new Set(Object.values(leads).map(l => l.file).filter(Boolean))]
  const info = {}
  for (let i = 0; i < files.length; i += 40) {
    const batch = files.slice(i, i + 40)
    const j = await api('commons.wikimedia.org', {
      action: 'query', prop: 'imageinfo', iiprop: 'url|size|extmetadata|sha1', iiurlwidth: '960',
      titles: batch.map(f => `File:${f}`).join('|'),
    })
    const back = {}
    for (const r of j.query.normalized ?? []) back[r.to] = r.from
    for (const p of j.query.pages) {
      const name = (back[p.title] ?? p.title).replace(/^File:/, '')
      const ii = p.imageinfo?.[0]
      if (!ii) { info[name] = null; continue }
      const m = ii.extmetadata ?? {}
      info[name] = {
        thumb: ii.thumburl, page: ii.descriptionurl, sha1: ii.sha1,
        artist: plain(m.Artist?.value) || null,
        license: plain(m.LicenseShortName?.value) || null,
        licenseUrl: m.LicenseUrl?.value ?? null,
        description: plain(m.ImageDescription?.value).slice(0, 200) || null,
      }
    }
    await sleep(1500)
  }
  return { leads, info }
}

async function main() {
  const offline = process.argv.includes('--offline')
  const articles = [...new Set([...Object.values(VENUES), ...Object.values(CITIES)])]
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
    if (!rec.license || !FREE.test(rec.license)) { skipped.push(`${article}: licence ${rec.license}`); continue }
    const name = `${slug(article)}.jpg`
    const path = join(OUT_DIR, name)
    if (!existsSync(path)) {
      if (offline) { skipped.push(`${article}: not downloaded`); continue }
      const res = await fetch(rec.thumb, { headers: UA })
      if (!res.ok) { skipped.push(`${article}: download ${res.status}`); continue }
      const raw = join(OUT_DIR, `.src-${name}`)
      writeFileSync(raw, Buffer.from(await res.arrayBuffer()))
      // 960 px wide at most, 4:3 at most tall, stripped of metadata.
      execFileSync('convert', [raw, '-auto-orient', '-resize', '960x720>', '-strip', '-interlace', 'Plane', '-quality', '72', path])
      execFileSync('rm', [raw])
      await sleep(800)
    }
    const [w, h] = execFileSync('identify', ['-format', '%w %h', path]).toString().split(' ').map(Number)
    photos[article] = {
      src: `/community-photos/${name}`,
      width: w,
      height: h,
      alt: lead.article,
      artist: ARTIST[article] ?? rec.artist?.replace(/\s*\(talk\).*$/, '') ?? null,
      license: rec.license,
      licenseUrl: rec.licenseUrl,
      file: `https://commons.wikimedia.org/wiki/File:${encodeURIComponent(lead.file.replace(/ /g, '_'))}`,
      article: `https://en.wikipedia.org/wiki/${encodeURIComponent(lead.article.replace(/ /g, '_'))}`,
      sha256: createHash('sha256').update(readFileSync(path)).digest('hex'),
    }
  }

  const keep = obj => Object.fromEntries(Object.entries(obj).filter(([, a]) => photos[a]))
  const out = {
    read: new Date().toISOString().slice(0, 10),
    note: 'Generated by scripts/community-photos.mjs. Never hand-edit.',
    venues: keep(VENUES),
    cities: keep(CITIES),
    photos,
  }
  if (offline && existsSync(OUT_JSON)) out.read = JSON.parse(readFileSync(OUT_JSON, 'utf8')).read
  writeFileSync(OUT_JSON, JSON.stringify(out, null, 2) + '\n')
  console.log(`${Object.keys(photos).length} photos written`)
  for (const s of skipped) console.log(`  skipped ${s}`)
}

// Run, not imported (scripts/job-city-photos.mjs reuses the lookup).
if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) main().catch(e => { console.error(e); process.exit(1) })
