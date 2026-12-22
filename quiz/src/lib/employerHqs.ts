// Head offices on the Jobs map (`/apply/jobs?hq=1`, docs/jobs.md, "Head
// offices"): where insurers and other employers of actuaries have their head
// office, as a layer the reader switches on. The data is
// `data/employerHqs.json`, written by `scripts/employer-hqs.mjs`, which keeps
// an entry only when its source (the company's record at the SEC, or a page of
// its own site) states the city. Fetched when the layer is first switched on.
// Pure and tested.

import type { GeoPoint } from '@/lib/community/places'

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

/** The toggle's state in the address: `?hq=1`. */
export function readHqLayer(params: URLSearchParams): boolean {
  return params.get('hq') === '1'
}

export function writeHqLayer(params: URLSearchParams, on: boolean): URLSearchParams {
  const next = new URLSearchParams(params)
  if (on) next.set('hq', '1')
  else next.delete('hq')
  return next
}

/** The host a source is on, for its link: "sec.gov". */
export function sourceHost(url: string): string {
  try { return new URL(url).hostname.replace(/^www\./, '') } catch { return url }
}
