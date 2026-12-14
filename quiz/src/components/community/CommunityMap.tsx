// The Community map (docs/community.md, "The map"). With no city chosen, a
// globe turning slowly, the catalogue's cities marked and the busiest named;
// a city on it can be tapped to choose it, and the globe dragged round. With
// a city, the globe turns to face it and zooms in until the reach fits: the
// reach as a dashed circle, the city, and the cities in reach with groups or
// events (whichever tab is open). The view's maths is lib/community/map.ts;
// the coastlines and lakes are Natural Earth's (src/data/communityMap.json,
// written by scripts/community-map.mjs), fetched with this component.
//
// Drawn on a canvas in the two colours of the page (read off the element, so
// the theme is followed), and still under reduced motion: the globe holds and
// a move between views is a cut.

import { useEffect, useMemo, useRef, useState } from 'react'
import { geoCircle, geoDistance, geoGraticule10, geoOrthographic, geoPath, type GeoPermissibleObjects } from 'd3-geo'
import type { Home } from '@/lib/community/places'
import {
  cityView,
  globeView,
  GLOBE_SPEED,
  hitTest,
  mapLabel,
  reachDegrees,
  ringsToGeometry,
  viewBetween,
  viewScale,
  type MapCity,
  type MapMark,
  type MapView,
} from '@/lib/community/map'
import { smearAt } from '@/lib/motion'
import { cn } from '@/lib/utils'

interface Geometry {
  land: GeoPermissibleObjects
  lakes: GeoPermissibleObjects
}

let geometry: Promise<Geometry> | null = null
function loadGeometry(): Promise<Geometry> {
  geometry ??= import('@/data/communityMap.json').then(m => ({
    land: ringsToGeometry(m.default.land),
    lakes: ringsToGeometry(m.default.lakes),
  }))
  return geometry
}

/** How many of the busiest cities the globe names. */
const NAMED_CITIES = 6
const MOVE_MS = 1100
const PAD = 14

export interface CommunityMapProps {
  cities: readonly MapCity[]
  home: Home | null
  radiusKm: number | null
  /** The cities in reach with what the open tab lists. */
  marks: readonly MapMark[]
  what: 'events' | 'groups'
  onPickCity: (home: Home) => void
  className?: string
}

export function CommunityMap({ cities, home, radiusKm, marks, what, onPickCity, className }: CommunityMapProps) {
  const boxRef = useRef<HTMLDivElement>(null)
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const [geo, setGeo] = useState<Geometry | null>(null)
  const graticule = useMemo(() => geoGraticule10(), [])

  // Everything the frame loop reads, kept in a ref so the loop is started once.
  const live = useRef({
    view: home ? cityView(home, radiusKm) : globeView(-40),
    from: null as MapView | null,
    to: null as MapView | null,
    moveStart: 0,
    spinLng: home ? home.lng : -40,
    drag: null as { x: number; y: number; lng: number; lat: number; moved: boolean } | null,
    dragLat: null as number | null,
    pausedUntil: 0,
    visible: true,
    hits: [] as ({ x: number; y: number } | null)[],
    still: false,
    props: { cities, home, radiusKm, marks, onPickCity, geo, graticule },
    dirty: true,
  })
  live.current.props = { cities, home, radiusKm, marks, onPickCity, geo, graticule }
  live.current.dirty = true

  useEffect(() => {
    let alive = true
    loadGeometry().then(g => alive && setGeo(g), () => undefined)
    return () => {
      alive = false
    }
  }, [])

  // A new city or reach starts a move to its view; clearing the city flies back out to the globe.
  const homeKey = home ? `${home.lat},${home.lng}` : ''
  const first = useRef(true)
  useEffect(() => {
    const s = live.current
    const target = home ? cityView(home, radiusKm) : globeView(s.view.lng)
    if (first.current) {
      first.current = false
      s.view = target
      return
    }
    if (!home) s.spinLng = s.view.lng
    s.from = s.view
    s.to = target
    s.moveStart = performance.now()
    s.dirty = true
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [homeKey, radiusKm])

  useEffect(() => {
    const box = boxRef.current
    const canvas = canvasRef.current
    if (!box || !canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return
    const still = typeof window.matchMedia === 'function' && window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const s = live.current
    s.still = still
    let raf = 0
    let last = performance.now()
    let width = 0
    let height = 0

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      width = box.clientWidth
      height = box.clientHeight
      canvas.width = Math.round(width * dpr)
      canvas.height = Math.round(height * dpr)
      canvas.style.width = `${width}px`
      canvas.style.height = `${height}px`
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      s.dirty = true
    }
    resize()
    const ro = typeof ResizeObserver === 'function' ? new ResizeObserver(resize) : null
    ro?.observe(box)
    const io = typeof IntersectionObserver === 'function'
      ? new IntersectionObserver(([entry]) => {
          s.visible = entry.isIntersecting
        })
      : null
    io?.observe(box)

    const frame = (now: number) => {
      raf = requestAnimationFrame(frame)
      const dt = Math.min(0.1, (now - last) / 1000)
      last = now
      if (!s.visible || document.hidden) return
      const { home: h } = s.props

      // The view: a move in progress, else the spinning globe, else still.
      if (s.from && s.to) {
        const t = still ? 1 : (now - s.moveStart) / MOVE_MS
        s.view = viewBetween(s.from, s.to, smearAt(Math.min(1, t)))
        if (t >= 1) {
          s.view = s.to
          s.from = s.to = null
          s.spinLng = s.view.lng
        }
        s.dirty = true
      } else if (!h && !s.drag) {
        if (!still && now > s.pausedUntil) {
          s.spinLng += GLOBE_SPEED * dt
          const lat = s.dragLat ?? s.view.lat
          s.view = { ...globeView(s.spinLng), lat }
          s.dirty = true
        }
      }
      if (!s.dirty) return
      s.dirty = false
      draw(ctx, width, height, s)
    }
    raf = requestAnimationFrame(frame)
    return () => {
      cancelAnimationFrame(raf)
      ro?.disconnect()
      io?.disconnect()
    }
  }, [])

  // Drag the globe round; a tap on a city chooses it.
  const onPointerDown = (e: React.PointerEvent) => {
    const s = live.current
    if (s.props.home || s.from) return
    s.drag = { x: e.clientX, y: e.clientY, lng: s.view.lng, lat: s.view.lat, moved: false }
    ;(e.target as Element).setPointerCapture?.(e.pointerId)
  }
  const onPointerMove = (e: React.PointerEvent) => {
    const s = live.current
    if (!s.drag) return
    const dx = e.clientX - s.drag.x
    const dy = e.clientY - s.drag.y
    if (Math.hypot(dx, dy) > 4) s.drag.moved = true
    if (!s.drag.moved) return
    const per = 180 / Math.max(120, boxRef.current?.clientWidth ?? 300)
    const lng = s.drag.lng - dx * per
    const lat = Math.max(-60, Math.min(70, s.drag.lat + dy * per))
    s.view = { lng, lat, span: 90 }
    s.spinLng = lng
    s.dragLat = lat
    s.dirty = true
  }
  const onPointerUp = (e: React.PointerEvent) => {
    const s = live.current
    const drag = s.drag
    s.drag = null
    s.pausedUntil = performance.now() + 1500
    if (s.props.home) return
    if (drag && drag.moved) return
    const rect = canvasRef.current?.getBoundingClientRect()
    if (!rect) return
    const i = hitTest(s.hits, e.clientX - rect.left, e.clientY - rect.top, 22)
    if (i >= 0) s.props.onPickCity(s.props.cities[i].home)
  }

  return (
    <div
      ref={boxRef}
      data-testid="community-map"
      data-view={home ? 'city' : 'globe'}
      data-no-swipe
      className={cn('relative h-[240px] w-full overflow-hidden rounded-[22px] border border-border bg-ground text-foreground sm:h-[280px]', !home && 'cursor-grab active:cursor-grabbing', className)}
    >
      <canvas
        ref={canvasRef}
        role="img"
        aria-label={mapLabel(home, marks.length, what, radiusKm, cities.length)}
        className="block touch-pan-y"
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerUp}
        onPointerCancel={() => {
          live.current.drag = null
        }}
      />
      {!geo && <span className="sr-only">Loading the map</span>}
    </div>
  )
}

type Live = {
  view: MapView
  dirty: boolean
  still: boolean
  hits: ({ x: number; y: number } | null)[]
  props: {
    cities: readonly MapCity[]
    home: Home | null
    radiusKm: number | null
    marks: readonly MapMark[]
    geo: Geometry | null
    graticule: GeoPermissibleObjects
  }
}

function draw(ctx: CanvasRenderingContext2D, width: number, height: number, s: Live) {
  const { cities, home, radiusKm, marks, geo, graticule } = s.props
  const canvas = ctx.canvas
  const style = getComputedStyle(canvas.parentElement ?? canvas)
  const ink = style.color
  const ground = style.backgroundColor
  const font = style.fontFamily

  const radius = Math.min(width, height) / 2 - PAD
  const view = s.view
  const projection = geoOrthographic()
    .rotate([-view.lng, -view.lat])
    .scale(viewScale(view, radius))
    .translate([width / 2, height / 2])
    .clipAngle(90)
  const path = geoPath(projection, ctx)
  const centre: [number, number] = [view.lng, view.lat]
  const facing = (lng: number, lat: number) => geoDistance([lng, lat], centre) < Math.PI / 2 - 0.02

  ctx.clearRect(0, 0, width, height)
  ctx.lineJoin = 'round'
  ctx.lineCap = 'round'

  // The sphere, then its grid.
  ctx.beginPath()
  path({ type: 'Sphere' })
  ctx.globalAlpha = 0.04
  ctx.fillStyle = ink
  ctx.fill()
  ctx.globalAlpha = 0.5
  ctx.strokeStyle = ink
  ctx.lineWidth = 1
  ctx.stroke()

  // The grid on the globe only: zoomed in, one meridian across a region reads as a border.
  if (view.span > 30) {
    ctx.beginPath()
    path(graticule)
    ctx.globalAlpha = 0.08 * Math.min(1, (view.span - 30) / 30)
    ctx.lineWidth = 0.75
    ctx.stroke()
  }

  if (geo) {
    ctx.beginPath()
    path(geo.land)
    ctx.globalAlpha = 0.2
    ctx.fillStyle = ink
    ctx.fill()
    ctx.globalAlpha = 0.6
    ctx.lineWidth = 0.75
    ctx.stroke()

    ctx.beginPath()
    path(geo.lakes)
    ctx.globalAlpha = 1
    ctx.fillStyle = ground
    ctx.fill()
    ctx.globalAlpha = 0.04
    ctx.fillStyle = ink
    ctx.fill()
    ctx.globalAlpha = 0.6
    ctx.stroke()
  }
  ctx.globalAlpha = 1

  const label = (text: string, x: number, y: number, weight: number, size: number, align: CanvasTextAlign = 'left') => {
    ctx.font = `${weight} ${size}px ${font}`
    ctx.textAlign = align
    ctx.textBaseline = 'middle'
    ctx.lineWidth = 4
    ctx.strokeStyle = ground
    ctx.strokeText(text, x, y)
    ctx.fillStyle = ink
    ctx.fillText(text, x, y)
  }
  // A label beside its dot, to the right or else the left, never over another or off the frame.
  const taken: { x0: number; x1: number; y0: number; y1: number }[] = []
  const free = (b: { x0: number; x1: number; y0: number; y1: number }) =>
    b.x0 >= 2 && b.x1 <= width - 2 && b.y0 >= 2 && b.y1 <= height - 2 &&
    !taken.some(t => b.x0 < t.x1 && b.x1 > t.x0 && b.y0 < t.y1 && b.y1 > t.y0)
  const place = (text: string, x: number, y: number, gap: number, weight: number, size: number): boolean => {
    ctx.font = `${weight} ${size}px ${font}`
    const w = ctx.measureText(text).width
    const half = size * 0.65
    const right = { x0: x + gap, x1: x + gap + w, y0: y - half, y1: y + half }
    const left = { x0: x - gap - w, x1: x - gap, y0: y - half, y1: y + half }
    const box = free(right) ? right : free(left) ? left : null
    if (!box) return false
    taken.push(box)
    label(text, box.x0, y, weight, size)
    return true
  }
  const dot = (x: number, y: number, r: number, filled = true) => {
    ctx.beginPath()
    ctx.arc(x, y, r, 0, Math.PI * 2)
    ctx.fillStyle = filled ? ink : ground
    ctx.fill()
    ctx.lineWidth = 2
    ctx.strokeStyle = filled ? ground : ink
    ctx.stroke()
  }

  if (!home) {
    // The globe: every city a dot, the busiest named, a ring round each that pulses.
    const pulse = s.still ? 0 : (performance.now() % 2400) / 2400
    s.hits = cities.map(c => {
      if (!facing(c.home.lng, c.home.lat)) return null
      const p = projection([c.home.lng, c.home.lat])
      return p ? { x: p[0], y: p[1] } : null
    })
    s.hits.forEach((p, i) => {
      if (!p) return
      const busy = i < NAMED_CITIES
      if (busy) {
        ctx.beginPath()
        ctx.arc(p.x, p.y, 4 + pulse * 10, 0, Math.PI * 2)
        ctx.globalAlpha = 0.5 * (1 - pulse)
        ctx.strokeStyle = ink
        ctx.lineWidth = 1.5
        ctx.stroke()
        ctx.globalAlpha = 1
      }
      dot(p.x, p.y, busy ? 3.5 : 2.5)
    })
    // The busiest cities' dots are taken first, so no name covers one; then they are named, as many as fit.
    s.hits.forEach((p, i) => p && i < NAMED_CITIES && taken.push({ x0: p.x - 4, x1: p.x + 4, y0: p.y - 4, y1: p.y + 4 }))
    let named = 0
    s.hits.forEach((p, i) => {
      if (!p || named >= NAMED_CITIES) return
      if (place(cities[i].home.label.split(',')[0], p.x, p.y, 8, 600, 12)) named++
    })
    // Keep the pulse going while the globe is held (by a drag, or a pause after one).
    if (!s.still) s.dirty = true
    return
  }

  s.hits = []
  // The reach, as a dashed circle round the city.
  const reach = reachDegrees(radiusKm)
  if (reach !== null) {
    ctx.beginPath()
    path(geoCircle().center([home.lng, home.lat]).radius(reach)())
    ctx.globalAlpha = 0.05
    ctx.fillStyle = ink
    ctx.fill()
    ctx.globalAlpha = 0.9
    ctx.setLineDash([5, 5])
    ctx.lineWidth = 1.5
    ctx.strokeStyle = ink
    ctx.stroke()
    ctx.setLineDash([])
    ctx.globalAlpha = 1
  }

  // The cities in reach, the city itself named first and every other name where it fits.
  const homePt = projection([home.lng, home.lat])
  const homeCity = home.label.split(',')[0]
  const shown: { m: MapMark; x: number; y: number }[] = []
  for (const m of marks) {
    if (!facing(m.lng, m.lat)) continue
    const p = projection([m.lng, m.lat])
    if (!p) continue
    if (homePt && Math.hypot(p[0] - homePt[0], p[1] - homePt[1]) < 6) continue
    shown.push({ m, x: p[0], y: p[1] })
    taken.push({ x0: p[0] - 5, x1: p[0] + 5, y0: p[1] - 5, y1: p[1] + 5 })
  }
  if (homePt) {
    taken.push({ x0: homePt[0] - 10, x1: homePt[0] + 10, y0: homePt[1] - 10, y1: homePt[1] + 10 })
    place(homeCity, homePt[0], homePt[1], 14, 700, 14)
  }
  for (const { m, x, y } of shown) {
    dot(x, y, 4)
    place(m.label, x, y, 8, 600, 12)
  }

  if (homePt) {
    ctx.beginPath()
    ctx.arc(homePt[0], homePt[1], 9, 0, Math.PI * 2)
    ctx.strokeStyle = ink
    ctx.lineWidth = 2
    ctx.stroke()
    dot(homePt[0], homePt[1], 5)
  }
}
