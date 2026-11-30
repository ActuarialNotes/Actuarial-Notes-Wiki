import { createElement } from 'react'
import type { AnimalType } from '@/lib/avatar'
import type { GlassesKey, HatKey, NecklaceKey, Worn } from '@/lib/accessories'
import { ACCESSORY_ANCHORS, type AccessoryAnchor } from '@/lib/accessoryAnchors'

// The Gem Shop's hats, glasses and necklaces, drawn in the characters' style
// (components/AnimalIcon.tsx): one dark outline round each piece, flat fills,
// few shapes. Each is placed on a character by its anchors: where its skull
// is, where its eyes are, where its chin ends.

const INK = '#1C1B1B'
const GOLD = '#E0A526'
const GOLD_DARK = '#B07C12'
const WHITE = '#FAFAF5'
const RED = '#D2464B'

type Shape = [tag: 'path' | 'circle' | 'ellipse' | 'polygon' | 'rect', attrs: Record<string, string | number>, fill: string]

// As AnimalIcon's: every shape stroked, then filled again on top.
function Outline({ shapes, w }: { shapes: Shape[]; w: number }) {
  return (
    <>
      {shapes.map(([tag, attrs], i) =>
        createElement(tag, { key: `s${i}`, ...attrs, fill: INK, stroke: INK, strokeWidth: w, strokeLinejoin: 'round' }))}
      {shapes.map(([tag, attrs, fill], i) => createElement(tag, { key: `f${i}`, ...attrs, fill }))}
    </>
  )
}

/** A wire: a dark line with a coloured one down its middle. */
function Wire({ d, w, colour, width }: { d: string; w: number; colour: string; width: number }) {
  return (
    <>
      <path d={d} fill="none" stroke={INK} strokeWidth={width + w * 0.5} strokeLinecap="round" strokeLinejoin="round" />
      <path d={d} fill="none" stroke={colour} strokeWidth={width} strokeLinecap="round" strokeLinejoin="round" />
    </>
  )
}

interface Piece {
  /** The outline's width, as the character's. */
  w: number
  detail: boolean
}

// ---- Hats: drawn round (0, 0), the middle of their base, rising to -21. ----

function Beanie({ w, detail }: Piece) {
  return (
    <>
      <Outline
        w={w}
        shapes={[
          ['circle', { cx: 0, cy: -16.5, r: 4 }, WHITE],
          ['path', { d: 'M-14.5 -2 Q-15 -16 0 -16 Q15 -16 14.5 -2 Z' }, '#3F7FC4'],
          ['rect', { x: -16.5, y: -5, width: 33, height: 7.5, rx: 3.5 }, '#2F5F99'],
        ]}
      />
      {detail && (
        <>
          <path d="M-8 -5 L-8 2.5 M-2.7 -5 L-2.7 2.5 M2.7 -5 L2.7 2.5 M8 -5 L8 2.5" stroke="#244C7C" strokeWidth={1.4} />
          <path d="M-11 -9.5 Q0 -12 11 -9.5" fill="none" stroke="#5B98D6" strokeWidth={1.6} strokeLinecap="round" />
        </>
      )}
    </>
  )
}

function PartyHat({ w, detail }: Piece) {
  return (
    <g transform="rotate(-10 0 0)">
      <Outline
        w={w}
        shapes={[
          ['path', { d: 'M-10.5 0 L0 -19 L10.5 0 Q0 3 -10.5 0 Z' }, '#E2609E'],
          ['circle', { cx: 0, cy: -19.5, r: 3.4 }, GOLD],
        ]}
      />
      <path d="M-5.6 -9 L5.6 -9 L7.8 -5 L-7.8 -5 Z" fill={GOLD} />
      {detail && (
        <>
          <circle cx="-4" cy="-1.5" r="1.3" fill={WHITE} />
          <circle cx="4" cy="-1.5" r="1.3" fill={WHITE} />
          <circle cx="0" cy="-13" r="1.2" fill={WHITE} />
        </>
      )}
    </g>
  )
}

// The accountant's green celluloid visor, front on: a band round the brow and
// the shade curving out over the eyes.
function Eyeshade({ w, detail }: Piece) {
  return (
    <>
      <Outline
        w={w}
        shapes={[
          ['path', { d: 'M-15 -2 Q0 -7 15 -2 L20.5 5.5 Q0 9 -20.5 5.5 Z' }, '#4FAE63'],
          ['path', { d: 'M-15.5 -5.5 Q0 -11 15.5 -5.5 L15 -1.5 Q0 -6.5 -15 -1.5 Z' }, '#2E7D4A'],
        ]}
      />
      <path d="M-19.9 4.5 Q0 7.9 19.9 4.5 L20.5 5.5 Q0 9 -20.5 5.5 Z" fill="#2E7D4A" />
      {detail && <path d="M-11 1.5 Q0 -1.5 11 1.5" fill="none" stroke="#93D69E" strokeWidth={1.4} strokeLinecap="round" />}
    </>
  )
}

function Mortarboard({ w, detail }: Piece) {
  return (
    <>
      <Outline
        w={w}
        shapes={[
          ['path', { d: 'M-12 1 L-12 -9 L12 -9 L12 1 Q0 -2.5 -12 1 Z' }, '#333B52'],
          ['polygon', { points: '-22,-11 0,-18 22,-11 0,-4' }, '#47516B'],
        ]}
      />
      <Wire d="M0 -11 L15 -9 L16 -1" w={w} colour={GOLD} width={1.4} />
      <Outline w={w * 0.5} shapes={[['path', { d: 'M14.2 -2 L17.8 -2 L18.6 4 L13.4 4 Z' }, GOLD]]} />
      <circle cx="0" cy="-11" r={detail ? 1.8 : 1.4} fill={GOLD} />
    </>
  )
}

function TopHat({ w, detail }: Piece) {
  return (
    <>
      <Outline
        w={w}
        shapes={[
          ['path', { d: 'M-11 -1 L-12 -21 Q0 -23 12 -21 L11 -1 Z' }, '#3B3C4A'],
          ['ellipse', { cx: 0, cy: -0.5, rx: 18, ry: 3.6 }, '#3B3C4A'],
        ]}
      />
      <path d="M-11.3 -7.5 Q0 -9 11.3 -7.5 L11.1 -3.2 Q0 -4.7 -11.1 -3.2 Z" fill={RED} />
      {detail && <path d="M-7.5 -19 L-7 -11" stroke="#5A5B6C" strokeWidth={1.8} strokeLinecap="round" />}
    </>
  )
}

function Crown({ w, detail }: Piece) {
  return (
    <>
      <Outline
        w={w}
        shapes={[
          ['circle', { cx: -14, cy: -16, r: 2.2 }, GOLD],
          ['circle', { cx: 0, cy: -19, r: 2.2 }, GOLD],
          ['circle', { cx: 14, cy: -16, r: 2.2 }, GOLD],
          ['path', { d: 'M-14 1 L-14.5 -15 L-7 -7 L0 -18 L7 -7 L14.5 -15 L14 1 Q0 -1.5 -14 1 Z' }, GOLD],
        ]}
      />
      <path d="M-14.1 -3 Q0 -5.5 14.1 -3 L14 1 Q0 -1.5 -14 1 Z" fill={GOLD_DARK} />
      <circle cx="0" cy="-8" r="2.4" fill={RED} />
      {detail && (
        <>
          <circle cx="-8" cy="-4.8" r="1.4" fill="#3F7FC4" />
          <circle cx="8" cy="-4.8" r="1.4" fill="#3F7FC4" />
        </>
      )}
    </>
  )
}

const HATS: Record<HatKey, (p: Piece) => JSX.Element> = {
  beanie: Beanie,
  party: PartyHat,
  eyeshade: Eyeshade,
  mortarboard: Mortarboard,
  tophat: TopHat,
  crown: Crown,
}

// ---- Glasses: on the eyes. ----

interface Face extends Piece {
  a: AccessoryAnchor
}

const LENS = 'rgba(255,255,255,0.28)'

function RoundGlasses({ a, w }: Face) {
  const r = a.lensR ?? 5
  const y = a.eyeY
  const l = 32 - a.eyeDX
  const rt = 32 + a.eyeDX
  const frame = w * 0.32
  return (
    <>
      <path d={`M${l - r} ${y - 0.5} L${l - r - 5} ${y - 2} M${rt + r} ${y - 0.5} L${rt + r + 5} ${y - 2}`} stroke={INK} strokeWidth={frame} strokeLinecap="round" />
      <path d={`M${l + r} ${y - 0.5} Q32 ${y - 3.5} ${rt - r} ${y - 0.5}`} fill="none" stroke={INK} strokeWidth={frame} strokeLinecap="round" />
      <circle cx={l} cy={y} r={r} fill={LENS} stroke={INK} strokeWidth={frame} />
      <circle cx={rt} cy={y} r={r} fill={LENS} stroke={INK} strokeWidth={frame} />
    </>
  )
}

// Half-moons, low on the face, the eyes peering over them.
function HalfMoons({ a, w }: Face) {
  const r = (a.lensR ?? 5) + 0.6
  const y = a.eyeY + 2.4
  const l = 32 - a.eyeDX
  const rt = 32 + a.eyeDX
  const frame = w * 0.3
  const half = (cx: number) => `M${cx - r} ${y} L${cx + r} ${y} Q${cx + r} ${y + r * 0.95} ${cx} ${y + r * 0.95} Q${cx - r} ${y + r * 0.95} ${cx - r} ${y} Z`
  return (
    <>
      <path d={`M${l - r} ${y} L${l - r - 5} ${y - 2.5} M${rt + r} ${y} L${rt + r + 5} ${y - 2.5}`} stroke={GOLD_DARK} strokeWidth={frame} strokeLinecap="round" />
      <path d={`M${l + r} ${y} Q32 ${y - 2.5} ${rt - r} ${y}`} fill="none" stroke={GOLD_DARK} strokeWidth={frame} strokeLinecap="round" />
      <path d={half(l)} fill={LENS} stroke={GOLD_DARK} strokeWidth={frame} strokeLinejoin="round" />
      <path d={half(rt)} fill={LENS} stroke={GOLD_DARK} strokeWidth={frame} strokeLinejoin="round" />
    </>
  )
}

function Sunglasses({ a, w, detail }: Face) {
  const r = (a.lensR ?? 5) + 0.8
  const y = a.eyeY
  const l = 32 - a.eyeDX
  const rt = 32 + a.eyeDX
  const lens = (cx: number) =>
    `M${cx - r} ${y - r * 0.6} L${cx + r} ${y - r * 0.6} Q${cx + r} ${y + r * 0.95} ${cx} ${y + r * 0.95} Q${cx - r} ${y + r * 0.95} ${cx - r} ${y - r * 0.6} Z`
  const line = w * 0.55
  return (
    <>
      <path d={`M${l - r} ${y - r * 0.5} L${l - r - 4} ${y - r * 0.8} M${rt + r} ${y - r * 0.5} L${rt + r + 4} ${y - r * 0.8}`} stroke={INK} strokeWidth={line} strokeLinecap="round" />
      <Outline
        w={line}
        shapes={[
          ['rect', { x: l, y: y - r * 0.6 - 0.6, width: rt - l, height: 1.8 }, '#2B2A33'],
          ['path', { d: lens(l) }, '#2B2A33'],
          ['path', { d: lens(rt) }, '#2B2A33'],
        ]}
      />
      {detail && (
        <>
          <path d={`M${l - r * 0.45} ${y - r * 0.15} L${l + r * 0.05} ${y - r * 0.15}`} stroke="#8D8B9C" strokeWidth={1.5} strokeLinecap="round" />
          <path d={`M${rt - r * 0.45} ${y - r * 0.15} L${rt + r * 0.05} ${y - r * 0.15}`} stroke="#8D8B9C" strokeWidth={1.5} strokeLinecap="round" />
        </>
      )}
    </>
  )
}

// One gold ring on the right eye, its chain falling away to the side.
function Monocle({ a, w, detail }: Face) {
  const r = (a.lensR ?? 5) + 0.4
  const cx = 32 + a.eyeDX
  const y = a.eyeY
  return (
    <>
      <path
        d={`M${cx + r * 0.7} ${y + r * 0.7} Q${cx + r + 1} ${y + r + 8} ${cx + r + 6} ${y + r + 7}`}
        fill="none"
        stroke={GOLD_DARK}
        strokeWidth={detail ? 1.3 : 1.4}
        strokeDasharray={detail ? '1.6 1.2' : undefined}
        strokeLinecap="round"
      />
      <circle cx={cx} cy={y} r={r} fill={LENS} />
      <circle cx={cx} cy={y} r={r} fill="none" stroke={INK} strokeWidth={w * 0.3 + 2} />
      <circle cx={cx} cy={y} r={r} fill="none" stroke={GOLD} strokeWidth={2} />
    </>
  )
}

const GLASSES: Record<GlassesKey, (f: Face) => JSX.Element> = {
  round: RoundGlasses,
  halfmoon: HalfMoons,
  sunglasses: Sunglasses,
  monocle: Monocle,
}

// ---- Necklaces: under the chin. ----

/** Points along the necklace's curve, from one side of the neck to the other. */
function along(a: AccessoryAnchor, n: number): [number, number][] {
  const dx = a.neckDX ?? 12
  const rise = a.neckRise ?? 6
  const y = a.neckY
  const pts: [number, number][] = []
  for (let i = 0; i < n; i++) {
    const t = i / (n - 1)
    // Quadratic from (32-dx, y-rise) to (32+dx, y-rise), its lowest point at (32, y).
    const x = (1 - t) * (1 - t) * (32 - dx) + 2 * (1 - t) * t * 32 + t * t * (32 + dx)
    const yy = (1 - t) * (1 - t) * (y - rise) + 2 * (1 - t) * t * (y + rise) + t * t * (y - rise)
    pts.push([x, yy])
  }
  return pts
}

function BowTie({ a, w, detail }: Face) {
  const y = a.neckY - 1.5
  return (
    <>
      <Outline
        w={w * 0.6}
        shapes={[
          ['path', { d: `M32 ${y} L22.5 ${y - 5} Q21 ${y} 22.5 ${y + 5} Z` }, RED],
          ['path', { d: `M32 ${y} L41.5 ${y - 5} Q43 ${y} 41.5 ${y + 5} Z` }, RED],
          ['rect', { x: 29.3, y: y - 3, width: 5.4, height: 6, rx: 1.6 }, '#A8323A'],
        ]}
      />
      {detail && <path d={`M25 ${y - 1.5} L28 ${y - 0.5} M25 ${y + 1.5} L28 ${y + 0.5} M39 ${y - 1.5} L36 ${y - 0.5} M39 ${y + 1.5} L36 ${y + 0.5}`} stroke="#A8323A" strokeWidth={1.1} strokeLinecap="round" />}
    </>
  )
}

function Lanyard({ a, w, detail }: Face) {
  const y = a.neckY
  const dx = a.neckDX ?? 12
  const top = y - (a.neckRise ?? 6) - 2
  return (
    <>
      <Wire d={`M${32 - dx} ${top} L30 ${y - 2} M${32 + dx} ${top} L34 ${y - 2}`} w={w * 0.6} colour="#3F7FC4" width={2.6} />
      <Outline
        w={w * 0.55}
        shapes={[['rect', { x: 28, y: y - 2.5, width: 8, height: 7, rx: 1.3 }, WHITE]]}
      />
      <rect x="28" y={y - 2.5} width="8" height="2.2" fill="#3F7FC4" />
      {detail && <path d={`M29.6 ${y + 1.5} L34.4 ${y + 1.5} M29.6 ${y + 3.1} L32.6 ${y + 3.1}`} stroke="#9A9AA3" strokeWidth={0.9} strokeLinecap="round" />}
    </>
  )
}

function Pearls({ a, w, detail }: Face) {
  const pts = along(a, detail ? 9 : 7)
  const r = detail ? 2 : 2.4
  return (
    <>
      {pts.map(([x, y], i) => <circle key={`s${i}`} cx={x} cy={y} r={r} fill={INK} stroke={INK} strokeWidth={w * 0.45} />)}
      {pts.map(([x, y], i) => <circle key={`f${i}`} cx={x} cy={y} r={r} fill={WHITE} />)}
      {detail && pts.map(([x, y], i) => <circle key={`h${i}`} cx={x - 0.6} cy={y - 0.6} r={0.6} fill="#FFFFFF" />)}
    </>
  )
}

function Chain({ a, w, detail }: Face) {
  const pts = along(a, detail ? 9 : 7)
  const rx = detail ? 2 : 2.4
  return (
    <>
      {pts.map(([x, y], i) => (
        <ellipse key={`s${i}`} cx={x} cy={y} rx={rx} ry={rx * 0.68} fill="none" stroke={INK} strokeWidth={1.6 + w * 0.3} />
      ))}
      {pts.map(([x, y], i) => (
        <ellipse key={`f${i}`} cx={x} cy={y} rx={rx} ry={rx * 0.68} fill="none" stroke={GOLD} strokeWidth={1.6} />
      ))}
    </>
  )
}

function Medal({ a, w, detail }: Face) {
  const y = a.neckY
  const dx = a.neckDX ?? 12
  const top = y - (a.neckRise ?? 6) - 2
  return (
    <>
      <Outline
        w={w * 0.55}
        shapes={[
          ['path', { d: `M${32 - dx} ${top} L${32 - dx + 4.5} ${top} L33.5 ${y - 1} L29.5 ${y - 1} Z` }, '#3F7FC4'],
          ['path', { d: `M${32 + dx} ${top} L${32 + dx - 4.5} ${top} L30.5 ${y - 1} L34.5 ${y - 1} Z` }, RED],
          ['circle', { cx: 32, cy: y + 0.5, r: 4.6 }, GOLD],
        ]}
      />
      <circle cx="32" cy={y + 0.5} r="2.6" fill="none" stroke={GOLD_DARK} strokeWidth={detail ? 1.1 : 1.4} />
    </>
  )
}

const NECKLACES: Record<NecklaceKey, (f: Face) => JSX.Element> = {
  bowtie: BowTie,
  lanyard: Lanyard,
  pearls: Pearls,
  chain: Chain,
  medal: Medal,
}

/** What a character wears, drawn over its head: the necklace, then glasses, then the hat. */
export function AccessoryLayer({ animal, worn, w, detail }: { animal: AnimalType; worn: Worn; w: number; detail: boolean }) {
  const a = ACCESSORY_ANCHORS[animal]
  const Necklace = worn.necklace ? NECKLACES[worn.necklace] : null
  const Glasses = worn.glasses ? GLASSES[worn.glasses] : null
  const Hat = worn.hat ? HATS[worn.hat] : null
  const hs = a.hatScale ?? 1
  return (
    <>
      {Necklace && <Necklace a={a} w={w} detail={detail} />}
      {Glasses && <Glasses a={a} w={w} detail={detail} />}
      {Hat && (
        <g transform={`translate(32 ${a.crownY}) scale(${hs})`}>
          <Hat w={w / hs} detail={detail} />
        </g>
      )}
    </>
  )
}
