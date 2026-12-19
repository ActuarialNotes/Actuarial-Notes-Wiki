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



/** The host a place's button goes to, printed under its name. */
export function hostOf(url: string): string {
  try { return new URL(url).hostname.replace(/^www\./, '') } catch { return url }
}

// ── The postings (the map) ──────────────────────────────────────────────────

/** Where the postings are read from: the function's address (api/jobs-feed.js). */
export const JOBS_FEED_ENDPOINT = '/api/jobs-feed'

export interface JobLocation {
  lat: number
  lng: number
  /** "Bloomington, IL", "Toronto, ON", "Amsterdam, Netherlands". */
  label: string
  country: string
}

export interface JobPosting {
  id: string
  title: string
  /** The employer as the source names it; null where it names none (a recruiter's posting). */
  employer: string | null
  /** The source's id (`JobSource.id`). */
  source: string
  url: string
  /** The day it was posted (ISO), as the source states it. */
  posted: string | null
  /** The location as the source writes it. */
  location: string | null
  /** The cities it is placed in; none for Remote, Nationwide or a city not found. */
  places: JobLocation[]
}

export interface JobSource { id: string; name: string; ok: boolean; count: number }

export interface JobsFeed { jobs: JobPosting[]; sources: JobSource[]; asOf: string | null }

const str = (v: unknown): string | null => (typeof v === 'string' && v.trim() ? v.trim() : null)
const num = (v: unknown): number | null => (typeof v === 'number' && Number.isFinite(v) ? v : null)

/** The function's answer, field by field; anything malformed is left out. */
export function parseJobsFeed(json: unknown): JobsFeed {
  const o = (json && typeof json === 'object' ? json : {}) as Record<string, unknown>
  const jobs: JobPosting[] = []
  for (const raw of Array.isArray(o.jobs) ? o.jobs : []) {
    const j = (raw ?? {}) as Record<string, unknown>
    const id = str(j.id), title = str(j.title), url = str(j.url), source = str(j.source)
    if (!id || !title || !url || !/^https:\/\//.test(url) || !source) continue
    const places: JobLocation[] = []
    for (const p of Array.isArray(j.places) ? j.places : []) {
      const q = (p ?? {}) as Record<string, unknown>
      const lat = num(q.lat), lng = num(q.lng), label = str(q.label)
      if (lat === null || lng === null || !label || Math.abs(lat) > 90 || Math.abs(lng) > 180) continue
      places.push({ lat, lng, label, country: str(q.country) ?? '' })
    }
    const posted = str(j.posted)
    jobs.push({ id, title, employer: str(j.employer), source, url, posted: posted && /^\d{4}-\d{2}-\d{2}$/.test(posted) ? posted : null, location: str(j.location), places })
  }
  const sources: JobSource[] = []
  for (const raw of Array.isArray(o.sources) ? o.sources : []) {
    const s = (raw ?? {}) as Record<string, unknown>
    const id = str(s.id), name = str(s.name)
    if (id && name) sources.push({ id, name, ok: s.ok === true, count: num(s.count) ?? 0 })
  }
  return { jobs, sources, asOf: str(o.asOf) }
}

/** A city the map marks: where it is and how many postings are there. Same shape as the Community map's. */
export interface JobCity {
  home: { label: string; lat: number; lng: number; country?: string }
  count: number
}

/** Every city with a posting, the busiest first (ties alphabetically). A posting in two cities counts in each. */
export function jobCities(jobs: readonly JobPosting[]): JobCity[] {
  const byLabel = new Map<string, JobCity>()
  for (const job of jobs) for (const p of job.places) {
    const seen = byLabel.get(p.label)
    if (seen) seen.count++
    else byLabel.set(p.label, { home: { label: p.label, lat: p.lat, lng: p.lng, country: p.country }, count: 1 })
  }
  return [...byLabel.values()].sort((a, b) => b.count - a.count || a.home.label.localeCompare(b.home.label))
}

/** The postings in one city, newest first (the feed's order). */
export function jobsIn(jobs: readonly JobPosting[], label: string): JobPosting[] {
  return jobs.filter(j => j.places.some(p => p.label === label))
}

/** The postings the map can't show: Remote, Nationwide, a region alone, a city not found. */
export function unplacedJobs(jobs: readonly JobPosting[]): JobPosting[] {
  return jobs.filter(j => j.places.length === 0)
}

/** "Posted today", "Posted yesterday", "Posted Dec 3" or, another year, "Posted Jul 31, 2025". */
export function postedLabel(posted: string | null, now: Date): string {
  if (!posted) return ''
  const day = new Date(`${posted}T00:00:00`)
  const today = new Date(now.getFullYear(), now.getMonth(), now.getDate())
  const days = Math.round((today.getTime() - day.getTime()) / 86_400_000)
  if (days <= 0) return 'Posted today'
  if (days === 1) return 'Posted yesterday'
  const opts: Intl.DateTimeFormatOptions = day.getFullYear() === now.getFullYear()
    ? { month: 'short', day: 'numeric' }
    : { month: 'short', day: 'numeric', year: 'numeric' }
  return `Posted ${day.toLocaleDateString('en-US', opts)}`
}

/**
 * Who a posting is from, in words: the employer and, for a recruiter's
 * posting, "through" it ("Through DW Simpson"); a job board's own name is left
 * to the link's host.
 */
export function postingFrom(job: Pick<JobPosting, 'employer' | 'source'>, sources: readonly JobSource[]): string {
  if (job.employer) return job.employer
  const name = sources.find(s => s.id === job.source)?.name
  return name ? `Through ${name}` : ''
}

/** The Jobs card's count once the postings are in: "118 jobs in 47 cities". */
export function postingsCount(jobs: number, cities: number): string {
  if (jobs === 0) return ''
  return `${jobs} ${jobs === 1 ? 'job' : 'jobs'} in ${cities} ${cities === 1 ? 'city' : 'cities'}`
}
