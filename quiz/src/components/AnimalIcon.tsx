import { createElement, useId, type ReactNode } from 'react'
import type { AnimalPalette } from '@/lib/cosmetics'
import type { AnimalType } from '@/lib/avatar'
import type { Worn } from '@/lib/accessories'
import { AccessoryLayer } from '@/components/AccessoryArt'
import { hatRoom } from '@/lib/accessoryAnchors'

// The characters, drawn in one style: a whole head in a single dark outline,
// flat fills from the skin's three colours, on a tint of its lightest one. Every
// skin in the Gem Shop is these drawings with another palette.
//
// At 32 px and under a drawing drops its smallest details (ear inners, the
// octopus's spots) and the line gets heavier, so the outline holds.

const INK = '#1C1B1B'
const GOLD = '#E0A526'
const EYE_WHITE = '#FAFAF5'

/** The outline's width in the 64-unit drawing. Half of it shows: see `Outline`. */
const LINE = 7.4
const SMALL_SIZE = 32
const SMALL_LINE_SCALE = 1.3

/** `from` moved `t` of the way to `to`, both `#rrggbb`. */
function mixHex(from: string, to: string, t: number): string {
  const channels = (hex: string) => [1, 3, 5].map(i => parseInt(hex.slice(i, i + 2), 16))
  const a = channels(from)
  const b = channels(to)
  return `rgb(${a.map((v, i) => Math.round(v + (b[i] - v) * t)).join(',')})`
}

type Shape = [tag: 'path' | 'circle' | 'ellipse' | 'polygon' | 'rect', attrs: Record<string, string | number>, fill: string]

interface Art {
  p: AnimalPalette
  /** Outline width. */
  w: number
  /** Whether the smallest details are drawn. */
  detail: boolean
}

// A silhouette made of several shapes with one line around the lot: every shape
// is stroked, then every shape is filled again on top, which leaves only the
// outer half of each stroke showing.
function Outline({ shapes, w }: { shapes: Shape[]; w: number }) {
  return (
    <>
      {shapes.map(([tag, attrs], i) =>
        createElement(tag, { key: `s${i}`, ...attrs, fill: INK, stroke: INK, strokeWidth: w, strokeLinejoin: 'round' }))}
      {shapes.map(([tag, attrs, fill], i) => createElement(tag, { key: `f${i}`, ...attrs, fill }))}
    </>
  )
}

/** The drawing's left half, repeated on the right. */
function Both({ children }: { children: ReactNode }) {
  return (
    <>
      {children}
      <g transform="matrix(-1 0 0 1 64 0)">{children}</g>
    </>
  )
}

function Stroke({ d, width, w }: { d: string; width: number; w: number }) {
  return <path d={d} fill="none" stroke={INK} strokeWidth={width * (w / 5.5)} strokeLinecap="round" strokeLinejoin="round" />
}

/** The thin line round an inner shape (an eye's ring, a beak). */
const thin = (w: number) => ({ stroke: INK, strokeWidth: 1.6 * (w / 5.5), strokeLinejoin: 'round' as const })

function Fox({ p, w, detail }: Art) {
  return (
    <>
      <Outline w={w} shapes={[['path', { d: 'M12 13 L26 23 Q32 21 38 23 L52 13 L52 32 Q52 40 44 46 L32 54 L20 46 Q12 40 12 32 Z' }, p.primary]]} />
      <path d="M12.3 35 Q24 37 32 54 Q40 37 51.7 35 Q51 41 44 46 L32 54 L20 46 Q13 41 12.3 35Z" fill={p.belly} />
      <Both>
        {detail && <polygon points="16,20 23,25 16,29" fill={p.secondary} />}
        <circle cx="24" cy="33" r="2.7" fill={INK} />
      </Both>
      <circle cx="32" cy="52" r="3.3" fill={INK} />
    </>
  )
}

function Koala({ p, w, detail }: Art) {
  return (
    <>
      <Outline
        w={w}
        shapes={[
          ['circle', { cx: 13, cy: 23, r: 9.5 }, p.secondary],
          ['circle', { cx: 51, cy: 23, r: 9.5 }, p.secondary],
          ['ellipse', { cx: 32, cy: 37, rx: 19, ry: 16.5 }, p.primary],
        ]}
      />
      <Both>
        <circle cx="12.5" cy="22.5" r="4.6" fill={p.belly} />
        <circle cx="21.5" cy="34" r="2.6" fill={INK} />
      </Both>
      <ellipse cx="32" cy="39" rx="5" ry="7" fill={INK} />
      {detail && <Stroke d="M29 50 Q32 52 35 50" width={2} w={w} />}
    </>
  )
}

function Frog({ p, w, detail }: Art) {
  return (
    <>
      <Outline
        w={w}
        shapes={[
          ['circle', { cx: 20, cy: 22, r: 9 }, p.primary],
          ['circle', { cx: 44, cy: 22, r: 9 }, p.primary],
          ['ellipse', { cx: 32, cy: 39, rx: 22, ry: 14 }, p.primary],
        ]}
      />
      {detail && <ellipse cx="32" cy="48" rx="11" ry="4.5" fill={p.belly} />}
      <Both>
        <circle cx="20" cy="22" r="5.8" fill={EYE_WHITE} />
        <circle cx="20" cy="22.4" r="2.9" fill={INK} />
      </Both>
      <Stroke d="M21 39.5 Q32 46 43 39.5" width={2.4} w={w} />
    </>
  )
}

// A barn owl's heart-shaped face, no tufts.
function Owl({ p, w, detail }: Art) {
  return (
    <>
      <Outline w={w} shapes={[['circle', { cx: 32, cy: 34, r: 20 }, p.primary]]} />
      <Both>
        <circle cx="23.5" cy="32" r="10.5" fill={p.belly} />
      </Both>
      <polygon points="14.5,37 32,52 49.5,37" fill={p.belly} />
      <Both>
        <circle cx="23.5" cy="33.5" r="3.5" fill={INK} />
      </Both>
      <polygon points="29.3,37 34.7,37 32,43.5" fill={GOLD} {...thin(w)} />
      {detail && <Stroke d="M27 21.5 L32 25 L37 21.5" width={1.8} w={w} />}
    </>
  )
}

// A pale face under a dark peak, with split cheeks.
function Wolf({ p, w, detail }: Art) {
  return (
    <>
      <Outline
        w={w}
        shapes={[[
          'path',
          { d: 'M16 10 L26 20 Q32 18 38 20 L48 10 L51 27 L57 34 L51 37 L55 44 L46 45 L32 56 L18 45 L9 44 L13 37 L7 34 L13 27 Z' },
          p.primary,
        ]]}
      />
      <path d="M16 33 Q22 27 29 33 L32 38 L35 33 Q42 27 48 33 L46 44 L32 55 L18 44 Z" fill={p.belly} />
      <Both>
        {detail && <polygon points="18,15.5 24,22 17,25" fill={p.secondary} />}
        <circle cx="23.5" cy="35.5" r="2.7" fill={INK} />
      </Both>
      <circle cx="32" cy="50" r="3.3" fill={INK} />
    </>
  )
}

function Octopus({ p, w, detail }: Art) {
  return (
    <>
      <Outline
        w={w}
        shapes={[
          ['rect', { x: 12, y: 34, width: 8, height: 17, rx: 4 }, p.primary],
          ['rect', { x: 22.7, y: 34, width: 8, height: 21, rx: 4 }, p.primary],
          ['rect', { x: 33.3, y: 34, width: 8, height: 21, rx: 4 }, p.primary],
          ['rect', { x: 44, y: 34, width: 8, height: 17, rx: 4 }, p.primary],
          ['circle', { cx: 32, cy: 27, r: 17 }, p.primary],
        ]}
      />
      {detail && (
        <>
          <circle cx="24" cy="16" r="2" fill={p.secondary} />
          <circle cx="41" cy="18" r="1.5" fill={p.secondary} />
          <circle cx="33" cy="13" r="1.2" fill={p.secondary} />
        </>
      )}
      <Both>
        <circle cx="25" cy="29" r="5.2" fill="#F5F0FF" />
        <circle cx="25.3" cy="29.4" r="2.6" fill={INK} />
      </Both>
      <Stroke d="M29 37.5 Q32 40 35 37.5" width={2} w={w} />
    </>
  )
}

function Bear({ p, w, detail }: Art) {
  return (
    <>
      <Outline
        w={w}
        shapes={[
          ['circle', { cx: 15.5, cy: 19, r: 7.5 }, p.primary],
          ['circle', { cx: 48.5, cy: 19, r: 7.5 }, p.primary],
          ['ellipse', { cx: 32, cy: 36, rx: 21, ry: 19 }, p.primary],
        ]}
      />
      <Both>
        {detail && <circle cx="15.5" cy="19" r="3.6" fill={p.belly} />}
        <circle cx="23.5" cy="32.5" r="2.7" fill={INK} />
      </Both>
      <ellipse cx="32" cy="43.5" rx="9.5" ry="7.5" fill={p.belly} />
      <ellipse cx="32" cy="40" rx="4" ry="2.9" fill={INK} />
      {detail && <Stroke d="M32 42 L32 46 M28.5 47 Q32 49.5 35.5 47" width={1.8} w={w} />}
    </>
  )
}

// A bust: the head over the shoulders and flippers, the white face shaped like a heart.
function Penguin({ p, w, detail }: Art) {
  return (
    <>
      <Outline
        w={w}
        shapes={[
          ['ellipse', { cx: 11, cy: 50, rx: 3.8, ry: 9.5, transform: 'rotate(-55 11 50)' }, p.primary],
          ['ellipse', { cx: 53, cy: 50, rx: 3.8, ry: 9.5, transform: 'rotate(55 53 50)' }, p.primary],
          ['ellipse', { cx: 32, cy: 64, rx: 15, ry: 16 }, p.primary],
          ['circle', { cx: 32, cy: 31, r: 18 }, p.primary],
        ]}
      />
      <ellipse cx="32" cy="65" rx="10.5" ry="12" fill={p.belly} />
      <path d="M32 27 Q26 20 20.5 24 Q15 29 19 38 Q24 47 32 50 Q40 47 45 38 Q49 29 43.5 24 Q38 20 32 27 Z" fill={p.belly} />
      <Both>
        <circle cx="25" cy="32" r="2.7" fill={INK} />
        {detail && <ellipse cx="20" cy="40.5" rx="2.4" ry="1.5" fill={mixHex(p.secondary, '#ffffff', 0.45)} />}
      </Both>
      <path d="M28 36.5 L36 36.5 L32 43 Z" fill={p.secondary} {...thin(w)} />
    </>
  )
}

function Rabbit({ p, w, detail }: Art) {
  return (
    <>
      <Outline
        w={w}
        shapes={[
          ['ellipse', { cx: 23, cy: 18, rx: 5.8, ry: 14, transform: 'rotate(-10 23 18)' }, p.primary],
          ['ellipse', { cx: 41, cy: 18, rx: 5.8, ry: 14, transform: 'rotate(10 41 18)' }, p.primary],
          ['ellipse', { cx: 32, cy: 41, rx: 18.5, ry: 15.5 }, p.primary],
        ]}
      />
      <Both>
        <ellipse cx="23" cy="18.5" rx="2.6" ry="10" transform="rotate(-10 23 18.5)" fill={p.secondary} />
        <circle cx="24.5" cy="39" r="2.7" fill={INK} />
      </Both>
      <ellipse cx="32" cy="48" rx="7.5" ry="5.5" fill={p.belly} />
      <path d="M29.6 44 L34.4 44 L32 46.6 Z" fill={p.secondary} {...thin(w)} />
      {detail && <Stroke d="M32 46.6 L32 49 M29 50 Q30.5 51.2 32 49 Q33.5 51.2 35 50" width={1.5} w={w} />}
    </>
  )
}

function Cat({ p, w, detail }: Art) {
  return (
    <>
      <Outline w={w} shapes={[['path', { d: 'M12 33 L13 10 L27 20 Q32 19 37 20 L51 10 L52 33 Q52 52 32 53 Q12 52 12 33 Z' }, p.primary]]} />
      <Both>
        {detail && <polygon points="16.5,16.5 23.5,21.5 17,26" fill={p.secondary} />}
        <circle cx="24" cy="34" r="2.8" fill={INK} />
        {detail && <Stroke d="M21 43 L8 41 M21 46 L9 48" width={1.2} w={w} />}
      </Both>
      <ellipse cx="27.5" cy="44.5" rx="5" ry="4" fill={p.belly} />
      <ellipse cx="36.5" cy="44.5" rx="5" ry="4" fill={p.belly} />
      <path d="M29.8 40.5 L34.2 40.5 L32 43 Z" fill={p.secondary} {...thin(w)} />
      {detail && <Stroke d="M29 22.5 L29 26.5 M32 21.5 L32 26 M35 22.5 L35 26.5" width={1.6} w={w} />}
    </>
  )
}

function Raccoon({ p, w, detail }: Art) {
  return (
    <>
      <Outline
        w={w}
        shapes={[[
          'path',
          { d: 'M14 12 Q20 13 25 20 Q32 18 39 20 Q44 13 50 12 Q52 20 50 27 L56 37 L50 40 Q46 50 32 54 Q18 50 14 40 L8 37 L14 27 Q12 20 14 12 Z' },
          p.primary,
        ]]}
      />
      <Both>
        {detail && <path d="M16.5 16 Q20 17 22.5 21 L17 25 Q15.5 20 16.5 16 Z" fill={p.belly} />}
        <path d="M18 25 Q22 23.5 28 27.5 Q27 31 25 26 Z" fill={p.belly} />
      </Both>
      <path d="M11 37 Q14 30 22 30.5 Q28 31 32 34 Q36 31 42 30.5 Q50 30 53 37 Q49 41 43 41 Q37 41 32 39 Q27 41 21 41 Q15 41 11 37 Z" fill={p.secondary} />
      <path d="M24 42 Q28 40 32 40 Q36 40 40 42 Q40 50 32 53 Q24 50 24 42 Z" fill={p.belly} />
      <Both>
        <circle cx="23" cy="35.5" r="3.1" fill={EYE_WHITE} />
        <circle cx="23.3" cy="35.7" r="1.9" fill={INK} />
      </Both>
      <ellipse cx="32" cy="45" rx="3.3" ry="2.4" fill={INK} />
    </>
  )
}

function Panda({ p, w, detail }: Art) {
  return (
    <>
      <Outline
        w={w}
        shapes={[
          ['circle', { cx: 18, cy: 16, r: 7 }, p.secondary],
          ['circle', { cx: 46, cy: 16, r: 7 }, p.secondary],
          ['ellipse', { cx: 32, cy: 36, rx: 21, ry: 19 }, p.primary],
        ]}
      />
      <Both>
        <ellipse cx="23" cy="34" rx="5.6" ry="7.4" transform="rotate(32 23 34)" fill={p.secondary} />
        <circle cx="24" cy="33.5" r="2.7" fill={EYE_WHITE} />
        <circle cx="24.2" cy="33.8" r="1.6" fill={INK} />
      </Both>
      <ellipse cx="32" cy="42" rx="3.6" ry="2.6" fill={INK} />
      {detail && <Stroke d="M32 44 L32 46.5 M28.5 47.5 Q30.5 49 32 46.5 Q33.5 49 35.5 47.5" width={1.6} w={w} />}
    </>
  )
}

// Swept-back horns, finned cheeks, a ridge of spines and a broad snout.
function Dragon({ p, w, detail }: Art) {
  return (
    <>
      <Outline
        w={w}
        shapes={[
          ['path', { d: 'M22 20 Q13 14 13 3 Q19 10 28 16 Z' }, p.secondary],
          ['path', { d: 'M42 20 Q51 14 51 3 Q45 10 36 16 Z' }, p.secondary],
          ['path', { d: 'M16 28 L5 22 L10 31 L4 37 L16 38 Z' }, p.primary],
          ['path', { d: 'M48 28 L59 22 L54 31 L60 37 L48 38 Z' }, p.primary],
          ['path', { d: 'M27.5 17 L29.5 9.5 L32 15 L34.5 9.5 L36.5 17 Z' }, p.secondary],
          ['path', { d: 'M14 32 Q14 16 32 16 Q50 16 50 32 Q50 39 45.5 42.5 Q47 47 45.5 51 Q43 57 32 57 Q21 57 18.5 51 Q17 47 18.5 42.5 Q14 39 14 32 Z' }, p.primary],
        ]}
      />
      <path d="M19.5 46 Q32 41 44.5 46 Q45 55 32 56 Q19 55 19.5 46 Z" fill={p.belly} />
      <Both>
        {detail ? (
          <>
            <circle cx="24" cy="32" r="3.6" fill={GOLD} {...thin(w)} />
            <ellipse cx="24" cy="32" rx="1.1" ry="2.6" fill={INK} />
          </>
        ) : <circle cx="24" cy="32" r="2.8" fill={INK} />}
        <ellipse cx="28.5" cy="47.5" rx="1.3" ry="1.9" transform="rotate(-20 28.5 47.5)" fill={INK} />
      </Both>
      {detail && <Stroke d="M28 52 Q32 54 36 52" width={1.6} w={w} />}
    </>
  )
}

// A horse's face, front on, with a spiral horn and a forelock.
function Unicorn({ p, w, detail }: Art) {
  return (
    <>
      <Outline
        w={w}
        shapes={[
          ['path', { d: 'M25 17 Q12 18 9.5 32 Q8 45 14 55 Q15.5 47 19.5 43 Q16.5 34 21 26 Z' }, p.secondary],
          ['path', { d: 'M22.5 23 Q17 15 18.5 8 Q25 12 28 18 Z' }, p.primary],
          ['path', { d: 'M41.5 23 Q47 15 45.5 8 Q39 12 36 18 Z' }, p.primary],
          ['path', { d: 'M29.7 17 L32 1.5 L34.3 17 Z' }, GOLD],
          ['path', { d: 'M20 30 Q20 15.5 32 15.5 Q44 15.5 44 30 Q44 38 42 43 Q46 48 44 53 Q41 58 32 58 Q23 58 20 53 Q18 48 22 43 Q20 38 20 30 Z' }, p.primary],
        ]}
      />
      {detail && (
        <Both>
          <path d="M22.8 20 Q20 15 20.5 11 Q24.5 14 26 18 Z" fill={p.secondary} />
        </Both>
      )}
      <path d="M24 17.5 Q31 12.5 38.5 17 Q37.5 24 31 23 Q29 26.5 25.5 25.5 Q23 22 24 17.5 Z" fill={p.secondary} />
      <path d="M21.5 48 Q32 43.5 42.5 48 Q44 53 41.5 55.5 Q38 57 32 57 Q26 57 22.5 55.5 Q20 53 21.5 48 Z" fill={p.belly} />
      <Both>
        <circle cx="25" cy="34" r="2.7" fill={INK} />
        <ellipse cx="28.2" cy="51.5" rx="1.3" ry="2" fill={INK} />
      </Both>
      {detail && <Stroke d="M30.4 12.5 L33.6 11 M30.9 8.6 L33.1 7.6" width={1.2} w={w} />}
    </>
  )
}

// A bird's face, front on, under a crest of three flame feathers.
function Phoenix({ p, w, detail }: Art) {
  return (
    <>
      <Outline
        w={w}
        shapes={[
          ['path', { d: 'M25 21 Q15 16 16.5 4 Q20.5 12 29 17 Z' }, p.secondary],
          ['path', { d: 'M39 21 Q49 16 47.5 4 Q43.5 12 35 17 Z' }, p.secondary],
          ['path', { d: 'M27.5 20 Q24 10 32 1.5 Q40 10 36.5 20 Z' }, GOLD],
          ['path', { d: 'M15.5 34 Q7 32 4 24 Q11 26 16 29 Z' }, p.secondary],
          ['path', { d: 'M48.5 34 Q57 32 60 24 Q53 26 48 29 Z' }, p.secondary],
          ['circle', { cx: 32, cy: 37, r: 18 }, p.primary],
        ]}
      />
      <Both>
        <circle cx="24.5" cy="35.5" r="5.6" fill={p.belly} />
        <circle cx="25" cy="35.5" r="2.7" fill={INK} />
      </Both>
      <path d="M28 40 Q32 38 36 40 L32 49 Z" fill={GOLD} {...thin(w)} />
      {detail && <Stroke d="M27 25.5 Q32 23 37 25.5" width={1.6} w={w} />}
    </>
  )
}

const ART: Record<AnimalType, (art: Art) => JSX.Element> = {
  fox: Fox,
  koala: Koala,
  frog: Frog,
  owl: Owl,
  wolf: Wolf,
  octopus: Octopus,
  bear: Bear,
  penguin: Penguin,
  rabbit: Rabbit,
  cat: Cat,
  raccoon: Raccoon,
  panda: Panda,
  dragon: Dragon,
  unicorn: Unicorn,
  phoenix: Phoenix,
}

interface AnimalIconProps {
  animal: AnimalType
  palette: AnimalPalette
  size: number
  /** Draw the round tinted plate behind the head (default). Off, the head alone: the Gem Shop's silhouettes. */
  plate?: boolean
  /** What the character wears. With a hat, the head is drawn smaller and lower, so the hat fits. */
  worn?: Worn
  /**
   * Draw only what is worn, where it sits on this character's head (sized and
   * placed as with the head): the Gem Shop lays it over a faint character to
   * show an item's shape before it is owned.
   */
  wornOnly?: boolean
}

/** One character as a round icon, `size` px across. */
export function AnimalIcon({ animal, palette, size, plate = true, worn, wornOnly = false }: AnimalIconProps) {
  const clipId = `animal${useId().replace(/:/g, '')}`
  const small = size <= SMALL_SIZE
  const Drawing = ART[animal]
  const w = LINE * (small ? SMALL_LINE_SCALE : 1)
  const wearing = !!worn && !!(worn.hat || worn.glasses || worn.necklace)
  // A hat needs room above the head: the head shrinks about the circle's foot,
  // the line kept at the same weight.
  const room = worn?.hat ? hatRoom(animal) : 1
  const head = (
    <>
      {!wornOnly && <Drawing p={palette} w={w / room} detail={!small} />}
      {worn && wearing && <AccessoryLayer animal={animal} worn={worn} w={w / room} detail={!small} />}
    </>
  )
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <defs>
        <clipPath id={clipId}>
          <circle cx="32" cy="32" r="32" />
        </clipPath>
      </defs>
      <g clipPath={`url(#${clipId})`}>
        {plate && !wornOnly && <circle cx="32" cy="32" r="32" fill={mixHex(palette.belly, '#ffffff', 0.4)} />}
        {room === 1 ? head : <g transform={`translate(32 64) scale(${room}) translate(-32 -64)`}>{head}</g>}
      </g>
    </svg>
  )
}
