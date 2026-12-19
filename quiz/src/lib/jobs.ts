/**
 * **Jobs**, a card of Apply (`/apply/jobs`): where actuaries and students find
 * work. Not postings: the places that list them, the societies' own career
 * centres, the job boards and the recruiters, each transcribed from its own
 * page in `data/jobPlaces.ts` with the day it was read. The app lists no job
 * itself, because a posting copied here would go stale on a page that can't
 * say so; the place's own page is always current.
 *
 * What this module decides: which places a reader sees (their country, or
 * everywhere; only the places with roles for students, or all), the order
 * (the society that sets the exam in focus first among the societies) and
 * the groups the list is drawn in. Pure and tested; `pages/Jobs.tsx` draws it.
 */

export type JobPlaceKind = 'society' | 'board' | 'recruiter'

export interface JobPlace {
  id: string
  /** As the place writes it. */
  name: string
  kind: JobPlaceKind
  /** The page with the listings (or the place's home, with none of its own). */
  url: string
  /** ISO country codes the page says it covers; empty for anywhere. */
  countries: readonly string[]
  /** With no countries: the page says it covers the world (else it names none). */
  worldwide: boolean
  /** The page offers entry-level or internship roles, or a section for students. */
  entryLevel: boolean
  /** One sentence, only what the page says it offers. */
  description: string
  /** The society, for a society's career centre: put first for its own exams. */
  body?: 'SOA' | 'CAS' | 'CIA'
  /** Where the entry was read, and the day. */
  source: string
  checked: string
}

export const KIND_ORDER: readonly JobPlaceKind[] = ['society', 'board', 'recruiter']

export const KIND_HEADING: Readonly<Record<JobPlaceKind, string>> = {
  society: 'Career centres',
  board: 'Job boards',
  recruiter: 'Recruiters',
}

export interface JobsView {
  /** The reader's country (ISO), or null for everywhere. */
  country: string | null
  /** Only the places with roles for students and new graduates. */
  students: boolean
  /** The body that sets the exam in focus, whose career centre leads. */
  body: string | null
}

/** A place serves a country when it names it, or names none. */
export function servesCountry(place: Pick<JobPlace, 'countries'>, country: string | null): boolean {
  return country === null || place.countries.length === 0 || place.countries.includes(country)
}

/** The places the view shows, in the order they are listed. */
export function visiblePlaces(places: readonly JobPlace[], view: JobsView): JobPlace[] {
  return places
    .filter(p => servesCountry(p, view.country) && (!view.students || p.entryLevel))
    .map((p, i) => ({ p, i }))
    .sort((a, b) =>
      KIND_ORDER.indexOf(a.p.kind) - KIND_ORDER.indexOf(b.p.kind)
      || Number(b.p.body !== undefined && b.p.body === view.body) - Number(a.p.body !== undefined && a.p.body === view.body)
      || a.i - b.i)
    .map(x => x.p)
}

export interface JobGroup { kind: JobPlaceKind; heading: string; places: JobPlace[] }

/** The places under their headings, a heading with nothing under it left out. */
export function groupPlaces(places: readonly JobPlace[]): JobGroup[] {
  return KIND_ORDER
    .map(kind => ({ kind, heading: KIND_HEADING[kind], places: places.filter(p => p.kind === kind) }))
    .filter(g => g.places.length > 0)
}

/** The countries any place names, for the country switch. */
export function placeCountries(places: readonly JobPlace[]): string[] {
  return [...new Set(places.flatMap(p => p.countries))].sort()
}

/**
 * The country the page opens on: the reader's own when some place names it,
 * else everywhere (a reader in a country no place names would see only the
 * worldwide few).
 */
export function openingCountry(places: readonly JobPlace[], readerCountry: string | null): string | null {
  return readerCountry && placeCountries(places).includes(readerCountry) ? readerCountry : null
}

/** The Jobs card's count: how many places there are to look. */
export function jobsCount(n: number): string {
  return `${n} ${n === 1 ? 'place' : 'places'} to look`
}

/** "Read Dec 19, 2026": the day an entry was read, under its button. */
export function checkedLabel(checked: string): string {
  const d = new Date(`${checked}T00:00:00Z`)
  if (Number.isNaN(d.getTime())) return ''
  return `Read ${d.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric', timeZone: 'UTC' })}`
}

/** The host a place's button goes to, printed under its name. */
export function hostOf(url: string): string {
  try { return new URL(url).hostname.replace(/^www\./, '') } catch { return url }
}
