#!/usr/bin/env node
// The Jobs map's gazetteer (lib/jobs.ts, api/jobs-feed.js): where a posting's
// city is, read off two public files and written with each file's URL,
// sha256 and the day it was read. Never hand-edit the JSON: re-run this.
//
//   node scripts/jobs-gazetteer.mjs            # download and write
//   node scripts/jobs-gazetteer.mjs --cache D  # keep the downloads in D
//
// The United States from the Census Bureau's gazetteer of places (every
// incorporated place and census-designated place, with its state, public
// domain), since an insurer's office is as often in a suburb as in a city, and
// the towns and townships of the Northeast ("Warren, NJ"), which it lists apart;
// everywhere else from Natural Earth's populated places (public domain),
// which name each place's province or state; then GeoNames' cities of 5,000
// or more (CC BY 4.0) for the suburbs and the other-language names those two leave out.
//
// Written to api/_jobs/gazetteer.json, which only the server function reads:
// a place is "<country>|<region>|<name>" → [lat, lng] in hundredths of a
// degree, the region a USPS code in the US, a two-letter code in Canada and
// the province's name elsewhere; names folded by `placeKey` (api/_jobs/locate.js).

import { createHash } from 'node:crypto'
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { dirname, join, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
import { execFileSync } from 'node:child_process'
import { tmpdir } from 'node:os'
import { CA_PROVINCES, foldName } from '../api/_jobs/locate.js'

const HERE = dirname(fileURLToPath(import.meta.url))
const OUT = resolve(HERE, '../api/_jobs/gazetteer.json')
const CENSUS = 'https://www2.census.gov/geo/docs/maps-data/data/gazetteer/2024_Gazetteer/2024_Gaz_place_national.zip'
const TOWNSHIPS = 'https://www2.census.gov/geo/docs/maps-data/data/gazetteer/2024_Gazetteer/2024_Gaz_cousubs_national.zip'
const NATURAL_EARTH = 'https://raw.githubusercontent.com/nvkelso/natural-earth-vector/master/geojson/ne_10m_populated_places_simple.geojson'

const GEONAMES = 'https://download.geonames.org/export/dump/cities5000.zip'

const cacheAt = process.argv.indexOf('--cache')
const CACHE = cacheAt > 0 ? resolve(process.argv[cacheAt + 1]) : null

async function download(url) {
  const name = url.split('/').pop()
  const cached = CACHE ? join(CACHE, name) : null
  if (cached && existsSync(cached)) return readFileSync(cached)
  const res = await fetch(url)
  if (!res.ok) throw new Error(`${url}: ${res.status}`)
  const buf = Buffer.from(await res.arrayBuffer())
  if (cached) { mkdirSync(CACHE, { recursive: true }); writeFileSync(cached, buf) }
  return buf
}

const source = (url, buf) => ({ url, sha256: createHash('sha256').update(buf).digest('hex'), read: new Date().toISOString().slice(0, 10) })
const hundredths = v => Math.round(Number(v) * 100)

// The kind of place the Census writes after its name ("Schaumburg village").
const LSAD = / (city and borough|consolidated government \(balance\)|metropolitan government \(balance\)|metro government \(balance\)|unified government \(balance\)|urban county|city|town|village|borough|municipality|township|cdp|comunidad|zona urbana)$/i

const places = {}
const put = (key, lat, lng) => { if (!(key in places)) places[key] = [lat, lng] }

const dir = join(tmpdir(), 'jobs-gazetteer')
mkdirSync(dir, { recursive: true })
const censusRows = buf => {
  writeFileSync(join(dir, 'places.zip'), buf)
  return execFileSync('unzip', ['-p', join(dir, 'places.zip')], { maxBuffer: 64 * 1024 * 1024 }).toString('utf8')
    .split('\n').map(l => l.split('\t').map(c => c.trim()))
}
const zip = await download(CENSUS)
const rows = censusRows(zip).slice(1).filter(r => r.length > 11)
// An incorporated place before a census-designated place of the same name.
rows.sort((a, b) => (a[5] === 'S') - (b[5] === 'S'))
for (const r of rows) {
  const name = r[3].replace(/-[^-]* (metropolitan|metro|consolidated|unified) government \(balance\)$/i, '').replace(LSAD, '')
  put(`US|${r[0]}|${foldName(name)}`, hundredths(r[10]), hundredths(r[11]))
}
// After the places, so a town never moves a city of its name.
const townZip = await download(TOWNSHIPS)
const [townHead, ...towns] = censusRows(townZip)
const col = name => townHead.indexOf(name)
for (const r of towns) {
  if (!['CT', 'MA', 'ME', 'NH', 'NJ', 'NY', 'PA', 'RI', 'VT'].includes(r[col('USPS')])) continue
  if (!/ (town|township)$/i.test(r[col('NAME')])) continue
  put(`US|${r[col('USPS')]}|${foldName(r[col('NAME')].replace(LSAD, ''))}`, hundredths(r[col('INTPTLAT')]), hundredths(r[col('INTPTLONG')]))
}

const ne = await download(NATURAL_EARTH)
const features = JSON.parse(ne.toString('utf8')).features
  .map(f => f.properties)
  .filter(p => p.iso_a2 && p.iso_a2 !== '-99' && p.iso_a2 !== 'US')
  .sort((a, b) => (b.pop_max ?? 0) - (a.pop_max ?? 0))
const provinceCode = Object.fromEntries(Object.entries(CA_PROVINCES).map(([code, name]) => [foldName(name), code]))
for (const p of features) {
  const region = p.iso_a2 === 'CA' ? (provinceCode[foldName(p.adm1name ?? '')] ?? '') : foldName(p.adm1name ?? '')
  for (const name of new Set([p.name, p.nameascii, p.namealt].filter(Boolean))) {
    const at = [hundredths(p.latitude), hundredths(p.longitude)]
    put(`${p.iso_a2}|${region}|${foldName(name)}`, ...at)
    // With no region: the largest place of that name in the country.
    put(`${p.iso_a2}||${foldName(name)}`, ...at)
  }
}

// GeoNames' cities of 5,000 people or more (CC BY 4.0): the suburbs and townships the two files above
// leave out (Radnor, PA; North Vancouver; Unterföhring), and, for a city of 100,000 or more, its other
// names in Latin script (München, Warszawa, Bangalore). It fills only what is still missing, the
// largest place of a name first. Its region is a USPS code in the US and a number in Canada.
const geoZip = await download(GEONAMES)
writeFileSync(join(dir, 'cities.zip'), geoZip)
const GEONAMES_PROVINCE = { '01': 'AB', '02': 'BC', '03': 'MB', '04': 'NB', '05': 'NL', '07': 'NS', '08': 'ON', '09': 'PE', '10': 'QC', 11: 'SK', 12: 'YT', 13: 'NT', 14: 'NU' }
const cities = execFileSync('unzip', ['-p', join(dir, 'cities.zip')], { maxBuffer: 256 * 1024 * 1024 }).toString('utf8')
  .split('\n').map(l => l.split('\t')).filter(r => r.length > 14)
  .sort((a, b) => Number(b[14]) - Number(a[14]))
for (const r of cities) {
  const country = r[8], at = [hundredths(r[4]), hundredths(r[5])]
  const names = new Set([r[1], r[2]])
  if (Number(r[14]) >= 100000) for (const alt of r[3].split(',')) if (/^[\p{Script=Latin}\s.'’-]{3,}$/u.test(alt)) names.add(alt)
  for (const name of names) {
    const folded = foldName(name)
    if (!folded) continue
    if (country === 'US') put(`US|${r[10]}|${folded}`, ...at)
    else {
      if (country === 'CA' && GEONAMES_PROVINCE[r[10]]) put(`CA|${GEONAMES_PROVINCE[r[10]]}|${folded}`, ...at)
      put(`${country}||${folded}`, ...at)
    }
  }
}

const out = {
  note: 'Generated by scripts/jobs-gazetteer.mjs. Never hand-edit.',
  sources: [{ name: 'U.S. Census Bureau, 2024 Gazetteer Files: Places', ...source(CENSUS, zip) }, { name: 'U.S. Census Bureau, 2024 Gazetteer Files: County Subdivisions', ...source(TOWNSHIPS, townZip) }, { name: 'Natural Earth, 1:10m Populated Places', ...source(NATURAL_EARTH, ne) }, { name: 'GeoNames, cities5000 (CC BY 4.0)', ...source(GEONAMES, geoZip) }],
  places,
}
writeFileSync(OUT, JSON.stringify(out))
console.log(`${Object.keys(places).length} places → ${OUT}`)
