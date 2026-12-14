// What the reader has done, and what it counts for today (roadmap L36): the
// search behind Your path's Add, and its reverse, the ways to have one
// requirement. A reader knows the exam they sat ("MFE") or the course they
// took, not the requirement it is credited to now (ATPA); this index starts
// from what they know.
//
// Every entry is read from the data the route finder uses: the requirements of
// `data/tracks.ts`, the SOA's and CAS's transition tables in
// `data/retiredExams.ts` (with the CAS's waivers for IFoA exams), the VEE routes and the CIA's pathways in
// `data/examCredits.ts`, and the designations the credit record holds. Nothing
// is added here: an entry grants what its row grants. Pure and tested.

import { TRACKS } from '../data/tracks'
import { PATHWAY_RULES, VEE_ROUTES, type CreditRoute, type Designation, type PathwayRule } from '../data/examCredits'
import { RETIRED_COMBOS, RETIRED_EXAMS, retiredCredits, type RetiredExam } from '../data/retiredExams'
import { foldText, searchBy } from './appSearch'
import { DESIGNATIONS, completedName, pathwaysFor, requirementName } from './examCreditClaims'
import { routeHeading } from './creditGuide'

export type CreditEntry =
  /** A requirement as it is today: sat and passed under its own name. */
  | { kind: 'requirement'; key: string; id: string }
  /** An exam the SOA or CAS has retired, and what it counts for now. */
  | { kind: 'retired'; key: string; row: RetiredExam }
  /** Another body's exam the CAS gives a waiver for (an IFoA subject). */
  | { kind: 'waiver'; key: string; row: RetiredExam }
  /** A course or another exam that gives VEE credit. */
  | { kind: 'route'; key: string; route: CreditRoute }
  /** A designation held. */
  | { kind: 'designation'; key: string; designation: Designation }

/** What each designation stands for, as the societies name them. */
export const DESIGNATION_NAMES: Record<Designation, string> = {
  ASA: 'Associate of the Society of Actuaries',
  FSA: 'Fellow of the Society of Actuaries',
  ACAS: 'Associate of the Casualty Actuarial Society',
  FCAS: 'Fellow of the Casualty Actuarial Society',
  ACIA: 'Associate of the Canadian Institute of Actuaries',
  IFoA: 'Institute and Faculty of Actuaries',
  IAAust: 'Actuaries Institute Australia',
  ASSA: 'Actuarial Society of South Africa',
  SAI: 'Society of Actuaries in Ireland',
  DAV: 'Deutsche Aktuarvereinigung',
}

/** What else a designation is typed as: the IFoA's Fellows write FIA (or FFA, from the Faculty). */
const DESIGNATION_ALIASES: Partial<Record<Designation, string[]>> = {
  IFoA: ['FIA', 'FFA', 'Fellow of the Institute and Faculty of Actuaries'],
}

const REQUIREMENT_IDS: string[] = (() => {
  const ids: string[] = []
  for (const t of TRACKS) for (const s of t.sections) for (const i of s.items) if (!ids.includes(i.id)) ids.push(i.id)
  return ids
})()

/**
 * The VEE routes a reader can name as something they did. A transition route
 * repeats a retired exam's row (VEE Applied Statistics), so it is left to the row.
 */
const NAMED_ROUTES: CreditRoute[] = VEE_ROUTES.filter(r => r.kind !== 'transition')

export const CREDIT_ENTRIES: readonly CreditEntry[] = [
  ...REQUIREMENT_IDS.map(id => ({ kind: 'requirement' as const, key: `req:${id}`, id })),
  ...RETIRED_EXAMS.filter(row => !row.from).map(row => ({ kind: 'retired' as const, key: `retired:${row.id}`, row })),
  ...RETIRED_EXAMS.filter(row => row.from).map(row => ({ kind: 'waiver' as const, key: `waiver:${row.id}`, row })),
  ...NAMED_ROUTES.map(route => ({ kind: 'route' as const, key: `route:${route.id}`, route })),
  ...DESIGNATIONS.map(designation => ({ kind: 'designation' as const, key: `designation:${designation}`, designation })),
]

/** The name an entry is listed under. */
export function entryTitle(entry: CreditEntry): string {
  switch (entry.kind) {
    case 'requirement': return completedName(entry.id)
    case 'retired': return entry.row.code
    case 'waiver': return entry.row.name
    case 'route': return routeHeading(entry.route)
    case 'designation': return entry.designation
  }
}

/** A retired exam's code as a candidate types it: the SOA's lettered exams were "Exam C", "Exam M". */
function spokenCode(row: RetiredExam): string | null {
  return /^[A-Z]{1,4}$/.test(row.code) ? `Exam ${row.code}` : null
}

function fields(entry: CreditEntry): (string | null)[] {
  switch (entry.kind) {
    case 'requirement': return [completedName(entry.id), requirementName(entry.id), entry.id]
    case 'retired': return [entry.row.code, spokenCode(entry.row), entry.row.name, `${entry.row.body} ${entry.row.code}`]
    case 'waiver': return [entry.row.code, entry.row.name]
    case 'route': return [routeHeading(entry.route), `${requirementName(entry.route.requirement)} ${routeHeading(entry.route)}`]
    case 'designation': return [entry.designation, DESIGNATION_NAMES[entry.designation], ...(DESIGNATION_ALIASES[entry.designation] ?? [])]
  }
}

/** The requirements an entry counts for. A designation is recorded as itself and counts for none. */
export function entryGrants(entry: CreditEntry): string[] {
  switch (entry.kind) {
    case 'requirement': return [entry.id]
    case 'retired':
    case 'waiver': return entry.row.grants
    case 'route': return [entry.route.requirement]
    case 'designation': return []
  }
}

export const ENTRY_GROUPS: { kind: CreditEntry['kind']; label: string }[] = [
  { kind: 'requirement', label: 'Exams and courses today' },
  { kind: 'retired', label: 'Retired exams' },
  { kind: 'waiver', label: 'Another body’s exams' },
  { kind: 'route', label: 'Courses and other ways' },
  { kind: 'designation', label: 'Designations' },
]

/**
 * Add's search: every entry the query names, best match first, grouped by
 * kind in the order the groups' best matches come. A requirement already done
 * and a designation already held are left out.
 */
export function searchCredit(
  query: string,
  done: { requirements: ReadonlySet<string>; designations: readonly Designation[] },
  limit = 8,
): { kind: CreditEntry['kind']; label: string; entries: CreditEntry[] }[] {
  const open = CREDIT_ENTRIES.filter(e =>
    !(e.kind === 'requirement' && done.requirements.has(e.id)) &&
    !(e.kind === 'designation' && done.designations.includes(e.designation)))
  // A name typed whole ("Exam C", "MFE") comes first, ahead of the names it begins.
  const q = foldText(query)
  const exact = (e: CreditEntry) => fields(e).some(f => !!f && foldText(f) === q)
  const ranked = searchBy(open, query, fields, 60)
  const hits = [...ranked.filter(exact), ...ranked.filter(e => !exact(e))]
  const groups: { kind: CreditEntry['kind']; label: string; entries: CreditEntry[] }[] = []
  for (const hit of hits) {
    let group = groups.find(g => g.kind === hit.kind)
    if (!group) {
      group = { kind: hit.kind, label: ENTRY_GROUPS.find(g => g.kind === hit.kind)!.label, entries: [] }
      groups.push(group)
    }
    if (group.entries.length < limit) group.entries.push(hit)
  }
  return groups
}

export function entryByKey(key: string): CreditEntry | undefined {
  return CREDIT_ENTRIES.find(e => e.key === key)
}

// ── Saving a retired exam ───────────────────────────────────────────────────

export interface RetiredPlan {
  /** The retired exams the reader has passed, with this one. */
  retired: string[]
  /** The credit to record, by rule: what this exam gives, and what it completes with one passed before. */
  claims: { ids: string[]; rule: string }[]
  /** Every requirement this exam counts for, alone or with one passed before, and whether it is done already. */
  grants: { id: string; done: boolean; rule: string }[]
}

/**
 * What saving a retired exam records. Halves combine: LTAM passed before STAM
 * gives Exam FAM, under the combination's rule (`RETIRED_COMBOS`). A
 * requirement already done keeps the way it was done.
 */
export function retiredPlan(rowId: string, before: readonly string[], done: ReadonlySet<string>): RetiredPlan {
  const retired = before.includes(rowId) ? [...before] : [...before, rowId]
  const had = new Set(retiredCredits(before.filter(r => r !== rowId)).map(c => c.id))
  const now = retiredCredits(retired).filter(c => !had.has(c.id))
  const grants = now.map(c => ({ id: c.id, done: done.has(c.id), rule: c.rule }))
  const fresh = grants.filter(g => !g.done)
  const rules = [...new Set(fresh.map(g => g.rule))]
  return { retired, grants, claims: rules.map(rule => ({ rule, ids: fresh.filter(g => g.rule === rule).map(g => g.id) })) }
}

/** The other half of Exam FAM a half still needs, or null. */
export function missingHalf(row: RetiredExam, before: readonly string[]): 'FAM-L' | 'FAM-S' | null {
  if (!row.half) return null
  const other = row.half === 'FAM-L' ? 'FAM-S' : 'FAM-L'
  return RETIRED_EXAMS.some(r => r.half === other && before.includes(r.id)) ? null : other
}

// ── The ways to have one requirement ────────────────────────────────────────

export interface Ways {
  /** Retired exams that count for it on their own. */
  retired: RetiredExam[]
  /** Another body's exams the CAS waives it for, on their own. */
  waivers: RetiredExam[]
  /** Retired exams that count for it with another (the halves of Exam FAM, GIINT with GIFREU). */
  together: RetiredExam[]
  /** Courses and other exams, for a VEE. */
  routes: CreditRoute[]
  /** CIA pathways that leave it out, for an ACIA requirement. */
  pathways: PathwayRule[]
}

export function waysFor(id: string): Ways {
  const together: RetiredExam[] = []
  for (const combo of RETIRED_COMBOS.filter(c => c.grants.includes(id))) {
    for (const row of RETIRED_EXAMS) {
      const counts = (combo.needs.rows?.includes(row.id) ?? false) || (!!row.half && (combo.needs.halves?.includes(row.half) ?? false))
      if (counts && !together.includes(row)) together.push(row)
    }
  }
  return {
    retired: RETIRED_EXAMS.filter(r => !r.from && r.grants.includes(id)),
    waivers: RETIRED_EXAMS.filter(r => r.from && r.grants.includes(id)),
    together,
    routes: NAMED_ROUTES.filter(r => r.requirement === id),
    pathways: PATHWAY_RULES.filter(r => pathwaysFor(id).credits.includes(r.id)),
  }
}

export function hasWays(ways: Ways): boolean {
  return ways.retired.length + ways.waivers.length + ways.together.length + ways.routes.length + ways.pathways.length > 0
}
