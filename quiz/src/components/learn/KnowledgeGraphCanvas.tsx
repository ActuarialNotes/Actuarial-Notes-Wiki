// The knowledge graph's map (docs/knowledge-graph.md): one canvas, every node
// in view as the reader's level square (a resource page as an outlined circle),
// the links among them faint, a hovered or selected node's links and
// neighbours lit and the rest faded. At rest the most-linked concepts in view
// are named, so a phone (no hover) never shows a field of blank squares; with a
// node hovered or selected, it and its neighbours are named. A name that would
// run into one already drawn is left out. Nodes with no link in view sit on a
// ring outside the rest. A tap on the ground clears the selection and a second
// one fits the map.
//
// A view of 700 nodes or fewer settles live from the build's positions
// (`settleStep`); a bigger one keeps them as they are. The camera refits while a
// view settles, until the reader pans or zooms. Colours are read off the
// theme's tokens, so light and dark both follow.
//
// Arrows flow along a hovered or selected node's links, from the page that
// refers to the page referred to, in two lanes where each refers to the other.
// With no node active there are none. The map itself is painted on two layers,
// under and over the arrows, only when it changes, so a frame of the flow is
// two copies and the arrows.

import { forwardRef, useCallback, useEffect, useImperativeHandle, useMemo, useRef } from 'react'
import type { MasteryState } from '@/lib/mastery'
import {
  ALPHA_MIN,
  COOLING,
  convexHull,
  fitBounds,
  FLOW,
  flowArrows,
  gatherGroups,
  groupLayout,
  groupPull,
  nodeKind,
  nodeRadius,
  nodeTitle,
  ringPositions,
  settleStep,
  spread,
  pushOutside,
  viewSignature,
  zoomAbout,
  type GraphCamera,
  type GraphGroup,
  type KnowledgeGraphData,
  type SettleState,
} from '@/lib/knowledgeGraph'

/** A view this size or under settles live; a bigger one keeps the build's layout. */
const LIVE_LIMIT = 700

/** The active node's links and their arrows: one light grey that reads on both themes' grounds. */
const ACTIVE_LINK = '#949494'

/**
 * The map as the reader left it: where every node had settled, the camera and
 * the selected node, for the view it was laid out for. Kept for the app's
 * session, so going to another page and coming back lands on the same picture.
 */
interface SavedLayout {
  sig: string
  x: Float32Array
  y: Float32Array
  pinned: Uint8Array
  anchors: [number, number][]
  cam: GraphCamera
  alpha: number
  selected: number | null
}
let savedLayout: SavedLayout | null = null

export interface KnowledgeGraphHandle {
  zoomIn: () => void
  zoomOut: () => void
  fit: () => void
  /**
   * Bring a node to the middle of the pane, zoomed in enough to read round it.
   * `cover` is how much of the pane's foot is hidden (the concept reader over
   * it): the node is placed in the middle of what is left.
   */
  centre: (node: number, cover?: number) => void
}

interface Props {
  data: KnowledgeGraphData
  adj: readonly (readonly number[])[]
  nodes: readonly number[]
  links: readonly number[]
  /** Which way each link runs (`edgesInView`), one entry a pair. */
  dir: readonly number[]
  degree: Uint16Array
  faded: ReadonlySet<number>
  levels: readonly MasteryState[]
  /** Concepts in today's study plan: the tint outline. */
  today: ReadonlySet<number>
  selected: number | null
  /** A node the camera keeps centred while the view settles, until the reader moves it (arriving on a concept). */
  follow?: number | null
  onSelect: (node: number | null) => void
  label: string
  /** The exam's learning objectives on the map (lib/knowledgeGraph.ts `graphGroups`). */
  groups: readonly GraphGroup[]
  /** Each node's group, -1 for none. */
  groupOf: Int16Array
  /** Gather each group in a region of its own, outlined and named. */
  clustered: boolean
  /** The group picked at the foot: its region marked, every other node faded, the map fitted to it. */
  focusGroup: number | null
  /** The learning order (lib/learningOrder.ts): its first concepts in order (`top`: numbered, named
   *  and joined by the route), every concept in the set ordered (`set`: the rest are dimmed), and,
   *  while the order is being worked out, how far each square swells (`score`, 0 to 1). */
  emphasis?: { score: Float32Array | null; top: readonly number[]; set: ReadonlySet<number> } | null
  /** The learning order's route once it is worked out, null until then: the map zooms and pans to show all of it. */
  route?: readonly number[] | null
  /** The part of the pane the order's card leaves showing, from its top left corner. */
  clear?: () => { width: number; height: number } | null
}

interface Palette {
  ink: string
  level1: string
  level2: string
  line: string
  ground: string
  tint: string
}

function readPalette(el: Element): Palette {
  const css = getComputedStyle(el)
  const hsl = (name: string, fallback: string) => {
    const v = css.getPropertyValue(name).trim()
    return v ? `hsl(${v})` : fallback
  }
  return {
    ink: hsl('--foreground', '#000'),
    level1: hsl('--level-1', '#949494'),
    level2: hsl('--level-2', '#575757'),
    line: hsl('--border', '#c7c7c7'),
    ground: hsl('--ground', '#fff'),
    tint: css.getPropertyValue('--tint').trim() || hsl('--foreground', '#000'),
  }
}

const reduceMotion = () => typeof window !== 'undefined' && window.matchMedia?.('(prefers-reduced-motion: reduce)').matches

export const KnowledgeGraphCanvas = forwardRef<KnowledgeGraphHandle, Props>(function KnowledgeGraphCanvas(
  { data, adj, nodes, links, dir, degree, faded, levels, today, selected, follow = null, onSelect, label, groups, groupOf, clustered, focusGroup, emphasis = null, route = null, clear },
  ref,
) {
  const wrapRef = useRef<HTMLDivElement>(null)
  const canvasRef = useRef<HTMLCanvasElement>(null)
  // Everything the frame loop reads lives in one ref, so a re-render never restarts it.
  const live = useRef({
    sim: null as SettleState | null,
    alpha: 0,
    cam: { k: 1, tx: 0, ty: 0 } as GraphCamera,
    moved: false,
    width: 0,
    height: 0,
    dpr: 1,
    hover: -1,
    dragging: -1,
    pinned: new Uint8Array(0),
    linked: [] as number[],
    unlinked: [] as number[],
    frames: 0,
    hubs: [] as number[],
    camTo: null as GraphCamera | null,
    /** The route the map is fitted to: the last one worked out, until the order is closed. */
    route: null as readonly number[] | null,
    follow: -1,
    lastGroundTap: 0,
    dirty: true,
    palette: null as Palette | null,
    /** The map without its arrows: what is drawn under them, and over them. */
    under: null as HTMLCanvasElement | null,
    over: null as HTMLCanvasElement | null,
    /** The links with arrows, as `[from, to, lane, …]`; a link both ways is two, a lane each. */
    flow: [] as number[],
    anchors: [] as [number, number][],
    /** The view laid out now (`viewSignature`), null before the first. */
    viewSig: null as string | null,
    /** The first fit after a restore is skipped: the camera is the one the reader left. */
    skipGroupFit: false,
    props: { nodes, links, dir, degree, faded, levels, today, selected, groups, groupOf, clustered, focusGroup, emphasis, route, clear },
  })
  live.current.props = { nodes, links, dir, degree, faded, levels, today, selected, groups, groupOf, clustered, focusGroup, emphasis, route, clear }
  live.current.follow = follow ?? -1
  live.current.dirty = true
  // Each node's links to pages, questions not counted: a concept is sized as a page, however many questions it has.
  const pageLinks = useMemo(() => Uint16Array.from(adj, (ns, i) =>
    nodeKind(data.paths[i]) === 'question' ? 1 : ns.reduce((n, j) => n + (nodeKind(data.paths[j]) === 'question' ? 0 : 1), 0)), [adj, data])
  // A node's half-width: by its links, swollen by its score while the learning order is worked out.
  const radiusOf = useCallback((i: number) => {
    const score = live.current.props.emphasis?.score
    return nodeRadius(pageLinks[i]) * (score ? 1 + 1.5 * Math.sqrt(score[i]) : 1)
  }, [pageLinks])

  if (!live.current.sim || live.current.sim.x.length !== data.paths.length) {
    const n = data.paths.length
    live.current.sim = { x: Float32Array.from(data.x), y: Float32Array.from(data.y), vx: new Float32Array(n), vy: new Float32Array(n) }
    live.current.pinned = new Uint8Array(n)
  }

  /** Put the nodes with no link in view on a ring just outside the rest, where they are now. */
  const placeRing = useCallback(() => {
    const L = live.current, s = L.sim!
    const { centre, radius } = spread(L.linked.map(i => [s.x[i], s.y[i]] as [number, number]))
    const ring = ringPositions(L.unlinked, data.paths, centre, radius * 1.05 + 16)
    for (const [i, [x, y]] of ring) { s.x[i] = x; s.y[i] = y; L.pinned[i] = 1 }
  }, [data])

  const fit = useCallback(() => {
    const L = live.current, s = L.sim!
    const { nodes: V, groups: G, focusGroup: g, faded: F } = L.props
    // A learning order open: fit to its route, in what its card leaves showing, eased there.
    const path = L.follow < 0 && L.route ? L.route.filter(i => V.includes(i)) : []
    if (path.length > 0 && L.width > 0) {
      const pane = L.props.clear?.() ?? { width: L.width, height: L.height }
      const to = fitBounds(path.map(i => s.x[i]), path.map(i => s.y[i]), pane.width, pane.height, 36)
      if (reduceMotion()) L.cam = to
      else L.camTo = to
      L.dirty = true
      return
    }
    // A group picked: fit to it. The whole vault round one exam: fit to the exam, the rest faded round it.
    const on = g !== null && G[g] ? V.filter(i => L.props.groupOf[i] === g) : F.size > 0 ? V.filter(i => !F.has(i)) : V
    const W = on.length > 0 ? on : V
    L.cam = fitBounds(W.map(i => s.x[i]), W.map(i => s.y[i]), L.width, L.height, 48)
    // Arriving on a concept: the same zoom as `centre`, held on it while it settles.
    const f = L.follow
    if (f >= 0 && V.includes(f)) {
      const k = Math.max(L.cam.k, 2.4)
      L.cam = { k, tx: L.width / 2 - s.x[f] * k, ty: L.height * 0.4 - s.y[f] * k }
    }
    L.dirty = true
  }, [])

  // A new view: put the unlinked nodes on the ring, start the settle, refit.
  useEffect(() => {
    const L = live.current, s = L.sim!
    // Grouped, a concept with no link in view stays in its group rather than on the ring.
    const gather = clustered && groups.length > 0
    const linked = nodes.filter(i => degree[i] > 0 || (gather && groupOf[i] >= 0))
    const unlinked = nodes.filter(i => !(degree[i] > 0 || (gather && groupOf[i] >= 0)))
    const hubsOf = () => linked.filter(i => !faded.has(i) && degree[i] >= 3).sort((a, b) => degree[b] - degree[a]).slice(0, 24)
    const sig = viewSignature(nodes, clustered, groups.length)
    // The same view drawn again (levels loaded, say): keep the map where it is.
    if (sig === L.viewSig) { L.hubs = hubsOf(); L.dirty = true; return }
    // The view the reader left: put it back as it was, camera and all.
    const saved = savedLayout
    if (saved && saved.sig === sig && saved.x.length === s.x.length) {
      savedLayout = null
      s.x.set(saved.x); s.y.set(saved.y); s.vx.fill(0); s.vy.fill(0)
      L.pinned.set(saved.pinned)
      L.anchors = saved.anchors
      L.linked = linked
      L.unlinked = unlinked
      L.hubs = hubsOf()
      L.alpha = saved.alpha
      L.cam = saved.cam
      L.camTo = null
      L.viewSig = sig
      L.skipGroupFit = true
      // Arriving on another concept than the one left selected: the fit centres on it.
      L.moved = !(L.follow >= 0 && L.follow !== saved.selected)
      L.dirty = true
      return
    }
    L.viewSig = sig
    L.route = L.props.route
    L.pinned.fill(0)
    // Every view starts from the build's layout; a small one then settles,
    // drawing its own nodes together. Reduced motion keeps the layout as it is.
    for (const i of linked) { s.x[i] = data.x[i]; s.y[i] = data.y[i]; s.vx[i] = 0; s.vy[i] = 0 }
    // Grouped: each objective gathers round an anchor of its own, in syllabus order from the top.
    L.anchors = []
    if (gather) {
      const { centre, radius } = spread(linked.map(i => [s.x[i], s.y[i]] as [number, number]))
      const R = Math.max(80, radius * 1.1)
      const inLayout = new Set(linked)
      const placed = groups.map(g => ({ ...g, nodes: g.nodes.filter(i => inLayout.has(i)) }))
      const { anchors, room } = groupLayout(placed.map(g => g.nodes.length), centre, R)
      L.anchors = anchors
      gatherGroups(s, placed, anchors, { room })
      // The nodes in no group (the rest of the vault round one exam's groups) ring the groups, out of their way.
      const loose = linked.filter(i => groupOf[i] < 0)
      if (loose.length > 0) {
        const edge = Math.max(...L.anchors.map(([ax, ay], k) => Math.hypot(ax - centre[0], ay - centre[1]) + room[k]))
        pushOutside(s, loose, centre, edge * 1.08, edge * 1.4)
      }
    }
    L.linked = linked
    // The names drawn at rest: the most-linked concepts in view, full strength ones only.
    L.hubs = hubsOf()
    L.unlinked = unlinked
    placeRing()
    L.alpha = nodes.length <= LIVE_LIMIT && !reduceMotion() ? 1 : 0
    L.moved = false
    fit()
    // `faded` changes only with `nodes`.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [nodes, degree, data, fit, placeRing, groups, groupOf, clustered])

  // A group picked or let go: fit the map to it, or to the whole view.
  useEffect(() => {
    const L = live.current
    if (L.skipGroupFit) { L.skipGroupFit = false; return }
    L.moved = false
    L.camTo = null
    fit()
  }, [focusGroup, fit])

  // The learning order worked out: show its whole route, wherever the map was moved
  // to, unless a concept is open. While the next one is worked out the map stays
  // put; the order closed, it goes back to the whole view if the reader hasn't moved it.
  const routeKey = route?.join(',') ?? null
  const ordering = emphasis !== null
  const routeWas = useRef<string | null>(null)
  useEffect(() => {
    const L = live.current
    const fresh = routeKey !== null && routeWas.current === null
    routeWas.current = routeKey
    if (routeKey === null && (ordering || L.route === null)) return
    L.route = routeKey === null ? null : L.props.route
    if (fresh && L.props.selected === null) L.moved = false
    if (!L.moved) { L.camTo = null; fit() }
  }, [routeKey, ordering, fit])

  // Leaving the page: keep the map as it is for the way back.
  useEffect(() => () => {
    const L = live.current, s = L.sim
    if (!s || L.viewSig === null) return
    savedLayout = {
      sig: L.viewSig,
      x: Float32Array.from(s.x),
      y: Float32Array.from(s.y),
      pinned: Uint8Array.from(L.pinned),
      anchors: L.anchors,
      cam: L.camTo ?? L.cam,
      alpha: L.alpha,
      selected: L.props.selected,
    }
  }, [])

  useImperativeHandle(ref, () => ({
    zoomIn: () => { const L = live.current; L.moved = true; L.cam = zoomAbout(L.cam, [L.width / 2, L.height / 2], 1.4); L.dirty = true },
    zoomOut: () => { const L = live.current; L.moved = true; L.cam = zoomAbout(L.cam, [L.width / 2, L.height / 2], 1 / 1.4); L.dirty = true },
    fit: () => { live.current.moved = false; live.current.camTo = null; live.current.follow = -1; fit() },
    centre: (node: number, cover = 0) => {
      const L = live.current, s = L.sim!
      const k = Math.max(L.cam.k, 2.4)
      L.moved = true
      // A little above the middle: the node's card covers the foot of the map.
      // With the reader over the foot, the middle of the part still showing.
      const y = cover > 0 ? Math.max(48, (L.height - cover) / 2) : L.height * 0.4
      const to = { k, tx: L.width / 2 - s.x[node] * k, ty: y - s.y[node] * k }
      if (reduceMotion()) L.cam = to
      else L.camTo = to
      L.dirty = true
    },
  }), [fit])

  // The frame loop: one settle step while the view is warm, then a draw if anything changed.
  useEffect(() => {
    let raf = 0
    const frame = () => {
      const L = live.current
      if (L.alpha >= ALPHA_MIN && L.sim) {
        const { nodes: V, links: E } = L.props
        const held = (i: number) => L.pinned[i] === 1 || i === L.dragging
        if (L.anchors.length > 0) groupPull(L.sim, V, L.props.groupOf, L.anchors, L.alpha, 0.06, held)
        settleStep(L.sim, V, E, L.alpha, held)
        L.alpha *= COOLING
        // The view draws together as it settles: keep the ring just outside it.
        if (L.unlinked.length > 0 && (++L.frames % 10 === 0 || L.alpha < ALPHA_MIN)) placeRing()
        if (!L.moved) fit()
        L.dirty = true
      }
      if (L.camTo) {
        const c = L.cam, t = L.camTo
        const close = Math.abs(t.k - c.k) < 0.01 && Math.abs(t.tx - c.tx) < 0.5 && Math.abs(t.ty - c.ty) < 0.5
        L.cam = close ? t : { k: c.k + (t.k - c.k) * 0.22, tx: c.tx + (t.tx - c.tx) * 0.22, ty: c.ty + (t.ty - c.ty) * 0.22 }
        if (close) L.camTo = null
        L.dirty = true
      }
      if (L.dirty) { draw(); L.dirty = false; present() }
      // A reader who asked for less motion sees the arrows standing still.
      else if (L.flow.length > 0 && !reduceMotion()) present()
      raf = requestAnimationFrame(frame)
    }
    raf = requestAnimationFrame(frame)
    return () => cancelAnimationFrame(raf)
    // `draw` and `present` read the ref alone.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [fit, placeRing])

  // Size the canvas to its pane, at the screen's density.
  useEffect(() => {
    const wrap = wrapRef.current, canvas = canvasRef.current
    if (!wrap || !canvas) return
    const resize = () => {
      const L = live.current
      const r = wrap.getBoundingClientRect()
      L.dpr = window.devicePixelRatio || 1
      L.width = r.width; L.height = r.height
      canvas.width = Math.round(r.width * L.dpr); canvas.height = Math.round(r.height * L.dpr)
      L.palette = readPalette(canvas)
      if (!L.moved) fit()
      L.dirty = true
    }
    resize()
    const observer = new ResizeObserver(resize)
    observer.observe(wrap)
    // The theme switched: read the colours again.
    const themeWatch = new MutationObserver(() => { live.current.palette = readPalette(canvas); live.current.dirty = true })
    themeWatch.observe(document.documentElement, { attributes: true, attributeFilter: ['class', 'style', 'data-theme'] })
    return () => { observer.disconnect(); themeWatch.disconnect() }
  }, [fit])

  function draw() {
    const L = live.current, canvas = canvasRef.current, s = L.sim
    if (!canvas || !s || !L.palette) return
    for (const layer of ['under', 'over'] as const) {
      const c = L[layer] ??= document.createElement('canvas')
      if (c.width !== canvas.width || c.height !== canvas.height) { c.width = canvas.width; c.height = canvas.height }
      const ctx = c.getContext('2d')
      if (!ctx) return
      ctx.setTransform(L.dpr, 0, 0, L.dpr, 0, 0)
      ctx.clearRect(0, 0, L.width, L.height)
    }
    let x = L.under!.getContext('2d')!
    const P = L.palette, { k, tx, ty } = L.cam
    const { nodes: V, links: E, dir: D, faded: F, levels: lv, today: T, selected: sel, groups: G, groupOf: GO, clustered: C, focusGroup: FG, emphasis: EM } = L.props
    const inOrder = EM ? EM.set : null
    const routeAt = new Map<number, number>(EM ? EM.top.map((i, n) => [i, n]) : [])
    const focus = L.hover >= 0 ? L.hover : sel ?? -1
    const near = new Set<number>()
    if (focus >= 0) { near.add(focus); for (const j of adj[focus]) near.add(j) }
    const sx = (i: number) => s.x[i] * k + tx, sy = (i: number) => s.y[i] * k + ty

    // The groups' regions, under everything else: every group when grouped, else the one picked.
    const regions: { k: number; top: number; cx: number }[] = []
    if (G.length > 0) {
      const inView = new Set(V)
      G.forEach((g, gk) => {
        if (!C && gk !== FG) return
        const on = g.nodes.filter(i => inView.has(i))
        if (on.length === 0) return
        const hull = convexHull(on.map(i => [sx(i), sy(i)] as [number, number]))
        const rMax = Math.max(...on.map(i => Math.max(2.5, radiusOf(i) * k * 0.9)))
        // Zoomed far out (the whole vault), a smaller margin, or neighbouring regions run together.
        const pad = rMax + 12 * Math.min(1, k / 0.6)
        const picked = gk === FG
        roundedHull(x, hull, pad)
        x.globalAlpha = picked ? 0.09 : FG !== null ? 0.02 : 0.045
        x.fillStyle = P.ink; x.fill()
        x.globalAlpha = picked ? 0.7 : FG !== null ? 0.1 : 0.22
        x.strokeStyle = P.ink; x.lineWidth = picked ? 1.5 : 1; x.stroke()
        let top = Infinity, cx = 0
        for (const [hx, hy] of hull) { top = Math.min(top, hy); cx += hx }
        regions.push({ k: gk, top: top - pad, cx: cx / hull.length })
      })
      x.globalAlpha = 1
    }

    x.lineWidth = 1
    x.strokeStyle = P.ink
    x.globalAlpha = focus >= 0 ? 0.04 : E.length > 6000 ? 0.05 : 0.12
    x.beginPath()
    for (let e = 0; e < E.length; e += 2) { x.moveTo(sx(E[e]), sy(E[e])); x.lineTo(sx(E[e + 1]), sy(E[e + 1])) }
    x.stroke()
    if (focus >= 0) {
      // The same light grey as their arrows, so the two read as one line.
      x.globalAlpha = 1; x.strokeStyle = ACTIVE_LINK; x.lineWidth = 1.4
      x.beginPath()
      const shown = new Set(V)
      for (const j of adj[focus]) if (shown.has(j)) { x.moveTo(sx(focus), sy(focus)); x.lineTo(sx(j), sy(j)) }
      x.stroke()
    }

    // The learning order's route: a line through its first concepts, in order.
    if (EM && EM.top.length > 1) {
      x.globalAlpha = focus >= 0 ? 0.25 : 1
      x.strokeStyle = P.tint; x.lineWidth = 2; x.lineJoin = 'round'
      x.beginPath()
      EM.top.forEach((i, n) => { if (n === 0) x.moveTo(sx(i), sy(i)); else x.lineTo(sx(i), sy(i)) })
      x.stroke()
    }

    // The links with arrows, worked out here and drawn by `present` between the two layers.
    L.flow = []
    for (let e = 0; focus >= 0 && e < E.length; e += 2) {
      const a = E[e], b = E[e + 1], d = D[e / 2]
      if (!d || (a !== focus && b !== focus)) continue
      const ax = sx(a), ay = sy(a), bx = sx(b), by = sy(b)
      if (Math.max(ax, bx) < 0 || Math.max(ay, by) < 0 || Math.min(ax, bx) > L.width || Math.min(ay, by) > L.height) continue
      const lane = d === 3 ? 1 : 0
      if (d & 1) L.flow.push(a, b, lane)
      if (d & 2) L.flow.push(b, a, lane)
    }

    x = L.over!.getContext('2d')!
    for (const i of V) {
      const cx = sx(i), cy = sy(i)
      if (cx < -30 || cy < -30 || cx > L.width + 30 || cy > L.height + 30) continue
      const r = Math.max(2.5, radiusOf(i) * k * 0.9)
      const dim = (focus >= 0 && !near.has(i)) || F.has(i) || (focus < 0 && FG !== null && GO[i] !== FG) || (focus < 0 && inOrder !== null && !inOrder.has(i))
      x.globalAlpha = dim ? 0.16 : 1
      x.setLineDash([])
      const kind = nodeKind(data.paths[i])
      if (kind === 'question') {
        // A question: a small diamond, filled.
        const q = Math.max(2, r * 0.75)
        x.beginPath(); x.moveTo(cx, cy - q); x.lineTo(cx + q, cy); x.lineTo(cx, cy + q); x.lineTo(cx - q, cy); x.closePath()
        x.fillStyle = P.ink; x.fill()
      } else if (kind === 'resource') {
        x.beginPath(); x.arc(cx, cy, r, 0, Math.PI * 2)
        x.fillStyle = P.ground; x.fill()
        x.strokeStyle = P.ink; x.lineWidth = 1.5; x.stroke()
      } else {
        const state = lv[i], rr = Math.min(r * 0.3, 4)
        x.beginPath(); x.roundRect(cx - r, cy - r, r * 2, r * 2, rr)
        if (state === 'new' || state === 'forgotten') {
          x.fillStyle = P.ground; x.fill()
          if (state === 'forgotten') x.setLineDash([2, 2])
          x.strokeStyle = state === 'new' ? P.line : P.ink; x.lineWidth = 1.5; x.stroke()
          x.setLineDash([])
        } else {
          x.fillStyle = state === 'level1' ? P.level1 : state === 'level2' ? P.level2 : P.ink
          x.fill()
        }
        if (T.has(i) || routeAt.has(i)) {
          x.beginPath(); x.roundRect(cx - r - 3, cy - r - 3, r * 2 + 6, r * 2 + 6, rr + 2)
          x.strokeStyle = P.tint; x.lineWidth = 2; x.stroke()
        }
      }
      if (i === sel) {
        x.beginPath(); x.roundRect(cx - r - 5, cy - r - 5, r * 2 + 10, r * 2 + 10, 6)
        x.strokeStyle = P.ink; x.lineWidth = 2.5; x.stroke()
      }
    }

    // Names: the focused node and its neighbours, else the most-linked in view.
    // Each is drawn only where it clears the names already drawn.
    x.globalAlpha = 1
    x.textAlign = 'center'
    x.lineJoin = 'round'
    const shownSet = new Set(V)
    const wanted = focus >= 0
      ? [focus, ...(sel !== null && sel !== focus ? [sel] : []), ...adj[focus].filter(j => shownSet.has(j)).sort((a, b) => adj[b].length - adj[a].length)]
      : EM
        ? EM.top.filter(i => shownSet.has(i))
      : FG !== null && G[FG]
        ? G[FG].nodes.filter(i => shownSet.has(i)).sort((a, b) => adj[b].length - adj[a].length)
        : L.hubs
    const boxes: [number, number, number, number][] = []
    // Each region's name over its top edge, first, so the concepts' names keep clear of it;
    // with a learning order's route drawn, after the route's names, and only where there is room.
    const nameRegions = () => { for (const { k: gk, top, cx } of regions) {
      const picked = gk === FG
      // A group picked: its name alone.
      if (FG !== null && !picked) continue
      x.font = `700 ${picked ? 14 : 13}px Inter, system-ui, sans-serif`
      // A name wider than the pane is cut with an ellipsis.
      let text = G[gk].name
      if (x.measureText(text).width > L.width - 24) {
        while (text.length > 4 && x.measureText(`${text}\u2026`).width > L.width - 24) text = text.slice(0, -1)
        text = `${text.trimEnd()}\u2026`
      }
      const w = x.measureText(text).width / 2 + 6
      const lx = Math.min(Math.max(cx, w), Math.max(w, L.width - w))
      const ly = Math.max(16, top - 6)
      if (ly > L.height) continue
      const box: [number, number, number, number] = [lx - w, ly - 15, lx + w, ly + 5]
      if (!picked && boxes.some(o => box[0] < o[2] && box[2] > o[0] && box[1] < o[3] && box[3] > o[1])) continue
      boxes.push(box)
      x.globalAlpha = focus >= 0 ? 0.5 : 1
      x.lineWidth = 5; x.strokeStyle = P.ground; x.strokeText(text, lx, ly)
      x.fillStyle = P.ink; x.fillText(text, lx, ly)
    } }
    const routeFirst = routeAt.size > 0 && focus < 0
    if (!routeFirst) nameRegions()
    let drawn = 0
    for (const i of wanted) {
      if (drawn >= (focus >= 0 || FG !== null || EM ? 16 : 8)) break
      const lead = i === focus || i === sel
      const r = Math.max(2.5, radiusOf(i) * k * 0.9)
      // A concept on the route is named with its place in the order.
      const place = focus < 0 ? routeAt.get(i) : undefined
      let text = place === undefined ? nodeTitle(data, i) : `${place + 1}  ${nodeTitle(data, i)}`
      const cx = sx(i), ly = sy(i) + r + 16
      if (cx < 0 || ly < 0 || cx > L.width || ly > L.height) continue
      x.font = `${lead ? 700 : 500} ${lead ? 13 : 12}px Inter, system-ui, sans-serif`
      const fit = (t: string) => {
        const w = x.measureText(t).width / 2 + 6
        // Kept whole inside the pane's edges.
        const lx = Math.min(Math.max(cx, w), Math.max(w, L.width - w))
        return { lx, box: [lx - w, ly - 14, lx + w, ly + 6] as [number, number, number, number] }
      }
      const clear = (b: [number, number, number, number]) => !boxes.some(o => b[0] < o[2] && b[2] > o[0] && b[1] < o[3] && b[3] > o[1])
      let { lx, box } = fit(text)
      // Where the name has no room, a concept on the route keeps its number.
      if (!lead && !clear(box) && place !== undefined) { text = String(place + 1); ({ lx, box } = fit(text)) }
      if (!lead && !clear(box)) continue
      boxes.push(box)
      drawn++
      x.globalAlpha = lead || focus < 0 ? 1 : 0.85
      x.lineWidth = 5; x.strokeStyle = P.ground; x.strokeText(text, lx, ly)
      x.fillStyle = P.ink; x.fillText(text, lx, ly)
    }
    if (routeFirst) nameRegions()
    x.globalAlpha = 1
  }

  /** Put the map on screen: the layer under the arrows, the arrows where they are now, the layer over them. */
  function present() {
    const L = live.current, canvas = canvasRef.current, s = L.sim
    const x = canvas?.getContext('2d')
    if (!canvas || !x || !s || !L.palette || !L.under || !L.over || canvas.width === 0 || canvas.height === 0) return
    x.setTransform(1, 0, 0, 1, 0, 0)
    x.clearRect(0, 0, canvas.width, canvas.height)
    x.drawImage(L.under, 0, 0)
    if (L.flow.length > 0) {
      const { k, tx, ty } = L.cam
      const size = 5
      const time = reduceMotion() ? 0.5 : performance.now() / 1000 / FLOW.seconds
      // From a node's middle to the edge of its square along (ux, uy), and clear of an outline round it.
      const edge = (i: number, ux: number, uy: number) =>
        Math.max(2.5, radiusOf(i) * k * 0.9) / Math.max(Math.abs(ux), Math.abs(uy)) + (i === L.props.selected ? 8 : 4)
      x.setTransform(L.dpr, 0, 0, L.dpr, 0, 0)
      x.fillStyle = ACTIVE_LINK
      x.beginPath()
      for (let f = 0; f < L.flow.length; f += 3) {
        const a = L.flow[f], b = L.flow[f + 1]
        const ax = s.x[a] * k + tx, ay = s.y[a] * k + ty
        const dx = s.x[b] * k + tx - ax, dy = s.y[b] * k + ty - ay
        const d = Math.hypot(dx, dy)
        if (d === 0) continue
        const ux = dx / d, uy = dy / d
        // Two lanes keep to the right of the line, each in its own direction.
        const side = L.flow[f + 2] * size * 0.95
        const from = edge(a, ux, uy)
        // Each link at its own point in the flow, so the map doesn't pulse as one.
        const phase = reduceMotion() ? time : (time + (a * 0.618 + b * 0.382)) % 1
        const at = flowArrows(d - from - edge(b, ux, uy), phase)
        for (let n = 0; n < at.length; n += 2) {
          const px = ax + ux * (from + at[n]) - uy * side, py = ay + uy * (from + at[n]) + ux * side
          if (px < -8 || py < -8 || px > L.width + 8 || py > L.height + 8) continue
          const h = size * at[n + 1], w = h * 0.75
          x.moveTo(px + ux * h, py + uy * h)
          x.lineTo(px - ux * h - uy * w, py - uy * h + ux * w)
          x.lineTo(px - ux * h + uy * w, py - uy * h - ux * w)
          x.closePath()
        }
      }
      x.fill()
      x.setTransform(1, 0, 0, 1, 0, 0)
    }
    x.drawImage(L.over, 0, 0)
  }

  // Pointer: drag the ground to pan, drag a node to pull it, tap a node to select it, wheel to zoom.
  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const at = (e: PointerEvent | WheelEvent): [number, number] => {
      const r = canvas.getBoundingClientRect()
      return [e.clientX - r.left, e.clientY - r.top]
    }
    const hit = (mx: number, my: number) => {
      const L = live.current, s = L.sim!, { k, tx, ty } = L.cam
      let best = -1, bestD = Infinity
      for (const i of L.props.nodes) {
        const dx = s.x[i] * k + tx - mx, dy = s.y[i] * k + ty - my, d = dx * dx + dy * dy
        const r = Math.max(10, radiusOf(i) * k)
        if (d < r * r && d < bestD) { bestD = d; best = i }
      }
      return best
    }
    const pointers = new Map<number, [number, number]>()
    let press: { at: [number, number]; node: number; cam: GraphCamera; moved: boolean } | null = null
    let pinch: { d: number; cam: GraphCamera; mid: [number, number] } | null = null

    const down = (e: PointerEvent) => {
      const p = at(e)
      pointers.set(e.pointerId, p)
      canvas.setPointerCapture(e.pointerId)
      if (pointers.size === 2) {
        const [a, b] = [...pointers.values()]
        pinch = { d: Math.hypot(a[0] - b[0], a[1] - b[1]), cam: live.current.cam, mid: [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2] }
        press = null
        live.current.dragging = -1
        return
      }
      const node = hit(...p)
      press = { at: p, node, cam: live.current.cam, moved: false }
      if (node >= 0) live.current.dragging = node
    }
    const move = (e: PointerEvent) => {
      const L = live.current, p = at(e)
      if (pointers.has(e.pointerId)) pointers.set(e.pointerId, p)
      if (pinch && pointers.size === 2) {
        const [a, b] = [...pointers.values()]
        L.moved = true; L.camTo = null
        L.cam = zoomAbout(pinch.cam, pinch.mid, Math.hypot(a[0] - b[0], a[1] - b[1]) / Math.max(1, pinch.d))
        L.dirty = true
        return
      }
      if (!press) {
        const h = hit(...p)
        if (h !== L.hover) { L.hover = h; canvas.style.cursor = h >= 0 ? 'pointer' : 'grab'; L.dirty = true }
        return
      }
      if (Math.abs(p[0] - press.at[0]) + Math.abs(p[1] - press.at[1]) > 5) press.moved = true
      if (!press.moved) return
      if (press.node >= 0) {
        const s = L.sim!
        s.x[press.node] = (p[0] - L.cam.tx) / L.cam.k
        s.y[press.node] = (p[1] - L.cam.ty) / L.cam.k
        if (L.props.nodes.length <= LIVE_LIMIT && !reduceMotion()) { L.alpha = Math.max(L.alpha, 0.3); L.moved = true }
      } else {
        L.moved = true; L.camTo = null
        L.cam = { ...press.cam, tx: press.cam.tx + p[0] - press.at[0], ty: press.cam.ty + p[1] - press.at[1] }
      }
      L.dirty = true
    }
    const up = (e: PointerEvent) => {
      pointers.delete(e.pointerId)
      if (pointers.size < 2) pinch = null
      if (press && !press.moved) {
        onSelectRef.current(press.node >= 0 ? press.node : null)
        // A second tap on the ground fits the map again.
        const L = live.current, now = performance.now()
        if (press.node < 0 && now - L.lastGroundTap < 350) { L.moved = false; L.camTo = null; L.follow = -1; fitRef.current() }
        L.lastGroundTap = press.node < 0 ? now : 0
      }
      press = null
      live.current.dragging = -1
    }
    const leave = () => { live.current.hover = -1; live.current.dirty = true }
    const wheel = (e: WheelEvent) => {
      e.preventDefault()
      const L = live.current
      L.moved = true; L.camTo = null
      L.cam = zoomAbout(L.cam, at(e), Math.exp(-e.deltaY * 0.0015))
      L.dirty = true
    }
    canvas.addEventListener('pointerdown', down)
    canvas.addEventListener('pointermove', move)
    canvas.addEventListener('pointerup', up)
    canvas.addEventListener('pointercancel', up)
    canvas.addEventListener('pointerleave', leave)
    canvas.addEventListener('wheel', wheel, { passive: false })
    return () => {
      canvas.removeEventListener('pointerdown', down)
      canvas.removeEventListener('pointermove', move)
      canvas.removeEventListener('pointerup', up)
      canvas.removeEventListener('pointercancel', up)
      canvas.removeEventListener('pointerleave', leave)
      canvas.removeEventListener('wheel', wheel)
    }
  }, [adj, radiusOf])

  const onSelectRef = useRef(onSelect)
  onSelectRef.current = onSelect
  const fitRef = useRef(fit)
  fitRef.current = fit

  return (
    <div ref={wrapRef} className="absolute inset-0" data-no-swipe data-press="none">
      <canvas
        ref={canvasRef}
        role="img"
        aria-label={label}
        data-sound="none"
        data-testid="knowledge-graph-canvas"
        className="block h-full w-full touch-none"
        style={{ cursor: 'grab' }}
      />
    </div>
  )
})

/**
 * A convex hull grown by `pad` all round, as a path: each edge pushed out
 * along its outward normal, each corner a circular arc. One point is a circle,
 * two a capsule. The hull is turned clockwise on screen first, so the arcs
 * always sweep the outside of each corner.
 */
function roundedHull(x: CanvasRenderingContext2D, hull: [number, number][], pad: number) {
  x.beginPath()
  if (hull.length === 1) { x.arc(hull[0][0], hull[0][1], pad, 0, Math.PI * 2); return }
  let area = 0
  for (let i = 0; i < hull.length; i++) {
    const [ax, ay] = hull[i], [bx, by] = hull[(i + 1) % hull.length]
    area += ax * by - bx * ay
  }
  const pts = area < 0 ? [...hull].reverse() : hull
  const n = pts.length
  const normals = pts.map((p, i) => {
    const q = pts[(i + 1) % n]
    const dx = q[0] - p[0], dy = q[1] - p[1], d = Math.hypot(dx, dy) || 1
    return [dy / d, -dx / d] as [number, number]
  })
  x.moveTo(pts[0][0] + normals[0][0] * pad, pts[0][1] + normals[0][1] * pad)
  for (let i = 0; i < n; i++) {
    const q = pts[(i + 1) % n], nA = normals[i], nB = normals[(i + 1) % n]
    x.lineTo(q[0] + nA[0] * pad, q[1] + nA[1] * pad)
    x.arc(q[0], q[1], pad, Math.atan2(nA[1], nA[0]), Math.atan2(nB[1], nB[0]), false)
  }
  x.closePath()
}
