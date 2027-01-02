/**
 * **The knowledge graph** (docs/knowledge-graph.md): every concept page, and
 * optionally every resource page, as a node, and the wiki links between them
 * as edges, with the reader's level on each concept.
 *
 * Two halves, both pure:
 *
 * - **Built once, at build time** (`virtual:concept-graph`, vite.config.ts):
 *   `buildKnowledgeGraph` reads the pages' `[[links]]` and `layoutGraph` lays the
 *   whole vault out with a force layout from a fixed seed, so the map is the
 *   same on every visit and a reader learns where things are. Imports here are
 *   relative, since the vite config pulls this module into its own Node graph.
 * - **Read in the browser**: which nodes a view shows (`nodesInView`), the
 *   links among them (`edgesInView`), the ring the unlinked ones sit on
 *   (`ringPositions`), the live settle of a
 *   smaller view (`settleStep`) and the camera's fit (`fitBounds`).
 *
 * Edges are links rather than Concept Craft's strength (lib/conceptGraph.ts):
 * links are what Obsidian draws, and the strength graph is built per topic.
 */

import type { MasteryState } from './mastery'

// ─── The data ────────────────────────────────────────────────────────────────

/** The build's export: one entry per page, positions from `layoutGraph`. */
export interface KnowledgeGraphData {
  /** Each node's vault path: `Concepts/Expected Value.md`, `Resources/Books/….md`. */
  paths: string[]
  /** World positions, rounded to a tenth. */
  x: number[]
  y: number[]
  /** The links, as index pairs `[a0, b0, a1, b1, …]`, each pair once, `a < b`. */
  links: number[]
  /** Which way each link runs, one entry a pair: 1 the page `a` links `b`, 2 `b` links `a`, 3 both. */
  dir: number[]
  /** The questions' names (`questionName`), one per question node, in order: question nodes are the last ones. */
  qtitles?: string[]
  /** Each question's bank label (`Probability`, `Exam 5`), parallel to `qtitles`. */
  qexams?: string[]
}

export type GraphNodeKind = 'concept' | 'resource' | 'question'

export function nodeKind(path: string): GraphNodeKind {
  return path.startsWith('Concepts/') ? 'concept' : path.startsWith('questions/') ? 'question' : 'resource'
}

/** What a node is called on screen: a page's name, a question's name ("CAS Exam 5 Fall 2013, Question 1"). */
export function nodeTitle(data: Pick<KnowledgeGraphData, 'paths' | 'qtitles'>, i: number): string {
  const path = data.paths[i]
  if (nodeKind(path) === 'question' && data.qtitles) {
    const k = i - (data.paths.length - data.qtitles.length)
    if (k >= 0 && data.qtitles[k]) return data.qtitles[k]
  }
  return nodeName(path)
}

/** A question node's bank label (`Probability`, `Exam 5`), or null for a page. */
export function questionExam(data: Pick<KnowledgeGraphData, 'paths' | 'qexams'>, i: number): string | null {
  if (nodeKind(data.paths[i]) !== 'question' || !data.qexams) return null
  return data.qexams[i - (data.paths.length - data.qexams.length)] ?? null
}

/** A question node's id: its file name. */
export function questionIdOf(path: string): string {
  return nodeName(path)
}

/** A node's name: its file name, without the folder or `.md`. */
export function nodeName(path: string): string {
  return (path.split('/').pop() ?? path).replace(/\.md$/i, '')
}

// ─── Building it ─────────────────────────────────────────────────────────────

export interface GraphPage {
  path: string
  markdown: string
}

const LINK_RE = /(!?)\[\[([^\]|#\n]+?)(?:#[^\]|\n]*?)?(?:\\?\|[^\]\n]*)?\]\]/g

/** A link's target as the name it points to: the last path segment, `+` read as a space, no `.md`. */
export function linkTarget(raw: string): string {
  return nodeName(raw.trim().replace(/\+/g, ' ')).trim().toLowerCase()
}

/**
 * The nodes and the links between them: a link from either page to the other
 * is one edge. An embed (`![[…]]`, a figure) is not a link, and a link to a
 * page outside `pages` (an exam page, a missing page) is dropped. Nodes come
 * sorted by path, so the build is the same whatever order the disk lists.
 */
export function buildKnowledgeGraph(pages: readonly GraphPage[]): { paths: string[]; links: number[]; dir: number[] } {
  const sorted = [...pages].sort((a, b) => a.path.localeCompare(b.path))
  const paths = sorted.map(p => p.path)
  const index = new Map<string, number>()
  sorted.forEach((p, i) => { if (!index.has(nodeName(p.path).toLowerCase())) index.set(nodeName(p.path).toLowerCase(), i) })
  const seen = new Map<number, number>()
  const links: number[] = []
  const dir: number[] = []
  const n = sorted.length
  sorted.forEach((page, i) => {
    for (const m of page.markdown.matchAll(LINK_RE)) {
      if (m[1]) continue
      const j = index.get(linkTarget(m[2]))
      if (j === undefined || j === i) continue
      const a = Math.min(i, j), b = Math.max(i, j)
      const key = a * n + b
      const way = i === a ? 1 : 2
      const at = seen.get(key)
      if (at !== undefined) { dir[at] |= way; continue }
      seen.set(key, dir.length)
      links.push(a, b)
      dir.push(way)
    }
  })
  return { paths, links, dir }
}

/** Each node's neighbours, from the link pairs. */
export function adjacency(count: number, links: readonly number[]): number[][] {
  const adj: number[][] = Array.from({ length: count }, () => [])
  for (let k = 0; k < links.length; k += 2) {
    adj[links[k]].push(links[k + 1])
    adj[links[k + 1]].push(links[k])
  }
  return adj
}

// ─── The layout ──────────────────────────────────────────────────────────────

/** The settle's constants, shared by the build's layout and the live one. */
export const FORCE = {
  /** How far apart two nodes are pushed: the repulsion's scale. */
  repel: 40,
  /** Beyond this distance two nodes don't push each other. */
  reach: 80,
  /** A link's rest length. */
  rest: 22,
  /** How hard a link pulls toward its rest length. */
  spring: 0.04,
  /** The pull toward the middle of a linked node, and of one with no links in view. */
  gravity: 0.006,
  /** Velocity kept from one step to the next. */
  damping: 0.6,
} as const

/** A sunflower spiral: the starting place of node `i`, deterministic. */
export function spiral(i: number, gap = 12): [number, number] {
  const golden = Math.PI * (3 - Math.sqrt(5))
  const r = gap * Math.sqrt(i)
  return [r * Math.cos(i * golden), r * Math.sin(i * golden)]
}

export interface SettleState {
  x: Float64Array | Float32Array
  y: Float64Array | Float32Array
  vx: Float64Array | Float32Array
  vy: Float64Array | Float32Array
}

/**
 * One step of the force layout over the nodes `nodes`, linked by `links` (all
 * of whose ends are in `nodes`). Repulsion is counted only between nodes in the
 * same or a neighbouring cell of a grid `FORCE.reach` wide, so a step is about
 * linear in the nodes rather than quadratic. `pinned` nodes take no step (the
 * one being dragged, the unlinked ones on the ring). Returns the largest move.
 */
export function settleStep(
  s: SettleState,
  nodes: readonly number[],
  links: readonly number[],
  alpha: number,
  pinned: (i: number) => boolean = () => false,
  reach: number = FORCE.reach,
): number {
  const { x, y, vx, vy } = s
  const cell = reach
  const grid = new Map<string, number[]>()
  for (const i of nodes) {
    const key = `${Math.floor(x[i] / cell)},${Math.floor(y[i] / cell)}`
    const list = grid.get(key)
    if (list) list.push(i)
    else grid.set(key, [i])
  }
  const reach2 = reach * reach
  for (const i of nodes) {
    let fx = 0, fy = 0
    const cx = Math.floor(x[i] / cell), cy = Math.floor(y[i] / cell)
    for (let gx = cx - 1; gx <= cx + 1; gx++) {
      for (let gy = cy - 1; gy <= cy + 1; gy++) {
        const list = grid.get(`${gx},${gy}`)
        if (!list) continue
        for (const j of list) {
          if (j === i) continue
          let dx = x[i] - x[j], dy = y[i] - y[j]
          // Two nodes on one spot: part them along a direction fixed by their indices.
          if (dx === 0 && dy === 0) { dx = Math.cos(i + j * 7); dy = Math.sin(i + j * 7) }
          const d2 = dx * dx + dy * dy + 4
          if (d2 > reach2) continue
          fx += dx / d2 * FORCE.repel
          fy += dy / d2 * FORCE.repel
        }
      }
    }
    vx[i] = (vx[i] + fx * alpha) * FORCE.damping
    vy[i] = (vy[i] + fy * alpha) * FORCE.damping
  }
  for (let k = 0; k < links.length; k += 2) {
    const i = links[k], j = links[k + 1]
    const dx = x[j] - x[i], dy = y[j] - y[i]
    const d = Math.sqrt(dx * dx + dy * dy) + 0.01
    const f = (d - FORCE.rest) / d * FORCE.spring * alpha
    vx[i] += dx * f; vy[i] += dy * f
    vx[j] -= dx * f; vy[j] -= dy * f
  }
  let mx = 0, my = 0
  for (const i of nodes) { mx += x[i]; my += y[i] }
  mx /= nodes.length || 1; my /= nodes.length || 1
  let moved = 0
  for (const i of nodes) {
    if (pinned(i)) { vx[i] = 0; vy[i] = 0; continue }
    const dx = vx[i] + (mx - x[i]) * FORCE.gravity * alpha
    const dy = vy[i] + (my - y[i]) * FORCE.gravity * alpha
    x[i] += dx; y[i] += dy
    moved = Math.max(moved, Math.abs(dx) + Math.abs(dy))
  }
  return moved
}

/**
 * The build's repulsion reaches further than the live one: across the whole
 * vault, a short reach leaves one even blob, and a longer one lets the
 * clusters the links make pull apart.
 */
export const BUILD_REACH = 240

/** How much a settle cools each step, and when it stops. */
export const COOLING = 0.985
export const ALPHA_MIN = 0.02

/**
 * The whole graph laid out, for the build: every node starts on the spiral, in
 * index order, and settles for `steps` steps. Deterministic. Positions come back
 * centred on the origin and rounded to a tenth (the export's size).
 */
export function layoutGraph(count: number, links: readonly number[], steps = 400, reach = BUILD_REACH): { x: number[]; y: number[] } {
  const s: SettleState = { x: new Float64Array(count), y: new Float64Array(count), vx: new Float64Array(count), vy: new Float64Array(count) }
  for (let i = 0; i < count; i++) [s.x[i], s.y[i]] = spiral(i)
  const nodes = Array.from({ length: count }, (_, i) => i)
  let alpha = 1
  for (let t = 0; t < steps; t++) {
    settleStep(s, nodes, links, Math.max(alpha, 0.1), undefined, reach)
    alpha *= 0.99
  }
  let cx = 0, cy = 0
  for (let i = 0; i < count; i++) { cx += s.x[i]; cy += s.y[i] }
  cx /= count || 1; cy /= count || 1
  const round = (v: number) => Math.round(v * 10) / 10
  return {
    x: Array.from(s.x, v => round(v - cx)),
    y: Array.from(s.y, v => round(v - cy)),
  }
}

/** A question as the build reads it: its node path, its name and the concepts it is tagged with. */
export interface GraphQuestion {
  path: string
  title: string
  /** Its bank's label (`Question.exam`). */
  exam: string
  concepts: readonly string[]
}

/**
 * The questions joined to a laid-out graph, after the layout: each question a
 * node linked to the concept pages it is tagged with, placed beside them (the
 * middle of its concepts, fanned round its first one), so the build's layout of
 * the pages is the same with or without them. A question tagged with no concept
 * page on the graph is left out. Question nodes come last, sorted by path.
 */
export function attachQuestions(
  base: { paths: string[]; x: number[]; y: number[]; links: number[]; dir: number[] },
  questions: readonly GraphQuestion[],
): KnowledgeGraphData {
  const paths = [...base.paths], x = [...base.x], y = [...base.y], links = [...base.links], dir = [...base.dir]
  const concept = new Map<string, number>()
  base.paths.forEach((p, i) => { if (nodeKind(p) === 'concept') concept.set(nodeName(p).toLowerCase(), i) })
  const around = new Map<number, number>()
  const qtitles: string[] = []
  const qexams: string[] = []
  const golden = Math.PI * (3 - Math.sqrt(5))
  for (const q of [...questions].sort((a, b) => a.path.localeCompare(b.path))) {
    const ends = [...new Set(q.concepts.map(c => concept.get(c.toLowerCase())).filter((i): i is number => i !== undefined))]
    if (ends.length === 0) continue
    const i = paths.length
    let mx = 0, my = 0
    for (const j of ends) { mx += base.x[j]; my += base.y[j] }
    mx /= ends.length; my /= ends.length
    const k = around.get(ends[0]) ?? 0
    around.set(ends[0], k + 1)
    const r = 7 + 2.4 * Math.sqrt(k)
    paths.push(q.path)
    qtitles.push(q.title)
    qexams.push(q.exam)
    x.push(Math.round((mx + r * Math.cos(k * golden)) * 10) / 10)
    y.push(Math.round((my + r * Math.sin(k * golden)) * 10) / 10)
    // The question links its concepts: the concept is `a` (its index is lower), so the link runs `b` → `a`.
    for (const j of ends) { links.push(j, i); dir.push(2) }
  }
  return { paths, x, y, links, dir, qtitles, qexams }
}

// ─── A view ──────────────────────────────────────────────────────────────────

/**
 * What the graph shows: the concepts learned, the concepts of the exams picked,
 * or every concept in the vault (docs/knowledge-graph.md §2).
 */
export type GraphView = 'learned' | 'exam' | 'everything'

/** The view a URL's `?view=` names, else By exam. */
export function readView(value: string | null): GraphView {
  return value === 'learned' || value === 'everything' ? value : 'exam'
}

/** A level that counts as learned: Level 1 and up, and Forgotten (learned once, still drawn). */
export function isLearned(state: MasteryState): boolean {
  return state !== 'new'
}

export interface ViewInput {
  view: GraphView
  paths: readonly string[]
  adj: readonly (readonly number[])[]
  /** Each node's level; a resource's is read as New and never used. */
  levels: readonly MasteryState[]
  /** The concepts of each exam picked, as node indices. */
  picked: readonly ReadonlySet<number>[]
  /** Whether resource pages join the view. */
  resources: boolean
  /** Whether practice questions join the view. */
  questions?: boolean
  /** Which questions may join (an exam's map: its own bank); every one when left out. */
  questionOk?: (i: number) => boolean
  /** Whether the concept pages are drawn (default on). Off, the resources and questions of the view's concepts are drawn alone. */
  concepts?: boolean
}

export interface ViewNodes {
  /** The nodes drawn, in index order. */
  nodes: number[]
  /** Nodes drawn faded: in Everything, those off every exam picked. */
  faded: Set<number>
  /**
   * With the concepts hidden, the links that stand in for them: the pages and
   * questions of one concept joined to the first of them, so each concept's
   * still gather. Pairs, as `links`.
   */
  via: number[]
}

/**
 * The nodes a view shows (docs/knowledge-graph.md §2):
 *
 * - **Learned**: every concept learned, on an exam picked (none picked: every exam).
 * - **By exam**: every concept an exam picked links from its syllabus.
 * - **Everything**: every concept; with exams picked, the rest are faded.
 *
 * With resources on, a resource page joins when it links (or is linked from) a
 * concept the view shows; in Everything it is faded unless one of those is on
 * an exam picked. A resource page no concept touches (about half of them) is
 * never drawn: on the ring it would only be noise.
 */
export function nodesInView({ view, paths, adj, levels, picked, resources, questions = false, questionOk, concepts = true }: ViewInput): ViewNodes {
  const onPicked = (i: number) => picked.some(set => set.has(i))
  const shown = new Uint8Array(paths.length)
  const faded = new Set<number>()
  paths.forEach((path, i) => {
    if (nodeKind(path) !== 'concept') return
    if (view === 'everything') {
      shown[i] = 1
      if (picked.length > 0 && !onPicked(i)) faded.add(i)
    } else if (view === 'exam') {
      if (onPicked(i)) shown[i] = 1
    } else if (isLearned(levels[i]) && (picked.length === 0 || onPicked(i))) {
      shown[i] = 1
    }
  })
  // Resources and questions join by the concepts in scope, drawn or not.
  const inScope = Uint8Array.from(shown)
  const joins = (kind: GraphNodeKind, on: boolean) => {
    if (!on) return
    paths.forEach((path, i) => {
      if (nodeKind(path) !== kind) return
      if (kind === 'question' && questionOk && !questionOk(i)) return
      const touches = adj[i].filter(j => inScope[j] && nodeKind(paths[j]) === 'concept')
      if (touches.length === 0) return
      shown[i] = 1
      if (view === 'everything' && picked.length > 0 && !touches.some(j => !faded.has(j))) faded.add(i)
    })
  }
  joins('resource', resources)
  joins('question', questions)
  const via: number[] = []
  if (!concepts) {
    paths.forEach((path, i) => {
      if (nodeKind(path) !== 'concept' || !inScope[i]) return
      shown[i] = 0
      faded.delete(i)
      const members = adj[i].filter(j => shown[j] && nodeKind(paths[j]) !== 'concept').sort((a, b) => a - b)
      // The hub is a question where there is one: a resource spans many concepts, and would draw lines across the map.
      const hub = members.find(j => nodeKind(paths[j]) === 'question') ?? members[0]
      for (const j of members) if (j !== hub) via.push(hub, j)
    })
  }
  const nodes: number[] = []
  shown.forEach((on, i) => { if (on) nodes.push(i) })
  return { nodes, faded, via }
}

/**
 * The links with both ends in view, which way each runs (`dir` as the data gives
 * it; 0 for a stand-in from `via`, which is no page's link), and how many each node has.
 */
export function edgesInView(
  links: readonly number[],
  count: number,
  nodes: readonly number[],
  via: readonly number[] = [],
  dir: readonly number[] = [],
): { links: number[]; dir: number[]; degree: Uint16Array } {
  const mask = new Uint8Array(count)
  for (const i of nodes) mask[i] = 1
  const out: number[] = []
  const ways: number[] = []
  const degree = new Uint16Array(count)
  for (const pairs of [links, via]) {
    for (let k = 0; k < pairs.length; k += 2) {
      const a = pairs[k], b = pairs[k + 1]
      if (a === b || !mask[a] || !mask[b]) continue
      out.push(a, b)
      ways.push(pairs === links ? dir[k / 2] ?? 0 : 0)
      degree[a]++; degree[b]++
    }
  }
  return { links: out, dir: ways, degree }
}

/** How a neighbour is linked to a node: the node's page links it, it links the node's page, or each links the other. */
export type LinkWay = 'out' | 'in' | 'both'

/** Each neighbour of `node`, and which way the link between them runs. */
export function linkWays(data: Pick<KnowledgeGraphData, 'links' | 'dir'>, node: number): Map<number, LinkWay> {
  const out = new Map<number, LinkWay>()
  data.dir.forEach((d, e) => {
    const a = data.links[2 * e], b = data.links[2 * e + 1]
    if (a !== node && b !== node) return
    out.set(a === node ? b : a, d === 3 ? 'both' : (d === 1) === (a === node) ? 'out' : 'in')
  })
  return out
}

// ─── The arrows flowing along the links ──────────────────────────────────────

/** The arrows on a link: about how far apart, how long one takes to reach the next one's place, and where they grow and shrink. */
export const FLOW = { gap: 46, seconds: 1.7, ease: 9, shortest: 12 } as const

/**
 * Where the arrows are along a line `length` pixels long, at `phase` (0 to 1) of
 * the way from one arrow's place to the next: pairs `[distance, size, …]`, the
 * size 0 to 1, growing from nothing as an arrow leaves one end and shrinking as
 * it reaches the other. The phase is a share of the gap rather than a distance,
 * so arrows don't jump about while the line changes length (a settle, a zoom).
 */
export function flowArrows(length: number, phase: number): number[] {
  if (length < FLOW.shortest) return []
  const n = Math.max(1, Math.round(length / FLOW.gap))
  const gap = length / n
  const ease = Math.min(FLOW.ease, length / 3)
  const out: number[] = []
  for (let i = 0; i < n; i++) {
    const at = (i + phase) * gap
    out.push(at, Math.min(1, at / ease, (length - at) / ease))
  }
  return out
}

/**
 * Where the nodes with no link in view go: evenly round a ring just outside the
 * linked ones, in name order from the top, clockwise. `centre` and `radius` are
 * the linked nodes' middle and reach.
 */
export function ringPositions(
  unlinked: readonly number[],
  paths: readonly string[],
  centre: [number, number],
  radius: number,
): Map<number, [number, number]> {
  const sorted = [...unlinked].sort((a, b) => nodeName(paths[a]).localeCompare(nodeName(paths[b])))
  const out = new Map<number, [number, number]>()
  const n = sorted.length
  // A ring for a few nodes would leave them bunched: at least the spacing of 24.
  const r = Math.max(radius, (n * 24) / (2 * Math.PI))
  sorted.forEach((i, k) => {
    const angle = -Math.PI / 2 + (2 * Math.PI * k) / Math.max(n, 1)
    out.set(i, [centre[0] + r * Math.cos(angle), centre[1] + r * Math.sin(angle)])
  })
  return out
}

/** The middle and reach of a set of points: the mean, and the distance holding 95% of them. */
export function spread(points: readonly [number, number][]): { centre: [number, number]; radius: number } {
  if (points.length === 0) return { centre: [0, 0], radius: 0 }
  let cx = 0, cy = 0
  for (const [x, y] of points) { cx += x; cy += y }
  cx /= points.length; cy /= points.length
  const d = points.map(([x, y]) => Math.hypot(x - cx, y - cy)).sort((a, b) => a - b)
  return { centre: [cx, cy], radius: d[Math.min(d.length - 1, Math.floor(d.length * 0.95))] }
}

// ─── The camera ──────────────────────────────────────────────────────────────

export interface GraphCamera {
  k: number
  tx: number
  ty: number
}

export const GRAPH_ZOOM = { min: 0.05, max: 12 } as const

/**
 * The camera that fits most of the points in a `width` × `height` pane with
 * `pad` to spare: the box from the 2nd to the 98th percentile on each axis, so
 * a few far nodes don't shrink the rest to dots.
 */
export function fitBounds(xs: readonly number[], ys: readonly number[], width: number, height: number, pad = 40): GraphCamera {
  if (xs.length === 0 || width <= 0 || height <= 0) return { k: 1, tx: width / 2, ty: height / 2 }
  const at = (sorted: number[], f: number) => sorted[Math.min(sorted.length - 1, Math.max(0, Math.round(f * (sorted.length - 1))))]
  const sx = [...xs].sort((a, b) => a - b), sy = [...ys].sort((a, b) => a - b)
  const x0 = at(sx, 0.02), x1 = at(sx, 0.98), y0 = at(sy, 0.02), y1 = at(sy, 0.98)
  const k = Math.min(Math.max(1, width - 2 * pad) / (x1 - x0 + 1), Math.max(1, height - 2 * pad) / (y1 - y0 + 1), 4)
  return { k, tx: width / 2 - k * (x0 + x1) / 2, ty: height / 2 - k * (y0 + y1) / 2 }
}

/** A box on screen, as `getBoundingClientRect` gives it. */
interface ScreenBox { left: number; top: number; right: number; bottom: number }

/**
 * What a card over the map leaves showing, measured from the map's top left
 * corner: the part above it (a phone's card, across the foot) or the part to
 * its left (a wide screen's, in the corner), whichever is larger.
 */
export function clearPane(map: ScreenBox, card: ScreenBox): { width: number; height: number } {
  const width = map.right - map.left, height = map.bottom - map.top
  const left = Math.min(width, Math.max(0, card.left - map.left))
  const above = Math.min(height, Math.max(0, card.top - map.top))
  return left * height > width * above ? { width: left, height } : { width, height: above }
}

/** The camera zoomed by `factor` about a point on screen, within `GRAPH_ZOOM`. */
export function zoomAbout(cam: GraphCamera, at: [number, number], factor: number): GraphCamera {
  const k = Math.max(GRAPH_ZOOM.min, Math.min(GRAPH_ZOOM.max, cam.k * factor))
  const f = k / cam.k
  return { k, tx: at[0] - (at[0] - cam.tx) * f, ty: at[1] - (at[1] - cam.ty) * f }
}

/** A node's drawn half-width in world units, by how many links it has: hubs read as hubs. */
export function nodeRadius(links: number): number {
  return 2.2 + Math.sqrt(links) * 0.55
}

// ─── The URL ─────────────────────────────────────────────────────────────────

/** The exams a URL's `?exams=` names, comma-separated progress keys. */
export function readExams(value: string | null): string[] {
  return (value ?? '').split(',').map(s => s.trim()).filter(Boolean)
}

// ─── The way in ──────────────────────────────────────────────────────────────

/** The graph's address: a row of Study Guides' home. */
export const KNOWLEDGE_GRAPH_PATH = '/wiki/graph'

/**
 * A concept on the graph: its node selected and centred, on the exam it is
 * read for (a visit, `?exams=`), or on the whole vault for a concept on no syllabus.
 */
export function conceptGraphHref(name: string, examKey?: string | null): string {
  const params = new URLSearchParams()
  if (examKey) params.set('exams', examKey)
  else params.set('view', 'everything')
  params.set('node', `Concepts/${name}.md`)
  return `${KNOWLEDGE_GRAPH_PATH}?${params.toString()}`
}

const STRIP_ORDER: readonly MasteryState[] = ['level3', 'level2', 'level1', 'forgotten', 'new']

/**
 * An exam's concepts as `slots` squares, in proportion to its levels and
 * ordered Level 3 first. A level with any concepts keeps at least one square.
 */
export function levelStrip(states: readonly MasteryState[], slots = 10): MasteryState[] {
  if (states.length === 0) return []
  const counts = STRIP_ORDER.map(s => states.filter(x => x === s).length)
  const shares = counts.map(c => (c / states.length) * slots)
  const out = shares.map((v, i) => (counts[i] > 0 ? Math.max(1, Math.floor(v)) : 0))
  // Hand out what rounding left, largest remainder first, or take back what the floor of one added.
  let total = out.reduce((a, b) => a + b, 0)
  const order = shares.map((v, i) => [v - Math.floor(v), i] as const).sort((a, b) => b[0] - a[0])
  for (let k = 0; total < slots && k < order.length * 2; k++) { const i = order[k % order.length][1]; if (counts[i] > 0) { out[i]++; total++ } }
  while (total > slots) { const i = out.indexOf(Math.max(...out)); out[i]--; total-- }
  return STRIP_ORDER.flatMap((s, i) => Array.from({ length: out[i] }, () => s))
}

// ─── Groups: the exam's learning objectives ──────────────────────────────────

/** One learning objective of the exam shown, and the concepts it holds on the map. */
export interface GraphGroup {
  name: string
  /** The objective's weight as the syllabus prints it ("23–30%"). */
  weight?: string
  /** Node indices, in the order the syllabus names them. */
  nodes: number[]
}

/**
 * The exam's learning objectives as groups of the map's nodes. A concept is in
 * the first objective that names it (the exam page's rule), so the groups never
 * share a node and each can be drawn as one region. An objective with no
 * concept page on the map is left out.
 */
export function graphGroups(
  topics: readonly { name: string; weight?: string; concepts: readonly { name: string }[] }[],
  indexOf: (name: string) => number | undefined,
): GraphGroup[] {
  const taken = new Set<number>()
  const groups: GraphGroup[] = []
  for (const t of topics) {
    const nodes: number[] = []
    for (const c of t.concepts) {
      const i = indexOf(c.name)
      if (i === undefined || taken.has(i)) continue
      taken.add(i)
      nodes.push(i)
    }
    if (nodes.length > 0) groups.push({ name: t.name, weight: t.weight, nodes })
  }
  return groups
}

/** One exam's groups, for joining several. */
export interface ExamGroups { label: string; groups: readonly GraphGroup[] }

/**
 * Several exams' learning objectives as one list of groups, exam by exam in the
 * order given, each named with its exam ("FM · Interest"). A concept stays in
 * the first objective that names it, across every exam, so no two groups share
 * a node.
 */
export function examObjectiveGroups(exams: readonly ExamGroups[], short: (label: string) => string): GraphGroup[] {
  if (exams.length === 1) return [...exams[0].groups]
  const taken = new Set<number>()
  const out: GraphGroup[] = []
  for (const e of exams) for (const g of e.groups) {
    const nodes = g.nodes.filter(i => !taken.has(i))
    for (const i of nodes) taken.add(i)
    if (nodes.length > 0) out.push({ name: `${short(e.label)} \u00b7 ${g.name}`, weight: g.weight, nodes })
  }
  return out
}

/**
 * The whole knowledge base's groups: one an exam, in the order given, each
 * holding the concepts no exam before it names. Every exam's objectives would
 * be hundreds of regions; an exam is the field they are the subfields of.
 */
export function examGroups(exams: readonly ExamGroups[]): GraphGroup[] {
  const taken = new Set<number>()
  const out: GraphGroup[] = []
  for (const e of exams) {
    const nodes = e.groups.flatMap(g => g.nodes).filter(i => !taken.has(i))
    for (const i of nodes) taken.add(i)
    if (nodes.length > 0) out.push({ name: e.label, nodes })
  }
  return out
}

/** Each node's group, by index into `groups`; -1 for a node in none. */
export function groupIndex(groups: readonly GraphGroup[], count: number): Int16Array {
  const of = new Int16Array(count).fill(-1)
  groups.forEach((g, k) => { for (const i of g.nodes) of[i] = k })
  return of
}

/** The group an address's `?group=` names, by its place in the list; null for none or one out of range. */
export function readGroup(value: string | null, count: number): number | null {
  if (value === null || !/^\d+$/.test(value)) return null
  const k = Number(value)
  return k < count ? k : null
}

/**
 * Where each group gathers: evenly round a circle from the top, clockwise, so
 * the objectives read in syllabus order. One group sits in the middle.
 */
export function groupAnchors(count: number, centre: [number, number], radius: number): [number, number][] {
  if (count <= 1) return count === 1 ? [centre] : []
  return Array.from({ length: count }, (_, k) => {
    const a = -Math.PI / 2 + (k / count) * Math.PI * 2
    return [centre[0] + radius * Math.cos(a), centre[1] + radius * Math.sin(a)] as [number, number]
  })
}

/** The most groups set round a circle; more are packed as discs from the middle out. */
export const RING_GROUPS = 8

/**
 * Where each group gathers and how far it may spread round that point (its
 * room), so no two groups overlap. Up to eight groups sit round a circle
 * (`groupAnchors`), each with room to half the gap to its neighbour, never more
 * than the layout's radius × 0.45. More are packed: each a disc sized by its
 * share of the nodes, laid in order on a spiral out from the middle at the
 * first place it clears every disc before it, so the first group is in the
 * middle and the rest wind round it.
 */
export function groupLayout(
  sizes: readonly number[],
  centre: [number, number],
  radius: number,
): { anchors: [number, number][]; room: number[] } {
  const n = sizes.length
  if (n === 0) return { anchors: [], room: [] }
  const cap = radius * 0.45
  if (n <= RING_GROUPS) {
    const anchors = groupAnchors(n, centre, radius)
    if (n === 1) return { anchors, room: [cap] }
    const gap = 2 * radius * Math.sin(Math.PI / n)
    const mean = sizes.reduce((a, b) => a + b, 0) / n || 1
    return { anchors, room: sizes.map(size => Math.min(cap, (gap / 2) * 0.9 * Math.sqrt(Math.max(size, 1) / mean))) }
  }
  const total = sizes.reduce((a, b) => a + Math.max(b, 1), 0)
  const room = sizes.map(size => radius * 0.8 * Math.sqrt(Math.max(size, 1) / total))
  const least = Math.min(...room)
  const margin = least * 0.7
  // The spiral: r = pitch × t, stepped about a fifth of the smallest disc along its length.
  const pitch = least / Math.PI
  const anchors: [number, number][] = []
  for (let k = 0; k < n; k++) {
    let t = 0
    for (let step = 0; step < 200000; step++) {
      const r = pitch * t
      const a = -Math.PI / 2 + t
      const x = centre[0] + r * Math.cos(a), y = centre[1] + r * Math.sin(a)
      if (anchors.every(([ax, ay], j) => Math.hypot(x - ax, y - ay) >= room[k] + room[j] + margin)) {
        anchors.push([x, y])
        break
      }
      t += Math.min(0.5, (least * 0.2) / Math.max(r, least))
    }
    if (anchors.length === k) anchors.push([centre[0] + pitch * t, centre[1]])
  }
  return { anchors, room }
}

/**
 * Move each grouped node from the build's layout to its group's anchor,
 * keeping its place relative to the rest of its group, so a view starts
 * gathered and a reader who asked for less motion still sees the groups apart.
 * `keep` shrinks each group's spread: one number for all, or a room for each
 * (`groupLayout`), a group then scaled so its spread (`spread`) fills its own.
 */
export function gatherGroups(
  s: SettleState,
  groups: readonly GraphGroup[],
  anchors: readonly [number, number][],
  keep: number | { room: readonly number[] } = 0.45,
): void {
  groups.forEach((g, k) => {
    if (g.nodes.length === 0) return
    let mx = 0, my = 0
    for (const i of g.nodes) { mx += s.x[i]; my += s.y[i] }
    mx /= g.nodes.length; my /= g.nodes.length
    let scale: number
    if (typeof keep === 'number') scale = keep
    else {
      // By the group's spread, not its farthest node: one concept far across the vault would shrink the rest to a point.
      const { radius } = spread(g.nodes.map(i => [s.x[i], s.y[i]] as [number, number]))
      // Grown or shrunk: a group drawn tight in the build's layout fills its room as much as a scattered one.
      scale = radius > 0 ? keep.room[k] / radius : 1
    }
    const [ax, ay] = anchors[k]
    for (const i of g.nodes) {
      s.x[i] = ax + (s.x[i] - mx) * scale
      s.y[i] = ay + (s.y[i] - my) * scale
    }
  })
}

/**
 * Move the nodes in no group out of the groups' way: from where they lie, onto
 * a band round the outside (`inner` to `outer` from the centre), each at its
 * own angle and in the same order outward. The whole vault drawn with one
 * exam's groups keeps the rest of the vault round them, faded.
 */
export function pushOutside(
  s: SettleState,
  nodes: readonly number[],
  centre: [number, number],
  inner: number,
  outer: number,
): void {
  if (nodes.length === 0) return
  const [cx, cy] = centre
  let far = 0
  for (const i of nodes) far = Math.max(far, Math.hypot(s.x[i] - cx, s.y[i] - cy))
  if (far === 0) far = 1
  for (const i of nodes) {
    const dx = s.x[i] - cx, dy = s.y[i] - cy
    const d = Math.hypot(dx, dy)
    const a = d > 0 ? Math.atan2(dy, dx) : (i * 2.399963) % (Math.PI * 2)
    const r = inner + (outer - inner) * (d / far)
    s.x[i] = cx + r * Math.cos(a)
    s.y[i] = cy + r * Math.sin(a)
  }
}

/** One step's pull of each grouped node toward its group's anchor. */
export function groupPull(
  s: SettleState,
  nodes: readonly number[],
  groupOf: Int16Array,
  anchors: readonly [number, number][],
  alpha: number,
  strength = 0.03,
  pinned: (i: number) => boolean = () => false,
): void {
  for (const i of nodes) {
    const k = groupOf[i]
    if (k < 0 || pinned(i)) continue
    const [ax, ay] = anchors[k]
    s.vx[i] += (ax - s.x[i]) * strength * alpha
    s.vy[i] += (ay - s.y[i]) * strength * alpha
  }
}

/** The convex hull of some points, counter-clockwise (monotone chain). Fewer than three points come back as they are. */
export function convexHull(points: readonly [number, number][]): [number, number][] {
  const p = [...points].sort((a, b) => a[0] - b[0] || a[1] - b[1])
  if (p.length < 3) return p
  const cross = (o: [number, number], a: [number, number], b: [number, number]) =>
    (a[0] - o[0]) * (b[1] - o[1]) - (a[1] - o[1]) * (b[0] - o[0])
  const lower: [number, number][] = []
  for (const q of p) {
    while (lower.length >= 2 && cross(lower[lower.length - 2], lower[lower.length - 1], q) <= 0) lower.pop()
    lower.push(q)
  }
  const upper: [number, number][] = []
  for (let k = p.length - 1; k >= 0; k--) {
    const q = p[k]
    while (upper.length >= 2 && cross(upper[upper.length - 2], upper[upper.length - 1], q) <= 0) upper.pop()
    upper.push(q)
  }
  return [...lower.slice(0, -1), ...upper.slice(0, -1)]
}

/** The graph's address as the reader left it, and the exam in focus then. */
export interface GraphPlace { query: string; focus: string | null }

/**
 * Where a plain `/wiki/graph` (no query) should land: the address left last,
 * less the exam, group and concept if the exam in focus has changed since.
 */
export function placeToRestore(place: GraphPlace | null, focus: string | null): string | null {
  if (!place || !place.query) return null
  const q = new URLSearchParams(place.query)
  if (place.focus && focus && place.focus !== focus) { q.delete('exams'); q.delete('group'); q.delete('node') }
  const out = q.toString()
  return out || null
}

/** What makes one view's layout another's: its nodes and how they are grouped. */
export function viewSignature(nodes: readonly number[], clustered: boolean, groups: number): string {
  return `${clustered ? 1 : 0}|${groups}|${nodes.join(',')}`
}
