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

import { forwardRef, useCallback, useEffect, useImperativeHandle, useRef } from 'react'
import type { MasteryState } from '@/lib/mastery'
import {
  ALPHA_MIN,
  COOLING,
  fitBounds,
  nodeKind,
  nodeName,
  nodeRadius,
  ringPositions,
  settleStep,
  spread,
  zoomAbout,
  type GraphCamera,
  type KnowledgeGraphData,
  type SettleState,
} from '@/lib/knowledgeGraph'

/** A view this size or under settles live; a bigger one keeps the build's layout. */
const LIVE_LIMIT = 700

export interface KnowledgeGraphHandle {
  zoomIn: () => void
  zoomOut: () => void
  fit: () => void
  /** Bring a node to the middle of the pane, zoomed in enough to read round it. */
  centre: (node: number) => void
}

interface Props {
  data: KnowledgeGraphData
  adj: readonly (readonly number[])[]
  nodes: readonly number[]
  links: readonly number[]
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
  { data, adj, nodes, links, degree, faded, levels, today, selected, follow = null, onSelect, label },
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
    follow: -1,
    lastGroundTap: 0,
    dirty: true,
    palette: null as Palette | null,
    props: { nodes, links, degree, faded, levels, today, selected },
  })
  live.current.props = { nodes, links, degree, faded, levels, today, selected }
  live.current.follow = follow ?? -1
  live.current.dirty = true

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
    const { nodes: V } = L.props
    L.cam = fitBounds(V.map(i => s.x[i]), V.map(i => s.y[i]), L.width, L.height, 48)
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
    const linked = nodes.filter(i => degree[i] > 0)
    const unlinked = nodes.filter(i => degree[i] === 0)
    L.pinned.fill(0)
    // Every view starts from the build's layout; a small one then settles,
    // drawing its own nodes together. Reduced motion keeps the layout as it is.
    for (const i of linked) { s.x[i] = data.x[i]; s.y[i] = data.y[i]; s.vx[i] = 0; s.vy[i] = 0 }
    L.linked = linked
    // The names drawn at rest: the most-linked concepts in view, full strength ones only.
    L.hubs = linked.filter(i => !faded.has(i) && degree[i] >= 3).sort((a, b) => degree[b] - degree[a]).slice(0, 24)
    L.unlinked = unlinked
    placeRing()
    L.alpha = nodes.length <= LIVE_LIMIT && !reduceMotion() ? 1 : 0
    L.moved = false
    fit()
    // `faded` changes only with `nodes`.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [nodes, degree, data, fit, placeRing])

  useImperativeHandle(ref, () => ({
    zoomIn: () => { const L = live.current; L.moved = true; L.cam = zoomAbout(L.cam, [L.width / 2, L.height / 2], 1.4); L.dirty = true },
    zoomOut: () => { const L = live.current; L.moved = true; L.cam = zoomAbout(L.cam, [L.width / 2, L.height / 2], 1 / 1.4); L.dirty = true },
    fit: () => { live.current.moved = false; live.current.camTo = null; live.current.follow = -1; fit() },
    centre: (node: number) => {
      const L = live.current, s = L.sim!
      const k = Math.max(L.cam.k, 2.4)
      L.moved = true
      // A little above the middle: the node's card covers the foot of the map.
      const to = { k, tx: L.width / 2 - s.x[node] * k, ty: L.height * 0.4 - s.y[node] * k }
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
        settleStep(L.sim, V, E, L.alpha, i => L.pinned[i] === 1 || i === L.dragging)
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
      if (L.dirty) { draw(); L.dirty = false }
      raf = requestAnimationFrame(frame)
    }
    raf = requestAnimationFrame(frame)
    return () => cancelAnimationFrame(raf)
    // `draw` reads the ref alone.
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
    const x = canvas.getContext('2d')
    if (!x) return
    const P = L.palette, { k, tx, ty } = L.cam
    const { nodes: V, links: E, faded: F, levels: lv, today: T, selected: sel } = L.props
    x.setTransform(L.dpr, 0, 0, L.dpr, 0, 0)
    x.clearRect(0, 0, L.width, L.height)
    const focus = L.hover >= 0 ? L.hover : sel ?? -1
    const near = new Set<number>()
    if (focus >= 0) { near.add(focus); for (const j of adj[focus]) near.add(j) }
    const sx = (i: number) => s.x[i] * k + tx, sy = (i: number) => s.y[i] * k + ty

    x.lineWidth = 1
    x.strokeStyle = P.ink
    x.globalAlpha = focus >= 0 ? 0.04 : E.length > 6000 ? 0.05 : 0.12
    x.beginPath()
    for (let e = 0; e < E.length; e += 2) { x.moveTo(sx(E[e]), sy(E[e])); x.lineTo(sx(E[e + 1]), sy(E[e + 1])) }
    x.stroke()
    if (focus >= 0) {
      x.globalAlpha = 0.6; x.lineWidth = 1.4
      x.beginPath()
      const shown = new Set(V)
      for (const j of adj[focus]) if (shown.has(j)) { x.moveTo(sx(focus), sy(focus)); x.lineTo(sx(j), sy(j)) }
      x.stroke()
    }

    for (const i of V) {
      const cx = sx(i), cy = sy(i)
      if (cx < -30 || cy < -30 || cx > L.width + 30 || cy > L.height + 30) continue
      const r = Math.max(2.5, nodeRadius(adj[i].length) * k * 0.9)
      const dim = (focus >= 0 && !near.has(i)) || F.has(i)
      x.globalAlpha = dim ? 0.16 : 1
      x.setLineDash([])
      if (nodeKind(data.paths[i]) === 'resource') {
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
        if (T.has(i)) {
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
      : L.hubs
    const boxes: [number, number, number, number][] = []
    let drawn = 0
    for (const i of wanted) {
      if (drawn >= (focus >= 0 ? 16 : 8)) break
      const lead = i === focus || i === sel
      const r = Math.max(2.5, nodeRadius(adj[i].length) * k * 0.9)
      const text = nodeName(data.paths[i])
      const cx = sx(i), ly = sy(i) + r + 16
      if (cx < 0 || ly < 0 || cx > L.width || ly > L.height) continue
      x.font = `${lead ? 700 : 500} ${lead ? 13 : 12}px Inter, system-ui, sans-serif`
      const w = x.measureText(text).width / 2 + 6
      // Kept whole inside the pane's edges.
      const lx = Math.min(Math.max(cx, w), Math.max(w, L.width - w))
      const box: [number, number, number, number] = [lx - w, ly - 14, lx + w, ly + 6]
      if (!lead && boxes.some(o => box[0] < o[2] && box[2] > o[0] && box[1] < o[3] && box[3] > o[1])) continue
      boxes.push(box)
      drawn++
      x.globalAlpha = lead || focus < 0 ? 1 : 0.85
      x.lineWidth = 5; x.strokeStyle = P.ground; x.strokeText(text, lx, ly)
      x.fillStyle = P.ink; x.fillText(text, lx, ly)
    }
    x.globalAlpha = 1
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
        const r = Math.max(10, nodeRadius(adj[i].length) * k)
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
  }, [adj])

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
