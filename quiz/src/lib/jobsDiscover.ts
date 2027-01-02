// Three ways into the Jobs map beyond the filter (docs/jobs.md, "Discovering"):
//
// - **Recommended for you**: the postings ranked by the reader's own exams —
//   the exams a posting names (its fit, below), its level against how far
//   along the reader is, and its practice area against the exams they sit.
// - **Fit**: each posting held against the reader's own exams. A posting
//   names exams (or a count of them) in its own words (`JobTags`); the reader's
//   exams are their exam progress, `completed` passed and `in_progress` studying.
//   Nothing is guessed: a posting that names no exam and no count has no fit.
// - **New since your last visit**: the posting ids seen on this browser are
//   kept, and a posting not among them is new. The first visit has nothing new
//   (everything would be).
// - **Your city**: any city the reader chooses; the list is every posting, the
//   nearest first, each with its distance. A remote posting has none.
//
// Kept out of `lib/jobs.ts`, which Apply's home reads, so it rides only in the
// Jobs chunk. Pure but for the two storage wrappers at the foot.

import { AREA_LABEL, JOB_EXAMS, LEVEL_LABEL, NO_FILTER, filterJobs, isRemote, postedLabel, readJobFilter, tagPieces, type JobArea, type JobFilter, type JobLevel, type JobPosting, type JobTags, type TagPiece } from './jobs'
import { foldText } from './appSearch'

/** The exam a posting names (`JOB_EXAMS`' id) for an exam progress key: `CAS-5` → `5`, `FM` → `FM`. */
export function jobExamId(progressKey: string): string | null {
  const id = /^CAS-\d$/.test(progressKey) ? progressKey.slice(4) : progressKey
  return id in JOB_EXAMS ? id : null
}

/** The reader's exams in a posting's terms: the ids passed and the ids being studied. */
export interface ReaderExams {
  passed: ReadonlySet<string>
  studying: ReadonlySet<string>
  /** Associate or fellow designations held (the credit record's), which say the reader is experienced. */
  designations?: readonly string[]
}

export function readerExams(rows: readonly { exam_id: string; status: string }[], designations: readonly string[] = []): ReaderExams {
  const passed = new Set<string>()
  const studying = new Set<string>()
  for (const r of rows) {
    const id = jobExamId(r.exam_id)
    if (!id) continue
    if (r.status === 'completed') passed.add(id)
    else if (r.status === 'in_progress') studying.add(id)
  }
  return { passed, studying, designations }
}

export function hasReaderExams(exams: ReaderExams): boolean {
  return exams.passed.size + exams.studying.size > 0
}

/**
 * Where the reader stands against one posting: `ready` when they have passed
 * every exam it names (or as many as it counts), `next` when one is left
 * (`missing` names it, where the posting named it), otherwise null.
 */
export interface JobFit { kind: 'ready' | 'next'; have: number; of: number; missing: string | null; studyingMissing: boolean }

export function jobFit(job: Pick<JobPosting, 'tags'>, exams: ReaderExams): JobFit | null {
  const named = job.tags.exams ?? []
  if (named.length > 0) {
    const missing = named.filter(e => !exams.passed.has(e))
    const have = named.length - missing.length
    if (missing.length === 0) return { kind: 'ready', have, of: named.length, missing: null, studyingMissing: false }
    if (missing.length === 1) return { kind: 'next', have, of: named.length, missing: missing[0], studyingMissing: exams.studying.has(missing[0]) }
    return null
  }
  const count = job.tags.examCount
  if (!count) return null
  const have = Math.min(exams.passed.size, count)
  if (exams.passed.size >= count) return { kind: 'ready', have, of: count, missing: null, studyingMissing: false }
  if (exams.passed.size === count - 1) return { kind: 'next', have, of: count, missing: null, studyingMissing: exams.studying.size > 0 }
  return null
}

/** The fit in words: "You have the exams it names", "One exam to go: Exam FM (you're studying it)". */
export function fitLine(fit: JobFit): string {
  if (fit.kind === 'ready') return fit.of === 1 ? 'You have the exam it names' : `You have the ${fit.of} exams it asks for`
  const exam = fit.missing ? JOB_EXAMS[fit.missing]?.label ?? null : null
  const head = exam ? `One exam to go: ${exam}` : 'One exam to go'
  return fit.studyingMissing && exam ? `${head}, which you’re studying` : head
}

/** The postings that fit: ready first, then one to go, each in the feed's order. */
export function fittingJobs(jobs: readonly JobPosting[], exams: ReaderExams): JobPosting[] {
  const ready: JobPosting[] = []
  const next: JobPosting[] = []
  for (const j of jobs) {
    const fit = jobFit(j, exams)
    if (fit?.kind === 'ready') ready.push(j)
    else if (fit?.kind === 'next') next.push(j)
  }
  return [...ready, ...next]
}

/** The levels that suit a reader: by exams passed, or experienced with a designation. */
export function readerLevels(exams: ReaderExams): JobLevel[] {
  if ((exams.designations ?? []).length > 0 || exams.passed.size >= 5) return ['experienced', 'entry']
  if (exams.passed.size >= 2) return ['entry', 'student']
  return ['student', 'entry']
}

const PC_EXAMS: ReadonlySet<string> = new Set(['MAS-I', 'MAS-II', 'ASTAM', '5', '6', '7', '8', '9'])
const LIFE_EXAMS: ReadonlySet<string> = new Set(['FAM', 'ALTAM'])

/** The practice areas the reader's exams point to (P and FM point nowhere). */
export function readerAreas(exams: ReaderExams): JobArea[] {
  const all = [...exams.passed, ...exams.studying]
  const areas: JobArea[] = []
  if (all.some(e => PC_EXAMS.has(e))) areas.push('pc')
  if (all.some(e => LIFE_EXAMS.has(e))) areas.push('life')
  return areas
}

/** One recommended posting: how strongly, and why in words. */
export interface Recommendation { job: JobPosting; score: number; reasons: string[] }

const AREA_SHORT: Readonly<Record<JobArea, string>> = { pc: 'P&C', life: 'Life', health: 'Health', pension: 'Pension' }

/**
 * The postings recommended for the reader, best first (ties in the feed's
 * order). A posting scores for its fit (3 when every exam it names is passed,
 * 2 with one to go, a half more when that one is being studied), its level (1)
 * and its practice area (1), and a half for being new; it is recommended at 2
 * or more, so a level and an area together are enough without a named exam.
 */
export function recommendJobs(jobs: readonly JobPosting[], exams: ReaderExams, fresh: ReadonlySet<string> = new Set()): Recommendation[] {
  if (!hasReaderExams(exams)) return []
  const levels = readerLevels(exams)
  const areas = readerAreas(exams)
  const out: (Recommendation & { at: number })[] = []
  jobs.forEach((job, at) => {
    let score = 0
    const reasons: string[] = []
    const fit = jobFit(job, exams)
    if (fit) {
      score += fit.kind === 'ready' ? 3 : 2 + (fit.studyingMissing ? 0.5 : 0)
      reasons.push(fitLine(fit))
    }
    if (levels.includes(job.tags.level)) { score += 1; reasons.push(LEVEL_LABEL[job.tags.level]) }
    if (job.tags.area && areas.includes(job.tags.area)) { score += 1; reasons.push(`${AREA_SHORT[job.tags.area]}, like your exams`) }
    if (fresh.has(job.id)) { score += 0.5; reasons.push('New') }
    if (score >= 2) out.push({ job, score, reasons, at })
  })
  out.sort((a, b) => b.score - a.score || a.at - b.at)
  return out.map(({ job, score, reasons }) => ({ job, score, reasons }))
}

/** The postings not seen before. `seen` null is a first visit, where nothing is new. */
export function newJobs(jobs: readonly JobPosting[], seen: ReadonlySet<string> | null): JobPosting[] {
  if (!seen) return []
  return jobs.filter(j => !seen.has(j.id))
}

/** The ids to keep after this visit: every posting now, then the older ones, at most `cap`. */
export function seenAfter(jobs: readonly JobPosting[], seen: ReadonlySet<string> | null, cap = 3000): string[] {
  const ids = jobs.map(j => j.id)
  const now = new Set(ids)
  for (const id of seen ?? []) if (!now.has(id)) ids.push(id)
  return ids.slice(0, cap)
}

// ── Set for you: the filter and the place ───────────────────────────────────

/**
 * The filter a reader's exams suggest: the level their exams passed point to
 * first (`readerLevels`) and, when their exams point to one practice area, that
 * area. Never one that would leave the map empty: the area is let go first,
 * then the level. Null for a reader with no exams, or nothing to suggest.
 */
export function suggestedFilter(jobs: readonly JobPosting[], exams: ReaderExams): JobFilter | null {
  if (!hasReaderExams(exams)) return null
  const level = readerLevels(exams)[0]
  const areas = readerAreas(exams)
  const area = areas.length === 1 ? areas[0] : null
  const tries: JobFilter[] = [{ ...NO_FILTER, level, area }, { ...NO_FILTER, level }, { ...NO_FILTER, area }]
  for (const f of tries) if ((f.level || f.area) && filterJobs(jobs, f).length > 0) return f
  return null
}

/** Whether the address already names a filter (the reader's, or a shared link's), which always wins. */
export function namesFilter(params: URLSearchParams): boolean {
  return ['level', 'area', 'region', 'company'].some(k => params.has(k))
}

/** The reader's city: any city, with a posting or not. The list is ranked by how far each posting is from it. */
export interface JobsNear { label: string; lat: number; lng: number; country?: string }

const toRad = (d: number) => (d * Math.PI) / 180
function km(a: { lat: number; lng: number }, b: { lat: number; lng: number }): number {
  const h = Math.sin(toRad(b.lat - a.lat) / 2) ** 2 + Math.cos(toRad(a.lat)) * Math.cos(toRad(b.lat)) * Math.sin(toRad(b.lng - a.lng) / 2) ** 2
  return 2 * 6371 * Math.asin(Math.min(1, Math.sqrt(h)))
}

/** How far a posting's nearest city is from a place, in km; null for a remote posting, which is nowhere in particular. */
export function jobDistance(job: Pick<JobPosting, 'places' | 'remote'>, from: { lat: number; lng: number }): number | null {
  if (isRemote(job)) return null
  return Math.min(...job.places.map(p => km(from, p)))
}

/** How far from the reader's city a posting still counts as in it: the city and the towns around it. */
export const NEARBY_KM = 25

/** Whether a posting that far away is in the reader's city, which its row is marked for. */
export function isNearby(d: number | null): boolean {
  return d !== null && d <= NEARBY_KM
}

/** Within 5 km of the reader's city, which a row calls "Here". */
export function isHere(d: number | null): boolean {
  return d !== null && d < 5
}

/** A distance in a row: "Here" within 5 km, "40 km", "1,200 km" (to the nearest 10 past 100). */
export function distanceLabel(d: number): string {
  if (isHere(d)) return 'Here'
  return `${(d < 100 ? Math.round(d) : Math.round(d / 10) * 10).toLocaleString('en-US')} km`
}

/**
 * The list under Nearest, in two groups: the postings in the reader's city or a
 * town beside it, then the rest, each in the order it came in. A remote posting
 * has no distance and is with the rest.
 */
export function splitNearby<T>(rows: readonly T[], km: (row: T) => number | null): { near: T[]; far: T[] } {
  const near: T[] = []
  const far: T[] = []
  for (const row of rows) (isNearby(km(row)) ? near : far).push(row)
  return { near, far }
}

/**
 * A row's tags beside its fit line: the exam the fit line names as the one to
 * go is left out of the tags, so the row says it once.
 */
export function rowTags(tags: JobTags, fit: JobFit | null): TagPiece[] {
  const pieces = tagPieces(tags)
  const missing = fit?.kind === 'next' && fit.missing ? JOB_EXAMS[fit.missing]?.label ?? null : null
  return missing ? pieces.filter(p => p.text !== missing) : pieces
}

/** A row's posted day without the word: "Dec 28", "Today", "Yesterday". */
export function postedShort(posted: string | null, now: Date): string {
  const label = postedLabel(posted, now).replace(/^Posted /, '')
  return label ? label[0].toUpperCase() + label.slice(1) : ''
}

/** The words for where the filter came from: "Set from your exams: 2 passed, studying MAS-I". */
export function suggestionLine(exams: ReaderExams): string {
  const parts: string[] = []
  const passed = exams.passed.size
  if (passed > 0) parts.push(`${passed} passed`)
  const studying = [...exams.studying].map(e => JOB_EXAMS[e]?.label ?? e)
  if (studying.length > 0) parts.push(`studying ${studying.join(', ')}`)
  return parts.length ? `Set from your exams: ${parts.join(', ')}` : 'Set from your exams'
}

const NEAR_KEY = 'actuarial_jobs_near_v1'
const CHOICE_KEY = 'actuarial_jobs_filter_v1'

export function parseNear(raw: unknown): JobsNear | null {
  if (!raw || typeof raw !== 'object') return null
  const o = raw as Record<string, unknown>
  const ok = typeof o.label === 'string' && o.label.trim() !== '' && [o.lat, o.lng].every(v => typeof v === 'number' && Number.isFinite(v))
  if (!ok) return null
  const near: JobsNear = { label: o.label as string, lat: o.lat as number, lng: o.lng as number }
  if (typeof o.country === 'string' && /^[A-Z]{2}$/.test(o.country)) near.country = o.country
  return near
}

/** The city kept on this browser, or null. */
export function loadJobsNear(): JobsNear | null {
  try { return parseNear(JSON.parse(localStorage.getItem(NEAR_KEY) ?? 'null')) } catch { return null }
}

export function saveJobsNear(near: JobsNear | null): void {
  try { if (near) localStorage.setItem(NEAR_KEY, JSON.stringify(near)); else localStorage.removeItem(NEAR_KEY) } catch { /* off: the place lasts the visit */ }
}

/** The filter the reader last chose themselves (an empty one included), or null when they never have. */
export function loadFilterChoice(): JobFilter | null {
  try {
    const o = JSON.parse(localStorage.getItem(CHOICE_KEY) ?? 'null')
    if (!o || typeof o !== 'object') return null
    return readJobFilter(new URLSearchParams(Object.entries(o).filter((e): e is [string, string] => typeof e[1] === 'string')))
  } catch { return null }
}

export function saveFilterChoice(filter: JobFilter): void {
  try { localStorage.setItem(CHOICE_KEY, JSON.stringify(filter)) } catch { /* off */ }
}

const SEEN_KEY = 'actuarial_jobs_seen_v1'


/** The ids seen on this browser, or null on a first visit. */
export function loadSeenJobs(): Set<string> | null {
  try {
    const raw = localStorage.getItem(SEEN_KEY)
    if (!raw) return null
    const ids = JSON.parse(raw)
    return Array.isArray(ids) ? new Set(ids.filter((x): x is string => typeof x === 'string')) : null
  } catch {
    return null
  }
}

export function saveSeenJobs(ids: readonly string[]): void {
  try { localStorage.setItem(SEEN_KEY, JSON.stringify(ids)) } catch { /* storage full or off: the next visit is a first one */ }
}

// ── The list beside the globe: search and the order ─────────────────────────

/**
 * The words a posting is found by: its title, employer, where it is, its
 * level and practice area, and the exams and credentials it names.
 */
function searchText(job: JobPosting): string {
  const exams = (job.tags.exams ?? []).map(e => `${JOB_EXAMS[e]?.label ?? e} ${e}`)
  return foldText([
    job.title, job.employer ?? '', job.location ?? '', ...job.places.map(p => p.label),
    isRemote(job) ? 'remote' : '', LEVEL_LABEL[job.tags.level], job.tags.area ? AREA_LABEL[job.tags.area] : '',
    ...exams, ...(job.tags.designations ?? []),
  ].join(' '))
}

/** The postings every word of the query is found in (accents, case and hyphens aside), the order kept. */
export function matchJobs(jobs: readonly JobPosting[], query: string): JobPosting[] {
  const words = foldText(query).split(' ').filter(Boolean)
  if (words.length === 0) return [...jobs]
  return jobs.filter(j => {
    const text = searchText(j)
    return words.every(w => text.includes(w))
  })
}

/** The postings the reader has every exam for (`jobFit` ready), the order kept. */
export function readyJobs(jobs: readonly JobPosting[], exams: ReaderExams): JobPosting[] {
  return jobs.filter(j => jobFit(j, exams)?.kind === 'ready')
}

/** The list's orders: For you (fit, level and area), Newest, Nearest. */
export type JobSort = 'fit' | 'new' | 'near'
export const JOB_SORTS: readonly JobSort[] = ['fit', 'new', 'near']
export const SORT_LABEL: Readonly<Record<JobSort, string>> = { fit: 'For you', new: 'Newest', near: 'Nearest' }

/** The sorts a reader can pick, the one the list opens on first: Nearest with a city chosen (and only then), else For you with exams, else Newest. */
export function sortChoices(hasExams: boolean, hasPlace: boolean): JobSort[] {
  const rest = JOB_SORTS.filter(s => s !== 'near' && (s !== 'fit' || hasExams))
  return hasPlace ? ['near', ...rest] : rest
}

/**
 * The postings in an order. **For you** is `recommendJobs`' score, every
 * posting kept (the unrecommended after, newest first); **Newest** by the
 * posted day (none last); **Nearest** by distance from the reader's city, the
 * nearest city of each posting counted, the remote postings (which have no
 * distance) after every one with a city. Ties keep the feed's order.
 */
export function sortJobs(jobs: readonly JobPosting[], sort: JobSort, opts: { exams: ReaderExams; fresh?: ReadonlySet<string>; near?: { lat: number; lng: number } | null }): JobPosting[] {
  const at = new Map(jobs.map((j, i) => [j.id, i]))
  const posted = (j: JobPosting) => (j.posted ? Date.parse(j.posted) : -Infinity)
  const byNew = (a: JobPosting, b: JobPosting) => posted(b) - posted(a) || at.get(a.id)! - at.get(b.id)!
  if (sort === 'near' && opts.near) {
    const d = (j: JobPosting) => jobDistance(j, opts.near!) ?? Infinity
    return [...jobs].sort((a, b) => (d(a) === d(b) ? 0 : d(a) - d(b)) || at.get(a.id)! - at.get(b.id)!)
  }
  if (sort === 'fit' && hasReaderExams(opts.exams)) {
    const score = new Map(recommendJobs(jobs, opts.exams, opts.fresh).map(r => [r.job.id, r.score]))
    return [...jobs].sort((a, b) => (score.get(b.id) ?? 0) - (score.get(a.id) ?? 0) || byNew(a, b))
  }
  return [...jobs].sort(byNew)
}

/** The list's own state in the address: the search, Remote, the sort and the tab. */
export type JobTab = 'all' | 'saved' | 'applied'
export interface JobListState { q: string; remote: boolean; sort: JobSort | null; tab: JobTab }

export function readJobList(params: URLSearchParams): JobListState {
  const sort = params.get('sort'), tab = params.get('list')
  return {
    q: (params.get('q') ?? '').slice(0, 120),
    remote: params.get('remote') === '1',
    sort: JOB_SORTS.includes(sort as JobSort) ? sort as JobSort : null,
    tab: tab === 'saved' || tab === 'applied' ? tab : 'all',
  }
}

export function writeJobList(params: URLSearchParams, list: Partial<JobListState>): URLSearchParams {
  const next = new URLSearchParams(params)
  if (list.q !== undefined) { if (list.q.trim()) next.set('q', list.q); else next.delete('q') }
  if (list.remote !== undefined) { if (list.remote) next.set('remote', '1'); else next.delete('remote') }
  if (list.sort !== undefined) { if (list.sort) next.set('sort', list.sort); else next.delete('sort') }
  if (list.tab !== undefined) { if (list.tab !== 'all') next.set('list', list.tab); else next.delete('list') }
  return next
}
