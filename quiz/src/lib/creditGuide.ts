// The credit checker as a few questions (roadmap L36): which questions to ask
// for the answers given so far, the one-line answer pinned above them, what a
// pathway saves, how a VEE route is headed, and an accredited program's
// mandatory courses as a checklist. Pure and tested; drawn by
// `components/credits/CreditChecker.tsx`.

import {
  PATHWAY_RULES,
  type CreditRoute,
  type Designation,
  type PathwayMatch,
  type PathwayRule,
} from '../data/examCredits'
import type { AccreditedUniversity, CourseRow, TableRow } from './ciaCourses'
import { pathwayCredits, requirementName, VEE_IDS, type CreditAnswers } from './examCreditClaims'

/** The designations the first question offers on its own. */
export const MAIN_DESIGNATIONS: readonly Designation[] = ['ASA', 'FSA', 'ACAS', 'FCAS', 'ACIA']
/** Under "Another society's". */
export const OTHER_DESIGNATIONS: readonly Designation[] = ['IFoA', 'IAAust', 'ASSA', 'SAI', 'DAV']

/**
 * With no designation, the reader is asked whose exams they take, and then
 * which of that society's requirements the CIA lists they have passed. With
 * one, neither: the designation is what the pathways read.
 */
export function asksCandidacy(designations: readonly Designation[]): boolean {
  return designations.length === 0
}

/** The requirements the CIA lists for a society's candidates, in its order: what the passed question offers. */
export function candidateRequirements(society: 'SOA' | 'CAS'): string[] {
  const ids: string[] = []
  const add = (id: string) => { if (!ids.includes(id)) ids.push(id) }
  for (const rule of PATHWAY_RULES.filter(r => r.candidateOf === society)) {
    for (const group of rule.holds?.allOf ?? []) group.forEach(add)
    for (const req of rule.requires) req.orCreditFor?.forEach(add)
  }
  return ids
}

/** What a pathway saves against Pathway 1, by name: none for an FCIA rule. */
export function pathwaySkips(rule: PathwayRule): string[] {
  return pathwayCredits(rule.id).map(requirementName)
}

function stepsLeft(n: number): string {
  return n === 1 ? '1 step left' : `${n} steps left`
}

export interface PathwaySummary {
  /** The pathway the line is about: the best FCIA pathway, or else the best ACIA one. */
  rule: PathwayRule
  text: string
}

/** The one line pinned above the questions. Null when no pathway fits. */
export function pathwaySummary(matches: readonly PathwayMatch[]): PathwaySummary | null {
  const best = matches.find(m => m.rule.designation === 'FCIA') ?? matches[0]
  if (!best) return null
  return {
    rule: best.rule,
    text: `Pathway ${best.rule.pathway}: ${stepsLeft(best.remaining.length)} to the ${best.rule.designation}`,
  }
}

/** The pathways of one designation, to be drawn side by side when more than one fits. */
export function pathwayGroups(matches: readonly PathwayMatch[]): { designation: 'ACIA' | 'FCIA'; matches: PathwayMatch[] }[] {
  const groups: { designation: 'ACIA' | 'FCIA'; matches: PathwayMatch[] }[] = []
  for (const designation of ['FCIA', 'ACIA'] as const) {
    const these = matches.filter(m => m.rule.designation === designation)
    if (these.length > 0) groups.push({ designation, matches: these })
  }
  return groups
}

/**
 * The credit saving records with the reader's answers: what the best ACIA
 * pathway leaves out, not already held. Null when there is none to record, and
 * when a fellowship pathway fits: a fellow goes to the FCIA, so the ACIA's
 * modules are no part of their route.
 */
export function pathwayClaim(matches: readonly PathwayMatch[], held: ReadonlySet<string>): { rule: string; ids: string[] } | null {
  if (matches.some(m => m.rule.designation === 'FCIA')) return null
  for (const match of matches) {
    if (match.rule.designation !== 'ACIA') continue
    const ids = pathwayCredits(match.rule.id).filter(id => !held.has(id))
    if (ids.length > 0) return { rule: match.rule.id, ids }
  }
  return null
}

/** A VEE route's heading: the way, in plain words. Its source's own words open under it. */
export function routeHeading(route: CreditRoute): string {
  if (route.id === 'soa-ap-economics') return 'AP Economics exams'
  switch (route.kind) {
    case 'course':
      return `A university course, through the ${route.body}`
    case 'alternate':
      return 'An approved exam or other study'
    case 'other-body':
      return 'Credit you have from the SOA'
    case 'transition':
      return 'Transition credit from an old VEE'
  }
}

/** Whether a requirement is a VEE: saved as credit rather than as passed. */
export function isVee(id: string): boolean {
  return VEE_IDS.includes(id)
}

// ── An accredited program's mandatory courses ──────────────────────────────

/** A course's key in the record: its numbers, else its title. */
export function courseKey(row: CourseRow): string {
  return (row.number.length > 0 ? row.number : row.title).join(' / ')
}

export type ChecklistLine =
  | { kind: 'section'; label: string }
  | { kind: 'heading'; text: string }
  | { kind: 'course'; key: string; row: CourseRow }

const isCourseRow = (row: TableRow): row is CourseRow => 'number' in row

/** A university's mandatory courses as checklist lines, in the CIA's order, with its sections and headings. */
export function checklist(university: AccreditedUniversity): ChecklistLine[] {
  const lines: ChecklistLine[] = []
  const labelled = university.sections.length > 1
  for (const section of university.sections) {
    if (labelled && section.label) lines.push({ kind: 'section', label: section.label })
    for (const row of section.rows) {
      if (isCourseRow(row)) lines.push({ kind: 'course', key: courseKey(row), row })
      else lines.push({ kind: 'heading', text: row.heading })
    }
  }
  return lines
}

/** How many of a university's courses are ticked, of how many. */
export function checklistTally(university: AccreditedUniversity, ticked: readonly string[]): { done: number; total: number } {
  const keys = checklist(university).flatMap(l => (l.kind === 'course' ? [l.key] : []))
  const set = new Set(ticked)
  return { done: keys.filter(k => set.has(k)).length, total: keys.length }
}

/** Whether the answers so far are enough to show a pathway, for the empty state's wording. */
export function answered(answers: Pick<CreditAnswers, 'accredited' | 'candidateOf'>, designations: readonly Designation[]): boolean {
  return designations.length > 0 || answers.candidateOf !== null || answers.accredited !== null
}
