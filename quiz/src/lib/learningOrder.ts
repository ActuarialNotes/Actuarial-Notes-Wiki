// The knowledge graph's learning order (docs/knowledge-graph.md §2b): a set of
// concepts put in the order to learn them.
//
// Centrality says which concepts matter most, not which comes before which, and
// a page's links point forward as often as back. So the syllabus settles each
// pair: when two concepts share a link, either way, the one the syllabus lists
// earlier comes first. Among the concepts with nothing still ahead of them, the
// one scoring highest on the measure picked (lib/graphCentrality.ts) goes next.
// Syllabus position only ever points one way, so the order can't loop.
//
// A concept *builds on* the earlier concepts its own page links to. A set that
// leaves some of those out, not yet learned, is told so (`missingFirst`).
// Pure and tested.

import { formatScore, type Centrality, type CentralityMetric } from './graphCentrality'

/** The measures the card offers, the first the one it opens on. */
export const ORDER_METRICS = ['torque', 'inDegree', 'reachEfficiency'] as const
export type OrderMetric = typeof ORDER_METRICS[number] & CentralityMetric
export const FIRST_ORDER_METRIC: OrderMetric = 'torque'

/** Each measure as the card names it, and what choosing it does to the order. */
export const ORDER_ABOUT: Record<OrderMetric, { label: string; what: string }> = {
  torque: { label: 'Recommended path', what: 'Starts with what is quick to learn and many pages rely on.' },
  inDegree: { label: 'Foundations', what: 'Starts with what most other pages assume you know.' },
  reachEfficiency: { label: 'Quick wins', what: 'Starts with small topics that lead to much of the map.' },
}

/** The three scores read off the links, and the pathway's own, worked out from them. */
export type ScoreFactKind = 'reach' | 'links' | 'references' | 'pathway'

/** One row of the popup's table: a score by its one name, what it means, and each concept's own. */
export interface ScoreFact { kind: ScoreFactKind; label: string; what: string; values: string[]; used: boolean }

/** What each pathway works its score out from, as the popup writes it. */
const FORMULA: Record<OrderMetric, string> = {
  torque: 'Reach \u00f7 Links \u00d7 References',
  inDegree: 'The same as References',
  reachEfficiency: 'Reach \u00f7 Links',
}

/**
 * Several concepts' scores, one value a concept (lib/graphCentrality.ts): all
 * three for every pathway, `used` where the pathway counts it, and the
 * pathway's own score last. None calls a concept quick to learn: a page with few
 * links is barely shorter than one with many. Reach is printed to the nearest
 * percent, so the working can differ from the score in its last digit.
 */
export function scoreFacts(metric: OrderMetric, c: Centrality, nodes: readonly number[]): ScoreFact[] {
  const whole = (scores: Float64Array) => nodes.map(i => String(Math.round(scores[i])))
  const spread = metric !== 'inDegree'
  return [
    {
      kind: 'reach', label: 'Reach', used: spread,
      what: 'How much of the map is within two links. More reach connects you to more topics.',
      values: nodes.map(i => `${Math.round(c.reach[i] * 100)}%`),
    },
    {
      kind: 'links', label: 'Links', used: spread,
      what: `How many pages it\u2019s connected to.${spread ? ' We divide by this, so lots of links alone don\u2019t give a high score.' : ''}`,
      values: whole(c.size),
    },
    {
      kind: 'references', label: 'References', used: metric !== 'reachEfficiency',
      what: 'How many pages refer to it. Those pages usually assume you know it.',
      values: whole(c.inDegree),
    },
    { kind: 'pathway', label: ORDER_ABOUT[metric].label, used: true, what: FORMULA[metric], values: nodes.map(i => formatScore(metric, c[metric][i])) },
  ]
}

/** The measure an address names (`?analyze=inDegree`), else none; any other value opens on the first. */
export function readOrderMetric(value: string | null): OrderMetric | null {
  if (value === null) return null
  return (ORDER_METRICS as readonly string[]).includes(value) ? value as OrderMetric : FIRST_ORDER_METRIC
}

/** What is ordered: everything on the map, today's plan, or the learning objectives picked. */
export type OrderSet = 'exam' | 'plan' | 'objectives'

/** `?order=plan` while today has a plan on the map; else the objectives picked, else the whole map. */
export function readOrderSet(value: string | null, objectives: number, hasPlan: boolean): OrderSet {
  if (value === 'plan' && hasPlan) return 'plan'
  return objectives > 0 ? 'objectives' : 'exam'
}

/** The objectives an address picks (`?objectives=0,2`): their places in the map's groups, in order, each once. */
export function readObjectives(value: string | null, count: number): number[] {
  if (!value) return []
  const picked = new Set<number>()
  for (const part of value.split(',')) {
    if (!/^\d+$/.test(part)) continue
    const k = Number(part)
    if (k < count) picked.add(k)
  }
  return [...picked].sort((a, b) => a - b)
}

/** The objectives being ordered, as the card names them: the one, or how many. */
export function objectivesLabel(picked: readonly string[], noun: string): string {
  if (picked.length === 0) return noun
  if (picked.length === 1) return picked[0]
  return `${picked.length} ${noun.toLowerCase()}`
}

/**
 * Each node's place on the syllabus: the groups in order, each group's nodes in
 * order. A node in no group comes after every one that is, in index order.
 */
export function syllabusPositions(groups: readonly { nodes: readonly number[] }[], count: number): Int32Array {
  const pos = new Int32Array(count).fill(-1)
  let next = 0
  for (const g of groups) for (const i of g.nodes) if (i < count && pos[i] < 0) pos[i] = next++
  for (let i = 0; i < count; i++) if (pos[i] < 0) pos[i] = next++
  return pos
}

/** Each node's outgoing links: the pages its own page links to (`dir` as virtual:concept-graph gives it). */
export function outLinks(count: number, links: readonly number[], dir: readonly number[]): number[][] {
  const out: number[][] = Array.from({ length: count }, () => [])
  for (let e = 0; e < links.length; e += 2) {
    const a = links[e], b = links[e + 1], way = dir[e / 2] ?? 3
    if (way & 1) out[a].push(b)
    if (way & 2) out[b].push(a)
  }
  return out
}

export interface OrderInput {
  /** The concepts to order. */
  set: readonly number[]
  /** Whether a concept is still to learn; a learned one is left out and holds nothing back. */
  toLearn: (node: number) => boolean
  /** Every node's links, both ways. */
  adj: readonly (readonly number[])[]
  pos: ArrayLike<number>
  /** The measure's score for each node. */
  scores: ArrayLike<number>
}

/**
 * The set's concepts still to learn, in the order to learn them: none before a
 * linked concept the syllabus lists earlier, and of those free to go next, the
 * highest score first (ties to the earlier on the syllabus).
 */
export function learningOrder(input: OrderInput): number[] {
  return orderPicks(input).map(p => p.node)
}

/** One concept put in the order, and what it was picked from. */
export interface OrderPick {
  node: number
  /** How many concepts were free to go next, this one among them. */
  ready: number
  /** Another of them scored the same, so the syllabus decided. */
  tied: boolean
  /** The other one, where there were only two. */
  other?: number
}

/** The learning order with each pick's choice (`learningOrder`), for the popup that explains it. */
export function orderPicks({ set, toLearn, adj, pos, scores }: OrderInput): OrderPick[] {
  const todo = [...new Set(set)].filter(toLearn)
  const inTodo = new Set(todo)
  const unmet = new Map<number, number>()
  const after = new Map<number, number[]>()
  for (const v of todo) {
    const before = new Set(adj[v].filter(p => p !== v && inTodo.has(p) && pos[p] < pos[v]))
    unmet.set(v, before.size)
    for (const p of before) {
      const list = after.get(p)
      if (list) list.push(v); else after.set(p, [v])
    }
  }
  const ready = todo.filter(v => unmet.get(v) === 0)
  const order: OrderPick[] = []
  while (ready.length > 0) {
    let at = 0
    for (let k = 1; k < ready.length; k++) {
      const v = ready[k], best = ready[at]
      if (scores[v] > scores[best] || (scores[v] === scores[best] && pos[v] < pos[best])) at = k
    }
    const v = ready[at]
    const pick: OrderPick = { node: v, ready: ready.length, tied: ready.some((w, k) => k !== at && scores[w] === scores[v]) }
    if (ready.length === 2) pick.other = ready[1 - at]
    ready[at] = ready[ready.length - 1]
    ready.pop()
    order.push(pick)
    for (const w of after.get(v) ?? []) {
      const left = unmet.get(w)! - 1
      unmet.set(w, left)
      if (left === 0) ready.push(w)
    }
  }
  return order
}

/** The concepts a concept builds on: the ones its own page links to that the syllabus lists earlier. */
export function buildsOn(node: number, out: readonly (readonly number[])[], pos: ArrayLike<number>): number[] {
  return [...new Set(out[node].filter(p => p !== node && pos[p] < pos[node]))]
}

/**
 * What a set leaves out: every concept its unlearned concepts build on, and
 * those build on in turn, that is on the map (`allowed`), not learned and not
 * in the set. In syllabus order.
 */
export function missingFirst(
  set: readonly number[],
  toLearn: (node: number) => boolean,
  out: readonly (readonly number[])[],
  pos: ArrayLike<number>,
  allowed: (node: number) => boolean,
): number[] {
  const inSet = new Set(set)
  const seen = new Set<number>()
  const stack = set.filter(toLearn)
  while (stack.length > 0) {
    const v = stack.pop()!
    for (const p of buildsOn(v, out, pos)) {
      if (seen.has(p) || inSet.has(p) || !allowed(p) || !toLearn(p)) continue
      seen.add(p)
      stack.push(p)
    }
  }
  return [...seen].sort((a, b) => pos[a] - pos[b])
}

/** A few names as a row says them: "Event, Sample Space and 2 more". */
export function nameList(names: readonly string[], max = 2): string {
  if (names.length <= max) return names.join(', ')
  return `${names.slice(0, max).join(', ')} and ${names.length - max} more`
}

export interface ReasonInput {
  node: number
  /** Each ordered concept's place in the order. */
  rank: ReadonlyMap<number, number>
  adj: readonly (readonly number[])[]
  pos: ArrayLike<number>
  /** A concept on the map that the reader has learned. */
  learned: (node: number) => boolean
  nameOf: (node: number) => string
}

/**
 * Why a concept sits where it does: the concepts ahead of it in the order that
 * it comes after, else the linked earlier concepts the reader has learned, else
 * that nothing is needed first.
 */
export function orderReason({ node, rank, adj, pos, learned, nameOf }: ReasonInput): string {
  const earlier = [...new Set(adj[node].filter(p => p !== node && pos[p] < pos[node]))].sort((a, b) => pos[a] - pos[b])
  const ahead = earlier.filter(p => rank.has(p))
  if (ahead.length > 0) return `After ${nameList(ahead.map(nameOf))}`
  const known = earlier.filter(learned)
  if (known.length > 0) return `Ready now. You have learned ${nameList(known.map(nameOf))}`
  return 'Nothing needed first'
}

/**
 * Why a concept sits where it does, as the popup says it. One that scores higher
 * than a concept shown ahead of it (`beats`) says what it waits for, since that
 * is the question its score raises. Any other says what it won on among those
 * free to go next, naming the other one where there were only two.
 */
export function pickReason(pick: OrderPick, first: readonly string[], beats: readonly string[], nameOf: (node: number) => string): string {
  const list = (names: readonly string[]) => names.length > 2 ? nameList(names) : names.join(' and ')
  if (beats.length > 0 && first.length > 0) return `It scores higher than ${list(beats)}, but you need ${list(first)} first.`
  const others = pick.other === undefined ? `the ${pick.ready} you\u2019re ready for` : `${nameOf(pick.other)}, the only other one you\u2019re ready for`
  const won = pick.ready === 1
    ? 'it\u2019s the only one you\u2019re ready for.'
    : pick.tied
      ? `it ties ${pick.other === undefined ? 'for the highest score of' : 'with'} ${others}, and the syllabus lists it first.`
      : `it ${pick.other === undefined ? 'has the highest score of' : 'scores higher than'} ${others}.`
  return first.length > 0 ? `You need ${list(first)} first. After that, ${won}` : won[0].toUpperCase() + won.slice(1)
}

/** The concepts ahead of one in the order that it had to wait for, in syllabus order. */
export function waitedFor(node: number, rank: ReadonlyMap<number, number>, adj: readonly (readonly number[])[], pos: ArrayLike<number>): number[] {
  return [...new Set(adj[node].filter(p => p !== node && pos[p] < pos[node] && rank.has(p)))].sort((a, b) => pos[a] - pos[b])
}
