// Centrality analysis on the knowledge graph (docs/knowledge-graph.md §3a):
// which concepts on the map matter most to how it hangs together, by six
// measures read off the links alone.
//
// - **Size**: how many pages in view a page links to or is linked from.
// - **In-degree**: how many pages in view link to it.
// - **Reach**: the share of the other pages in view within two links of it,
//   either way along a link. **Reach efficiency** is that share divided by its
//   size: a page with few links that still reaches far.
// - **Torque**: reach efficiency × in-degree.
// - **Betweenness**: how often it lies on a shortest path between two other
//   pages (Brandes, links taken both ways), as a share of the pairs it could.
// - **Leverage**: size × torque.
//
// Every measure is computed over the pages the map shows, so the same concept
// scores differently on one exam's map and on the whole vault. Pure and tested.

export type CentralityMetric = 'reachEfficiency' | 'inDegree' | 'torque' | 'betweenness' | 'size' | 'leverage'

/** In the order a learner meets them: where to start first, the measures' own names folded away. */
export const CENTRALITY_METRICS: readonly CentralityMetric[] = ['torque', 'inDegree', 'reachEfficiency', 'betweenness', 'leverage', 'size']

/** The measure Analyze opens on: the best place to start. */
export const FIRST_METRIC: CentralityMetric = 'torque'

export const CENTRALITY_LABEL: Record<CentralityMetric, string> = {
  reachEfficiency: 'Reach efficiency',
  inDegree: 'In-degree',
  torque: 'Torque',
  betweenness: 'Betweenness',
  size: 'Size',
  leverage: 'Leverage',
}

/**
 * What each measure means to a learner: the kind of concept it finds (`finds`,
 * the panel's heading), what that kind of concept is (`what`), what to do with
 * the list (`use`), and how the number is worked out (`how`, folded away).
 */
export const CENTRALITY_ABOUT: Record<CentralityMetric, { finds: string; what: string; use: string; how: string }> = {
  reachEfficiency: {
    finds: 'Quick wins',
    what: 'Small topics with few links of their own that still lead to much of the map.',
    use: 'Good for a short session: one of these makes many other pages easier to read.',
    how: 'The share of the map within two links, divided by the concept\u2019s own links.',
  },
  inDegree: {
    finds: 'Foundations',
    what: 'Many other pages link to these, so they assume you know them.',
    use: 'Learn these before the pages that use them.',
    how: 'How many pages on the map link to it.',
  },
  torque: {
    finds: 'Start here',
    what: 'Quick to learn and many pages rely on them.',
    use: 'If you are not sure where to begin, start at the top of this list.',
    how: 'Reach efficiency times the number of pages linking to it.',
  },
  betweenness: {
    finds: 'Bridges',
    what: 'These join parts of the syllabus that would otherwise not meet.',
    use: 'When two topics feel unrelated, the bridge between them is the one to learn.',
    how: 'How often it lies on the shortest path between two other concepts.',
  },
  size: {
    finds: 'Hubs',
    what: 'The concepts with the most links to and from other pages.',
    use: 'Read a hub to see how its part of the syllabus fits together.',
    how: 'How many pages it links to or is linked from.',
  },
  leverage: {
    finds: 'Big levers',
    what: 'Linked to most of the map and relied on by many pages. Each is a big topic.',
    use: 'Give each a full session. Learning one pays off across the exam.',
    how: 'Its links times its torque.',
  },
}

/**
 * Why a concept ranks where it does, in plain facts a learner can check on the
 * map: its links, the pages linking to it, how much of the map is within two
 * links, and for betweenness the share of shortest paths through it.
 */
export function rankReason(metric: CentralityMetric, c: Centrality, node: number): string {
  const links = Math.round(c.size[node])
  const from = Math.round(c.inDegree[node])
  const reach = `reaches ${Math.round(c.reach[node] * 100)}% of the map`
  const linkWord = `${links} ${links === 1 ? 'link' : 'links'}`
  const fromWord = `linked from ${from} ${from === 1 ? 'page' : 'pages'}`
  const cap = (t: string) => t[0].toUpperCase() + t.slice(1)
  switch (metric) {
    case 'inDegree': return cap(fromWord)
    case 'size': return `${linkWord} \u00b7 ${fromWord}`
    case 'reachEfficiency': return `Only ${linkWord} \u00b7 ${reach}`
    case 'betweenness': return `On ${formatScore('betweenness', c.betweenness[node])} of shortest paths \u00b7 ${linkWord}`
    case 'torque': return `${cap(fromWord)} \u00b7 ${reach}`
    case 'leverage': return `${linkWord} \u00b7 ${reach}`
  }
}

/** One array a measure, indexed by node; a node not in view scores 0. */
export type Centrality = Record<CentralityMetric | 'reach', Float64Array>

export function graphCentrality(
  count: number,
  nodes: readonly number[],
  links: readonly number[],
  dir: readonly number[],
): Centrality {
  const out: Centrality = {
    size: new Float64Array(count),
    inDegree: new Float64Array(count),
    reach: new Float64Array(count),
    reachEfficiency: new Float64Array(count),
    torque: new Float64Array(count),
    betweenness: new Float64Array(count),
    leverage: new Float64Array(count),
  }
  const n = nodes.length
  if (n === 0) return out
  // Nodes in view renumbered 0..n-1.
  const local = new Int32Array(count).fill(-1)
  nodes.forEach((node, k) => { local[node] = k })
  const adj: number[][] = Array.from({ length: n }, () => [])
  for (let e = 0; e < links.length; e += 2) {
    const a = local[links[e]], b = local[links[e + 1]]
    if (a < 0 || b < 0) continue
    adj[a].push(b); adj[b].push(a)
    const way = dir[e / 2] ?? 3
    if (way & 1) out.inDegree[links[e + 1]]++
    if (way & 2) out.inDegree[links[e]]++
  }

  // Reach: the nodes within two links, as a share of the others.
  const mark = new Int32Array(n).fill(-1)
  for (let a = 0; a < n; a++) {
    mark[a] = a
    let within = 0
    for (const b of adj[a]) {
      if (mark[b] !== a) { mark[b] = a; within++ }
      for (const c of adj[b]) if (mark[c] !== a) { mark[c] = a; within++ }
    }
    const node = nodes[a]
    const size = adj[a].length
    const reach = n > 1 ? within / (n - 1) : 0
    out.size[node] = size
    out.reach[node] = reach
    out.reachEfficiency[node] = size > 0 ? reach / size : 0
    out.torque[node] = out.reachEfficiency[node] * out.inDegree[node]
    out.leverage[node] = size * out.torque[node]
  }

  // Betweenness (Brandes 2001), unweighted, links taken both ways.
  const bc = new Float64Array(n)
  const sigma = new Float64Array(n)
  const dist = new Int32Array(n)
  const delta = new Float64Array(n)
  const stack = new Int32Array(n)
  const queue = new Int32Array(n)
  const preds: number[][] = Array.from({ length: n }, () => [])
  for (let s = 0; s < n; s++) {
    sigma.fill(0); dist.fill(-1); delta.fill(0)
    for (const p of preds) p.length = 0
    sigma[s] = 1; dist[s] = 0
    let head = 0, tail = 0, top = 0
    queue[tail++] = s
    while (head < tail) {
      const v = queue[head++]
      stack[top++] = v
      for (const w of adj[v]) {
        if (dist[w] < 0) { dist[w] = dist[v] + 1; queue[tail++] = w }
        if (dist[w] === dist[v] + 1) { sigma[w] += sigma[v]; preds[w].push(v) }
      }
    }
    while (top > 0) {
      const w = stack[--top]
      for (const v of preds[w]) delta[v] += (sigma[v] / sigma[w]) * (1 + delta[w])
      if (w !== s) bc[w] += delta[w]
    }
  }
  // Each pair was counted from both ends; normalised by the pairs not involving the node.
  const pairs = ((n - 1) * (n - 2)) / 2
  for (let a = 0; a < n; a++) out.betweenness[nodes[a]] = pairs > 0 ? bc[a] / 2 / pairs : 0
  return out
}

/** The nodes ranked by one measure, highest first, ties by name; nodes scoring 0 come last. */
export function rankBy(
  scores: Float64Array,
  nodes: readonly number[],
  nameOf: (node: number) => string,
): number[] {
  return [...nodes].sort((a, b) => scores[b] - scores[a] || nameOf(a).localeCompare(nameOf(b)))
}

/** Each node's score as a share of the highest in view, 0 to 1: what the map sizes by. */
export function relativeScores(scores: Float64Array, nodes: readonly number[]): Float32Array {
  const out = new Float32Array(scores.length)
  let max = 0
  for (const i of nodes) max = Math.max(max, scores[i])
  if (max > 0) for (const i of nodes) out[i] = scores[i] / max
  return out
}

/** A score as the panel prints it. */
export function formatScore(metric: CentralityMetric, value: number): string {
  switch (metric) {
    case 'inDegree':
    case 'size':
      return String(Math.round(value))
    case 'reachEfficiency':
    case 'betweenness':
      return `${(value * 100).toFixed(value * 100 >= 10 ? 0 : 1)}%`
    default:
      return value.toFixed(2)
  }
}

/** The measure an address names (`?analyze=torque`), else none; a bare `?analyze` opens on the first. */
export function readMetric(value: string | null): CentralityMetric | null {
  if (value === null) return null
  return (CENTRALITY_METRICS as readonly string[]).includes(value) ? value as CentralityMetric : FIRST_METRIC
}

// ─── What is analysed ────────────────────────────────────────────────────────

/** The analysis's scope: the exams picked (`?exams=P,FM`), or the whole knowledge base (`?scope=vault`). */
export type AnalysisScope = 'exams' | 'vault'

export function readScope(value: string | null): AnalysisScope {
  return value === 'vault' ? 'vault' : 'exams'
}

/** An exam's label without its "Exam " prefix, for a list of several: "Exam MAS-I" → "MAS-I". */
export function shortExam(label: string): string {
  return label.replace(/^Exam\s+/, '')
}

/** The exams analysed, named: "Exam P", "Exam P + FM", "Exam P + 2 exams". */
export function scopeLabel(labels: readonly string[]): string {
  if (labels.length === 0) return ''
  if (labels.length === 1) return labels[0]
  if (labels.length === 2) return `${labels[0]} + ${shortExam(labels[1])}`
  return `${labels[0]} + ${labels.length - 1} exams`
}

/** The exams a URL's list toggles one in or out of, kept in the order picked; the last one stays. */
export function toggleExam(picked: readonly string[], key: string): string[] {
  if (picked.includes(key)) return picked.length > 1 ? picked.filter(k => k !== key) : [...picked]
  return [...picked, key]
}

/** A level the reader still has to learn: New, or learned once and Forgotten. */
export function isGap(state: string): boolean {
  return state === 'new' || state === 'forgotten'
}

export interface PoolInput {
  nodes: readonly number[]
  /** Nodes drawn faded, which the analysis leaves out. */
  faded: ReadonlySet<number>
  isConcept: (node: number) => boolean
  /** The learning objective picked at the foot, and each node's (-1 for none). */
  focusGroup: number | null
  groupOf: ArrayLike<number>
  /** With `gaps`, only the concepts the reader has still to learn are ranked. */
  levels: readonly string[]
  gaps: boolean
}

/**
 * The concepts the analysis ranks: every concept measured, narrowed to the
 * objective picked and, with **Gaps**, to the ones not learned. Narrowing
 * changes the list, never the scores: a concept is measured on the whole map.
 */
export function analysisPool({ nodes, faded, isConcept, focusGroup, groupOf, levels, gaps }: PoolInput): number[] {
  return nodes.filter(i =>
    !faded.has(i)
    && isConcept(i)
    && (focusGroup === null || groupOf[i] === focusGroup)
    && (!gaps || isGap(levels[i])))
}

/** Where a concept stands among `pool` by one measure, 1 for the highest, ties sharing the better place. */
export function placeAmong(scores: Float64Array, pool: readonly number[], node: number): number {
  let above = 0
  for (const i of pool) if (scores[i] > scores[node]) above++
  return above + 1
}
