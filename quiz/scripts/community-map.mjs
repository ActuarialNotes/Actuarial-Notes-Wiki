#!/usr/bin/env node
// The Community map's geography (docs/community.md, "The map"): Natural
// Earth's land, lakes, borders, rivers and towns, read off the project's own
// GeoJSON files, simplified and written with each file's URL, sha256 and the
// day it was read. Natural Earth is in the public domain. Never hand-edit the
// JSON: re-run this.
//
//   node scripts/community-map.mjs            # download and write
//   node scripts/community-map.mjs --cache D  # keep the downloads in D
//
// Two files, so the globe never waits for what only a city needs:
//   src/data/communityMap.json        the globe: land, lakes, country borders
//   src/data/communityMapDetail.json  a city: state and province lines,
//                                     rivers, and towns of 100,000 or more
//
// Every line or ring is simplified (Douglas–Peucker, `tol` degrees), specks
// are dropped, and its coordinates are integers in hundredths of a degree,
// flat and delta-encoded: [lng0, lat0, dlng1, dlat1, …], each pair after the
// first the step from the one before (lib/community/map.ts, decodeLine). Rings
// are wound the way d3-geo reads a spherical polygon (checked with geoArea,
// reversed where the area comes out larger than a hemisphere).

import { createHash } from 'node:crypto'
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { dirname, join, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
import { gzipSync } from 'node:zlib'
import { geoArea } from 'd3-geo'

const HERE = dirname(fileURLToPath(import.meta.url))
const BASE = 'https://raw.githubusercontent.com/nvkelso/natural-earth-vector/master/geojson/'

/** Each layer: its file, its shape, how far to simplify and what to drop. */
const LAYERS = {
  land: { file: 'ne_50m_land.geojson', kind: 'ring', tol: 0.02, minArea: 0.3, out: 'globe' },
  lakes: { file: 'ne_50m_lakes.geojson', kind: 'ring', tol: 0.015, minArea: 0.3, out: 'globe' },
  borders: { file: 'ne_50m_admin_0_boundary_lines_land.geojson', kind: 'line', tol: 0.03, out: 'globe' },
  // States and provinces where Natural Earth's 1:50m draws them.
  regions: { file: 'ne_50m_admin_1_states_provinces_lines.geojson', kind: 'line', tol: 0.03, out: 'detail' },
  // Rivers, not lake centrelines; scalerank 1–5 (the larger ones).
  rivers: {
    file: 'ne_50m_rivers_lake_centerlines.geojson',
    kind: 'line',
    tol: 0.03,
    out: 'detail',
    keep: p => p.featurecla === 'River' && p.scalerank <= 5,
  },
  // Towns: name, place and how big, for the names around a chosen city.
  towns: { file: 'ne_10m_populated_places_simple.geojson', kind: 'town', minPop: 100000, out: 'detail' },
}
const OUT = {
  globe: resolve(HERE, '../src/data/communityMap.json'),
  detail: resolve(HERE, '../src/data/communityMapDetail.json'),
}

const cacheArg = process.argv.indexOf('--cache')
const cache = cacheArg > 0 ? process.argv[cacheArg + 1] : null

async function read(name) {
  const cached = cache && join(cache, name)
  if (cached && existsSync(cached)) return readFileSync(cached)
  const res = await fetch(BASE + name)
  if (!res.ok) throw new Error(`${name}: HTTP ${res.status}`)
  const buf = Buffer.from(await res.arrayBuffer())
  if (cached) {
    mkdirSync(cache, { recursive: true })
    writeFileSync(cached, buf)
  }
  return buf
}

function perpendicular(p, a, b) {
  const dx = b[0] - a[0]
  const dy = b[1] - a[1]
  const len = Math.hypot(dx, dy)
  if (len === 0) return Math.hypot(p[0] - a[0], p[1] - a[1])
  return Math.abs(dy * p[0] - dx * p[1] + b[0] * a[1] - b[1] * a[0]) / len
}

function simplify(points, tol) {
  if (points.length < 3) return points
  const keep = new Uint8Array(points.length)
  keep[0] = keep[points.length - 1] = 1
  const stack = [[0, points.length - 1]]
  while (stack.length) {
    const [i, j] = stack.pop()
    let max = 0
    let at = -1
    for (let k = i + 1; k < j; k++) {
      const d = perpendicular(points[k], points[i], points[j])
      if (d > max) { max = d; at = k }
    }
    if (max > tol && at > 0) {
      keep[at] = 1
      stack.push([i, at], [at, j])
    }
  }
  return points.filter((_, k) => keep[k])
}

/** Planar area in square degrees: only to drop specks. */
function planarArea(ring) {
  let a = 0
  for (let i = 0, j = ring.length - 1; i < ring.length; j = i++) a += (ring[j][0] + ring[i][0]) * (ring[j][1] - ring[i][1])
  return Math.abs(a / 2)
}

/** Simplified, in hundredths of a degree, repeated points dropped. */
function toInts(points, tol) {
  const ints = simplify(points, tol).map(([x, y]) => [Math.round(x * 100), Math.round(y * 100)])
  return ints.filter((p, k) => k === 0 || p[0] !== ints[k - 1][0] || p[1] !== ints[k - 1][1])
}

function delta(ints) {
  const out = [ints[0][0], ints[0][1]]
  for (let k = 1; k < ints.length; k++) out.push(ints[k][0] - ints[k - 1][0], ints[k][1] - ints[k - 1][1])
  return out
}

function rings(geojson, { minArea, tol }) {
  const out = []
  for (const f of geojson.features) {
    const g = f.geometry
    if (!g) continue
    const polys = g.type === 'Polygon' ? [g.coordinates] : g.type === 'MultiPolygon' ? g.coordinates : []
    for (const poly of polys) {
      // The outer ring only: the map draws lakes from their own file, and a
      // hole in a 1:50m land polygon is a lake or a sea too small to show.
      const outer = poly[0]
      if (planarArea(outer) < minArea) continue
      let ring = toInts(outer, tol)
      if (ring.length < 4) continue
      const asDeg = ring.map(([x, y]) => [x / 100, y / 100])
      if (geoArea({ type: 'Polygon', coordinates: [asDeg] }) > 2 * Math.PI) ring = ring.reverse()
      out.push(delta(ring))
    }
  }
  return out
}

function lines(geojson, { tol, keep }) {
  const out = []
  for (const f of geojson.features) {
    const g = f.geometry
    if (!g || (keep && !keep(f.properties))) continue
    const parts = g.type === 'LineString' ? [g.coordinates] : g.type === 'MultiLineString' ? g.coordinates : []
    for (const part of parts) {
      const line = toInts(part, tol)
      if (line.length >= 2) out.push(delta(line))
    }
  }
  return out
}

/** [name, lng, lat, size]: size 0 for a million or more, 1 for 300,000, else 2. Biggest first. */
function towns(geojson, { minPop }) {
  return geojson.features
    .map(f => f.properties)
    .filter(p => p.pop_max >= minPop)
    .sort((a, b) => b.pop_max - a.pop_max)
    .map(p => [p.name, Math.round(p.longitude * 100), Math.round(p.latitude * 100), p.pop_max >= 1e6 ? 0 : p.pop_max >= 3e5 ? 1 : 2])
}

const files = { globe: { sources: {} }, detail: { sources: {} } }
for (const [layer, spec] of Object.entries(LAYERS)) {
  const buf = await read(spec.file)
  const geojson = JSON.parse(buf.toString('utf8'))
  const file = files[spec.out]
  file.sources[layer] = {
    url: BASE + spec.file,
    sha256: createHash('sha256').update(buf).digest('hex'),
    read: new Date().toISOString().slice(0, 10),
  }
  file[layer] = spec.kind === 'ring' ? rings(geojson, spec) : spec.kind === 'line' ? lines(geojson, spec) : towns(geojson, spec)
  const n = spec.kind === 'town' ? `${file[layer].length} towns` : `${file[layer].length} lines, ${file[layer].reduce((s, r) => s + r.length / 2, 0)} points`
  console.log(`${layer}: ${n}`)
}

for (const [name, file] of Object.entries(files)) {
  const { sources, ...layers } = file
  const json = JSON.stringify({
    publisher: 'Natural Earth',
    licence: 'Public domain (naturalearthdata.com/about/terms-of-use)',
    scale: name === 'globe' ? '1:50m, simplified' : '1:50m (towns 1:10m), simplified',
    sources,
    ...layers,
  }) + '\n'
  writeFileSync(OUT[name], json)
  console.log(`wrote ${OUT[name]}: ${(json.length / 1024).toFixed(0)} KB, ${(gzipSync(json).length / 1024).toFixed(0)} KB gzipped`)
}
