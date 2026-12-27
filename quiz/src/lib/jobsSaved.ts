// Saved and Applied (docs/jobs.md, "Saved and Applied"): the postings a reader
// keeps, and the ones they say they applied to. One record per posting, its
// status and when it last changed; taking a posting off the list leaves a
// `removed` record, so the removal reaches the reader's other devices instead
// of the posting coming back from one that still had it.
//
// Kept in the browser (`actuarial_jobs_saved_v1`) and, signed in, in
// `user_saved_jobs`, one row a posting. Two copies are joined posting by
// posting, the later change winning (`mergeSavedJobs`). A record keeps the
// posting's title, employer, place and link as they were when it was saved, so
// a posting that has left the feed still shows under Saved ("No longer
// listed") and still opens. Pure but for the two storage wrappers at the foot.

import type { JobPosting } from './jobs'

export type SavedStatus = 'saved' | 'applied' | 'removed'

export interface SavedJob {
  id: string
  status: SavedStatus
  /** When the status last changed (ms since 1970). */
  at: number
  title: string
  employer: string | null
  location: string | null
  url: string
}

export type SavedJobs = Readonly<Record<string, SavedJob>>

const STATUSES: readonly SavedStatus[] = ['saved', 'applied', 'removed']

/** One record read from storage or a row, or null when it isn't one. */
export function parseSavedJob(raw: unknown): SavedJob | null {
  if (!raw || typeof raw !== 'object') return null
  const o = raw as Record<string, unknown>
  if (typeof o.id !== 'string' || !o.id || !STATUSES.includes(o.status as SavedStatus)) return null
  if (typeof o.at !== 'number' || !Number.isFinite(o.at)) return null
  if (typeof o.title !== 'string' || typeof o.url !== 'string' || !/^https?:\/\//.test(o.url)) return null
  const text = (v: unknown) => (typeof v === 'string' && v ? v.slice(0, 300) : null)
  return { id: o.id.slice(0, 200), status: o.status as SavedStatus, at: o.at, title: o.title.slice(0, 300), employer: text(o.employer), location: text(o.location), url: o.url }
}

export function parseSavedJobs(raw: unknown): Record<string, SavedJob> {
  const out: Record<string, SavedJob> = {}
  if (!Array.isArray(raw)) return out
  for (const item of raw) {
    const job = parseSavedJob(item)
    if (job && (!out[job.id] || out[job.id].at < job.at)) out[job.id] = job
  }
  return out
}

/** A posting's status now: saved, applied, or none. */
export function savedStatus(saved: SavedJobs, id: string): 'saved' | 'applied' | null {
  const s = saved[id]?.status
  return s === 'saved' || s === 'applied' ? s : null
}

/** The record for a posting given a new status, at `now`, its facts read off the posting. */
export function withStatus(saved: SavedJobs, job: Pick<JobPosting, 'id' | 'title' | 'employer' | 'location' | 'url'>, status: SavedStatus, now: number): Record<string, SavedJob> {
  const before = saved[job.id]
  // Never older than what it replaces, so a clock behind the other device's still wins on this one.
  const at = before ? Math.max(now, before.at + 1) : now
  return { ...saved, [job.id]: { id: job.id, status, at, title: job.title, employer: job.employer, location: job.location, url: job.url } }
}

/**
 * The bookmark pressed: a posting not kept is saved, a saved one removed. An
 * applied one stays applied (Applied is the stronger record); removing it is
 * `withStatus(…, 'removed')`, from its own page.
 */
export function toggleSaved(saved: SavedJobs, job: Pick<JobPosting, 'id' | 'title' | 'employer' | 'location' | 'url'>, now: number): Record<string, SavedJob> {
  const status = savedStatus(saved, job.id)
  if (status === 'applied') return { ...saved }
  return withStatus(saved, job, status === 'saved' ? 'removed' : 'saved', now)
}

/** Two copies joined posting by posting, the later change winning (the first copy on a tie). */
export function mergeSavedJobs(a: SavedJobs, b: SavedJobs): Record<string, SavedJob> {
  const out: Record<string, SavedJob> = { ...a }
  for (const [id, job] of Object.entries(b)) if (!out[id] || out[id].at < job.at) out[id] = job
  return out
}

/** The records of `local` the server doesn't have, or has older: what to write. */
export function newerThan(local: SavedJobs, remote: SavedJobs): SavedJob[] {
  return Object.values(local).filter(j => !remote[j.id] || remote[j.id].at < j.at)
}

/** The kept postings under one tab, the latest change first. */
export function savedList(saved: SavedJobs, status: 'saved' | 'applied'): SavedJob[] {
  return Object.values(saved).filter(j => j.status === status).sort((x, y) => y.at - x.at)
}

/** A record as a posting, for one that has left the feed: no city, no tags. */
export function savedAsPosting(job: SavedJob): JobPosting {
  return { id: job.id, title: job.title, employer: job.employer, source: '', url: job.url, posted: null, location: job.location, places: [], remote: false, tags: { level: 'experienced' } }
}

// ── The row in `user_saved_jobs` ─────────────────────────────────────────────

export interface SavedJobRow {
  job_id: string
  status: SavedStatus
  title: string
  employer: string | null
  location: string | null
  url: string
  updated_at: string
}

export function toRow(job: SavedJob): SavedJobRow {
  return { job_id: job.id, status: job.status, title: job.title, employer: job.employer, location: job.location, url: job.url, updated_at: new Date(job.at).toISOString() }
}

export function fromRows(rows: readonly Partial<SavedJobRow>[]): Record<string, SavedJob> {
  return parseSavedJobs(rows.map(r => ({ id: r.job_id, status: r.status, at: r.updated_at ? Date.parse(r.updated_at) : NaN, title: r.title, employer: r.employer, location: r.location, url: r.url })))
}

const KEY = 'actuarial_jobs_saved_v1'

export function loadSavedJobs(): Record<string, SavedJob> {
  try { return parseSavedJobs(JSON.parse(localStorage.getItem(KEY) ?? '[]')) } catch { return {} }
}

export function storeSavedJobs(saved: SavedJobs): void {
  try { localStorage.setItem(KEY, JSON.stringify(Object.values(saved))) } catch { /* storage full or off: the account still has it */ }
}
