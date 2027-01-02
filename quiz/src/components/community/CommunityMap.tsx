// The Community map (docs/community.md, "The map"). With no city chosen, a
// globe turning slowly, the catalogue's cities marked and the busiest named;
// a city on it can be tapped to choose it, and the globe dragged round. With
// a city, the globe turns to face it and zooms in until the reach fits: the
// reach as a dashed circle, the city, and the cities in reach with groups or
// events (whichever tab is open). The view's maths is lib/community/map.ts;
// the geography is Natural Earth's, written by scripts/community-map.mjs: the
// coastlines, lakes and country borders (src/data/communityMap.json), fetched
// with this component, and the states and provinces, rivers and towns
// (src/data/communityMapDetail.json), fetched once a city is chosen and faded
// in as the map zooms.
//
// In every view the reader can zoom (the buttons, a double click, Ctrl or ⌘
// with the wheel, a pinch) and drag the map; once they have moved off its own
// view a button returns to it. Pointing at a city names it and says what it
// holds.
//
// A popup's **View in map** hands the map one place (`focus`): it flies there,
// pins it with its name, and a button in its corner goes back to the city or
// the globe.
//
// Once a city is chosen the lists are the point of the screen, so the map is
// drawn `mini`: a small tile in the corner of the list, the city and what is in
// reach as dots with no names and no controls, which the page grows in place
// (and `onCollapse` shrinks again).
//
// Job postings are counted on the map itself (`what="jobs"`): a city is a badge
// holding its number of jobs, tapped to narrow the list to it. Where two would
// overlap the busier keeps its badge and the other is a dot until the map is closer.
//
// A place shown can carry a card (`card`): Jobs stands the city's photo over its
// badge, and the map moves down to make room and carries it along as it moves.
//
// Drawn on a canvas in the two colours of the page (read off the element, so
// the theme is followed), and still under reduced motion: the globe holds and
// a move between views is a cut.

import { useEffect, useMemo, useRef, useState, type MutableRefObject, type ReactNode } from 'react'
import { ArrowLeft, LocateFixed, Maximize, Minimize, Minimize2, Minus, Plus } from 'lucide-react'
import { geoCircle, geoDistance, geoGraticule10, geoInterpolate, geoOrthographic, geoPath, type GeoPermissibleObjects } from 'd3-geo'
import type { Home } from '@/lib/community/places'
import {
  badgeWidth,
  cardFit,
  cardSpot,
  cityView,
  countBadges,
  countLine,
  crowdLine,
  globeView,
  GLOBE_SPEED,
  hitTest,
  mapLabel,
  whatWords,
  type MapWhat,
  MIN_SPAN,
  panView,
  placeView,
  reachDegrees,
  ringsToGeometry,
  sameView,
  viewBetween,
  flightBetween,
  flightMs,
  isLongFlight,
  viewScale,
  wrapLng,
  zoomAt,
  linesToGeometry,
  townsInView,
  type MapCity,
  type MapMark,
  type MapView,
  type StoredTown,
} from '@/lib/community/map'
import type { GeoPoint } from '@/lib/community/places'
import { cn } from '@/lib/utils'
import { buildLayer, seenOf, type MapFrame, type MapLayer } from '@/lib/community/mapDetail'
import type { SheetFoot } from '@/hooks/useStopSheet'
import { releaseVelocity } from '@/lib/sheetDrag'
import { playSound } from '@/lib/soundEngine'
import { zoomCue } from '@/lib/soundInteractions'

interface Geometry {
  land: MapLayer
  lakes: MapLayer
  borders: MapLayer
}

interface Detail {
  regions: MapLayer
  rivers: MapLayer
  towns: readonly StoredTown[]
}

let geometry: Promise<Geometry> | null = null
function loadGeometry(): Promise<Geometry> {
  geometry ??= import('@/data/communityMap.json').then(m => ({
    land: buildLayer(ringsToGeometry(m.default.land)),
    lakes: buildLayer(ringsToGeometry(m.default.lakes)),
    borders: buildLayer(linesToGeometry(m.default.borders)),
  }))
  return geometry
}

let detailGeometry: Promise<Detail> | null = null
function loadDetail(): Promise<Detail> {
  detailGeometry ??= import('@/data/communityMapDetail.json').then(m => ({
    regions: buildLayer(linesToGeometry(m.default.regions)),
    rivers: buildLayer(linesToGeometry(m.default.rivers)),
    towns: m.default.towns as unknown as StoredTown[],
  }))
  return detailGeometry
}

/** The detail fades in from this span (degrees) and is whole by DETAIL_FULL. */
const DETAIL_FROM = 40
const DETAIL_FULL = 15
/** The second layer's places are named from this span (degrees) in. */
const SITE_NAMES_FROM = 40
/** How many towns round a city are named, at most. */
const NAMED_TOWNS = 10

/** How many of the busiest cities the globe names. */
const NAMED_CITIES = 6
const MOVE_MS = 1100
const NO_MARKS: readonly MapMark[] = []
const NOWHERE: GeoPoint = { lat: Infinity, lng: Infinity }
const NO_SITES: readonly MapSite[] = []
const PAD = 14

export interface CommunityMapProps {
  cities: readonly MapCity[]
  home: Home | null
  radiusKm: number | null
  /** The cities in reach with what the open tab lists. */
  marks: readonly MapMark[]
  what: MapWhat
  onPickCity: (home: Home) => void
  /** Readers counted on the reader's exam and sitting, by city (presence blue, each with its count). */
  crowd?: readonly MapMark[]
  /** The mark the list is narrowed to, ringed (on the globe too, by a city's label). */
  selected?: string | null
  /**
   * The cities (labels, as `cities` and `marks` give them) drawn as a filled
   * dot; every other one is drawn hollow. Left out, every dot is filled.
   * Jobs fills the cities with a posting the reader has every exam for.
   */
  strong?: ReadonlySet<string> | null
  /** A mark tapped: the list narrows to that city. */
  onPickMark?: (label: string) => void
  /**
   * A second layer the page switches on: places drawn as a diamond beside the
   * city's dot, named once the map is close. Jobs draws employers' head offices.
   */
  sites?: readonly MapSite[]
  /** A site tapped. */
  onPickSite?: (id: string) => void
  /** Classes for the zoom controls' corner, to lift them clear of a sheet laid over the map's foot. */
  controlsClassName?: string
  /** Classes for the Back button's place, out of full screen. */
  backClassName?: string
  /** The map stands for a place's cover (Jobs): its own buttons are a cover's glass, and a shade lies under whatever title the page lays over its top. */
  glass?: boolean
  /**
   * A sheet lying over the map's foot (hooks/useStopSheet.ts): the map is drawn
   * centred in what the sheet leaves, followed frame by frame as it is pulled,
   * and rests while the sheet covers it. The canvas itself never changes size.
   */
  foot?: MutableRefObject<SheetFoot>
  /** One place to show, from a popup's View in map; the map flies there and pins it. */
  focus?: MapFocus | null
  /**
   * A card standing over the focused place, following it as the map moves. It
   * fills the box it is given; only what it marks `pointer-events-auto` takes a touch.
   */
  card?: MapCard | null
  /** Back from the place to the city or the globe. */
  onClearFocus?: () => void
  /** Shrink the map back to its tile (a button in its top right corner). */
  onCollapse?: () => void
  /** A small tile: no names, no controls, nothing to point at; the page wraps it in a button. */
  mini?: boolean
  className?: string
}

/** A place of the second layer. */
export interface MapSite extends GeoPoint {
  id: string
  /** Named beside its diamond where it fits, and when pointed at. */
  title: string
  /** Under the title when pointed at. */
  sub: string
}

/** What stands over the focused place (`cardFit` in lib/community/map.ts sizes it). */
export interface MapCard {
  content: ReactNode
  /** The height (px) at the map's top that the page's own buttons take. */
  top: number
  maxWidth: number
}

/** A place a popup asks the map to show. */
export interface MapFocus extends GeoPoint {
  /** What the pin is labelled: the venue's city. */
  label: string
}

/** Something on the map that names itself when pointed at or tapped. */
interface Tip {
  x: number
  y: number
  title: string
  sub: string
  /** Where it is, for the focused place: with a card over it, it needs no name. */
  at?: GeoPoint
  /** A city on the globe: tapping it chooses it. */
  pick?: Home
  /** A mark of the list: tapping it narrows the list to its city. */
  mark?: string
  /** A site of the second layer: tapping it opens it. */
  site?: string
}

/** A zoom the reader asks for by button or key: twice as close, or twice as far. */
const ZOOM_STEP = 2
const ZOOM_MS = 380
/** How far (px) an arrow key moves the map. */
const KEY_PAN = 48
/** A map let go moving faster than this (px/ms) glides on, slowing by half every GLIDE_HALF_MS. */
const GLIDE_FROM = 0.12
const GLIDE_HALF_MS = 160

export function CommunityMap({ cities, home, radiusKm, marks, what, onPickCity, crowd = NO_MARKS, selected = null, strong = null, onPickMark, sites = NO_SITES, onPickSite, focus = null, card = null, onClearFocus, onCollapse, mini = false, className, controlsClassName, backClassName, glass = false, foot }: CommunityMapProps) {
  const surface = glass ? GLASS : CARD
  const MAP_BUTTON = cn(MAP_BUTTON_SHAPE, surface, !glass && 'hover:bg-foreground/5')
  const boxRef = useRef<HTMLDivElement>(null)
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const cardRef = useRef<HTMLDivElement>(null)
  const controlsRef = useRef<HTMLDivElement>(null)
  const [geo, setGeo] = useState<Geometry | null>(null)
  const [detail, setDetail] = useState<Detail | null>(null)
  const [zoomedIn, setZoomedIn] = useState(false)
  const [tip, setTip] = useState<Tip | null>(null)
  const [hint, setHint] = useState(false)
  // Full screen: the same map over the whole screen, Esc or its button puts it back.
  const [full, setFull] = useState(false)
  useEffect(() => {
    if (!full) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.stopPropagation()
        setFull(false)
      }
    }
    const overflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', onKey, true)
    return () => {
      document.body.style.overflow = overflow
      window.removeEventListener('keydown', onKey, true)
    }
  }, [full])
  // What the controls show: whether the reader has moved off the map's own view, and how far it can still zoom.
  const [ui, setUi] = useState({ moved: false, atMin: false, atMax: !home && !focus })
  const graticule = useMemo(() => geoGraticule10(), [])

  // Everything the frame loop and the gestures read, kept in a ref so the loop is started once.
  const live = useRef({
    view: home ? cityView(home, radiusKm) : globeView(-40),
    target: home ? cityView(home, radiusKm) : globeView(-40),
    from: null as MapView | null,
    to: null as MapView | null,
    moveStart: 0,
    moveMs: MOVE_MS,
    zoomOut: true,
    /** A trip between two places far apart: its trail drawn along the great circle, then a ripple where it lands. */
    trail: null as Trail | null,
    pointers: new Map<number, { x: number; y: number }>(),
    drag: null as { x: number; y: number; lastX: number; lastY: number; moved: boolean } | null,
    pinch: null as { dist: number; mx: number; my: number } | null,
    pausedUntil: 0,
    /** The last tap of a finger, for a double tap (the browser's dblclick doesn't come once touches are the map's). */
    lastTap: null as { x: number; y: number; at: number } | null,
    pointerType: 'mouse',
    visible: true,
    tips: [] as Tip[],
    tipShown: false,
    width: 0,
    height: 0,
    /** How much of the canvas's foot a sheet covers, and whether it covers the map whole. */
    inset: 0,
    covered: false,
    /** How far the card has come up (0 to 1), and how far down the map has moved to make room for it. */
    cardUp: 0,
    drop: 0,
    carded: false,
    /** The finger's last places, and the glide it leaves the map in. */
    trace: [] as { t: number; x: number; y: number }[],
    glide: null as { vx: number; vy: number } | null,
    still: false,
    props: { cities, home, radiusKm, marks, what, onPickCity, crowd, selected, strong, onPickMark, sites, onPickSite, focus, card: focus ? card : null, full, geo, detail, graticule, mini, foot: full ? undefined : foot },
    dirty: true,
  })
  live.current.props = { cities, home, radiusKm, marks, what, onPickCity, crowd, selected, strong, onPickMark, sites, onPickSite, focus, card: focus ? card : null, full, geo, detail, graticule, mini, foot: full ? undefined : foot }
  live.current.dirty = true
  live.current.tipShown = tip !== null

  useEffect(() => {
    let alive = true
    loadGeometry().then(g => alive && setGeo(g), () => undefined)
    return () => {
      alive = false
    }
  }, [])

  // What only a close view needs, the first time a city is chosen or the reader zooms in.
  const wantsDetail = !mini && (home !== null || focus !== null || zoomedIn)
  useEffect(() => {
    if (!wantsDetail) return
    let alive = true
    loadDetail().then(d => alive && setDetail(d), () => undefined)
    return () => {
      alive = false
    }
  }, [wantsDetail])

  /** The controls' state, read off the view; set only when it changes. */
  const syncUi = () => {
    const s = live.current
    const onGlobe = !s.props.home && !s.props.focus
    const v = s.to ?? s.view
    const next = {
      moved: onGlobe ? v.span < 89.9 : !sameView(v, s.target),
      atMin: v.span <= MIN_SPAN * 1.001,
      atMax: v.span >= 89.9,
    }
    if (v.span < 40) setZoomedIn(true)
    setUi(u => (u.moved === next.moved && u.atMin === next.atMin && u.atMax === next.atMax ? u : next))
  }
  const syncRef = useRef(syncUi)
  syncRef.current = syncUi

  // A new city or reach starts a move to its view; clearing the city flies back out to the globe.
  const homeKey = home ? `${home.lat},${home.lng}` : ''
  const focusKey = focus ? `${focus.lat},${focus.lng}` : ''
  const first = useRef(true)
  useEffect(() => {
    const s = live.current
    const target = focus ? placeView(focus) : home ? cityView(home, radiusKm) : globeView(s.view.lng)
    s.target = target
    s.glide = null
    setTip(null)
    if (first.current) {
      first.current = false
      s.view = target
      syncRef.current()
      return
    }
    s.from = s.view
    s.to = target
    s.moveStart = performance.now()
    s.moveMs = flightMs(s.view, target)
    s.zoomOut = true
    const long = isLongFlight(s.view, target)
    s.trail = !s.still && long
      ? { from: { lng: s.view.lng, lat: s.view.lat }, to: { lng: target.lng, lat: target.lat }, start: s.moveStart, ms: s.moveMs }
      : null
    // A trip across the globe is the desk globe spun to the place; a step nearby is the press alone.
    if (long && !mini) playSound('globeSpin')
    s.dirty = true
    syncRef.current()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [homeKey, radiusKm, focusKey])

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

    const fitOf = () => (s.props.card
      ? cardFit(s.width, s.height - s.inset, s.props.full ? 56 : s.props.card.top, s.props.card.maxWidth)
      : null)
    /** The map down by what the card needs, as far as the card has come up. */
    const makeRoom = () => {
      const fit = fitOf()
      // Going, the card's room closes from where it was.
      s.carded = fit !== null
      s.drop = fit ? fit.drop * easeOut(s.cardUp) : s.props.card ? 0 : s.drop * s.cardUp
    }
    /** The card on its place, once the map has landed there; the zoom buttons step aside while it lies over them. */
    const moveCard = () => {
      const el = cardRef.current
      const controls = controlsRef.current
      const at = s.props.focus
      const fit = el && at ? fitOf() : null
      const p = fit && at ? projectionFor(s.view, s.width, s.height, s.inset, PAD, s.drop)([at.lng, at.lat]) : null
      const seen = !!p && !s.covered && !(s.from && s.zoomOut)
        && geoDistance([at!.lng, at!.lat], [s.view.lng, s.view.lat]) < Math.PI / 2
        && p[0] > 0 && p[0] < s.width && p[1] > 0 && p[1] < s.height - s.inset
      let over = false
      if (el && fit && p) {
        const spot = cardSpot(fit, p[0], p[1], s.width)
        el.style.width = `${fit.width}px`
        el.style.height = `${fit.height}px`
        el.style.transform = `translate(${spot.left}px, ${spot.top}px)`
        el.style.setProperty('--card-tail', `${spot.tail}px`)
        const top = s.height - s.inset - 14 - (controls?.offsetHeight ?? 0)
        over = seen && spot.left + fit.width > s.width - 52 && spot.top + fit.height > top && spot.top < s.height - s.inset
      }
      if (el) {
        el.style.visibility = seen ? 'visible' : 'hidden'
        el.style.opacity = seen ? '1' : '0'
      }
      if (controls) controls.style.visibility = over ? 'hidden' : ''
    }

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      s.width = box.clientWidth
      s.height = box.clientHeight
      canvas.width = Math.round(s.width * dpr)
      canvas.height = Math.round(s.height * dpr)
      canvas.style.width = `${s.width}px`
      canvas.style.height = `${s.height}px`
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      // Sizing a canvas wipes it: drawn again now, or the map blinks for a frame.
      makeRoom()
      draw(ctx, s.width, s.height, s)
      moveCard()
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
      const { home: h, focus: f, foot: sheet } = s.props
      const inset = sheet?.current.px ?? 0
      const covered = sheet?.current.covered ?? false
      if (inset !== s.inset || covered !== s.covered) {
        s.inset = inset
        s.covered = covered
        s.dirty = true
      }

      // The view: a move in progress, else the spinning globe, else still.
      if (s.from && s.to) {
        const t = still ? 1 : (now - s.moveStart) / s.moveMs
        s.view = s.zoomOut ? flightBetween(s.from, s.to, Math.min(1, t)) : viewBetween(s.from, s.to, easeOut(Math.min(1, t)), false)
        if (t >= 1) {
          s.view = s.to
          s.from = s.to = null
          syncRef.current()
        }
        s.dirty = true
      } else if (s.glide) {
        const { vx, vy } = s.glide
        const ms = dt * 1000
        s.view = panView(s.view, vx * ms, vy * ms, radiusPx())
        const slow = Math.pow(0.5, ms / GLIDE_HALF_MS)
        s.glide = Math.hypot(vx, vy) * slow < 0.02 ? null : { vx: vx * slow, vy: vy * slow }
        s.pausedUntil = now + 1500
        s.dirty = true
        if (!s.glide) syncRef.current()
      } else if (!covered && !h && !f && !s.drag && !s.pinch && !s.tipShown && s.view.span >= 89.9) {
        if (!still && now > s.pausedUntil) {
          s.view = { ...s.view, lng: wrapLng(s.view.lng + GLOBE_SPEED * dt) }
          s.dirty = true
        }
      }
      const up = s.props.card ? 1 : 0
      if (s.cardUp !== up) {
        s.cardUp = still ? up : up ? Math.min(1, s.cardUp + dt / 0.35) : Math.max(0, s.cardUp - dt / 0.25)
        s.dirty = true
      }
      if (!s.dirty) return
      s.dirty = false
      makeRoom()
      draw(ctx, s.width, s.height, s)
      moveCard()
    }
    raf = requestAnimationFrame(frame)

    // Ctrl (or ⌘) and the wheel zoom, as does a trackpad's pinch; the wheel alone scrolls the page and says how.
    let hintTimer = 0
    const onWheel = (e: WheelEvent) => {
      if (s.props.mini) return
      if (!e.ctrlKey && !e.metaKey) {
        setHint(true)
        window.clearTimeout(hintTimer)
        hintTimer = window.setTimeout(() => setHint(false), 1400)
        return
      }
      e.preventDefault()
      setHint(false)
      const rect = canvas.getBoundingClientRect()
      const delta = Math.max(-60, Math.min(60, e.deltaMode === 1 ? e.deltaY * 20 : e.deltaY))
      zoomBy(Math.exp(delta * 0.004), e.clientX - rect.left, e.clientY - rect.top, false)
    }
    // Every touch on the map is the map's (touch-action: none, and this for
    // browsers that start a scroll anyway): sharing a one-finger drag with the
    // page's scroll cancelled the drag halfway. The page scrolls from outside it.
    const onTouch = (e: TouchEvent) => {
      if (e.cancelable) e.preventDefault()
    }
    box.addEventListener('wheel', onWheel, { passive: false })
    canvas.addEventListener('touchstart', onTouch, { passive: false })
    canvas.addEventListener('touchmove', onTouch, { passive: false })
    return () => {
      cancelAnimationFrame(raf)
      window.clearTimeout(hintTimer)
      ro?.disconnect()
      io?.disconnect()
      box.removeEventListener('wheel', onWheel)
      canvas.removeEventListener('touchstart', onTouch)
      canvas.removeEventListener('touchmove', onTouch)
    }
    // zoomBy reads only the ref.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  const radiusPx = () => Math.min(live.current.width, live.current.height - live.current.inset) / 2 - PAD
  /** The place under a point of the canvas, or null off the globe. */
  const pointAt = (x: number, y: number): GeoPoint | null => {
    const s = live.current
    const p = projectionFor(s.view, s.width, s.height, s.inset, PAD, s.drop).invert?.([x, y])
    if (!p || !Number.isFinite(p[0]) || !Number.isFinite(p[1])) return null
    if (geoDistance(p, [s.view.lng, s.view.lat]) > Math.PI / 2) return null
    return { lng: p[0], lat: p[1] }
  }
  /** The reader took the map: any move to the map's own view stops where it is. */
  const takeOver = () => {
    const s = live.current
    s.from = s.to = null
    s.glide = null
    s.dirty = true
    setTip(null)
  }
  /** Zoom by `factor` round a point of the canvas (the centre when none), animated or at once. */
  /** A zoom is the loupe moving: heard as it crosses a step (`zoomCue`), so a pinch or a wheel is a ratchet. */
  function heardZoom(from: MapView, to: MapView) {
    const cue = zoomCue(90 / from.span, 90 / to.span)
    if (cue) playSound(cue)
  }
  function zoomBy(factor: number, x?: number, y?: number, animate = true) {
    const s = live.current
    const base = s.to ?? s.view
    const anchor = x === undefined || y === undefined ? null : pointAt(x, y)
    const next = zoomAt(base, factor, anchor)
    heardZoom(base, next)
    takeOver()
    if (animate && !s.still) {
      s.from = s.view
      s.to = next
      s.moveStart = performance.now()
      s.moveMs = ZOOM_MS
      s.zoomOut = false
    } else {
      s.view = next
    }
    s.pausedUntil = performance.now() + 1500
    syncRef.current()
  }
  const panBy = (dx: number, dy: number) => {
    const s = live.current
    takeOver()
    s.view = panView(s.view, dx, dy, radiusPx())
    s.pausedUntil = performance.now() + 1500
    syncRef.current()
  }
  /** Back to the map's own view: the city and its reach, the place, or the whole globe. */
  const recentre = () => {
    const s = live.current
    const target = s.props.focus || s.props.home ? s.target : globeView(s.view.lng)
    takeOver()
    s.from = s.view
    s.to = target
    s.moveStart = performance.now()
    s.moveMs = flightMs(s.view, target)
    s.zoomOut = true
    syncRef.current()
  }

  const local = (e: React.PointerEvent) => {
    const rect = canvasRef.current?.getBoundingClientRect()
    return { x: e.clientX - (rect?.left ?? 0), y: e.clientY - (rect?.top ?? 0) }
  }
  const pinchOf = (s: typeof live.current) => {
    const [a, b] = [...s.pointers.values()]
    return { dist: Math.max(1, Math.hypot(a.x - b.x, a.y - b.y)), mx: (a.x + b.x) / 2, my: (a.y + b.y) / 2 }
  }

  // One finger or the mouse drags the map; two fingers pinch it; a tap names a city, or on the globe chooses it.
  const onPointerDown = (e: React.PointerEvent) => {
    const s = live.current
    const p = local(e)
    s.pointerType = e.pointerType
    // A finger down catches a gliding map.
    s.glide = null
    s.trace = [{ t: e.timeStamp, ...p }]
    s.pointers.set(e.pointerId, p)
    ;(e.target as Element).setPointerCapture?.(e.pointerId)
    if (s.pointers.size >= 2) {
      s.drag = null
      s.pinch = pinchOf(s)
      takeOver()
      return
    }
    s.drag = { x: p.x, y: p.y, lastX: p.x, lastY: p.y, moved: false }
  }
  const onPointerMove = (e: React.PointerEvent) => {
    const s = live.current
    const p = local(e)
    if (s.pointers.has(e.pointerId)) s.pointers.set(e.pointerId, p)
    if (s.pinch && s.pointers.size >= 2) {
      const now = pinchOf(s)
      const anchor = pointAt(now.mx, now.my)
      const zoomed = zoomAt(s.view, s.pinch.dist / now.dist, anchor)
      heardZoom(s.view, zoomed)
      s.view = zoomed
      s.view = panView(s.view, now.mx - s.pinch.mx, now.my - s.pinch.my, radiusPx())
      s.pinch = now
      s.dirty = true
      syncRef.current()
      return
    }
    if (s.drag) {
      if (!s.drag.moved && Math.hypot(p.x - s.drag.x, p.y - s.drag.y) > 4) {
        s.drag.moved = true
        takeOver()
      }
      if (!s.drag.moved) return
      s.view = panView(s.view, p.x - s.drag.lastX, p.y - s.drag.lastY, radiusPx())
      s.drag.lastX = p.x
      s.drag.lastY = p.y
      s.trace.push({ t: e.timeStamp, ...p })
      if (s.trace.length > 12) s.trace = s.trace.slice(-6)
      s.dirty = true
      syncRef.current()
      return
    }
    // A mouse over a city names it (and holds the globe while it does).
    if (e.pointerType === 'mouse') {
      const i = hitTest(s.tips, p.x, p.y, s.props.what === 'jobs' ? 18 : 14)
      const next = i >= 0 ? s.tips[i] : null
      setTip(t => (t?.title === next?.title && t?.x === next?.x ? t : next))
    }
  }
  const onPointerUp = (e: React.PointerEvent) => {
    const s = live.current
    s.pointers.delete(e.pointerId)
    s.pausedUntil = performance.now() + 1500
    if (s.pinch) {
      // One finger left after a pinch carries on as a drag, from where it is.
      s.pinch = null
      s.trace = []
      const rest = [...s.pointers.values()][0]
      s.drag = rest ? { x: rest.x, y: rest.y, lastX: rest.x, lastY: rest.y, moved: true } : null
      return
    }
    const drag = s.drag
    s.drag = null
    if (!drag || drag.moved) {
      if (drag && !s.still) {
        const vx = releaseVelocity(s.trace.map(q => ({ t: q.t, y: q.x })), e.timeStamp)
        const vy = releaseVelocity(s.trace, e.timeStamp)
        if (Math.hypot(vx, vy) > GLIDE_FROM) s.glide = { vx, vy }
      }
      s.lastTap = null
      return
    }
    const p = local(e)
    if (e.pointerType !== 'mouse') {
      const prev = s.lastTap
      const now = performance.now()
      if (prev && now - prev.at < 320 && Math.hypot(p.x - prev.x, p.y - prev.y) < 30) {
        s.lastTap = null
        zoomBy(1 / ZOOM_STEP, p.x, p.y)
        return
      }
      s.lastTap = { x: p.x, y: p.y, at: now }
    }
    const i = hitTest(s.tips, p.x, p.y, 22)
    if (i < 0) {
      setTip(null)
      return
    }
    const hit = s.tips[i]
    if (hit.site) {
      setTip(hit)
      s.props.onPickSite?.(hit.site)
    } else if (hit.pick && !s.props.home && !s.props.focus) s.props.onPickCity(hit.pick)
    else {
      setTip(hit)
      if (hit.mark) s.props.onPickMark?.(hit.mark)
    }
  }
  const onPointerCancel = (e: React.PointerEvent) => {
    const s = live.current
    s.pointers.delete(e.pointerId)
    s.drag = null
    s.pinch = null
  }
  const onKeyDown = (e: React.KeyboardEvent) => {
    if (e.target !== e.currentTarget) return
    const keys: Record<string, () => void> = {
      '+': () => zoomBy(1 / ZOOM_STEP),
      '=': () => zoomBy(1 / ZOOM_STEP),
      '-': () => zoomBy(ZOOM_STEP),
      _: () => zoomBy(ZOOM_STEP),
      '0': recentre,
      ArrowLeft: () => panBy(KEY_PAN, 0),
      ArrowRight: () => panBy(-KEY_PAN, 0),
      ArrowUp: () => panBy(0, KEY_PAN),
      ArrowDown: () => panBy(0, -KEY_PAN),
    }
    const act = keys[e.key]
    if (!act) return
    e.preventDefault()
    act()
  }

  const backTo = focus ? (home ? `Back to ${home.label.split(',')[0]}` : 'Back to the globe') : null
  const recentreLabel = focus ? `Back to ${focus.label}` : home ? `Back to ${home.label.split(',')[0]}` : 'Zoom out to the globe'
  const mac = typeof navigator !== 'undefined' && /Mac|iPhone|iPad/.test(navigator.platform || navigator.userAgent)

  if (mini) {
    return (
      <div
        ref={boxRef}
        data-testid="community-map-mini"
        data-view={focus ? 'place' : home ? 'city' : 'globe'}
        className={cn('pointer-events-none relative h-full w-full overflow-hidden bg-ground text-foreground', className)}
      >
        <canvas ref={canvasRef} aria-hidden className="block" />
      </div>
    )
  }

  return (
    <div
      ref={boxRef}
      data-testid="community-map"
      data-view={focus ? 'place' : home ? 'city' : 'globe'}
      data-full={full ? 'true' : undefined}
      data-no-swipe
      data-press="none"
      role="group"
      aria-label="Map. Plus and minus zoom, the arrows move it, 0 goes back."
      aria-keyshortcuts="+ - 0 ArrowUp ArrowDown ArrowLeft ArrowRight"
      tabIndex={0}
      onKeyDown={onKeyDown}
      className={cn(
        'relative h-[240px] w-full scroll-mt-24 overflow-hidden rounded-[22px] border border-border bg-ground text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring sm:h-[280px]',
        tip?.pick || tip?.site || (tip?.mark && onPickMark) ? 'cursor-pointer' : 'cursor-grab active:cursor-grabbing',
        className,
        full && 'fixed inset-0 z-[60] h-[100dvh] rounded-none border-0 sm:h-[100dvh]',
      )}
    >
      <canvas
        ref={canvasRef}
        role="img"
        aria-label={focus ? `Map of ${focus.label}` : mapLabel(home, marks.length, what, radiusKm, cities.length)}
        className="block touch-none"
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerUp}
        onPointerCancel={onPointerCancel}
        onPointerLeave={e => e.pointerType === 'mouse' && !live.current.drag && setTip(t => (t?.pick ? null : t))}
        onDoubleClick={e => {
          if (live.current.pointerType !== 'mouse') return
          const rect = canvasRef.current?.getBoundingClientRect()
          zoomBy(1 / ZOOM_STEP, e.clientX - (rect?.left ?? 0), e.clientY - (rect?.top ?? 0))
        }}
      />
      {/* Before the buttons, so that a map dragged up carries the card under them. */}
      {/* Standing for a place's cover (style guide §14.7): a shade in the ground's colour at the top, so a title laid over the map clears any label. */}
      {glass && !full && <div aria-hidden className="pointer-events-none absolute inset-x-0 top-0 h-36 bg-gradient-to-b from-ground via-ground/60 to-transparent" data-testid="community-map-shade" />}
      {card && focus && (
        <div
          ref={cardRef}
          data-testid="community-map-card"
          className="pointer-events-none absolute left-0 top-0 transition-opacity duration-200 motion-reduce:transition-none"
          style={{ visibility: 'hidden', opacity: 0 }}
        >
          {card.content}
        </div>
      )}
      {tip && !(card && focus && isAt(tip.at ?? NOWHERE, focus)) && (
        <div
          data-testid="community-map-tip"
          className="pointer-events-none absolute z-10 -translate-x-1/2 whitespace-nowrap rounded-xl border border-border bg-card shadow-[var(--shadow-card)] px-3 py-1.5 text-center leading-tight"
          style={{ left: Math.max(70, Math.min(live.current.width - 70, tip.x)), top: tip.y > 64 ? tip.y - 58 : tip.y + 14 }}
        >
          <div className="text-sm font-bold">{tip.title}</div>
          <div className="text-[13px] text-muted-foreground">{tip.sub}</div>
        </div>
      )}
      {backTo && onClearFocus && (
        <button
          type="button"
          onClick={onClearFocus}
          data-testid="community-map-back"
          style={full ? { top: 'max(10px, env(safe-area-inset-top))' } : undefined}
          className={cn('absolute left-2.5 top-2.5 inline-flex h-9 items-center gap-1.5 rounded-full pl-2.5 pr-3.5 text-sm font-bold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring', surface, !glass && 'hover:bg-foreground/5', !full && backClassName)}
        >
          <ArrowLeft className="h-4 w-4" strokeWidth={2.5} aria-hidden />
          {backTo}
        </button>
      )}
      <div className="absolute right-2.5 top-2.5 flex gap-2" style={full ? { top: 'max(10px, env(safe-area-inset-top))' } : undefined}>
        <button
          type="button"
          onClick={() => setFull(f => !f)}
          data-testid="community-map-full"
          aria-pressed={full}
          aria-label={full ? 'Exit full screen' : 'Full screen'}
          title={full ? 'Exit full screen' : 'Full screen'}
          className={MAP_BUTTON}
        >
          {full ? <Minimize className="h-[18px] w-[18px]" strokeWidth={2.25} aria-hidden /> : <Maximize className="h-[18px] w-[18px]" strokeWidth={2.25} aria-hidden />}
        </button>
        {onCollapse && !full && (
          <button
            type="button"
            onClick={onCollapse}
            data-testid="community-map-collapse"
            aria-label="Shrink the map"
            title="Shrink the map"
            className={MAP_BUTTON}
          >
            <Minimize2 className="h-[18px] w-[18px]" strokeWidth={2.25} aria-hidden />
          </button>
        )}
      </div>
      <div ref={controlsRef} className={cn("absolute bottom-2.5 right-2.5 flex flex-col items-end gap-2", !full && controlsClassName)} style={full ? { bottom: 'max(10px, env(safe-area-inset-bottom))' } : undefined}>
        {ui.moved && (
          <button
            type="button"
            onClick={recentre}
            data-testid="community-map-recentre"
            aria-label={recentreLabel}
            title={recentreLabel}
            className={MAP_BUTTON}
          >
            <LocateFixed className="h-[18px] w-[18px]" strokeWidth={2.25} aria-hidden />
          </button>
        )}
        <div className={cn('flex flex-col overflow-hidden rounded-full', surface)}>
          <button
            type="button"
            onClick={() => zoomBy(1 / ZOOM_STEP)}
            disabled={ui.atMin}
            data-testid="community-map-zoom-in"
            data-sound="none"
            aria-label="Zoom in"
            title="Zoom in"
            className={ZOOM_BUTTON}
          >
            <Plus className="h-[18px] w-[18px]" strokeWidth={2.5} aria-hidden />
          </button>
          <span className="mx-2 h-px bg-border" aria-hidden />
          <button
            type="button"
            onClick={() => zoomBy(ZOOM_STEP)}
            disabled={ui.atMax}
            data-testid="community-map-zoom-out"
            data-sound="none"
            aria-label="Zoom out"
            title="Zoom out"
            className={ZOOM_BUTTON}
          >
            <Minus className="h-[18px] w-[18px]" strokeWidth={2.5} aria-hidden />
          </button>
        </div>
      </div>
      <div
        aria-hidden
        className={cn(
          'pointer-events-none absolute inset-0 flex items-center justify-center bg-background/60 text-[15px] font-bold transition-opacity duration-200',
          hint ? 'opacity-100' : 'opacity-0',
        )}
      >
        {mac ? 'Hold ⌘ and scroll to zoom' : 'Hold Ctrl and scroll to zoom'}
      </div>
      {!geo && <span className="sr-only">Loading the map</span>}
    </div>
  )
}

/** A button's surface over the map: a card's, or a cover's glass. */
const CARD = 'border border-border bg-card shadow-[var(--shadow-card)]'
const GLASS = 'cover-glass'
const MAP_BUTTON_SHAPE =
  'inline-flex h-9 w-9 items-center justify-center rounded-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring'
const ZOOM_BUTTON =
  'inline-flex h-9 w-9 items-center justify-center hover:bg-foreground/5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-30'

function easeOut(t: number): number {
  return 1 - Math.pow(1 - t, 3)
}

function scaleFor(view: MapView, width: number, height: number, inset: number, pad: number) {
  return viewScale(view, Math.min(width, height - inset) / 2 - pad)
}

/** How far from the view's middle (degrees) the canvas can show: the whole near side of a globe, a small cap of it up close. */
function clipFor(scale: number, width: number, height: number, inset: number, drop: number) {
  // What a sheet covers isn't drawn, but for a little behind its rounded corners.
  const corner = Math.hypot(width / 2, (height - inset) / 2 + drop) + 24
  return corner >= scale ? 90 : Math.min(90, (Math.asin(corner / scale) * 180) / Math.PI + 1)
}

/** The projection for a canvas whose foot is covered by `inset` px: centred in what is left, or `drop` px under that. */
function projectionFor(view: MapView, width: number, height: number, inset = 0, pad = PAD, drop = 0) {
  const scale = scaleFor(view, width, height, inset, pad)
  return geoOrthographic()
    .rotate([-view.lng, -view.lat])
    .scale(scale)
    .translate([width / 2, (height - inset) / 2 + drop])
    .clipAngle(clipFor(scale, width, height, inset, drop))
}

type Trail = { from: GeoPoint; to: GeoPoint; start: number; ms: number }

/** How long the trail lingers and the ripple spreads after a landing (ms). */
const LANDING_MS = 1100

type Live = {
  view: MapView
  trail: Trail | null
  dirty: boolean
  still: boolean
  tips: Tip[]
  inset: number
  covered: boolean
  drop: number
  /** The card has room and stands over the place, naming it. */
  carded: boolean
  props: {
    cities: readonly MapCity[]
    home: Home | null
    radiusKm: number | null
    marks: readonly MapMark[]
    what: MapWhat
    crowd: readonly MapMark[]
    selected: string | null
    strong: ReadonlySet<string> | null
    onPickMark?: (label: string) => void
    sites: readonly MapSite[]
    onPickSite?: (id: string) => void
    focus: MapFocus | null
    card: MapCard | null
    geo: Geometry | null
    detail: Detail | null
    graticule: GeoPermissibleObjects
    mini: boolean
  }
}

/** Whether a mark is the place itself (its centre may be written a little differently). */
function isAt(m: GeoPoint, p: GeoPoint): boolean {
  return Math.abs(m.lat - p.lat) < 0.05 && Math.abs(m.lng - p.lng) < 0.05
}

function draw(ctx: CanvasRenderingContext2D, width: number, height: number, s: Live) {
  const { cities, home, radiusKm, marks, what, crowd, selected, strong, sites, focus, geo, detail, graticule, mini } = s.props
  const filledFor = (label: string) => !strong || strong.has(label)
  const canvas = ctx.canvas
  const style = getComputedStyle(canvas.parentElement ?? canvas)
  const ink = style.color
  const ground = style.backgroundColor
  const font = style.fontFamily

  const view = s.view
  const projection = projectionFor(view, width, height, s.inset, mini ? 2 : PAD, s.drop)
  const path = geoPath(projection, ctx)
  const scale = projection.scale()
  const frame: MapFrame = { view, scale, clip: clipFor(scale, width, height, s.inset, s.drop), x: width / 2, y: (height - s.inset) / 2 + s.drop }
  /** A layer into the current path: only what the canvas can show. */
  const trace = (layer: MapLayer) => path(seenOf(layer, frame, ctx))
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
    trace(geo.land)
    ctx.globalAlpha = 0.2
    ctx.fillStyle = ink
    ctx.fill()
    ctx.globalAlpha = 0.6
    ctx.lineWidth = 0.75
    ctx.stroke()

    ctx.beginPath()
    trace(geo.lakes)
    ctx.globalAlpha = 1
    ctx.fillStyle = ground
    ctx.fill()
    ctx.globalAlpha = 0.04
    ctx.fillStyle = ink
    ctx.fill()
    ctx.globalAlpha = 0.6
    ctx.stroke()
  }

  // Zoomed in: rivers cut into the land like the lakes, then state and province lines, dashed.
  const near = detail ? Math.max(0, Math.min(1, (DETAIL_FROM - view.span) / (DETAIL_FROM - DETAIL_FULL))) : 0
  if (detail && near > 0) {
    ctx.beginPath()
    trace(detail.rivers)
    ctx.globalAlpha = near
    ctx.strokeStyle = ground
    ctx.lineWidth = 2
    ctx.stroke()
    ctx.globalAlpha = 0.25 * near
    ctx.strokeStyle = ink
    ctx.lineWidth = 0.75
    ctx.stroke()

    ctx.beginPath()
    trace(detail.regions)
    ctx.globalAlpha = 0.35 * near
    ctx.setLineDash([3, 3])
    ctx.lineWidth = 0.75
    ctx.stroke()
    ctx.setLineDash([])
  }

  // Country borders: faint on the globe, plain once zoomed in.
  if (geo) {
    ctx.beginPath()
    trace(geo.borders)
    ctx.globalAlpha = 0.3 + 0.3 * near
    ctx.strokeStyle = ink
    ctx.lineWidth = 0.75 + 0.5 * near
    ctx.stroke()
  }
  ctx.globalAlpha = 1
  if (s.trail) drawTrail(ctx, path, projection, s, ink)

  const label = (text: string, x: number, y: number, weight: number, size: number, alpha = 1) => {
    ctx.font = `${weight} ${size}px ${font}`
    ctx.textAlign = 'left'
    ctx.textBaseline = 'middle'
    ctx.lineWidth = 4
    ctx.strokeStyle = ground
    ctx.strokeText(text, x, y)
    ctx.globalAlpha = alpha
    ctx.fillStyle = ink
    ctx.fillText(text, x, y)
    ctx.globalAlpha = 1
  }
  // A label beside its dot, to the right or else the left, never over another or off the frame.
  const taken: { x0: number; x1: number; y0: number; y1: number }[] = []
  const free = (b: { x0: number; x1: number; y0: number; y1: number }) =>
    b.x0 >= 2 && b.x1 <= width - 2 && b.y0 >= 2 && b.y1 <= height - s.inset - 2 &&
    !taken.some(t => b.x0 < t.x1 && b.x1 > t.x0 && b.y0 < t.y1 && b.y1 > t.y0)
  const place = (text: string, x: number, y: number, gap: number, weight: number, size: number, alpha = 1): boolean => {
    // A tile is too small to name anything.
    if (mini) return false
    ctx.font = `${weight} ${size}px ${font}`
    const w = ctx.measureText(text).width
    const half = size * 0.65
    const right = { x0: x + gap, x1: x + gap + w, y0: y - half, y1: y + half }
    const left = { x0: x - gap - w, x1: x - gap, y0: y - half, y1: y + half }
    const box = free(right) ? right : free(left) ? left : null
    if (!box) return false
    taken.push(box)
    label(text, box.x0, y, weight, size, alpha)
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
  // Jobs: a city is its count in a badge, smaller on the whole globe, where they crowd.
  const counted = what === 'jobs' && !mini
  const badgeH = view.span >= 60 ? 18 : 22
  const badgeFont = view.span >= 60 ? 11 : 12.5
  const badge = (x: number, y: number, count: number, filled: boolean) => {
    const w = badgeWidth(count, badgeH)
    ctx.beginPath()
    ctx.roundRect(x - w / 2, y - badgeH / 2, w, badgeH, badgeH / 2)
    // An edge in the ground, so a badge stands off the land and off its neighbour.
    ctx.lineWidth = 4
    ctx.strokeStyle = ground
    ctx.stroke()
    ctx.fillStyle = filled ? ink : ground
    ctx.fill()
    ctx.lineWidth = 1.5
    ctx.strokeStyle = ink
    ctx.stroke()
    ctx.font = `700 ${badgeFont}px ${font}`
    ctx.textAlign = 'center'
    ctx.textBaseline = 'middle'
    ctx.fillStyle = filled ? ground : ink
    ctx.fillText(String(count), x, y + 0.5)
  }
  const badgeBox = (x: number, y: number, count: number) => {
    const w = badgeWidth(count, badgeH) / 2 + 2
    return { x0: x - w, x1: x + w, y0: y - badgeH / 2 - 2, y1: y + badgeH / 2 + 2 }
  }
  const covered = (x: number, y: number, r: number) => taken.some(b => x + r > b.x0 && x - r < b.x1 && y + r > b.y0 && y - r < b.y1)
  const ring = (x: number, y: number, count?: number) => {
    ctx.beginPath()
    if (count === undefined) ctx.arc(x, y, 9, 0, Math.PI * 2)
    else {
      const w = badgeWidth(count, badgeH) + 9
      ctx.roundRect(x - w / 2, y - badgeH / 2 - 4.5, w, badgeH + 9, badgeH / 2 + 4.5)
    }
    ctx.strokeStyle = ink
    ctx.lineWidth = 2.5
    ctx.stroke()
  }

  // The second layer, drawn after the cities: a diamond below and to the left of the city's
  // point (the crowd's badge is above and to the right), named once the map is close.
  const drawSites = () => {
    if (mini || sites.length === 0) return
    const r = 4.5
    const shown: { site: MapSite; x: number; y: number }[] = []
    for (const site of sites) {
      if (!facing(site.lng, site.lat)) continue
      const p = projection([site.lng, site.lat])
      if (!p) continue
      shown.push({ site, x: p[0] - (counted ? 13 : 7), y: p[1] + (counted ? 13 : 7) })
    }
    for (const { site, x, y } of shown) {
      ctx.beginPath()
      ctx.moveTo(x, y - r)
      ctx.lineTo(x + r, y)
      ctx.lineTo(x, y + r)
      ctx.lineTo(x - r, y)
      ctx.closePath()
      ctx.fillStyle = ink
      ctx.fill()
      ctx.lineWidth = 1.5
      ctx.strokeStyle = ground
      ctx.stroke()
      taken.push({ x0: x - r, x1: x + r, y0: y - r, y1: y + r })
      // Ahead of the cities' own tips, so a tap on the diamond is the site's.
      s.tips.unshift({ x, y, title: site.title, sub: site.sub, site: site.id })
    }
    if (view.span > SITE_NAMES_FROM) return
    for (const { site, x, y } of shown) place(site.title, x, y, 8, 500, 11, 0.85)
  }

  /** Cities as their counts: the busiest as badges, one that would overlap as a dot, one under a badge left out until the map is closer. */
  const drawCounts = (list: readonly MapMark[], toName = list.length, pick?: (m: MapMark) => Partial<Tip>) => {
    const at: { m: MapMark; x: number; y: number; count: number }[] = []
    for (const m of list) {
      if (!facing(m.lng, m.lat)) continue
      const p = projection([m.lng, m.lat])
      if (p) at.push({ m, x: p[0], y: p[1], count: m.count })
    }
    // The city ringed always has its badge.
    at.sort((a, b) => Number(b.m.label === selected) - Number(a.m.label === selected))
    const as = countBadges(at, badgeH, taken)
    at.forEach(({ m, x, y }, i) => {
      if (as[i] === 'hidden') return
      s.tips.push({ x, y, title: m.label, sub: countLine(m.count, what), ...(pick ? pick(m) : { mark: m.label }) })
      taken.push(as[i] === 'badge' ? badgeBox(x, y, m.count) : { x0: x - 5, x1: x + 5, y0: y - 5, y1: y + 5 })
    })
    let named = 0
    at.forEach(({ m, x, y }, i) => {
      if (as[i] === 'hidden') return
      if (as[i] === 'badge') {
        if (m.label === selected) ring(x, y, m.count)
        badge(x, y, m.count, filledFor(m.label))
      } else dot(x, y, 3.5, filledFor(m.label))
      if (named < toName && place(m.label.split(',')[0], x, y, as[i] === 'badge' ? badgeWidth(m.count, badgeH) / 2 + 5 : 8, 600, 12)) named++
    })
  }

  if (focus) {
    // One place: its pin and name first, then the towns round it for bearings.
    s.tips = []
    const p = projection([focus.lng, focus.lat])
    const here = counted ? marks.find(m => isAt(m, focus)) : undefined
    if (p) taken.push({ x0: p[0] - 12, x1: p[0] + 12, y0: p[1] - 12, y1: p[1] + 12 })
    if (p && counted) {
      // The place's own count first, then the other cities', each tapped to go to it.
      const others = marks.filter(m => m !== here)
      if (here) {
        taken.push(badgeBox(p[0], p[1], here.count))
        s.tips.push({ x: p[0], y: p[1], title: here.label, sub: countLine(here.count, what), mark: here.label, at: focus })
      }
      // A card over the place names it.
      if (!s.carded) place(focus.label, p[0], p[1], here ? badgeWidth(here.count, badgeH) / 2 + 10 : 16, 700, 15)
      drawCounts(others)
    } else if (p) {
      // The pinned city itself, where it is one of the marks: tapped, it brings its card back.
      const own = marks.find(m => isAt(m, focus))
      if (own) s.tips.push({ x: p[0], y: p[1], title: focus.label, sub: countLine(own.count, what), mark: own.label, at: focus })
      if (!s.carded) place(focus.label, p[0], p[1], 16, 700, 15)
    }
    // The rest of what is listed, as dots beside the pin, named where they fit.
    for (const m of counted ? NO_MARKS : marks) {
      if (isAt(m, focus)) continue
      if (!facing(m.lng, m.lat)) continue
      const q = projection([m.lng, m.lat])
      if (!q) continue
      s.tips.push({ x: q[0], y: q[1], title: m.label, sub: countLine(m.count, what), mark: m.label })
      taken.push({ x0: q[0] - 5, x1: q[0] + 5, y0: q[1] - 5, y1: q[1] + 5 })
      if (m.label === selected) ring(q[0], q[1])
      dot(q[0], q[1], mini ? 2.5 : 4, filledFor(m.label))
      place(m.label.split(',')[0], q[0], q[1], 8, 600, 12)
    }
    if (detail && near > 0) {
      let named = 0
      for (const t of townsInView(detail.towns, view, [focus])) {
        if (named >= NAMED_TOWNS) break
        if (!facing(t.lng, t.lat)) continue
        const q = projection([t.lng, t.lat])
        if (!q) continue
        const r = t.size === 0 ? 2.5 : 2
        if (counted && covered(q[0], q[1], r + 1)) continue
        if (!place(t.name, q[0], q[1], 6, t.size === 0 ? 500 : 400, t.size === 0 ? 12 : 11, 0.7 * near)) continue
        taken.push({ x0: q[0] - r - 1, x1: q[0] + r + 1, y0: q[1] - r - 1, y1: q[1] + r + 1 })
        ctx.globalAlpha = near
        dot(q[0], q[1], r, false)
        ctx.globalAlpha = 1
        named++
      }
    }
    if (p && here) {
      ring(p[0], p[1], here.count)
      badge(p[0], p[1], here.count, filledFor(here.label))
    } else if (p) {
      ctx.beginPath()
      ctx.arc(p[0], p[1], 11, 0, Math.PI * 2)
      ctx.strokeStyle = ink
      ctx.lineWidth = 2.5
      ctx.stroke()
      dot(p[0], p[1], 6)
    }
    drawSites()
    return
  }

  if (!home) {
    // The globe: every city a dot (or its count), the busiest named, a ring round each that pulses. Zoomed in, more are named.
    if (counted) {
      s.tips = []
      const homes = new Map(cities.map(c => [c.home.label, c.home]))
      drawCounts(
        cities.map(c => ({ label: c.home.label, lat: c.home.lat, lng: c.home.lng, count: c.count })),
        view.span >= 60 ? NAMED_CITIES : view.span >= 25 ? 16 : 40,
        m => ({ pick: homes.get(m.label) }),
      )
      drawSites()
      return
    }
    const pulse = s.still ? 0 : (performance.now() % 2400) / 2400
    const hits = cities.map(c => {
      if (!facing(c.home.lng, c.home.lat)) return null
      const p = projection([c.home.lng, c.home.lat])
      return p ? { x: p[0], y: p[1] } : null
    })
    s.tips = []
    hits.forEach((p, i) => {
      if (p) s.tips.push({ x: p.x, y: p.y, title: cities[i].home.label, sub: countLine(cities[i].count, 'both'), pick: cities[i].home })
    })
    const toName = view.span >= 60 ? NAMED_CITIES : view.span >= 25 ? 16 : 40
    hits.forEach((p, i) => {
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
      if (cities[i].home.label === selected) ring(p.x, p.y)
      dot(p.x, p.y, busy ? 3.5 : 2.5, filledFor(cities[i].home.label))
    })
    // The busiest cities' dots are taken first, so no name covers one; then they are named, as many as fit.
    hits.forEach((p, i) => p && i < toName && taken.push({ x0: p.x - 4, x1: p.x + 4, y0: p.y - 4, y1: p.y + 4 }))
    let named = 0
    hits.forEach((p, i) => {
      if (!p || named >= toName) return
      if (place(cities[i].home.label.split(',')[0], p.x, p.y, 8, 600, 12)) named++
    })
    drawSites()
    drawCrowd(ctx, projection, facing, crowd, s, ground, font, mini)
    // Keep the pulse going while the globe is held (by a drag, or a pause after one).
    if (!s.still && !s.covered) s.dirty = true
    return
  }

  s.tips = []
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
  for (const m of counted ? NO_MARKS : marks) {
    if (!facing(m.lng, m.lat)) continue
    const p = projection([m.lng, m.lat])
    if (!p) continue
    if (homePt && Math.hypot(p[0] - homePt[0], p[1] - homePt[1]) < 6) continue
    shown.push({ m, x: p[0], y: p[1] })
    taken.push({ x0: p[0] - 5, x1: p[0] + 5, y0: p[1] - 5, y1: p[1] + 5 })
  }
  for (const { m, x, y } of shown) s.tips.push({ x, y, title: m.label, sub: countLine(m.count, what), mark: m.label })
  const own = marks.find(m => isAt(m, home))
  const ownBadge = counted ? own : undefined
  if (homePt) {
    s.tips.push({ x: homePt[0], y: homePt[1], title: homeCity, sub: own ? countLine(own.count, what) : `No ${whatWords(what)} here`, mark: own?.label })
    taken.push({ x0: homePt[0] - 10, x1: homePt[0] + 10, y0: homePt[1] - 10, y1: homePt[1] + 10 })
    if (ownBadge) taken.push(badgeBox(homePt[0], homePt[1], ownBadge.count))
    place(homeCity, homePt[0], homePt[1], ownBadge ? badgeWidth(ownBadge.count, badgeH) / 2 + 10 : 14, 700, 14)
  }
  if (counted) drawCounts(marks.filter(m => m !== own))
  for (const { m, x, y } of shown) {
    if (m.label === selected) ring(x, y)
    dot(x, y, mini ? 2.5 : 4, filledFor(m.label))
    place(m.label.split(',')[0], x, y, 8, 600, 12)
  }

  // The towns round about, for bearings: a small ring and a lighter name, only where the name fits.
  if (detail && near > 0) {
    let named = 0
    for (const t of townsInView(detail.towns, view, [home, ...marks])) {
      if (named >= NAMED_TOWNS) break
      if (!facing(t.lng, t.lat)) continue
      const p = projection([t.lng, t.lat])
      if (!p) continue
      const r = t.size === 0 ? 2.5 : 2
      if (counted && covered(p[0], p[1], r + 1)) continue
      if (!place(t.name, p[0], p[1], 6, t.size === 0 ? 500 : 400, t.size === 0 ? 12 : 11, 0.7 * near)) continue
      taken.push({ x0: p[0] - r - 1, x1: p[0] + r + 1, y0: p[1] - r - 1, y1: p[1] + r + 1 })
      ctx.globalAlpha = near
      dot(p[0], p[1], r, false)
      ctx.globalAlpha = 1
      named++
    }
  }

  if (homePt && ownBadge) {
    ring(homePt[0], homePt[1], ownBadge.count)
    badge(homePt[0], homePt[1], ownBadge.count, filledFor(ownBadge.label))
  } else if (homePt) {
    ctx.beginPath()
    ctx.arc(homePt[0], homePt[1], mini ? 6 : 9, 0, Math.PI * 2)
    ctx.strokeStyle = ink
    ctx.lineWidth = 2
    ctx.stroke()
    dot(homePt[0], homePt[1], mini ? 3.5 : 5)
  }
  drawSites()
  drawCrowd(ctx, projection, facing, crowd, s, ground, font, mini)
}

/** Presence blue: the colour of other readers, never a verdict (docs/community-makeover.md §2). */
const PRESENCE = '#3b82f6'

/**
 * The readers counted on the reader's sitting: a blue dot beside each city,
 * its count in a badge above and to the right, drawn last so no name covers it.
 */
function drawCrowd(
  ctx: CanvasRenderingContext2D,
  projection: ReturnType<typeof projectionFor>,
  facing: (lng: number, lat: number) => boolean,
  crowd: readonly MapMark[],
  s: Live,
  ground: string,
  font: string,
  mini: boolean,
) {
  for (const m of crowd) {
    if (!facing(m.lng, m.lat)) continue
    const p = projection([m.lng, m.lat])
    if (!p) continue
    const x = p[0] + (mini ? 3 : 7)
    const y = p[1] - (mini ? 3 : 7)
    ctx.beginPath()
    ctx.arc(x, y, mini ? 3 : 6, 0, Math.PI * 2)
    ctx.fillStyle = PRESENCE
    ctx.fill()
    ctx.lineWidth = 2
    ctx.strokeStyle = ground
    ctx.stroke()
    if (mini) continue
    const text = String(m.count)
    ctx.font = `700 11px ${font}`
    const w = Math.max(18, ctx.measureText(text).width + 10)
    const bx = x + 4
    const by = y - 20
    ctx.beginPath()
    ctx.roundRect(bx, by, w, 16, 8)
    ctx.fillStyle = PRESENCE
    ctx.fill()
    ctx.fillStyle = '#ffffff'
    ctx.textAlign = 'center'
    ctx.textBaseline = 'middle'
    ctx.fillText(text, bx + w / 2, by + 8.5)
    s.tips.push({ x, y, title: m.label, sub: crowdLine(m.count) })
  }
}

/**
 * A long trip's trail: the great circle from where the map was to where it is
 * going, drawn as the map crosses it with a moving dash, then faded out while
 * two rings spread from the landing.
 */
function drawTrail(
  ctx: CanvasRenderingContext2D,
  path: ReturnType<typeof geoPath>,
  projection: ReturnType<typeof projectionFor>,
  s: Live,
  ink: string,
) {
  const trail = s.trail!
  const now = performance.now()
  const t = (now - trail.start) / trail.ms
  const after = (now - trail.start - trail.ms) / LANDING_MS
  if (after >= 1) {
    s.trail = null
    return
  }
  const from: [number, number] = [trail.from.lng, trail.from.lat]
  const to: [number, number] = [trail.to.lng, trail.to.lat]
  // The trail runs a little ahead of the map, so the reader sees where it is going.
  const reach = Math.min(1, Math.max(0, t) * 1.35)
  const head = geoInterpolate(from, to)(reach)
  const fade = after > 0 ? 1 - after : 1
  ctx.save()
  ctx.beginPath()
  path({ type: 'LineString', coordinates: [from, head] })
  ctx.strokeStyle = ink
  ctx.globalAlpha = 0.85 * fade
  ctx.lineWidth = 2
  ctx.setLineDash([6, 6])
  ctx.lineDashOffset = -now / 40
  ctx.stroke()
  ctx.setLineDash([])
  const start = projection(from)
  if (start) {
    ctx.beginPath()
    ctx.arc(start[0], start[1], 3, 0, Math.PI * 2)
    ctx.fillStyle = ink
    ctx.fill()
  }
  if (after > 0) {
    const p = projection(to)
    if (p) {
      for (const lag of [0, 0.25]) {
        const k = Math.max(0, (after - lag) / (1 - lag))
        if (k <= 0) continue
        ctx.beginPath()
        ctx.arc(p[0], p[1], 8 + 34 * (1 - Math.pow(1 - k, 3)), 0, Math.PI * 2)
        ctx.globalAlpha = 0.7 * (1 - k)
        ctx.lineWidth = 2
        ctx.stroke()
      }
    }
  }
  ctx.restore()
  s.dirty = true
}
