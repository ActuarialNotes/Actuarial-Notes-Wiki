#!/usr/bin/env node
// The Community map's coastlines and lakes (docs/community.md, "The map"):
// Natural Earth's 1:50m land and lakes, read off the project's own GeoJSON
// files, simplified and written to src/data/communityMap.json with each
// file's URL, sha256 and the day it was read. Natural Earth is in the public
// domain. Never hand-edit the JSON: re-run this.
//
//   node scripts/community-map.mjs            # download and write
//   node scripts/community-map.mjs --cache D  # keep the downloads in D
//
// Each ring is simplified (Douglas–Peucker, TOLERANCE degrees a layer), rings smaller
// than MIN_AREA square degrees are dropped, and every coordinate is stored as
// an integer in hundredths of a degree, flat: [lng0, lat0, lng1, lat1, …].
// Rings are wound the way d3-geo reads a spherical polygon (checked with
// geoArea, reversed where the area comes out larger than a hemisphere).

import { createHash } from 'node:crypto'
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { dirname, join, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
import { geoArea } from 'd3-geo'

const HERE = dirname(fileURLToPath(import.meta.url))
const OUT = resolve(HERE, '../src/data/communityMap.json')
const BASE = 'https://raw.githubusercontent.com/nvkelso/natural-earth-vector/master/geojson/'
const FILES = { land: 'ne_50m_land.geojson', lakes: 'ne_50m_lakes.geojson' }
const TOLERANCE = { land: 0.035, lakes: 0.02 }
const MIN_AREA = { land: 0.4, lakes: 0.5 }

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

function rings(geojson, minArea, tol) {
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
      let ring = simplify(outer, tol).map(([x, y]) => [Math.round(x * 100), Math.round(y * 100)])
      ring = ring.filter((p, k) => k === 0 || p[0] !== ring[k - 1][0] || p[1] !== ring[k - 1][1])
      if (ring.length < 4) continue
      const asDeg = ring.map(([x, y]) => [x / 100, y / 100])
      if (geoArea({ type: 'Polygon', coordinates: [asDeg] }) > 2 * Math.PI) ring.reverse()
      out.push(ring.flat())
    }
  }
  return out
}

const sources = {}
const layers = {}
for (const [layer, name] of Object.entries(FILES)) {
  const buf = await read(name)
  sources[layer] = {
    url: BASE + name,
    sha256: createHash('sha256').update(buf).digest('hex'),
    read: new Date().toISOString().slice(0, 10),
  }
  layers[layer] = rings(JSON.parse(buf.toString('utf8')), MIN_AREA[layer], TOLERANCE[layer])
}

const out = {
  publisher: 'Natural Earth',
  licence: 'Public domain (naturalearthdata.com/about/terms-of-use)',
  scale: '1:50m, simplified',
  sources,
  land: layers.land,
  lakes: layers.lakes,
}
writeFileSync(OUT, JSON.stringify(out) + '\n')
const points = r => r.reduce((n, ring) => n + ring.length / 2, 0)
console.log(`land: ${layers.land.length} rings, ${points(layers.land)} points; lakes: ${layers.lakes.length} rings, ${points(layers.lakes)} points`)
console.log(`wrote ${OUT}`)
