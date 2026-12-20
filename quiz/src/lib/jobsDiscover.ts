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
// - **Spin the globe**: a city with postings, picked at random, never the one
//   just shown.
//
// Kept out of `lib/jobs.ts`, which Apply's home reads, so it rides only in the
// Jobs chunk. Pure but for the two storage wrappers at the foot.

import { JOB_EXAMS, LEVEL_LABEL, type JobArea, type JobCity, type JobLevel, type JobPosting } from './jobs'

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

/** A city to fly to, at random, never `avoid` while another is there. */
export function spinCity(cities: readonly JobCity[], random: () => number, avoid: string | null = null): JobCity | null {
  const pool = cities.length > 1 ? cities.filter(c => c.home.label !== avoid) : cities
  if (pool.length === 0) return null
  return pool[Math.min(pool.length - 1, Math.floor(random() * pool.length))]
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
