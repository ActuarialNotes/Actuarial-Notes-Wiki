// The route finder (roadmap L36): the credit checker as a walk of questions,
// one a screen, ending on a suggested route to a designation and a second
// option. Which questions it asks, in what order; the requirements each
// society's passed question offers; the routes it can build from what the
// reader holds (an associateship from `data/tracks.ts`, a fellowship, the
// CIA's pathways from `data/examCredits.ts`); how they are ranked (the field
// the reader wants to work in, then the fewest steps left) and the one line
// that says why. Every pathway, for the page that lists them all. Pure and
// tested; drawn by `components/credits/CreditChecker.tsx` and You's Your route
// card.
//
// Two rules the questions keep: a CIA pathway is offered only to a reader who
// wants to work in Canada (not sure is not yes), and a field never hides a
// route, it only orders them.

import { TRACKS, type Track } from '../data/tracks'
import {
  PATHWAY_RULES,
  holdsMet,
  requirementMet,
  type CreditSource,
  type Designation,
  type Held,
  type PathwayRule,
} from '../data/examCredits'
import { RETIRED_EXAMS, type RetiredExam } from '../data/retiredExams'
import { heldFrom, requirementName, type CreditRecord, type FieldId, type Region, type Society, type StartMode } from './examCreditClaims'

// ── The questions ───────────────────────────────────────────────────────────

export type FinderStep =
  | 'start' | 'society' | 'passed' | 'retired' | 'field' | 'region' | 'accredited' | 'designation'
  | 'result' | 'all'

export interface FinderAnswers {
  start: StartMode | null
  societies: readonly Society[]
  field: FieldId | null
  region: Region | null
  accredited: boolean | null
  designations: readonly Designation[]
}

/** The questions a start asks, in order, before the result. */
export function questionSteps(start: StartMode, region: Region | null): FinderStep[] {
  const accredited: FinderStep[] = region === 'canada' ? ['accredited'] : []
  if (start === 'new') return ['field', 'region', ...accredited]
  if (start === 'passed') return ['society', 'passed', 'field', 'region', ...accredited]
  return ['designation', 'region']
}

export const START_OPTIONS: { id: StartMode; title: string; sub: string }[] = [
  { id: 'new', title: "I'm just starting out", sub: 'No exams passed yet' },
  { id: 'passed', title: "I've passed some exams", sub: 'SOA, CAS or both, retired exams too' },
  { id: 'designation', title: 'I hold a designation', sub: 'ASA, ACAS, FSA, FCAS, ACIA or another society’s' },
]

export const SOCIETY_OPTIONS: { id: Society; title: string; sub: string }[] = [
  { id: 'SOA', title: 'The SOA’s', sub: 'Life, health, retirement, investment and general insurance' },
  { id: 'CAS', title: 'The CAS’s', sub: 'Property and casualty' },
]

export interface Field {
  id: FieldId
  label: string
  /** How it reads inside a sentence. */
  phrase: string
  /** The society whose credential is for this work. Null: not sure. */
  society: Society | null
}

export const FIELDS: Field[] = [
  { id: 'pc', label: 'Property and casualty', phrase: 'property and casualty', society: 'CAS' },
  { id: 'life', label: 'Life insurance and annuities', phrase: 'life insurance', society: 'SOA' },
  { id: 'health', label: 'Health and group benefits', phrase: 'health and group benefits', society: 'SOA' },
  { id: 'retirement', label: 'Pensions and retirement', phrase: 'retirement', society: 'SOA' },
  { id: 'investment', label: 'Investment and finance', phrase: 'investment', society: 'SOA' },
  { id: 'unsure', label: 'Not sure yet', phrase: '', society: null },
]

export const REGIONS: { id: Region; label: string }[] = [
  { id: 'us', label: 'The United States' },
  { id: 'canada', label: 'Canada' },
  { id: 'elsewhere', label: 'Somewhere else' },
  { id: 'unsure', label: 'Not sure yet' },
]

export function fieldOf(id: FieldId | null): Field | null {
  return FIELDS.find(f => f.id === id) ?? null
}

// ── What the passed question offers ─────────────────────────────────────────

const track = (key: string): Track => {
  const found = TRACKS.find(t => t.key === key)
  if (!found) throw new Error(`No track ${key}`)
  return found
}

const ASSOCIATE: Record<Society, string> = { SOA: 'ASA', CAS: 'ACAS' }
const FELLOW: Record<Society, string> = { SOA: 'FSA', CAS: 'FCAS' }

/** Every requirement of a society's associateship, in its track's order. */
export function associateRequirements(society: Society): string[] {
  return track(ASSOCIATE[society]).sections.flatMap(s => s.items.map(i => i.id))
}

/** What both associateships ask for: offered once, under "Both societies". */
export const SHARED_REQUIREMENTS: readonly string[] = associateRequirements('SOA').filter(id => associateRequirements('CAS').includes(id))

/** The passed question's groups: what both societies share, then each chosen society's own. */
export function passedGroups(societies: readonly Society[]): { label: string; ids: string[] }[] {
  const chosen = (['SOA', 'CAS'] as const).filter(s => societies.includes(s))
  if (chosen.length === 0) return []
  return [
    { label: 'Both societies', ids: [...SHARED_REQUIREMENTS] },
    ...chosen.map(s => ({
      label: s === 'SOA' ? 'The SOA’s' : 'The CAS’s',
      ids: associateRequirements(s).filter(id => !SHARED_REQUIREMENTS.includes(id)),
    })),
  ]
}

/**
 * The retired exams the reader may have passed, grouped by the table the page
 * prints them in: the SOA's by table, the CAS's as one. The chosen societies
 * only (both when none is chosen).
 */
export function retiredGroups(societies: readonly Society[]): { label: string; rows: RetiredExam[]; source: CreditSource }[] {
  const bodies = societies.length > 0 ? (['SOA', 'CAS'] as const).filter(s => societies.includes(s)) : (['SOA', 'CAS'] as const)
  const groups: { label: string; rows: RetiredExam[]; source: CreditSource }[] = []
  for (const body of bodies) {
    const rows = RETIRED_EXAMS.filter(r => r.body === body)
    if (body === 'CAS') {
      groups.push({ label: 'CAS exams', rows, source: rows[0].source })
      continue
    }
    for (const table of [...new Set(rows.map(r => r.table))]) {
      const these = rows.filter(r => r.table === table)
      groups.push({ label: `SOA: ${table}`, rows: these, source: these[0].source })
    }
  }
  return groups
}

/** What a retired exam counts for, short, for its row: the current requirements, or the page's words when it names none. */
export function retiredOutcome(row: RetiredExam): string {
  const names = row.grants.map(requirementName)
  if (row.half) names.push(`${row.half} (half of Exam FAM)`)
  if (names.length === 0) return row.body === 'CAS' ? 'A waiver request to the CAS' : row.current
  return names.length === 1 ? names[0] : `${names.slice(0, -1).join(', ')} and ${names[names.length - 1]}`
}

// ── Routes ──────────────────────────────────────────────────────────────────

export interface RouteStep {
  key: string
  name: string
  done: boolean
  /** The requirement's `tracks.ts` id, where the app tracks it. */
  id?: string
}

export interface Route {
  id: string
  /** The designation it leads to. */
  designation: string
  title: string
  subtitle: string
  kind: 'associate' | 'fellow' | 'cia'
  /** The society whose exams or designation it builds on. Null for none. */
  society: Society | null
  steps: RouteStep[]
  left: number
  rule?: PathwayRule
}

const SOCIETY_OF: Partial<Record<Designation, Society>> = { ASA: 'SOA', FSA: 'SOA', ACAS: 'CAS', FCAS: 'CAS' }

/** A track's requirements as steps: an `or` pair is one step, met by either. */
function trackSteps(t: Track, held: Held, include: (section: Track['sections'][number]) => boolean): RouteStep[] {
  const steps: RouteStep[] = []
  const seen = new Set<string>()
  for (const section of t.sections) {
    if (!include(section)) continue
    for (const item of section.items) {
      if (seen.has(item.id)) continue
      seen.add(item.id)
      const partner = item.or ? section.items.find(i => i.id === item.or) : undefined
      if (partner) {
        seen.add(partner.id)
        steps.push({ key: item.id, id: item.id, name: `${item.name} or ${partner.name}`, done: held.credits.has(item.id) || held.credits.has(partner.id) })
      } else {
        steps.push({ key: item.id, id: item.id, name: item.name, done: held.credits.has(item.id) })
      }
    }
  }
  return steps
}

function finish(route: Omit<Route, 'left'>): Route {
  return { ...route, left: route.steps.filter(s => !s.done).length }
}

export function associateRoute(society: Society, held: Held): Route {
  const t = track(ASSOCIATE[society])
  return finish({
    id: `associate-${society}`,
    designation: t.label,
    title: t.label,
    subtitle: t.fullName ?? '',
    kind: 'associate',
    society,
    steps: trackSteps(t, held, () => true),
  })
}

/**
 * The fellowship after an associateship held: what its track asks beyond the
 * associate's requirements. The FSA's practice-area pathways are one step, a
 * candidate taking one of them.
 */
export function fellowRoute(society: Society, held: Held): Route {
  const t = track(FELLOW[society])
  const steps = trackSteps(t, held, s => !s.collapsed && !s.elective && !s.pathway)
  if (t.sections.some(s => s.pathway)) steps.push({ key: 'pathway', name: 'One practice-area pathway', done: false })
  return finish({
    id: `fellow-${society}`,
    designation: t.label,
    title: t.label,
    subtitle: t.fullName ?? '',
    kind: 'fellow',
    society,
    steps: [{ key: ASSOCIATE[society], name: ASSOCIATE[society], done: true }, ...steps],
  })
}

/** A CIA pathway rule as steps: what it asks the reader to hold, then what it still requires. */
export function ciaRoute(rule: PathwayRule, held: Held): Route {
  const steps: RouteStep[] = []
  const designation = rule.holds?.designationAnyOf?.find(d => held.designations.has(d))
  if (designation) steps.push({ key: designation, name: designation, done: true })
  for (const group of rule.holds?.allOf ?? []) {
    steps.push({
      key: group.join('|'),
      id: group[0],
      name: group.map(requirementName).join(' or '),
      done: group.some(id => held.credits.has(id)),
    })
  }
  for (const req of rule.requires) {
    steps.push({ key: req.name, id: req.id, name: req.name, done: requirementMet(req, held) })
  }
  const society = rule.candidateOf ?? (designation ? SOCIETY_OF[designation] ?? null : null)
  const subtitle = rule.candidateOf
    ? `As a ${rule.candidateOf} candidate`
    : designation
      ? `With your ${designation}`
      : rule.pathway === '1' ? 'From a CIA-accredited program' : ''
  return finish({
    id: `cia-${rule.id}`,
    designation: rule.designation,
    title: `${rule.designation} by CIA Pathway ${rule.pathway}`,
    subtitle,
    kind: 'cia',
    society,
    steps,
    rule,
  })
}

const rule = (id: string): PathwayRule => {
  const found = PATHWAY_RULES.find(r => r.id === id)
  if (!found) throw new Error(`No pathway rule ${id}`)
  return found
}

/**
 * Every route that fits the answers, unranked. A designation holder's next
 * designation; anyone else's associateships (the societies they have taken
 * exams with, and the one their field is for). The CIA's pathways only for a
 * reader who wants to work in Canada.
 */
export function buildRoutes(answers: FinderAnswers, held: Held): Route[] {
  const canada = answers.region === 'canada'
  const routes: Route[] = []
  if (answers.start === 'designation') {
    for (const society of ['CAS', 'SOA'] as const) {
      const associate = ASSOCIATE[society] as Designation
      const fellow = FELLOW[society] as Designation
      if (held.designations.has(associate) && !held.designations.has(fellow)) routes.push(fellowRoute(society, held))
    }
    if (canada) {
      const fits = PATHWAY_RULES.filter(r => r.holds?.designationAnyOf && holdsMet(r.holds, held))
      // Pathways 1 and 2 to the FCIA ask the same of an ACIA: one route.
      const fcia = fits.filter(r => r.designation === 'FCIA' && r.holds?.designationAnyOf?.includes('ACIA'))
      for (const r of fits) if (!fcia.includes(r) || r === fcia[0]) routes.push(ciaRoute(r, held))
    }
    return routes
  }
  const field = fieldOf(answers.field)
  const societies = answers.start === 'new' ? (['CAS', 'SOA'] as const) : (['CAS', 'SOA'] as const).filter(s => answers.societies.includes(s) || field?.society === s)
  for (const society of societies) routes.push(associateRoute(society, held))
  if (canada) {
    for (const r of PATHWAY_RULES.filter(r => r.candidateOf && societies.includes(r.candidateOf))) routes.push(ciaRoute(r, held))
    if (answers.accredited === true) routes.push(ciaRoute(rule('p1-acia'), held))
  }
  return routes
}

/** Whether a route is for the field's society. */
function matches(route: Route, field: Field | null): boolean {
  return !!field?.society && route.society === field.society
}

function fits(route: Route, field: Field | null): boolean {
  return matches(route, field) || route.rule?.pathway === '1'
}

/**
 * The routes in the order they are suggested: for the field first, then the
 * fewest steps left. Pathway 1 is offered only to a reader who said they are at
 * an accredited program, and the program serves every field, so it ranks with
 * the routes for the field.
 */
export function rankRoutes(routes: readonly Route[], fieldId: FieldId | null): Route[] {
  const field = fieldOf(fieldId)
  return routes
    .map((r, i) => ({ r, i }))
    .sort((a, b) => Number(fits(b.r, field)) - Number(fits(a.r, field)) || a.r.left - b.r.left || a.i - b.i)
    .map(x => x.r)
}

export function suggestRoutes(answers: FinderAnswers, held: Held): Route[] {
  return rankRoutes(buildRoutes(answers, held), answers.field)
}

export function stepsLeft(n: number): string {
  if (n === 0) return 'Nothing left'
  return n === 1 ? '1 step left' : `${n} steps left`
}

/** One line on why a route is where it is in the list. */
export function routeReason(route: Route, rank: number, first: Route | undefined, fieldId: FieldId | null): string {
  const field = fieldOf(fieldId)
  const bits: string[] = []
  if (route.kind === 'cia' && route.rule?.candidateOf) {
    const soc = route.rule.candidateOf
    bits.push(`It counts the ${soc} exams the CIA lists, on your way to the ${ASSOCIATE[soc]}.`)
  } else if (route.kind === 'cia' && route.rule?.pathway === '1') {
    bits.push('For students and graduates of a CIA-accredited program.')
  } else if (route.kind === 'cia') {
    bits.push(route.subtitle ? `${route.subtitle.replace('With your', 'Your')} counts toward it.` : '')
  } else if (route.kind === 'fellow') {
    bits.push(`The next ${route.society} designation after your ${route.steps[0]?.name}.`)
  } else if (field && matches(route, field)) {
    bits.push(`The ${route.society}’s credential for ${field.phrase} work.`)
  } else if (field?.id === 'pc' && route.society === 'SOA') {
    bits.push('The SOA’s general insurance pathway also leads to property and casualty work.')
  } else if (field?.society === 'SOA' && route.society === 'CAS') {
    bits.push('The CAS’s exams are for property and casualty work.')
  }
  if (rank > 0 && first && route.left < first.left) bits.push('Fewer steps left than the first.')
  else if (rank === 0 && !matches(route, field) && route.kind === 'associate') bits.push('The fewest steps left of the routes that fit.')
  return bits.filter(Boolean).join(' ')
}

// ── Every pathway ───────────────────────────────────────────────────────────

export interface PathwayListing {
  id: string
  body: 'SOA' | 'CAS' | 'CIA'
  name: string
  /** Who it is for: the CIA's words, or the designation's name. */
  who: string
  /** What it still asks of this reader. */
  requires: string[]
  /** Whether the reader holds what it asks for to start. */
  fits: boolean
  source?: CreditSource
}

/** Every route the app knows, for the page that lists them all, with what each still asks of the reader. */
export function allPathways(held: Held): PathwayListing[] {
  const list: PathwayListing[] = []
  for (const society of ['SOA', 'CAS'] as const) {
    const associate = associateRoute(society, held)
    list.push({ id: associate.id, body: society, name: associate.designation, who: associate.subtitle, requires: associate.steps.filter(s => !s.done).map(s => s.name), fits: false })
    const fellow = fellowRoute(society, held)
    list.push({
      id: fellow.id, body: society, name: fellow.designation, who: `${fellow.subtitle}, after the ${ASSOCIATE[society]}`,
      requires: fellow.steps.filter(s => !s.done).map(s => s.name),
      fits: held.designations.has(ASSOCIATE[society] as Designation),
    })
  }
  for (const r of PATHWAY_RULES) {
    const route = ciaRoute(r, held)
    list.push({
      id: route.id, body: 'CIA', name: `Pathway ${r.pathway} to the ${r.designation}`, who: r.eligible,
      requires: route.steps.filter(s => !s.done).map(s => s.name), fits: holdsMet(r.holds, held), source: r.source,
    })
  }
  return list
}

/**
 * The route the reader's saved answers suggest, for You's Your route row: null
 * until they have answered. Designations count only when the reader started
 * from one, and an accredited program only in Canada, as in the checker.
 */
export function savedRoute(
  record: CreditRecord,
  progress: Record<string, string | undefined>,
): Route | null {
  const { start, societies, field, region, accredited, designations } = record
  if (!start) return null
  const byDesignation = start === 'designation'
  const held = heldFrom(progress, {
    credits: record.credits,
    designations: byDesignation ? designations : [],
    accredited: !byDesignation && region === 'canada' && accredited === true,
  })
  return suggestRoutes({ start, societies, field, region, accredited, designations }, held)[0] ?? null
}
