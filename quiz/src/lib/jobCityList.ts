// The cities Jobs' city picker offers (pages/Jobs.tsx): any city, whether or
// not a posting is there. The list is Natural Earth's populated places
// (data/jobCities.json, written by scripts/job-cities.mjs, fetched when the
// picker opens), joined with the cities the postings are in, which include
// suburbs Natural Earth leaves out. Pure; the JSON is passed in.

import { foldText } from './appSearch'

/** A city as the JSON stores it: name, region code (US and Canada), country, lat and lng in hundredths of a degree. */
export type StoredCity = readonly [string, string, string, number, number]

/** A city the picker lists: its label as the postings write one ("Toronto, ON", "London, United Kingdom"). */
export interface PickCity { label: string; lat: number; lng: number; country: string }

function countryName(code: string): string {
  try { return new Intl.DisplayNames(['en'], { type: 'region' }).of(code) ?? code } catch { return code }
}

/** The stored cities as the picker's, in the file's order (the largest first). */
export function readCities(stored: readonly StoredCity[]): PickCity[] {
  return stored.map(([name, region, country, lat, lng]) => ({
    label: region ? `${name}, ${region}` : `${name}, ${countryName(country)}`,
    lat: lat / 100,
    lng: lng / 100,
    country,
  }))
}

/**
 * Every city to choose from: the cities with postings first (as given, the
 * busiest first), then the rest of the world's, a city already listed by its
 * label left out.
 */
export function cityChoices(withJobs: readonly PickCity[], world: readonly PickCity[]): PickCity[] {
  const seen = new Set(withJobs.map(c => c.label))
  return [...withJobs, ...world.filter(c => !seen.has(c.label))]
}

/**
 * The cities a query finds, at most `limit`: a name that starts with it
 * before one that only contains it, the list's order kept within each. With
 * nothing typed, the first cities of `country` (the reader's), else of the list.
 */
export function searchCities(cities: readonly PickCity[], query: string, country: string | null, limit = 30): PickCity[] {
  const q = foldText(query)
  if (!q) {
    const own = country ? cities.filter(c => c.country === country) : []
    return (own.length ? own : cities).slice(0, limit)
  }
  const starts: PickCity[] = []
  const holds: PickCity[] = []
  for (const c of cities) {
    const at = foldText(c.label).indexOf(q)
    if (at === 0) starts.push(c)
    else if (at > 0) holds.push(c)
    if (starts.length >= limit) break
  }
  return [...starts, ...holds].slice(0, limit)
}

/** The city nearest a point: what "Use my location" settles on. */
export function nearestPickCity(cities: readonly PickCity[], at: { lat: number; lng: number }): PickCity | null {
  let best: PickCity | null = null
  let bestD = Infinity
  const cos = Math.cos((at.lat * Math.PI) / 180)
  for (const c of cities) {
    const d = (c.lat - at.lat) ** 2 + ((c.lng - at.lng) * cos) ** 2
    if (d < bestD) { best = c; bestD = d }
  }
  return best
}
