// Head offices on the Jobs map (`/apply/jobs?hq=1`, docs/jobs.md, "Head
// offices"): where insurers and other employers of actuaries have their head
// office, as a layer the reader switches on. The data is
// `data/employerHqs.json`, written by `scripts/employer-hqs.mjs`, which keeps
// an entry only when its source (the company's record at the SEC, or a page of
// its own site) states the city. Fetched when the layer is first switched on.
// Pure and tested.

import { countryName, distanceKm, type GeoPoint } from '@/lib/community/places'
import { foldText } from '@/lib/appSearch'

export interface EmployerHq extends GeoPoint {
  id: string
  /** As the employer is known. */
  name: string
  /** The head office's city, labelled as the map labels a posting's: "Toronto, ON", "Zurich, Switzerland". */
  city: string
  country: string
  /** Where the city was read. */
  source: string
  /** What kind of statement the source makes. */
  stated: string
  /** The page's own words, for a city read off a page. */
  quote?: string
  checked: string
}

/** One city's head offices, as the map marks them. */
export interface HqSite extends GeoPoint {
  /** The city's label: the site's id. */
  city: string
  employers: readonly EmployerHq[]
}

/** The head offices grouped by city, the city with the most first (ties by name), each city's employers by name. */
export function hqSites(employers: readonly EmployerHq[]): HqSite[] {
  const byCity = new Map<string, EmployerHq[]>()
  for (const e of employers) {
    const list = byCity.get(e.city)
    if (list) list.push(e)
    else byCity.set(e.city, [e])
  }
  return [...byCity.entries()]
    .map(([city, list]) => ({ city, lat: list[0].lat, lng: list[0].lng, employers: [...list].sort((a, b) => a.name.localeCompare(b.name)) }))
    .sort((a, b) => b.employers.length - a.employers.length || a.city.localeCompare(b.city))
}

/** What a site is called on the map: the employer, two of them, or how many. */
export function siteTitle(site: Pick<HqSite, 'employers'>): string {
  const names = site.employers.map(e => e.name)
  return names.length <= 2 ? names.join(' and ') : `${names.length} head offices`
}

/** The line under it: "Head office · Northbrook, IL". */
export function siteLine(site: Pick<HqSite, 'city' | 'employers'>): string {
  return `${site.employers.length === 1 ? 'Head office' : 'Head offices'} · ${site.city}`
}

/**
 * The layer's state in the address: `?hq=1` is the layer with the list on Head
 * offices, `?hq=map` the layer with the list left on the jobs.
 */
export type HqLayer = 'list' | 'map'

export function readHqLayer(params: URLSearchParams): boolean {
  return readHqState(params) !== null
}

export function readHqState(params: URLSearchParams): HqLayer | null {
  const v = params.get('hq')
  return v === '1' ? 'list' : v === 'map' ? 'map' : null
}

export function writeHqLayer(params: URLSearchParams, state: HqLayer | boolean | null): URLSearchParams {
  const next = new URLSearchParams(params)
  if (state === 'map') next.set('hq', 'map')
  else if (state) next.set('hq', '1')
  else next.delete('hq')
  return next
}

/** The countries the head offices are in, the one with the most first (ties by name). */
export function hqCountries(employers: readonly EmployerHq[]): { country: string; name: string; count: number }[] {
  const counts = new Map<string, number>()
  for (const e of employers) counts.set(e.country, (counts.get(e.country) ?? 0) + 1)
  return [...counts.entries()]
    .map(([country, count]) => ({ country, name: countryName(country), count }))
    .sort((a, b) => b.count - a.count || a.name.localeCompare(b.name))
}

export interface HqRow {
  hq: EmployerHq
  /** How far the head office is from the reader's city; null with no city. */
  km: number | null
}

/**
 * The list of head offices: those in the country chosen whose name, city or
 * country holds every word typed, the nearest to the reader's city first, or
 * by name with no city.
 */
export function browseHqs(employers: readonly EmployerHq[], by: { q?: string; country?: string | null; near?: GeoPoint | null }): HqRow[] {
  const words = foldText(by.q ?? '').split(' ').filter(Boolean)
  const rows = employers
    .filter(e => !by.country || e.country === by.country)
    .filter(e => {
      if (words.length === 0) return true
      const text = foldText(`${e.name} ${e.city} ${countryName(e.country)}`)
      return words.every(w => text.includes(w))
    })
    .map(hq => ({ hq, km: by.near ? distanceKm(by.near, hq) : null }))
  return rows.sort((a, b) => (a.km ?? 0) - (b.km ?? 0) || a.hq.name.localeCompare(b.hq.name))
}

/** The host a source is on, for its link: "sec.gov". */
export function sourceHost(url: string): string {
  try { return new URL(url).hostname.replace(/^www\./, '') } catch { return url }
}
