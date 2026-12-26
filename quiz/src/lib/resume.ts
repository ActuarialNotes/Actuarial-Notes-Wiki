// The resume builder (`/apply/jobs/resume`, pages/Resume.tsx; docs/jobs.md,
// "Resume"): a one-page actuarial resume, kept in this browser alone.
//
// Two halves. The **exams** are read from the reader's own record, never
// typed: a requirement marked passed is "Passed", one being studied with a
// date ahead is "Sitting May 2027", one being studied with none "Studying",
// and the designations held from the credit record. The rest (contact,
// experience, education, skills, certifications) is the reader's, typed or
// **imported from LinkedIn's data export**: LinkedIn lets a member download a
// copy of their data, a ZIP of CSV files (Profile, Positions, Education,
// Skills, Certifications), which is read here in the browser and never sent.
// LinkedIn's API gives a third-party app only a member's name, email and
// photo, so the export is the way to bring a profile in.
//
// The other way round, each exam passed and designation held can be added to
// the reader's LinkedIn profile through LinkedIn's public "Add to profile"
// link (`linkedInAddUrl`), which opens LinkedIn's own form filled in.
//
// Pure, but for the storage wrappers at the foot.

import { TRACKS } from '../data/tracks'
import { parseCsv } from './workflowCsv'
import { EXAM_BODIES } from './questionPublisher'
import { JOB_DESIGNATIONS, JOB_EXAMS } from './jobs'
import { jobExamId } from './jobsDiscover'

export interface ResumeEntry {
  /** A role, a degree or a certification's name. */
  title: string
  /** The company, school or issuer. */
  org: string
  place: string
  start: string
  end: string
  detail: string
}

export interface Resume {
  name: string
  email: string
  phone: string
  city: string
  linkedin: string
  headline: string
  summary: string
  experience: ResumeEntry[]
  education: ResumeEntry[]
  certifications: ResumeEntry[]
  skills: string[]
}

export const EMPTY_RESUME: Resume = {
  name: '', email: '', phone: '', city: '', linkedin: '', headline: '', summary: '',
  experience: [], education: [], certifications: [], skills: [],
}

export const EMPTY_ENTRY: ResumeEntry = { title: '', org: '', place: '', start: '', end: '', detail: '' }

// ── Exams ───────────────────────────────────────────────────────────────────

const BODY_NAME: Readonly<Record<string, string>> = {
  SOA: 'Society of Actuaries',
  CAS: 'Casualty Actuarial Society',
  CIA: 'Canadian Institute of Actuaries',
}

const DESIGNATION_BODY: Readonly<Record<string, string>> = {
  ASA: 'SOA', FSA: 'SOA', ACAS: 'CAS', FCAS: 'CAS', ACIA: 'CIA',
}

/** Each requirement's name, from the credential tracks (its first listing). */
const NAMES: ReadonlyMap<string, string> = (() => {
  const m = new Map<string, string>()
  for (const t of TRACKS) for (const s of t.sections) for (const i of s.items) if (!m.has(i.id)) m.set(i.id, i.name)
  return m
})()

function bodyOf(key: string): string | null {
  return EXAM_BODIES[key] ?? (key.startsWith('CIA-') ? 'CIA' : key.startsWith('CAS-') ? 'CAS' : key.startsWith('FSA-') || key.startsWith('VEE-') ? 'SOA' : null)
}

/** One line of the resume's exams. */
export interface ExamLine {
  /** The progress key, or the designation. */
  key: string
  label: string
  /** "Society of Actuaries"; null where no body is known. */
  body: string | null
  status: string
  kind: 'designation' | 'passed' | 'sitting' | 'studying'
  /** The id a posting names this exam by (`JOB_EXAMS`), for matching a posting. */
  jobExam: string | null
}

const MONTH = (iso: string) => new Date(`${iso}T00:00:00`).toLocaleDateString('en-US', { month: 'short', year: 'numeric' })

/**
 * The resume's exams: designations held first, then exams passed, then those
 * being sat or studied, each in the tracks' order. A requirement not started
 * isn't listed.
 */
export function examLines(rows: readonly { exam_id: string; status: string; target_date: string | null }[], designations: readonly string[], today: string): ExamLine[] {
  const order = [...NAMES.keys()]
  const rank = (k: string) => { const i = order.indexOf(k); return i < 0 ? order.length : i }
  const des: ExamLine[] = designations.map(d => ({
    key: d,
    label: JOB_DESIGNATIONS[d] ?? d,
    body: DESIGNATION_BODY[d] ? BODY_NAME[DESIGNATION_BODY[d]] : null,
    status: 'Held',
    kind: 'designation',
    jobExam: null,
  }))
  const exams = rows
    .filter(r => r.status === 'completed' || r.status === 'in_progress')
    .slice()
    .sort((a, b) => (a.status === b.status ? 0 : a.status === 'completed' ? -1 : 1) || rank(a.exam_id) - rank(b.exam_id))
    .map((r): ExamLine => {
      const body = bodyOf(r.exam_id)
      const name = NAMES.get(r.exam_id) ?? r.exam_id
      const label = body ? `${name} (${body})` : name
      const base = { key: r.exam_id, label, body: body ? BODY_NAME[body] ?? null : null, jobExam: jobExamId(r.exam_id) }
      if (r.status === 'completed') return { ...base, status: 'Passed', kind: 'passed' }
      if (r.target_date && r.target_date >= today) return { ...base, status: `Sitting ${MONTH(r.target_date)}`, kind: 'sitting' }
      return { ...base, status: 'Studying', kind: 'studying' }
    })
  return [...des, ...exams]
}

/**
 * The exams a posting names, against the reader's lines: which they have
 * passed and which not. The posting's own exams only (`JobTags.exams`).
 */
export function postingExams(named: readonly string[], lines: readonly ExamLine[]): { exam: string; label: string; passed: boolean }[] {
  return named.map(e => ({
    exam: e,
    label: JOB_EXAMS[e]?.label ?? e,
    passed: lines.some(l => l.jobExam === e && l.kind === 'passed'),
  }))
}

/** The exams a posting names put first, keeping the rest in order. */
export function examsForPosting(lines: readonly ExamLine[], named: readonly string[]): ExamLine[] {
  const first = lines.filter(l => l.jobExam && named.includes(l.jobExam))
  return [...first, ...lines.filter(l => !first.includes(l))]
}

/**
 * LinkedIn's "Add to profile" link for a certification: LinkedIn's own form,
 * filled in with the name and issuer. Only for a line passed or held, with a
 * body to name.
 */
export function linkedInAddUrl(line: ExamLine): string | null {
  if ((line.kind !== 'passed' && line.kind !== 'designation') || !line.body) return null
  const q = new URLSearchParams({ startTask: 'CERTIFICATION_NAME', name: line.label, organizationName: line.body })
  return `https://www.linkedin.com/profile/add?${q.toString()}`
}

// ── LinkedIn's data export ──────────────────────────────────────────────────

/** Where a member asks LinkedIn for a copy of their data. */
export const LINKEDIN_EXPORT_URL = 'https://www.linkedin.com/mypreferences/d/download-my-data'

/** The export's files this reads, by their base name, lower case. */
export const LINKEDIN_FILES = ['profile.csv', 'positions.csv', 'education.csv', 'skills.csv', 'certifications.csv'] as const

export function isLinkedInFile(name: string): boolean {
  const base = name.split('/').pop()?.toLowerCase() ?? ''
  return (LINKEDIN_FILES as readonly string[]).includes(base)
}

/**
 * A CSV of the export as rows keyed by column. Some of LinkedIn's files open
 * with a few lines of notes before the header, so the header is the first
 * line naming `key`.
 */
function rowsOf(text: string, key: string): Record<string, string>[] {
  const lines = text.replace(/^\uFEFF/, '').split(/\r?\n/)
  const head = lines.findIndex(l => l.split(',').some(c => c.replace(/"/g, '').trim() === key))
  if (head < 0) return []
  const parsed = parseCsv(lines.slice(head).join('\n'))
  if (!parsed.ok) return []
  const { columns, rows } = parsed.table
  return rows.map(r => Object.fromEntries(columns.map((c, i) => [c.trim(), (r[i] ?? '').trim()])))
}

/** What the export holds, as much of a resume as it says. */
export interface LinkedInImport {
  resume: Partial<Resume>
  /** The files found, by base name. */
  found: string[]
}

/** Read the export's files (base names, any folder). Fields the files don't hold are absent. */
export function readLinkedInExport(files: readonly { name: string; text: string }[]): LinkedInImport {
  const by = new Map(files.map(f => [f.name.split('/').pop()!.toLowerCase(), f.text]))
  const resume: Partial<Resume> = {}
  const found = [...by.keys()].filter(isLinkedInFile)

  const profile = by.has('profile.csv') ? rowsOf(by.get('profile.csv')!, 'First Name')[0] : undefined
  if (profile) {
    const name = [profile['First Name'], profile['Last Name']].filter(Boolean).join(' ')
    if (name) resume.name = name
    if (profile['Headline']) resume.headline = profile['Headline']
    if (profile['Summary']) resume.summary = profile['Summary']
    if (profile['Geo Location']) resume.city = profile['Geo Location']
  }
  if (by.has('positions.csv')) {
    resume.experience = rowsOf(by.get('positions.csv')!, 'Company Name')
      .map(r => ({ title: r['Title'] ?? '', org: r['Company Name'] ?? '', place: r['Location'] ?? '', start: r['Started On'] ?? '', end: r['Finished On'] ?? '', detail: r['Description'] ?? '' }))
      .filter(e => e.title || e.org)
  }
  if (by.has('education.csv')) {
    resume.education = rowsOf(by.get('education.csv')!, 'School Name')
      .map(r => ({ title: r['Degree Name'] ?? '', org: r['School Name'] ?? '', place: '', start: r['Start Date'] ?? '', end: r['End Date'] ?? '', detail: r['Notes'] ?? '' }))
      .filter(e => e.title || e.org)
  }
  if (by.has('certifications.csv')) {
    resume.certifications = rowsOf(by.get('certifications.csv')!, 'Name')
      .map(r => ({ title: r['Name'] ?? '', org: r['Authority'] ?? '', place: '', start: r['Started On'] ?? '', end: r['Finished On'] ?? '', detail: '' }))
      .filter(e => e.title)
  }
  if (by.has('skills.csv')) {
    resume.skills = rowsOf(by.get('skills.csv')!, 'Name').map(r => r['Name']).filter((s): s is string => !!s)
  }
  return { resume, found }
}

/**
 * The import laid over the resume: a field the export holds replaces the
 * reader's only where theirs is empty, and its lists are added after theirs,
 * leaving out an entry already there.
 */
export function mergeImport(resume: Resume, imported: Partial<Resume>): Resume {
  const next = { ...resume }
  for (const k of ['name', 'email', 'phone', 'city', 'linkedin', 'headline', 'summary'] as const) {
    if (!next[k] && imported[k]) next[k] = imported[k]!
  }
  const same = (a: ResumeEntry, b: ResumeEntry) => a.title.toLowerCase() === b.title.toLowerCase() && a.org.toLowerCase() === b.org.toLowerCase()
  for (const k of ['experience', 'education', 'certifications'] as const) {
    const add = (imported[k] ?? []).filter(e => !next[k].some(x => same(x, e)))
    next[k] = [...next[k], ...add]
  }
  const skills = new Set(next.skills.map(s => s.toLowerCase()))
  next.skills = [...next.skills, ...(imported.skills ?? []).filter(s => !skills.has(s.toLowerCase()))]
  return next
}

// ── Output ──────────────────────────────────────────────────────────────────

const span = (e: ResumeEntry) => [e.start, e.end || (e.start ? 'Present' : '')].filter(Boolean).join(' – ')

/** The resume as plain text, for pasting into an application form. */
export function resumeText(r: Resume, exams: readonly ExamLine[]): string {
  const out: string[] = []
  if (r.name) out.push(r.name.toUpperCase())
  const contact = [r.email, r.phone, r.city, r.linkedin].filter(Boolean).join(' | ')
  if (contact) out.push(contact)
  if (r.headline) out.push(r.headline)
  const section = (title: string, lines: string[]) => { if (lines.length) out.push('', title.toUpperCase(), ...lines) }
  if (r.summary) section('Summary', [r.summary])
  section('Actuarial exams', exams.map(e => `${e.label}: ${e.status}`))
  const entries = (list: ResumeEntry[]) => list.flatMap(e => {
    const head = [e.title, e.org].filter(Boolean).join(', ')
    const meta = [e.place, span(e)].filter(Boolean).join(', ')
    return [meta ? `${head} (${meta})` : head, ...(e.detail ? [e.detail] : [])]
  })
  section('Experience', entries(r.experience))
  section('Education', entries(r.education))
  section('Certifications', entries(r.certifications))
  if (r.skills.length) section('Skills', [r.skills.join(', ')])
  return out.join('\n')
}

/** A stored resume, field by field; anything malformed is dropped. */
export function parseResume(raw: unknown): Resume {
  const o = (raw && typeof raw === 'object' ? raw : {}) as Record<string, unknown>
  const s = (v: unknown) => (typeof v === 'string' ? v : '')
  const entries = (v: unknown): ResumeEntry[] => (Array.isArray(v) ? v : []).filter(e => e && typeof e === 'object').map(e => {
    const x = e as Record<string, unknown>
    return { title: s(x.title), org: s(x.org), place: s(x.place), start: s(x.start), end: s(x.end), detail: s(x.detail) }
  })
  return {
    name: s(o.name), email: s(o.email), phone: s(o.phone), city: s(o.city), linkedin: s(o.linkedin), headline: s(o.headline), summary: s(o.summary),
    experience: entries(o.experience), education: entries(o.education), certifications: entries(o.certifications),
    skills: (Array.isArray(o.skills) ? o.skills : []).filter((x): x is string => typeof x === 'string'),
  }
}

const KEY = 'actuarial_resume_v1'

export function loadResume(): Resume | null {
  try {
    const raw = localStorage.getItem(KEY)
    return raw ? parseResume(JSON.parse(raw)) : null
  } catch {
    return null
  }
}

export function saveResume(r: Resume): void {
  try { localStorage.setItem(KEY, JSON.stringify(r)) } catch { /* storage off: kept for this visit only */ }
}
