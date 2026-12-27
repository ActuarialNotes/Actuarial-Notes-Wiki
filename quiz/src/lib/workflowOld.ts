/**
 * **An old workflow, read into the new shape** (docs/workflows-redesign.md
 * §4.1). Until version 3 a workflow was a board: `nodes` with places on a
 * grid, concepts and documents among them, joined by `edges` that mostly moved
 * no numbers. This is the one place that still knows that shape.
 * `parseWorkflow` hands it anything stored without `version: 3` and reads what
 * comes back like any other stored workflow, so nothing here has to be trusted.
 *
 * What each piece becomes: a calculation, a table or a sub-workflow is a step,
 * in the order it ran; a concept or a document with no table moves onto the
 * steps it was joined to; a line that carried values becomes a link on each
 * input it filled; a line that carried none is dropped. Whatever was written on
 * a line, a concept or a document is added to a step's note, so none of the
 * reader's words are lost. Pure; `workflowOld.test.ts` holds every old shape to
 * the results it gave before (`fixtures/workflowsV2.json`).
 */

import { TRIANGLE_METHODS, TRIANGLE_TOOL } from './toolColumns'
import { toolById } from './tools'
import { parseMapping } from './workflowCsv'
import { handoffInputs, inputKey, sourceId } from './workflowSources'

type Raw = Record<string, unknown>
const isObject = (v: unknown): v is Raw => v !== null && typeof v === 'object' && !Array.isArray(v)
const text = (v: unknown) => (typeof v === 'string' ? v.trim() : '')

const KINDS = ['source', 'data', 'tool', 'concept', 'workflow']
const TEMPLATE_PREFIX = 'template:'
const MAX_DEPTH = 6

interface OldNode extends Raw {
  id: string
  kind: string
  ref: string
}
interface OldEdge {
  from: string
  to: string
  note: string
  map: unknown
}

/** A calculation a line could start from or arrive at: its place (`n2`, or `n2/n1` inside a sub-workflow) and its tool. */
interface Place {
  path: string
  tool: string
}

/**
 * Where the three templates, as they were drawn then, were entered and left by
 * as sub-workflows, under the ids their steps have now. Their old lines are
 * gone, and a line into one meant what it meant on the old board.
 */
const OLD_TEMPLATES: Readonly<Record<string, { entries: Place[]; exits: Place[] }>> = {
  'reserve-review': {
    entries: [],
    exits: [{ path: 'n3', tool: 'reserving.chain_ladder' }, { path: 'n4', tool: 'reserving.bornhuetter_ferguson' }],
  },
  'rate-indication': {
    entries: [{ path: 'n1', tool: 'ratemaking.on_level_factors' }, { path: 'n2', tool: 'ratemaking.trend_fit' }, { path: 'n4', tool: 'ratemaking.expense_ratios' }],
    exits: [{ path: 'n6', tool: 'ratemaking.loss_ratio_method' }],
  },
  'bond-risk': {
    entries: [{ path: 'n1', tool: 'data.yield_curve' }],
    exits: [{ path: 'n4', tool: 'finance.duration_convexity' }],
  },
}

const isTool = (n: Pick<OldNode, 'kind' | 'ref'>) => (n.kind === 'tool' || n.kind === 'data') && !!toolById(n.ref)

function reaches(edges: readonly OldEdge[], a: string, b: string): boolean {
  const seen = new Set<string>()
  const stack = [a]
  while (stack.length) {
    const at = stack.pop()!
    if (at === b) return true
    if (seen.has(at)) continue
    seen.add(at)
    for (const e of edges) if (e.from === at) stack.push(e.to)
  }
  return false
}

/** The board a stored workflow drew: its cards, and its lines less those to nowhere, repeated or closing a loop. */
function board(raw: Raw): { nodes: OldNode[]; edges: OldEdge[] } {
  // One already in the new shape, met as a sub-workflow: its links are its lines.
  const stepped = raw.version === 3
  const listed = stepped ? raw.steps : raw.nodes
  const nodes: OldNode[] = []
  for (const n of Array.isArray(listed) ? listed : []) {
    if (!isObject(n) || typeof n.id !== 'string' || typeof n.ref !== 'string' || !KINDS.includes(String(n.kind))) continue
    if (!nodes.some(m => m.id === n.id)) nodes.push(n as OldNode)
  }
  const lines = stepped
    ? nodes.flatMap(n => Object.values(isObject(n.links) ? n.links : {}).map(l => ({ from: text((l as Raw)?.from).split('/')[0], to: n.id })))
    : raw.edges
  const edges: OldEdge[] = []
  for (const e of Array.isArray(lines) ? lines : []) {
    if (!isObject(e) || typeof e.from !== 'string' || typeof e.to !== 'string' || e.from === e.to) continue
    if (!nodes.some(n => n.id === e.from) || !nodes.some(n => n.id === e.to)) continue
    if (edges.some(x => x.from === e.from && x.to === e.to) || reaches(edges, e.to, e.from)) continue
    edges.push({ from: e.from, to: e.to, note: text(e.note), map: e.map })
  }
  return { nodes, edges }
}

/** The order the old board ran in: after everything that led into it, otherwise column by column, top to bottom. */
function oldOrder(nodes: readonly OldNode[], edges: readonly OldEdge[]): OldNode[] {
  const at = (v: unknown) => (Number.isFinite(Number(v)) ? Number(v) : 0)
  const rest = [...nodes].sort((a, b) => at(a.col) - at(b.col) || at(a.row) - at(b.row))
  const out: OldNode[] = []
  while (rest.length) {
    const i = rest.findIndex(n => !edges.some(e => e.to === n.id && rest.some(m => m.id === e.from)))
    out.push(...rest.splice(Math.max(0, i), 1))
  }
  return out
}

/** Finds another stored workflow, as it was stored, by the ref a sub-workflow step names it with. */
export type RawLookup = (ref: string) => unknown

/** A sub-workflow's first calculations: those nothing inside it led into. */
function entries(ref: string, lookup: RawLookup): Place[] {
  if (ref.startsWith(TEMPLATE_PREFIX)) return OLD_TEMPLATES[ref.slice(TEMPLATE_PREFIX.length)]?.entries ?? []
  const raw = lookup(ref)
  if (!isObject(raw)) return []
  const { nodes, edges } = board(raw)
  return nodes.filter(n => isTool(n) && !edges.some(e => e.to === n.id)).map(n => ({ path: n.id, tool: n.ref }))
}

/** The calculations a step handed its results on from: itself, or a sub-workflow's last ones, at any depth. */
function exits(node: OldNode, lookup: RawLookup, depth = 0): Place[] {
  if (isTool(node)) return [{ path: node.id, tool: node.ref }]
  if (node.kind !== 'workflow' || depth > MAX_DEPTH) return []
  const inside = (places: Place[]) => places.map(p => ({ ...p, path: `${node.id}/${p.path}` }))
  if (node.ref.startsWith(TEMPLATE_PREFIX)) return inside(OLD_TEMPLATES[node.ref.slice(TEMPLATE_PREFIX.length)]?.exits ?? [])
  const raw = lookup(node.ref)
  if (!isObject(raw)) return []
  const { nodes, edges } = board(raw)
  return inside(nodes.filter(n => !edges.some(e => e.from === n.id)).flatMap(n => exits(n, lookup, depth + 1)))
}

/** The links a line made: one for each input the engine's hand-off along it filled. */
function carried(from: OldNode, to: OldNode, lookup: RawLookup): Record<string, Raw> {
  const out: Record<string, Raw> = {}
  const givers = exits(from, lookup)
  const takers = to.kind === 'workflow'
    ? entries(to.ref, lookup).map(p => ({ prefix: `${p.path}/`, tool: p.tool }))
    : isTool(to) ? [{ prefix: '', tool: to.ref }] : []
  for (const taker of takers) {
    for (const giver of givers) {
      const spec = toolById(giver.tool)!
      const handoff = spec.next?.find(h => h.tool === taker.tool)
      if (!handoff) continue
      for (const input of handoffInputs(spec, handoff)) {
        out[taker.prefix + input] = { from: giver.path, via: 'source', source: sourceId(taker.tool, input, giver.tool) }
      }
    }
  }
  return out
}

const EMPTY: RawLookup = () => undefined

/** An old workflow as the new shape stores one. */
export function fromOldShape(raw: Raw, lookup: RawLookup = EMPTY): Raw {
  const { nodes, edges } = board(raw)
  const byId = new Map(nodes.map(n => [n.id, n]))
  const hasTable = (n: OldNode) => n.kind === 'source' && isObject(n.csv)
  const attached = (n: OldNode) => n.kind === 'concept' || (n.kind === 'source' && !hasTable(n))

  const steps = oldOrder(nodes, edges).filter(n => !attached(n)).map((n): Raw => {
    const { col: _col, row: _row, ...step } = n
    return { ...step, kind: hasTable(n) ? 'data' : n.kind }
  })
  const extras = nodes.filter(attached)
  // Concepts and documents alone: one step to hold them, rather than an empty workflow.
  if (!steps.length && extras.length) steps.push({ id: 'n1', kind: 'data', ref: 'custom', label: 'Notes' })
  const stepById = new Map(steps.map(s => [s.id as string, s]))
  const list = (step: Raw, key: string) => (step[key] ??= []) as string[]
  const addNote = (step: Raw | undefined, words: string) => {
    if (step && words) step.note = [text(step.note), words].filter(Boolean).join('\n')
  }

  for (const n of extras) {
    const joined = steps.filter(s => edges.some(e => (e.from === n.id && e.to === s.id) || (e.to === n.id && e.from === s.id)))
    const named = n.kind === 'concept' && steps.some(s => toolById(String(s.ref))?.method.concepts.includes(n.ref))
    const homes = joined.length ? joined : named ? [] : steps.slice(0, 1)
    for (const s of homes) list(s, n.kind === 'concept' ? 'concepts' : 'documents').push(n.ref)
    if (text(n.note)) addNote(homes[0] ?? steps[0], `${n.kind === 'concept' ? n.ref : text(n.label) || 'Source'}: ${text(n.note)}`)
  }

  for (const e of edges) {
    const from = byId.get(e.from)!
    const to = byId.get(e.to)!
    const target = stepById.get(e.to)
    addNote(target ?? stepById.get(e.from) ?? steps[0], e.note)
    if (!target || attached(from)) continue
    const links = (target.links ??= {}) as Record<string, Raw>
    if (hasTable(from) || from.ref === 'csv') {
      if (isTool(to)) for (const [field, map] of Object.entries(parseMapping(e.map) ?? {})) links[field] = { from: e.from, via: 'csv', map }
      continue
    }
    for (const [input, link] of Object.entries(carried(from, to, lookup))) {
      // A line that brought a whole table replaced whatever an earlier one had put in it.
      if (inputKey(input).column === undefined) for (const key of Object.keys(links)) if (key.startsWith(`${input}.`)) delete links[key]
      links[input] = link
    }
  }

  // A method whose CDFs came down a line took its origins and latest values from
  // the one triangle upstream of it (Phase 0.1). Now that is a link like any other.
  for (const n of nodes) {
    const step = stepById.get(n.id)
    const links = step?.links as Record<string, Raw> | undefined
    if (!links || !TRIANGLE_METHODS.includes(n.ref) || (isObject(n.input) && n.input.rows !== undefined)) continue
    if (links.rows || !Object.keys(links).some(k => k.startsWith('rows.'))) continue
    const triangles = nodes.filter(m => m.kind === 'tool' && m.ref === TRIANGLE_TOOL && reaches(edges, m.id, n.id))
    if (triangles.length === 1) links['rows.latest'] = { from: triangles[0].id, via: 'source', source: sourceId(n.ref, 'rows.latest', TRIANGLE_TOOL) }
  }

  return { id: raw.id, title: raw.title, goal: raw.goal, updatedAt: raw.updatedAt, version: 3, steps }
}
