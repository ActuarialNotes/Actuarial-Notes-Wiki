import { describe, expect, it } from 'vitest'
import { COMMUNITY_EVENTS } from '@/data/communityEvents'
import { COMMUNITY_PLACES } from '@/data/communityPlaces'
import mapData from '@/data/communityMap.json'
import detailData from '@/data/communityMapDetail.json'
import { homeCities, type PlaceLocation } from './places'
import {
  angleBetween,
  badgeWidth,
  cardFit,
  CARD_GAP,
  cardSpot,
  countBadges,
  countLine,
  MIN_SPAN,
  panView,
  sameView,
  zoomAt,
  cityView,
  placeView,
  PLACE_SPAN,
  decodeLine,
  decodeRing,
  linesToGeometry,
  townsInView,
  type StoredTown,
  globeView,
  hitTest,
  mapCities,
  mapLabel,
  mapMarks,
  reachDegrees,
  ringsToGeometry,
  viewBetween,
  flightBetween,
  flightMs,
  isLongFlight,
  viewScale,
  wrapLng,
} from './map'

const TORONTO = { lat: 43.65, lng: -79.38 }
const loc = (city: string, lat: number, lng: number, region = 'ON'): PlaceLocation => ({ city, region, country: 'CA', lat, lng })

describe('views', () => {
  it('shows the whole facing hemisphere as the globe, tilted north', () => {
    const v = globeView(200)
    expect(v.span).toBe(90)
    expect(v.lng).toBe(-160)
    expect(v.lat).toBeGreaterThan(0)
  })

  it('fits the reach with a margin, and a smaller reach zooms in further', () => {
    const near = cityView(TORONTO, 50)
    const far = cityView(TORONTO, 1000)
    expect(near.lng).toBe(TORONTO.lng)
    expect(near.span).toBeGreaterThan(reachDegrees(50)!)
    expect(near.span).toBeLessThan(far.span)
    expect(cityView(TORONTO, null).span).toBeGreaterThan(far.span)
  })

  it('puts the span at the radius it is given', () => {
    expect(viewScale(globeView(0), 100)).toBeCloseTo(100)
    expect(viewScale(cityView(TORONTO, 250), 100)).toBeGreaterThan(1000)
  })

  it('moves along the great circle, from one view to the other', () => {
    const a = globeView(0)
    const b = cityView(TORONTO, 250)
    expect(viewBetween(a, b, 0)).toEqual(expect.objectContaining({ span: 90 }))
    const end = viewBetween(a, b, 1)
    expect(end.lng).toBeCloseTo(b.lng)
    expect(end.lat).toBeCloseTo(b.lat)
    expect(end.span).toBeCloseTo(b.span)
    const mid = viewBetween(a, b, 0.5)
    expect(angleBetween(a, mid) + angleBetween(mid, b)).toBeCloseTo(angleBetween(a, b))
    // Zoomed out in the middle of a long trip, never past the whole globe.
    expect(mid.span).toBeGreaterThan(b.span)
    expect(mid.span).toBeLessThanOrEqual(90)
  })

  it('wraps longitude into -180..180', () => {
    expect(wrapLng(190)).toBe(-170)
    expect(wrapLng(-190)).toBe(170)
    expect(wrapLng(540)).toBe(-180)
  })
})

describe('cities and marks', () => {
  it('marks every city the catalogue has, the busiest first', () => {
    const cities = mapCities(COMMUNITY_PLACES, COMMUNITY_EVENTS)
    expect(cities.map(c => c.home.label).sort()).toEqual(homeCities(COMMUNITY_PLACES, COMMUNITY_EVENTS).map(h => h.label).sort())
    for (let i = 1; i < cities.length; i++) expect(cities[i - 1].count).toBeGreaterThanOrEqual(cities[i].count)
  })

  it('folds a list into one mark a city, with its count', () => {
    const marks = mapMarks([loc('Toronto', 43.65, -79.38), null, loc('Waterloo', 43.46, -80.52), loc('Toronto', 43.65, -79.38)])
    expect(marks).toEqual([
      { label: 'Toronto', lat: 43.65, lng: -79.38, count: 2 },
      { label: 'Waterloo', lat: 43.46, lng: -80.52, count: 1 },
    ])
  })

  it('finds the mark a tap lands on, within reach', () => {
    const pts = [{ x: 10, y: 10 }, null, { x: 50, y: 50 }]
    expect(hitTest(pts, 48, 52, 10)).toBe(2)
    expect(hitTest(pts, 30, 30, 10)).toBe(-1)
  })

  it('says what is on the map', () => {
    expect(mapLabel(null, 0, 'events', 250, 12)).toContain('12 cities')
    expect(mapLabel({ label: 'Toronto, ON', ...TORONTO }, 2, 'groups', 250, 12)).toBe('Map of Toronto, ON, with 2 cities with groups within 250 km.')
  })
})

describe('the coastlines', () => {
  it('is Natural Earth, with its sources hashed', () => {
    expect(mapData.publisher).toBe('Natural Earth')
    for (const s of Object.values(mapData.sources)) expect(s.sha256).toMatch(/^[0-9a-f]{64}$/)
    expect(mapData.land.length).toBeGreaterThan(50)
    expect(mapData.lakes.length).toBeGreaterThan(5)
    expect(mapData.borders.length).toBeGreaterThan(50)
  })

  it('keeps what only a city needs in a file of its own', () => {
    expect(detailData.publisher).toBe('Natural Earth')
    for (const s of Object.values(detailData.sources)) expect(s.sha256).toMatch(/^[0-9a-f]{64}$/)
    expect(detailData.regions.length).toBeGreaterThan(50)
    expect(detailData.rivers.length).toBeGreaterThan(50)
    const towns = detailData.towns as unknown as StoredTown[]
    expect(towns.some(t => t[0] === 'Tianjin')).toBe(true)
    const lines = linesToGeometry(detailData.rivers)
    expect(lines.coordinates.flat().every(([x, y]) => Math.abs(x) <= 180 && Math.abs(y) <= 90)).toBe(true)
  })

  it('decodes a ring and closes it', () => {
    expect(decodeRing([0, 0, 100, 0, 0, 100])).toEqual([[0, 0], [1, 0], [1, 1], [0, 0]])
    expect(decodeLine([-7900, 4365, 10, -5])).toEqual([[-79, 43.65], [-78.9, 43.6]])
    const g = ringsToGeometry(mapData.land)
    expect(g.coordinates.every(p => p[0].length >= 4)).toBe(true)
    expect(g.coordinates.flat(2).every(([x, y]) => Math.abs(x) <= 180 && Math.abs(y) <= 90)).toBe(true)
  })
})

describe('the towns around a city', () => {
  const towns: StoredTown[] = [
    ['Toronto', -7942, 4370, 0],
    ['Hamilton', -7985, 4325, 1],
    ['Mississauga', -7965, 4360, 1],
    ['Montreal', -7360, 4550, 0],
  ]
  const view = cityView({ label: 'Toronto, ON', ...TORONTO }, 100)

  it('names the towns in the frame, biggest first, but not the city or a marked one', () => {
    const shown = townsInView(towns, view, [{ label: 'Toronto, ON', ...TORONTO }])
    expect(shown.map(t => t.name)).toEqual(['Hamilton', 'Mississauga'])
  })

  it('leaves out a town standing where a marked city is', () => {
    const shown = townsInView(towns, view, [{ label: 'Toronto, ON', ...TORONTO }, { lng: -79.86, lat: 43.26 }])
    expect(shown.map(t => t.name)).toEqual(['Mississauga'])
  })
})

describe('a place opened from a popup', () => {
  it('faces the place, closer in than a city with a reach', () => {
    const v = placeView({ lat: 45.5, lng: -73.57 })
    expect(v).toEqual({ lat: 45.5, lng: -73.57, span: PLACE_SPAN })
    expect(v.span).toBeLessThan(cityView({ lat: 45.5, lng: -73.57 }, null).span)
  })
})

describe('zoom and pan', () => {
  it('zooms in and out within its limits', () => {
    const v = cityView(TORONTO, 100)
    expect(zoomAt(v, 0.5).span).toBeCloseTo(v.span / 2)
    expect(zoomAt(v, 0.0001).span).toBe(MIN_SPAN)
    expect(zoomAt(globeView(0), 2).span).toBe(90)
  })

  it('keeps the anchor under the cursor as it zooms', () => {
    const v = { lng: -79, lat: 43, span: 4 }
    const anchor = { lng: -78, lat: 43 }
    const before = angleBetween(v, anchor) / Math.sin((v.span * Math.PI) / 180)
    const z = zoomAt(v, 0.5, anchor)
    const after = angleBetween(z, anchor) / Math.sin((z.span * Math.PI) / 180)
    // Its distance from the centre on screen (angle × scale) hardly changes.
    expect(after).toBeCloseTo(before, 1)
    expect(angleBetween(z, anchor)).toBeLessThan(angleBetween(v, anchor))
  })

  it('moves the land with the finger', () => {
    const v = { lng: -79, lat: 43, span: 2 }
    const right = panView(v, 50, 0, 100)
    expect(right.lng).toBeLessThan(v.lng)
    expect(right.lat).toBe(v.lat)
    const down = panView(v, 0, 50, 100)
    expect(down.lat).toBeGreaterThan(v.lat)
    // Never over the pole.
    expect(panView(globeView(0), 0, 10_000, 100).lat).toBeLessThanOrEqual(75)
  })

  it('zooms evenly with no lift', () => {
    const a = { lng: 0, lat: 0, span: 8 }
    const b = { lng: 0, lat: 0, span: 2 }
    expect(viewBetween(a, b, 0.5, false).span).toBeCloseTo(4)
  })

  it('says what a city holds', () => {
    expect(countLine(1, 'events')).toBe('1 event')
    expect(countLine(3, 'groups')).toBe('3 groups')
    expect(countLine(1, 'both')).toBe('1 group or event')
    expect(countLine(4, 'both')).toBe('4 groups and events')
    expect(sameView(cityView(TORONTO, 100), cityView(TORONTO, 100))).toBe(true)
  })
})

describe('flightBetween', () => {
  const baltimore = { lng: -76.6, lat: 39.3, span: 4 }
  const london = { lng: -0.1, lat: 51.5, span: 4 }
  const dc = { lng: -77, lat: 38.9, span: 4 }
  it('starts and lands on the two places', () => {
    expect(flightBetween(baltimore, london, 0)).toEqual(expect.objectContaining({ span: 4 }))
    const end = flightBetween(baltimore, london, 1)
    expect(end.lng).toBeCloseTo(london.lng)
    expect(end.lat).toBeCloseTo(london.lat)
    expect(end.span).toBeCloseTo(4)
  })
  it('climbs higher across an ocean than for a hop', () => {
    expect(flightBetween(baltimore, london, 0.5).span).toBeGreaterThan(60)
    expect(flightBetween(baltimore, dc, 0.5).span).toBeLessThan(6)
  })
  it('climbs before it moves', () => {
    const early = flightBetween(baltimore, london, 0.1)
    expect(early.lng).toBeCloseTo(baltimore.lng)
    expect(early.span).toBeGreaterThan(baltimore.span)
  })
  it('takes longer the farther it goes, never past 2.8 s', () => {
    expect(flightMs(baltimore, dc)).toBeLessThan(flightMs(baltimore, london))
    expect(flightMs(baltimore, { lng: 151, lat: -34, span: 4 })).toBe(2800)
    expect(isLongFlight(baltimore, london)).toBe(true)
    expect(isLongFlight(baltimore, dc)).toBe(false)
  })
})

describe('countBadges', () => {
  it('gives the busier of two close cities its badge, and the other a dot or nothing', () => {
    const at = (x: number, count: number) => ({ x, y: 0, count })
    expect(countBadges([at(0, 40), at(100, 3)], 22)).toEqual(['badge', 'badge'])
    expect(countBadges([at(0, 40), at(18, 3)], 22)).toEqual(['badge', 'dot'])
    expect(countBadges([at(0, 40), at(6, 3)], 22)).toEqual(['badge', 'hidden'])
  })

  it('keeps clear of what is drawn already', () => {
    expect(countBadges([{ x: 0, y: 0, count: 5 }], 22, [{ x0: -12, x1: 12, y0: -12, y1: 12 }])).toEqual(['hidden'])
  })

  it('widens for a count of three digits', () => {
    expect(badgeWidth(9, 22)).toBe(22)
    expect(badgeWidth(99, 22)).toBe(22)
    expect(badgeWidth(151, 22)).toBeGreaterThan(22)
  })
})

describe('a card over the focused place', () => {
  it('moves the map down on a phone so that the card clears the buttons and the badge clears the sheet', () => {
    const fit = cardFit(390, 310, 106, 440)!
    const y = 310 / 2 + fit.drop
    expect(fit.width).toBe(366)
    expect(y - CARD_GAP - fit.height).toBeGreaterThanOrEqual(106)
    expect(y).toBeLessThanOrEqual(310 - 20)
  })
  it('is 16 by 9 where there is room, and leaves the map where it is', () => {
    expect(cardFit(1000, 900, 16, 340)).toEqual({ width: 340, height: 191, drop: 0 })
  })
  it('is left out where nothing worth seeing would fit', () => {
    expect(cardFit(390, 210, 106, 440)).toBeNull()
  })
  it('stays inside the map with its tail on the badge', () => {
    expect(cardSpot({ width: 340, height: 191 }, 60, 400, 1000)).toEqual({ left: 12, top: 400 - CARD_GAP - 191, tail: 48 })
  })
})
