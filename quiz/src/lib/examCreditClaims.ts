// The reader's credits: which requirements they hold by credit rather than by
// sitting them, and the designations they already hold (roadmap L36).
//
// A requirement claimed here is also saved as `completed` in `exam_progress`,
// so every surface that reads progress (the route, Today, the exam switcher)
// treats it as done without knowing about credit. This record is what lets the
// route say *By credit* beside it, and what the credit checker starts from.
//
// Kept in the browser and, signed in, on the account
// (`user_metadata.exam_credits`, `hooks/useExamCredits.ts`). Pure and tested.

import { TRACKS } from '../data/tracks'
import { PATHWAY_RULES, VEE_ROUTES, type Designation } from '../data/examCredits'

/** One requirement held by credit. */
export interface CreditClaim {
  /** A `data/tracks.ts` id. */
  id: string
  /** The route or pathway rule it came by (`examCredits.ts`), or `own` for credit the reader names no route for. */
  rule: string
  /** ISO date it was recorded. */
  at: string
}

/** The checker's answers, kept so it opens where the reader left it. */
export interface CreditAnswers {
  /** Without a designation: whose exams the reader is taking. */
  candidateOf: 'SOA' | 'CAS' | null
  /** Studies at, or graduated from, a CIA-accredited program. Null until asked. */
  accredited: boolean | null
  /** The accredited university, by its name in `data/ciaPrograms.json`. */
  university: string | null
  /** Its mandatory courses ticked done, by `courseKey`. */
  courses: string[]
}

export interface CreditRecord extends CreditAnswers {
  credits: CreditClaim[]
  designations: Designation[]
}

export const EMPTY_RECORD: CreditRecord = {
  credits: [], designations: [], candidateOf: null, accredited: null, university: null, courses: [],
}

/** The designations the checker offers, in the order it lists them. */
export const DESIGNATIONS: readonly Designation[] = [
  'ASA', 'FSA', 'ACAS', 'FCAS', 'ACIA', 'IFoA', 'IAAust', 'ASSA', 'SAI', 'DAV',
]

const TRACK_IDS: ReadonlySet<string> = new Set(TRACKS.flatMap(t => t.sections.flatMap(s => s.items.map(i => i.id))))
const RULE_IDS: ReadonlySet<string> = new Set(['own', ...VEE_ROUTES.map(r => r.id), ...PATHWAY_RULES.map(r => r.id)])
const ISO_DATE = /^\d{4}-\d{2}-\d{2}$/

/** A record read from storage or the account, field by field; anything unknown is dropped. */
export function parseCreditRecord(raw: unknown): CreditRecord {
  if (!raw || typeof raw !== 'object') return EMPTY_RECORD
  const value = raw as Record<string, unknown>
  const credits: CreditClaim[] = []
  const seen = new Set<string>()
  if (Array.isArray(value.credits)) {
    for (const item of value.credits) {
      if (!item || typeof item !== 'object') continue
      const { id, rule, at } = item as Record<string, unknown>
      if (typeof id !== 'string' || !TRACK_IDS.has(id) || seen.has(id)) continue
      if (typeof rule !== 'string' || !RULE_IDS.has(rule)) continue
      if (typeof at !== 'string' || !ISO_DATE.test(at)) continue
      seen.add(id)
      credits.push({ id, rule, at })
    }
  }
  const designations = Array.isArray(value.designations)
    ? DESIGNATIONS.filter(d => (value.designations as unknown[]).includes(d))
    : []
  const candidateOf = value.candidateOf === 'SOA' || value.candidateOf === 'CAS' ? value.candidateOf : null
  const accredited = typeof value.accredited === 'boolean' ? value.accredited : null
  const university = typeof value.university === 'string' && value.university.length <= 200 ? value.university : null
  const courses = Array.isArray(value.courses)
    ? [...new Set(value.courses.filter((c): c is string => typeof c === 'string' && c.length <= 200))]
    : []
  return { credits, designations, candidateOf, accredited, university, courses }
}

export function isEmptyRecord(record: CreditRecord): boolean {
  return sameRecord(record, EMPTY_RECORD)
}

/** Record credit for these requirements, by one rule. A requirement already claimed keeps its first record. */
export function withClaims(record: CreditRecord, ids: readonly string[], rule: string, at: string): CreditRecord {
  const have = new Set(record.credits.map(c => c.id))
  const added = ids.filter(id => TRACK_IDS.has(id) && !have.has(id))
  if (added.length === 0 || !RULE_IDS.has(rule)) return record
  return { ...record, credits: [...record.credits, ...[...new Set(added)].map(id => ({ id, rule, at }))] }
}

export function withoutClaim(record: CreditRecord, id: string): CreditRecord {
  if (!record.credits.some(c => c.id === id)) return record
  return { ...record, credits: record.credits.filter(c => c.id !== id) }
}

export function withDesignation(record: CreditRecord, designation: Designation, held: boolean): CreditRecord {
  const has = record.designations.includes(designation)
  if (has === held) return record
  const next = held ? [...record.designations, designation] : record.designations.filter(d => d !== designation)
  return { ...record, designations: DESIGNATIONS.filter(d => next.includes(d)) }
}

/**
 * Two records joined, for the sign-in that finds one in the browser and one on
 * the account: every claim of either (the account's where both have one) and
 * every designation of either.
 */
export function mergeCreditRecords(account: CreditRecord, local: CreditRecord): CreditRecord {
  const ids = new Set(account.credits.map(c => c.id))
  // The answers are the account's where it has given them.
  const answers = account.accredited !== null || account.candidateOf !== null || account.university !== null
    ? account : local
  return {
    candidateOf: answers.candidateOf,
    accredited: answers.accredited,
    university: answers.university,
    courses: answers.courses,
    credits: [...account.credits, ...local.credits.filter(c => !ids.has(c.id))],
    designations: DESIGNATIONS.filter(d => account.designations.includes(d) || local.designations.includes(d)),
  }
}

export function sameRecord(a: CreditRecord, b: CreditRecord): boolean {
  return JSON.stringify(a) === JSON.stringify(b)
}

export function claimFor(record: CreditRecord, id: string): CreditClaim | undefined {
  return record.credits.find(c => c.id === id)
}

/** What a claim's rule is called on screen. */
export function ruleLabel(rule: string): string {
  const route = VEE_ROUTES.find(r => r.id === rule)
  if (route) {
    if (route.kind === 'course') return `University course (${route.body})`
    if (route.kind === 'alternate') return `Alternate option (${route.body})`
    if (route.kind === 'transition') return `Transition credit (${route.body})`
    return route.body === 'CAS' ? 'Through the SOA (CAS)' : `Another body's credit (${route.body})`
  }
  const pathway = PATHWAY_RULES.find(r => r.id === rule)
  if (pathway) return `CIA Pathway ${pathway.pathway}`
  return 'Credit'
}

/** Every requirement the app knows the name of, by id: the tracks' own names. */
export function requirementName(id: string): string {
  for (const track of TRACKS) {
    for (const section of track.sections) {
      const item = section.items.find(i => i.id === id)
      if (item) return item.name
    }
  }
  return id
}

// ── What the checker reads ──────────────────────────────────────────────────

/** The ACIA's own requirements the app tracks, as Pathway 1 lists them. */
export const ACIA_TRACKED: readonly string[] = ['CIA-ACIA-M1', 'CIA-ACIA-M2', 'CIA-ACIA-CAPSTONE']

/**
 * The ACIA requirements a pathway rule leaves out, and so credits: what
 * Pathway 1 requires and the rule doesn't. None for an FCIA rule, whose
 * requirements the tracks don't hold one for one.
 */
export function pathwayCredits(ruleId: string): string[] {
  const rule = PATHWAY_RULES.find(r => r.id === ruleId)
  if (!rule || rule.designation !== 'ACIA') return []
  const required = new Set(rule.requires.map(r => r.id).filter(Boolean))
  return ACIA_TRACKED.filter(id => !required.has(id))
}

/** The ACIA rules that credit one requirement, and those that still ask for it. */
export function pathwaysFor(id: string): { credits: string[]; requires: string[] } {
  const acia = PATHWAY_RULES.filter(r => r.designation === 'ACIA')
  return {
    credits: acia.filter(r => pathwayCredits(r.id).includes(id)).map(r => r.id),
    requires: acia.filter(r => r.requires.some(q => q.id === id)).map(r => r.id),
  }
}

/** Every requirement a pathway rule tests for, in the rules' order: what the checker asks about. */
export const CHECKER_REQUIREMENTS: readonly string[] = (() => {
  const ids: string[] = []
  const add = (id: string) => { if (!ids.includes(id)) ids.push(id) }
  for (const rule of PATHWAY_RULES) {
    for (const group of rule.holds?.allOf ?? []) group.forEach(add)
    for (const req of rule.requires) req.orCreditFor?.forEach(add)
  }
  return ids
})()

/** What the reader holds, for `pathwayMatches`: every requirement completed or credited, and the designations ticked. */
export function heldFrom(
  progress: Record<string, string | undefined>,
  record: Pick<CreditRecord, 'credits' | 'designations'> & { accredited?: boolean | null },
): { credits: Set<string>; designations: Set<Designation>; accreditedProgram: boolean } {
  const credits = new Set<string>(record.credits.map(c => c.id))
  for (const [id, status] of Object.entries(progress)) if (status === 'completed') credits.add(id)
  return { credits, designations: withImplied(record.designations), accreditedProgram: record.accredited === true }
}

/** A fellow holds the associateship below it: an FCAS is an ACAS, an FSA an ASA. */
const IMPLIES: Partial<Record<Designation, Designation>> = { FCAS: 'ACAS', FSA: 'ASA' }

export function withImplied(designations: readonly Designation[]): Set<Designation> {
  const out = new Set(designations)
  for (const d of designations) {
    const implied = IMPLIES[d]
    if (implied) out.add(implied)
  }
  return out
}

/** The VEEs, as the tracks key them. */
export const VEE_IDS: readonly string[] = ['VEE-MS', 'VEE-ECON', 'VEE-AF']

/** Whether a requirement has ways to get credit the app can list: a VEE's routes, or the pathways that credit an ACIA requirement. */
export function hasCreditWays(id: string): boolean {
  return VEE_IDS.includes(id) || ACIA_TRACKED.includes(id)
}

/** What the Settings row says: how many credits, or nothing. */
export function creditsValue(count: number): string | null {
  if (count === 0) return null
  return count === 1 ? '1 credit' : `${count} credits`
}
