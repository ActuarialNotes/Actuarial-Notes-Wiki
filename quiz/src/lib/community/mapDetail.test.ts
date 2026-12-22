import { geoArea, geoContains, geoOrthographic } from 'd3-geo'
import { describe, expect, it } from 'vitest'
import map from '@/data/communityMap.json'
import detail from '@/data/communityMapDetail.json'
import { linesToGeometry, ringsToGeometry } from './map'
import { buildLayer, COARSEST, levelFor, seenOf, type MapFrame } from './mapDetail'

const whole = ringsToGeometry(map.land)
const land = buildLayer(whole)
/** Everything left to d3, a pixel being `degrees` across. */
const thinLayer = (layer: typeof land, view: MapFrame['view'], clip: number, degrees: number) => seenOf(layer, { view, clip, scale: 180 / Math.PI / degrees, x: 0, y: 0 })
const count = (g: ReturnType<typeof seenOf>) => (g.coordinates as unknown[]).flat(g.type === 'MultiPolygon' ? 2 : 1).length
const PLACES = { winnipeg: { lng: -97.1, lat: 49.9 }, toronto: { lng: -79.4, lat: 43.7 }, buenosAires: { lng: -58.4, lat: -34.6 }, midPacific: { lng: -150, lat: 0 }, singapore: { lng: 103.8, lat: 1.35 } }

describe('levelFor', () => {
  it('is finer the closer the map is', () => {
    expect(levelFor(0.32)).toBeGreaterThan(levelFor(0.05))
    expect(levelFor(0.001)).toBe(0)
    expect(levelFor(50)).toBe(COARSEST)
  })
})

describe('thinLayer', () => {
  it('leaves most of the world out, close or far', () => {
    const all = count(whole)
    for (const at of Object.values(PLACES)) {
      expect(count(thinLayer(land, at, 90, 0.32))).toBeLessThan(all * 0.4)
      expect(count(thinLayer(land, at, 12, 0.04))).toBeLessThan(all * 0.2)
    }
  })

  it('keeps every point near a close view', () => {
    const at = { lng: -74, lat: 40.7 }
    const kept = new Set((thinLayer(land, at, 5, 0.001) as typeof whole).coordinates.flat(2))
    const near = whole.coordinates.flat(2).filter(([lng, lat]) => Math.abs(lng - at.lng) < 4 && Math.abs(lat - at.lat) < 4)
    expect(near.length).toBeGreaterThan(20)
    expect(near.every(p => kept.has(p))).toBe(true)
  })

  it('never turns a ring inside out', () => {
    for (const at of Object.values(PLACES)) {
      for (const polygon of (thinLayer(land, at, 12, 0.04) as typeof whole).coordinates) {
        expect(geoArea({ type: 'Polygon', coordinates: polygon })).toBeLessThan(2 * Math.PI)
      }
    }
  })

  it('leaves land and sea where they were', () => {
    for (const at of Object.values(PLACES)) {
      const thin = thinLayer(land, at, 12, 0.04) as typeof whole
      for (const [dx, dy] of [[0, 0], [3, 2], [-4, 3], [5, -4], [-6, -5]]) {
        const p: [number, number] = [at.lng + dx, at.lat + dy]
        expect(geoContains(thin, p), `${p}`).toBe(geoContains(whole, p))
      }
    }
  })

  it('keeps a border that crosses the view between two far points, and drops one a world away', () => {
    const borders = buildLayer(linesToGeometry([[-12300, 4900, 2800, 0], [1000, 4500, 100, 0]]))
    const g = thinLayer(borders, { lng: -109, lat: 49 }, 5, 0.01)
    expect(g.coordinates).toEqual([[[-123, 49], [-95, 49]]])
  })

  it('thins the rivers and the provinces too', () => {
    for (const lines of [detail.regions, detail.rivers]) {
      const g = linesToGeometry(lines)
      expect(count(thinLayer(buildLayer(g), PLACES.toronto, 12, 0.04))).toBeLessThan(count(g) * 0.35)
    }
  })

  it('draws a near coast itself, each point where d3 would put it', () => {
    const view = PLACES.toronto
    const lakes = buildLayer(ringsToGeometry(map.lakes))
    const drawn: [number, number][] = []
    let closed = 0
    const ctx = { moveTo: (x: number, y: number) => drawn.push([x, y]), lineTo: (x: number, y: number) => drawn.push([x, y]), closePath: () => closed++ }
    const frame = { view, clip: 20, scale: 900, x: 195, y: 160 }
    const rest = seenOf(lakes, frame, ctx as never)
    const all = (seenOf(lakes, frame) as typeof whole).coordinates.flat(2)
    expect(rest.coordinates).toEqual([])
    expect(closed).toBeGreaterThan(5)
    expect(drawn).toHaveLength(all.length)
    const projection = geoOrthographic().rotate([-view.lng, -view.lat]).scale(900).translate([195, 160])
    all.forEach((p, i) => {
      const [x, y] = projection(p)!
      expect(Math.hypot(drawn[i][0] - x, drawn[i][1] - y)).toBeLessThan(0.01)
    })
  })

  it('leaves what crosses the edge of the globe, and a long border, to d3', () => {
    const ctx = { moveTo: () => {}, lineTo: () => {}, closePath: () => {} } as never
    const frame = { view: { lng: -109, lat: 49 }, clip: 90, scale: 300, x: 0, y: 0 }
    expect(count(seenOf(land, frame, ctx))).toBeGreaterThan(0)
    expect(seenOf(buildLayer(linesToGeometry([[-12300, 4900, 2800, 0]])), frame, ctx).coordinates).toHaveLength(1)
  })
})
