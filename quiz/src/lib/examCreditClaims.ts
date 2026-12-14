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
import { PATHWAY_RULES, VEE_ROUTES, type Designation, type PathwayRule } from '../data/examCredits'
import { RETIRED_COMBOS, RETIRED_EXAMS, RETIRED_RULE_IDS } from '../data/retiredExams'

/** One requirement held by credit. */
export interface CreditClaim {
  /** A `data/tracks.ts` id. */
  id: string
  /** The route or pathway rule it came by (`examCredits.ts`), or `own` for credit the reader names no route for. */
  rule: string
  /** ISO date it was recorded. */
  at: string
}

export type Society = 'SOA' | 'CAS'
/** Where the route finder started: from nothing, from exams passed, or from a designation held. */
export type StartMode = 'new' | 'passed' | 'designation'
/** The field the reader wants to work in (`FIELDS` in `lib/routeFinder.ts`). */
export type FieldId = 'pc' | 'life' | 'health' | 'retirement' | 'investment' | 'unsure'
/** Where the reader wants to work. Only Canada brings in the CIA's pathways. */
export type Region = 'us' | 'canada' | 'elsewhere' | 'unsure'

export const START_MODES: readonly StartMode[] = ['new', 'passed', 'designation']
export const FIELD_IDS: readonly FieldId[] = ['pc', 'life', 'health', 'retirement', 'investment', 'unsure']
export const REGION_IDS: readonly Region[] = ['us', 'canada', 'elsewhere', 'unsure']

/** The checker's answers, kept so it opens where the reader left it. */
export interface CreditAnswers {
  /** The route finder's first answer. Null until it has been saved once. */
  start: StartMode | null
  /** Whose exams the reader has taken: one society, or both. */
  societies: Society[]
  field: FieldId | null
  region: Region | null
  /** Retired exams the reader passed (`data/retiredExams.ts`). */
  retired: string[]
  /** Whose exams the reader is taking, when it is one society. Kept for records saved before `societies`. */
  candidateOf: 'SOA' | 'CAS' | null
  /** Studies at, or graduated from, a CIA-accredited program. Null until asked. */
  accredited: boolean | null
  /** The accredited university, by its name in `data/ciaPrograms.json`. */
  university: string | null
  /** Its mandatory courses ticked done, by `courseKey`. */
  courses: string[]
  /** The CIA pathway the reader takes to the ACIA (an ACIA rule's id in `PATHWAY_RULES`). Null until chosen. */
  pathway: string | null
}

export interface CreditRecord extends CreditAnswers {
  credits: CreditClaim[]
  designations: Designation[]
}

export const EMPTY_RECORD: CreditRecord = {
  credits: [], designations: [], start: null, societies: [], field: null, region: null, retired: [],
  candidateOf: null, accredited: null, university: null, courses: [], pathway: null,
}

/** The designations the checker offers, in the order it lists them. */
export const DESIGNATIONS: readonly Designation[] = [
  'ASA', 'FSA', 'ACAS', 'FCAS', 'ACIA', 'IFoA', 'IAAust', 'ASSA', 'SAI', 'DAV',
]

const TRACK_IDS: ReadonlySet<string> = new Set(TRACKS.flatMap(t => t.sections.flatMap(s => s.items.map(i => i.id))))
const RULE_IDS: ReadonlySet<string> = new Set(['own', ...VEE_ROUTES.map(r => r.id), ...PATHWAY_RULES.map(r => r.id), ...RETIRED_RULE_IDS])
const RETIRED_IDS: ReadonlySet<string> = new Set(RETIRED_EXAMS.map(r => r.id))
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
  const start = START_MODES.find(m => m === value.start) ?? null
  const fromList = (Array.isArray(value.societies) ? value.societies : []) as unknown[]
  // A record saved before `societies` named one society as `candidateOf`.
  const societies = (['SOA', 'CAS'] as const).filter(b => fromList.includes(b) || (fromList.length === 0 && candidateOf === b))
  const field = FIELD_IDS.find(f => f === value.field) ?? null
  const region = REGION_IDS.find(r => r === value.region) ?? null
  const retired = Array.isArray(value.retired)
    ? [...new Set(value.retired.filter((r): r is string => typeof r === 'string' && RETIRED_IDS.has(r)))]
    : []
  const pathway = ACIA_PATHWAYS.some(r => r.id === value.pathway) ? value.pathway as string : null
  return { credits, designations, start, societies, field, region, retired, candidateOf, accredited, university, courses, pathway }
}

/** The checker's answers on their own, for a save that keeps them as they are. */
export function answersOf(record: CreditRecord): CreditAnswers {
  const { start, societies, field, region, retired, candidateOf, accredited, university, courses, pathway } = record
  return { start, societies, field, region, retired, candidateOf, accredited, university, courses, pathway }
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
  const answers = account.start !== null || account.accredited !== null || account.candidateOf !== null || account.university !== null
    ? account : local
  return {
    start: answers.start,
    societies: answers.societies,
    field: answers.field,
    region: answers.region,
    retired: answers.retired,
    candidateOf: answers.candidateOf,
    accredited: answers.accredited,
    university: answers.university,
    courses: answers.courses,
    pathway: account.pathway ?? local.pathway,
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
  const retired = RETIRED_EXAMS.find(r => r.id === rule)
  if (retired) return retired.from ? `CAS waiver for ${retired.from} ${retired.code}` : `Transition from ${retired.code} (${retired.body})`
  const combo = RETIRED_COMBOS.find(c => c.id === rule)
  if (combo) {
    if (combo.id === 'soa-fam-halves') return 'Transition from FAM-L and FAM-S (SOA)'
    if (combo.id === 'soa-giint-gifreu') return 'Transition from GIINT and GIFREU (SOA)'
    const codes = (combo.needs.rows ?? []).map(id => RETIRED_EXAMS.find(r => r.id === id)?.code ?? id)
    return `CAS waiver for IFoA ${codes.slice(0, -1).join(', ')} and ${codes[codes.length - 1]}`
  }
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

// ── Completed ───────────────────────────────────────────────────────────────

/**
 * One requirement the reader is done with, as Completed lists it: passed, or
 * held by credit with the rule it came by. Both are saved as `completed` in
 * `exam_progress`; a claim in the credit record is what makes one a credit.
 */
export interface CompletedItem {
  id: string
  name: string
  how: 'passed' | 'credit'
  /** The credit's rule, as `ruleLabel` names it; null for a pass. */
  rule: string | null
}

/** A requirement's name as Completed shows it: "Exam P", not "Exam P-1". */
export function completedName(id: string): string {
  return requirementName(id).replace(/^(Exam [A-Z]+)-\d$/, '$1')
}

/** Every requirement the tracks list, in route order, the given track's first. */
export function requirementOrder(trackKey: string | null): string[] {
  const order: string[] = []
  const seen = new Set<string>()
  const first = TRACKS.find(t => t.key === trackKey)
  for (const track of first ? [first, ...TRACKS.filter(t => t !== first)] : TRACKS) {
    for (const section of track.sections) {
      for (const item of section.items) {
        if (!seen.has(item.id)) { seen.add(item.id); order.push(item.id) }
      }
    }
  }
  return order
}

/**
 * The Completed list: every requirement saved as completed, and every credit
 * (a claim is completed too, but is listed even before progress has loaded),
 * in route order. A requirement no track names goes last.
 */
export function completedItems(
  progress: Readonly<Record<string, string>>,
  credits: readonly CreditClaim[],
  order: readonly string[],
): CompletedItem[] {
  const ids = new Set<string>(credits.map(c => c.id))
  for (const [id, status] of Object.entries(progress)) if (status === 'completed') ids.add(id)
  const rank = (id: string) => { const i = order.indexOf(id); return i === -1 ? Infinity : i }
  return [...ids]
    .sort((a, b) => rank(a) - rank(b) || a.localeCompare(b))
    .map(id => {
      const claim = credits.find(c => c.id === id)
      return { id, name: completedName(id), how: claim ? 'credit' : 'passed', rule: claim ? ruleLabel(claim.rule) : null }
    })
}

// ── Your path ───────────────────────────────────────────────────────────────

/** One step of a credential: a requirement, or a pair either of which meets it. */
export interface CredentialStep {
  key: string
  /** The requirements that meet it: one, or an `or` pair. Empty for the electives, which no one id meets. */
  ids: string[]
  name: string
  /** The track section it is listed under. */
  group: string
  done: boolean
}

/**
 * A credential's requirements as Your path counts them: every requirement of
 * its sections (an `or` pair as one), and a fellowship's practice-area
 * electives as one step, which the app does not count done.
 */
export function credentialSteps(trackKey: string | null, done: ReadonlySet<string>, path?: PathChoice): CredentialStep[] {
  const track = TRACKS.find(t => t.key === trackKey) ?? TRACKS[0]
  const rule = track.key === 'ACIA' ? aciaPathway(path?.pathway) : undefined
  if (rule) return pathwaySteps(rule, done, path?.designations ?? [])
  const steps: CredentialStep[] = []
  const seen = new Set<string>()
  let electives = false
  for (const section of track.sections) {
    if (section.elective) { electives = true; continue }
    for (const item of section.items) {
      if (seen.has(item.id)) continue
      seen.add(item.id)
      const partner = item.or ? section.items.find(i => i.id === item.or) : undefined
      if (partner) seen.add(partner.id)
      const ids = partner ? [item.id, partner.id] : [item.id]
      steps.push({
        key: item.id,
        ids,
        name: ids.map(completedName).join(' or '),
        group: section.label,
        done: ids.some(id => done.has(id)),
      })
    }
  }
  if (electives) steps.push({ key: 'electives', ids: [], name: 'One practice-area pathway', group: 'Electives', done: false })
  return steps
}

// ── The ACIA's pathways ─────────────────────────────────────────────────────

/** The CIA's pathways to the ACIA, one of which the reader takes. */
export const ACIA_PATHWAYS: readonly PathwayRule[] = PATHWAY_RULES.filter(r => r.designation === 'ACIA')

/** Who each pathway is for, in a few words: the card's line under "Pathway 2". */
const PATHWAY_WHO: Record<string, string> = {
  'p1-acia': 'From a CIA-accredited program',
  'p2-acia-designation': 'With an associate designation',
  'p2-acia-cas-candidate': 'As a CAS candidate',
  'p2-acia-soa-candidate': 'As an SOA candidate',
  'p2-acia-iaa-unrecognized': 'As an actuary from another IAA member',
}

export function pathwayWho(rule: PathwayRule): string {
  return PATHWAY_WHO[rule.id] ?? rule.eligible
}

/** What Your path needs to count a credential by the reader's pathway. */
export interface PathChoice {
  pathway: string | null
  designations: readonly Designation[]
}

export function aciaPathway(id: string | null | undefined): PathwayRule | undefined {
  return id ? ACIA_PATHWAYS.find(r => r.id === id) : undefined
}

/**
 * The ACIA by one pathway, as steps: what the pathway asks the reader to hold
 * to take it (a designation, or a society's exams), then the ACIA requirements
 * it still lists. What the app tracks no id for (the workshop, a degree) is
 * `pathwayNotes`, not a step.
 */
export function pathwaySteps(rule: PathwayRule, done: ReadonlySet<string>, designations: readonly Designation[]): CredentialStep[] {
  const steps: CredentialStep[] = []
  const held = withImplied(designations)
  const named = rule.holds?.designationAnyOf
  if (named) {
    steps.push({
      key: 'designation',
      ids: [],
      name: 'An associate designation the CIA recognizes',
      group: 'To take this pathway',
      done: named.some(d => held.has(d)),
    })
  }
  for (const group of rule.holds?.allOf ?? []) {
    steps.push({
      key: group[0],
      ids: [...group],
      name: group.map(completedName).join(' or '),
      group: 'To take this pathway',
      done: group.some(id => done.has(id)),
    })
  }
  for (const req of rule.requires) {
    if (!req.id) continue
    steps.push({
      key: req.id,
      ids: [req.id],
      name: completedName(req.id),
      group: 'ACIA',
      done: done.has(req.id) || (!!req.orCreditFor && req.orCreditFor.every(id => done.has(id))),
    })
  }
  return steps
}

/** What a pathway also requires that the app has no requirement for: the workshop, a degree, an orientation module. */
export function pathwayNotes(trackKey: string | null, pathway: string | null): string[] {
  const rule = trackKey === 'ACIA' ? aciaPathway(pathway) : undefined
  return rule ? rule.requires.filter(r => !r.id).map(r => r.name) : []
}

/** Every requirement saved as completed or held by credit. */
export function doneSet(progress: Readonly<Record<string, string>>, credits: readonly CreditClaim[]): Set<string> {
  const ids = new Set<string>(credits.map(c => c.id))
  for (const [id, status] of Object.entries(progress)) if (status === 'completed') ids.add(id)
  return ids
}

/** A credential's name on Your path: its designation, or "All exams" for the track of every exam. */
export function credentialLabel(trackKey: string | null): string {
  const track = TRACKS.find(t => t.key === trackKey) ?? TRACKS[0]
  return track.key === 'DEFAULT' ? 'All exams' : track.label
}

/** What the Your path row says: the credential, and how much of it is done. */
export function pathValue(trackKey: string | null, steps: readonly CredentialStep[]): string {
  return `${credentialLabel(trackKey)} · ${steps.filter(s => s.done).length} of ${steps.length}`
}
