/**
 * **Jobs**, a card of Apply (`/apply/jobs`, docs/jobs.md): actuarial postings
 * on a globe, and **Where to look**, the places that list them.
 *
 * The postings are `/api/jobs-feed`: employers' job boards read through their
 * public APIs and DW Simpson's postings, each kept as facts and a link (title,
 * employer, place, date) with the **tags** its own words support: the level,
 * the practice area, the exams and designations it names, how many exams it
 * asks for, and French. A reader filters the map by level and area, and an
 * exam or designation a posting names links to its study guide or credential
 * page. The places are the societies' career centres, employers' own job
 * searches, the job boards and the recruiters, each transcribed from its own
 * page in `data/jobPlaces.ts` with the day it was read.
 *
 * Pure and tested; `pages/Jobs.tsx` draws it.
 */

import { countryName } from './community/places'

export type JobPlaceKind = 'society' | 'employer' | 'board' | 'recruiter' | 'government'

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

export const KIND_ORDER: readonly JobPlaceKind[] = ['society', 'employer', 'board', 'recruiter', 'government']

export const KIND_HEADING: Readonly<Record<JobPlaceKind, string>> = {
  society: 'Career centres',
  employer: 'Employers',
  board: 'Job boards',
  recruiter: 'Recruiters',
  government: 'Government',
}

export interface JobsView {
  /** The reader's country (ISO), or null for everywhere. */
  country: string | null
  /** Only the places with roles for students and new graduates. */
  students: boolean
  /** The body that sets the exam in focus, whose career centre leads. */
  body: string | null
  /** Words the place's name, description or address must hold, every one. */
  query?: string
}

/** A place serves a country when it names it, or names none. */
export function servesCountry(place: Pick<JobPlace, 'countries'>, country: string | null): boolean {
  return country === null || place.countries.length === 0 || place.countries.includes(country)
}

const names = (place: Pick<JobPlace, 'countries'>, country: string | null) => country !== null && place.countries.includes(country)

/**
 * The places the view shows, in the order they are listed: by kind, then (with
 * a country) the places that name it before those that name none, then the
 * exam's own society, then as authored.
 */
/** Whether every word of a query is in a place's name, description or address (case and accents ignored). */
export function matchesPlace(place: Pick<JobPlace, 'name' | 'description' | 'url'>, query: string): boolean {
  const fold = (t: string) => t.normalize('NFD').replace(/\p{M}/gu, '').toLowerCase()
  const words = fold(query).split(/\s+/).filter(Boolean)
  if (words.length === 0) return true
  const text = fold(`${place.name} ${place.description} ${hostOf(place.url)}`)
  return words.every(w => text.includes(w))
}

export function visiblePlaces(places: readonly JobPlace[], view: JobsView): JobPlace[] {
  return places
    .filter(p => servesCountry(p, view.country) && (!view.students || p.entryLevel) && matchesPlace(p, view.query ?? ''))
    .map((p, i) => ({ p, i }))
    .sort((a, b) =>
      KIND_ORDER.indexOf(a.p.kind) - KIND_ORDER.indexOf(b.p.kind)
      || Number(names(b.p, view.country)) - Number(names(a.p, view.country))
      || Number(b.p.body !== undefined && b.p.body === view.body) - Number(a.p.body !== undefined && a.p.body === view.body)
      || a.i - b.i)
    .map(x => x.p)
}

/** Every country a place names, as listed: the countries Where to look can narrow to. */
export function placeCountries(places: readonly Pick<JobPlace, 'countries'>[]): string[] {
  return [...new Set(places.flatMap(p => p.countries))]
}

/**
 * The country Where to look opens on: the reader's, when some place names it
 * (a list narrowed to a country nobody names would only drop the ones that do),
 * else everywhere.
 */
export function placesCountry(places: readonly Pick<JobPlace, 'countries'>[], reader: string | null): string | null {
  return reader && placeCountries(places).includes(reader) ? reader : null
}

/**
 * The reader's country when the map has no posting in it and Where to look
 * names places there, else null: the map's gap said out loud. Canada's large
 * insurers post on their own sites, which the feed can't read, so a reader in
 * Canada would otherwise find a globe with nothing on their side of it.
 */
export function countryWithoutPostings(
  jobs: readonly Pick<JobPosting, 'places'>[],
  places: readonly Pick<JobPlace, 'countries'>[],
  reader: string | null,
): string | null {
  if (!reader || jobs.length === 0 || placesCountry(places, reader) === null) return null
  return jobs.some(j => j.places.some(p => p.country === reader)) ? null : reader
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

/** Student (co-op, internship), entry-level or experienced. */
export type JobLevel = 'student' | 'entry' | 'experienced'
/** The practice area: property and casualty, life, health or pension. */
export type JobArea = 'pc' | 'life' | 'health' | 'pension'

/** What a posting's own words say it asks for (api/_jobs/tags.js); a tag with nothing behind it is absent. */
export interface JobTags {
  level: JobLevel
  area?: JobArea
  /** Exam ids (`JOB_EXAMS`). */
  exams?: string[]
  designations?: string[]
  /** The fewest exams it asks for ("2+ exams"). */
  examCount?: number
  french?: boolean
}

export const LEVEL_LABEL: Readonly<Record<JobLevel, string>> = { student: 'Co-op or internship', entry: 'Entry level', experienced: 'Experienced' }
export const AREA_LABEL: Readonly<Record<JobArea, string>> = { pc: 'Property and casualty', life: 'Life', health: 'Health', pension: 'Pension' }

/** The exams a posting can name (api/_jobs/tags.js), each with its name and study guide. */
export const JOB_EXAMS: Readonly<Record<string, { label: string; page: string | null }>> = {
  P: { label: 'Exam P', page: 'Exam P-1 (SOA)' },
  FM: { label: 'Exam FM', page: 'Exam FM-2 (SOA)' },
  FAM: { label: 'Exam FAM', page: 'Exam FAM (SOA)' },
  SRM: { label: 'Exam SRM', page: 'Exam SRM (SOA)' },
  PA: { label: 'Exam PA', page: 'Exam PA (SOA)' },
  ALTAM: { label: 'Exam ALTAM', page: 'Exam ALTAM (SOA)' },
  ASTAM: { label: 'Exam ASTAM', page: 'Exam ASTAM (SOA)' },
  ATPA: { label: 'ATPA', page: 'ATPA (SOA)' },
  'MAS-I': { label: 'MAS-I', page: 'Exam MAS-I (CAS)' },
  'MAS-II': { label: 'MAS-II', page: 'Exam MAS-II (CAS)' },
  5: { label: 'Exam 5', page: 'Exam 5 (CAS)' },
  // Exam 6 is sat in a region's version (6C, 6U…), which a posting rarely says: named, not linked.
  6: { label: 'Exam 6', page: null },
  7: { label: 'Exam 7', page: 'Exam 7 (CAS)' },
  8: { label: 'Exam 8', page: 'Exam 8 (CAS)' },
  9: { label: 'Exam 9', page: 'Exam 9 (CAS)' },
}

/** The designations a posting can ask for, each with its credential page. */
export const JOB_DESIGNATIONS: Readonly<Record<string, string>> = {
  ACAS: 'Associate of the Casualty Actuarial Society (ACAS)',
  FCAS: 'Fellow of the Casualty Actuarial Society (FCAS)',
  ASA: 'Associate of the Society of Actuaries (ASA)',
  FSA: 'Fellow of the Society of Actuaries (FSA)',
  ACIA: 'Associate of the Canadian Institute of Actuaries (ACIA)',
  FCIA: 'Fellow of the Canadian Institute of Actuaries (FCIA)',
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
  /** The source says it is remote work (it may still name a city, its office). */
  remote: boolean
  tags: JobTags
}

export interface JobSource { id: string; name: string; ok: boolean; count: number }

export interface JobsFeed { jobs: JobPosting[]; sources: JobSource[]; asOf: string | null }

const str = (v: unknown): string | null => (typeof v === 'string' && v.trim() ? v.trim() : null)
const num = (v: unknown): number | null => (typeof v === 'number' && Number.isFinite(v) ? v : null)

const LEVELS: readonly JobLevel[] = ['student', 'entry', 'experienced']
const AREAS: readonly JobArea[] = ['pc', 'life', 'health', 'pension']

/** A posting's tags, field by field: an unknown exam, designation, level or area is left out. */
export function parseTags(raw: unknown): JobTags {
  const t = (raw && typeof raw === 'object' ? raw : {}) as Record<string, unknown>
  const tags: JobTags = { level: LEVELS.includes(t.level as JobLevel) ? t.level as JobLevel : 'experienced' }
  if (AREAS.includes(t.area as JobArea)) tags.area = t.area as JobArea
  const exams = (Array.isArray(t.exams) ? t.exams : []).filter((e): e is string => typeof e === 'string' && e in JOB_EXAMS)
  if (exams.length) tags.exams = [...new Set(exams)]
  const designations = (Array.isArray(t.designations) ? t.designations : []).filter((d): d is string => typeof d === 'string' && d in JOB_DESIGNATIONS)
  if (designations.length) tags.designations = [...new Set(designations)]
  const count = num(t.examCount)
  if (count !== null && Number.isInteger(count) && count >= 1 && count <= 12) tags.examCount = count
  if (t.french === true) tags.french = true
  return tags
}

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
    jobs.push({ id, title, employer: str(j.employer), source, url, posted: posted && /^\d{4}-\d{2}-\d{2}$/.test(posted) ? posted : null, location: str(j.location), places, remote: j.remote === true, tags: parseTags(j.tags) })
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

/** The postings with no city: Remote, Nationwide, a region alone, a city not found. */
export function unplacedJobs<T extends Pick<JobPosting, 'places'>>(jobs: readonly T[]): T[] {
  return jobs.filter(j => j.places.length === 0)
}

/**
 * A posting is remote or it has a city: one its source calls remote work (it
 * may still name its office), and one that names no city the map has
 * ("United States", Nationwide), which is open from anywhere the same way.
 */
export function isRemote(job: Pick<JobPosting, 'remote' | 'places'>): boolean {
  return job.remote || job.places.length === 0
}

/** The remote postings (`isRemote`), the order kept. */
export function remoteJobs<T extends Pick<JobPosting, 'remote' | 'places'>>(jobs: readonly T[]): T[] {
  return jobs.filter(isRemote)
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

/** The most characters a posting's button has room for after "Apply on", on the narrowest phone. */
const APPLY_ROOM = 19

/**
 * Where a posting's button goes, short enough to fit it: the host, or, when
 * that is too long (an employer's page on Oracle or Workday), whose site it is.
 * "careers.ey.com", "SCOR’s site", "the company’s site".
 */
export function applyPlace(job: Pick<JobPosting, 'employer' | 'url'>): string {
  const host = hostOf(job.url)
  if (host.length <= APPLY_ROOM) return host
  if (!job.employer) return 'the posting’s site'
  const own = `${job.employer}${/s$/i.test(job.employer) ? '’' : '’s'} site`
  return own.length <= APPLY_ROOM ? own : 'the company’s site'
}

/**
 * The Jobs count once the postings are in: every posting, the same number the
 * filter's Show button gives, then the cities the map marks and how many are
 * remote: "118 jobs in 47 cities" when none is remote, else
 * "17 jobs · 10 cities · 9 remote".
 */
export function postingsCount(jobs: number, cities: number, remote = 0): string {
  if (jobs === 0) return ''
  const total = `${jobs} ${jobs === 1 ? 'job' : 'jobs'}`
  const where = `${cities} ${cities === 1 ? 'city' : 'cities'}`
  if (remote === 0) return `${total} in ${where}`
  return [total, cities > 0 ? where : '', `${remote} remote`].filter(Boolean).join(' · ')
}

// ── Filters ─────────────────────────────────────────────────────────────────

/**
 * What the map shows: one level, one area, one region and one company, or
 * every one (null). Rides the address as `?level=&area=&region=&company=`; a
 * region is a country (`DE`) or a province or state (`CA-ON`, `US-IL`), and a company the employer's name as the source writes it.
 */
export interface JobFilter { level: JobLevel | null; area: JobArea | null; region: string | null; company?: string | null }

export const NO_FILTER: JobFilter = { level: null, area: null, region: null }

/** Canada's provinces and territories and the US states (and DC), by the code a city's label ends in. */
const REGION_NAMES: Readonly<Record<'CA' | 'US', Readonly<Record<string, string>>>> = {
  CA: {
    AB: 'Alberta', BC: 'British Columbia', MB: 'Manitoba', NB: 'New Brunswick', NL: 'Newfoundland and Labrador',
    NS: 'Nova Scotia', NT: 'Northwest Territories', NU: 'Nunavut', ON: 'Ontario', PE: 'Prince Edward Island',
    QC: 'Quebec', SK: 'Saskatchewan', YT: 'Yukon',
  },
  US: {
    AL: 'Alabama', AK: 'Alaska', AZ: 'Arizona', AR: 'Arkansas', CA: 'California', CO: 'Colorado', CT: 'Connecticut',
    DE: 'Delaware', DC: 'District of Columbia', FL: 'Florida', GA: 'Georgia', HI: 'Hawaii', ID: 'Idaho', IL: 'Illinois',
    IN: 'Indiana', IA: 'Iowa', KS: 'Kansas', KY: 'Kentucky', LA: 'Louisiana', ME: 'Maine', MD: 'Maryland',
    MA: 'Massachusetts', MI: 'Michigan', MN: 'Minnesota', MS: 'Mississippi', MO: 'Missouri', MT: 'Montana',
    NE: 'Nebraska', NV: 'Nevada', NH: 'New Hampshire', NJ: 'New Jersey', NM: 'New Mexico', NY: 'New York',
    NC: 'North Carolina', ND: 'North Dakota', OH: 'Ohio', OK: 'Oklahoma', OR: 'Oregon', PA: 'Pennsylvania',
    RI: 'Rhode Island', SC: 'South Carolina', SD: 'South Dakota', TN: 'Tennessee', TX: 'Texas', UT: 'Utah',
    VT: 'Vermont', VA: 'Virginia', WA: 'Washington', WV: 'West Virginia', WI: 'Wisconsin', WY: 'Wyoming',
  },
}

/** A Canadian or US city's province or state (`CA-ON`), read off its label ("Toronto, ON"); null elsewhere. */
export function regionOf(place: Pick<JobLocation, 'label' | 'country'>): string | null {
  if (place.country !== 'CA' && place.country !== 'US') return null
  const code = place.label.slice(place.label.lastIndexOf(', ') + 2)
  return REGION_NAMES[place.country][code] ? `${place.country}-${code}` : null
}

/** A region's name ("Ontario", "Germany"), or null for one that isn't a country, province or state. */
export function regionName(region: string): string | null {
  if (/^[A-Z]{2}$/.test(region)) {
    const name = countryName(region)
    return name === region ? null : name
  }
  const [country, code] = region.split('-')
  return (country === 'CA' || country === 'US') ? REGION_NAMES[country][code] ?? null : null
}

/** Whether a city is in a region: its country, or its province or state. */
export function placeInRegion(place: Pick<JobLocation, 'label' | 'country'>, region: string): boolean {
  return place.country === region || regionOf(place) === region
}

/** A posting is in a region when one of its cities is. */
export function inRegion(job: Pick<JobPosting, 'places'>, region: string): boolean {
  return job.places.some(p => placeInRegion(p, region))
}

/**
 * The countries, provinces and states postings are in, each with how many the
 * other filters leave. The country being looked at leads, its provinces or
 * states under it; then the other countries, the most postings first; then the
 * other provinces and states, Canada's first, by name.
 */
export function regionCounts(jobs: readonly JobPosting[], filter: JobFilter, country: string | null = null): { region: string; name: string; count: number }[] {
  const kept = filterJobs(jobs, { ...filter, region: null })
  const counts = new Map<string, number>()
  for (const job of kept) for (const r of new Set(job.places.flatMap(p => [p.country, regionOf(p)]))) if (r && regionName(r)) counts.set(r, (counts.get(r) ?? 0) + 1)
  if (filter.region && regionName(filter.region) && !counts.has(filter.region)) counts.set(filter.region, 0)
  return [...counts]
    .map(([region, count]) => ({ region, name: regionName(region)!, count }))
    .sort((a, b) => regionRank(a.region, country) - regionRank(b.region, country)
      || (a.region.length === 2 ? b.count - a.count : Number(b.region.startsWith('CA')) - Number(a.region.startsWith('CA')))
      || a.name.localeCompare(b.name))
}

/** Where a region's group stands: the country looked at, its provinces or states, the other countries, the rest. */
function regionRank(region: string, country: string | null): number {
  const isCountry = region.length === 2
  if (country && region.slice(0, 2) === country) return isCountry ? 0 : 1
  return isCountry ? 2 : 3
}

/**
 * The employers postings are from, the most postings first (ties by name), each
 * with how many the other filters leave. A recruiter's posting that names no
 * employer is under none. A company chosen that the other filters empty stays
 * listed, at 0, so the choice can be seen and undone.
 */
export function companyCounts(jobs: readonly JobPosting[], filter: JobFilter): { company: string; count: number }[] {
  const kept = filterJobs(jobs, { ...filter, company: null })
  const counts = new Map<string, number>()
  for (const job of kept) if (job.employer) counts.set(job.employer, (counts.get(job.employer) ?? 0) + 1)
  if (filter.company && !counts.has(filter.company)) counts.set(filter.company, 0)
  return [...counts]
    .map(([company, count]) => ({ company, count }))
    .sort((a, b) => b.count - a.count || a.company.localeCompare(b.company))
}

/** The filter an address asks for; an unknown value is no filter. */
export function readJobFilter(params: URLSearchParams): JobFilter {
  const level = params.get('level'), area = params.get('area'), region = params.get('region')
  const company = params.get('company')?.trim().slice(0, 120)
  return {
    level: LEVELS.includes(level as JobLevel) ? level as JobLevel : null,
    area: AREAS.includes(area as JobArea) ? area as JobArea : null,
    region: region && regionName(region) ? region : null,
    company: company || null,
  }
}

/** The address's query with the filter written in (and nothing else changed). */
export function writeJobFilter(params: URLSearchParams, filter: JobFilter): URLSearchParams {
  const next = new URLSearchParams(params)
  if (filter.level) next.set('level', filter.level); else next.delete('level')
  if (filter.area) next.set('area', filter.area); else next.delete('area')
  if (filter.region) next.set('region', filter.region); else next.delete('region')
  if (filter.company) next.set('company', filter.company); else next.delete('company')
  return next
}

/**
 * The postings a filter keeps. A posting whose words name no area is kept only
 * with no area chosen; one with no city (Remote) only with no region chosen;
 * one naming no employer only with no company chosen.
 */
export function filterJobs(jobs: readonly JobPosting[], filter: JobFilter): JobPosting[] {
  return jobs.filter(j => (!filter.level || j.tags.level === filter.level) && (!filter.area || j.tags.area === filter.area)
    && (!filter.region || inRegion(j, filter.region)) && (!filter.company || j.employer === filter.company))
}

/** How many postings each choice would leave, the other filter applied. */
export function filterCounts(jobs: readonly JobPosting[], filter: JobFilter): { level: Record<JobLevel, number>; area: Record<JobArea, number> } {
  const level = Object.fromEntries(LEVELS.map(l => [l, filterJobs(jobs, { ...filter, level: l }).length])) as Record<JobLevel, number>
  const area = Object.fromEntries(AREAS.map(a => [a, filterJobs(jobs, { ...filter, area: a }).length])) as Record<JobArea, number>
  return { level, area }
}

/**
 * The levels and areas any of these postings has: the choices the filter
 * offers. In a city with two experienced postings, Entry level isn't one.
 */
export function choicesIn(jobs: readonly JobPosting[]): { levels: JobLevel[]; areas: JobArea[] } {
  return {
    levels: LEVELS.filter(l => jobs.some(j => j.tags.level === l)),
    areas: AREAS.filter(a => jobs.some(j => j.tags.area === a)),
  }
}

/** The filter button's words: "Filter", or what is chosen ("Entry level · Life · Ontario · Intact"). */
export function filterLabel(filter: JobFilter): string {
  const parts = [filter.level && LEVEL_LABEL[filter.level], filter.area && AREA_LABEL[filter.area], filter.region && regionName(filter.region), filter.company].filter(Boolean)
  return parts.length ? parts.join(' · ') : 'Filter'
}

/**
 * A posting's tags as the pieces its row prints, in reading order: the level,
 * the area, how many exams, then each exam and designation (these link), then
 * French. "Co-op or internship · Life · 2+ exams · Exam P · ASA · In French".
 */
export type TagPiece =
  | { kind: 'text'; text: string }
  | { kind: 'exam'; text: string; page: string }
  | { kind: 'designation'; text: string; page: string }

export function tagPieces(tags: JobTags): TagPiece[] {
  const out: TagPiece[] = [{ kind: 'text', text: LEVEL_LABEL[tags.level] }]
  if (tags.area) out.push({ kind: 'text', text: AREA_LABEL[tags.area] })
  if (tags.examCount) out.push({ kind: 'text', text: `${tags.examCount}+ ${tags.examCount === 1 ? 'exam' : 'exams'}` })
  for (const id of tags.exams ?? []) {
    const exam = JOB_EXAMS[id]
    if (exam) out.push(exam.page ? { kind: 'exam', text: exam.label, page: exam.page } : { kind: 'text', text: exam.label })
  }
  for (const d of tags.designations ?? []) {
    const page = JOB_DESIGNATIONS[d]
    if (page) out.push({ kind: 'designation', text: d, page })
  }
  if (tags.french) out.push({ kind: 'text', text: 'In French' })
  return out
}

/** The same pieces grouped by what they say, in the same order, so each group is led by one icon. */
export type TagKind = 'level' | 'area' | 'exams' | 'credentials' | 'language'

export function tagGroups(tags: JobTags): { kind: TagKind; pieces: TagPiece[] }[] {
  const only = (t: Partial<JobTags>) => tagPieces({ level: tags.level, ...t }).slice(1)
  const groups: { kind: TagKind; pieces: TagPiece[] }[] = [
    { kind: 'level', pieces: tagPieces({ level: tags.level }) },
    { kind: 'area', pieces: only({ area: tags.area }) },
    { kind: 'exams', pieces: only({ examCount: tags.examCount, exams: tags.exams }) },
    { kind: 'credentials', pieces: only({ designations: tags.designations }) },
    { kind: 'language', pieces: only({ french: tags.french }) },
  ]
  return groups.filter(g => g.pieces.length > 0)
}
