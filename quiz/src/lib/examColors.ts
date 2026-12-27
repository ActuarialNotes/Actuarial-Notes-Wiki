// Exam accent colours — one hue per exam, stepping chromatically around the
// colour wheel from **blue** at the first preliminary exam to **red** at the
// last exam of the ladder (Exam 9 on the CAS side).
//
// The point of a ramp rather than an authored palette is that the colour
// carries information: where an exam sits in the journey. Two exams next to
// each other on the ladder are next to each other on the wheel, and how far
// round the wheel a card is says how far along the course of study it is.
//
// Every exam that can be studied (ready or beta, `lib/examStatus.ts`) has a hue
// of its own; the test fails on one that doesn't. Off the ladder there are two
// ways to get one, and neither moves the ladder's own hues:
//
//   * **Between two rungs** (`BETWEEN_RUNGS`): the three DISCs, between MAS-II
//     and Exam 5, and PCPA, between Exam 5 and Exam 6.
//   * **Past the ladder** (`PAST_LADDER`): the wheel carries on from red through
//     orange, yellow, green and teal, back round to blue, for ATPA, the SOA's
//     fellowship exams by practice area, then the CIA's. Their hues are kept
//     above 360 so that a larger hue still means further along
//     (`compareExams`); the CSS wraps them.
//
// What can't be studied yet and isn't a rung (the VEE credits, the modules, the
// professionalism courses, the CIA's unfinished exams) has none, so `examHue`
// returns undefined and a surface falls back to its neutral treatment.
//
// ## Using it as an exam's feature colour
//
// Nothing here paints anything. `examAccentStyle` hands back the three CSS
// custom properties below, to be spread onto whatever element scopes the exam;
// everything inside it can then reference them. That is what makes the accent
// cheap to apply anywhere (a hover highlight today, a page header, a ring or a
// chart series tomorrow) without any surface re-deriving the colour:
//
//   --exam-accent         the solid hue: text, icons, rules, a ring
//   --exam-accent-soft    a translucent wash of it: a tinted surface
//   --exam-accent-muted   between the two: a hairline or a resting border
//   --exam-accent-vivid   the hue turned up and darkened: a filled shape
//                         carrying white text, where the accent is the
//                         subject rather than a highlight (the exam logo)
//   --pick / --pick-foreground
//                         the Ink pick: the vivid hue with white on it, so a
//                         chosen chip, an open dropdown or an active tool
//                         inside the exam's scope fills with the exam's colour
//                         (black/white outside one — index.css)
//
//   <Card style={examAccentStyle('CAS-5')}
//         className="ring-1 ring-transparent hover:ring-[var(--exam-accent)]
//                    hover:bg-[var(--exam-accent-soft)]" />
//
// Both are translucent so the accent lands on whatever surface is underneath
// and keeps working in either theme, rather than needing a light and a dark
// value per exam.

import type { CSSProperties } from 'react'

/** Blue — `COLOR_HEX.blue` (#2563eb) is hsl(221, 83%, 53%). */
const HUE_START = 221
/** Red — 360° is the same hue as `COLOR_HEX.red` (#dc2626), hsl(0, 72%, 51%). */
const HUE_END = 360

const ACCENT_SATURATION = 75
const ACCENT_LIGHTNESS = 55

/**
 * The vivid variant: the same hue with the saturation turned up and the
 * lightness brought down. The accent proper is deliberately mid-lightness so
 * it can wash over either theme's surface, which makes it too pale to *fill* a
 * shape that has to carry white text. This is that fill — the exam logo's
 * tile — and it is opaque by definition, so it needs no alpha.
 */
const VIVID_SATURATION = 88
const VIVID_LIGHTNESS = 46

/**
 * A rung of the ladder: one exam, or several that are alternatives to each
 * other (ALTAM / ASTAM) and therefore share a position and a hue.
 */
type Rung = string | readonly string[]

/**
 * The CAS exam ladder, in the order a candidate sits it. Exam 6 is one rung —
 * 6C, 6U and 6I are the same exam in different jurisdictions, and all three map
 * to the `CAS-6` progress key.
 */
const CAS_LADDER: readonly Rung[] = [
  'P', 'FM', 'MAS-I', 'MAS-II', 'CAS-5', 'CAS-6', 'CAS-7', 'CAS-8', 'CAS-9',
]

/** The SOA exam ladder. ALTAM and ASTAM are alternatives, so they share a rung. */
const SOA_LADDER: readonly Rung[] = [
  'P', 'FM', 'FAM', 'SRM', 'PA', ['ALTAM', 'ASTAM'],
]

function ladderHues(ladder: readonly Rung[]): Record<string, number> {
  const out: Record<string, number> = {}
  const last = ladder.length - 1
  ladder.forEach((rung, i) => {
    const hue = last === 0 ? HUE_START : HUE_START + ((HUE_END - HUE_START) * i) / last
    for (const key of typeof rung === 'string' ? [rung] : rung) out[key] = hue
  })
  return out
}

/**
 * Requirements sat between two rungs of the ladder, in the order the FCAS track
 * lists them (`data/tracks.ts` — the test holds the two in step). They divide
 * the hues between their rungs evenly.
 */
export const BETWEEN_RUNGS: readonly { before: string; keys: readonly string[]; after: string }[] = [
  { before: 'MAS-II', keys: ['CAS-IA', 'CAS-DA', 'CAS-RM'], after: 'CAS-5' },
  { before: 'CAS-5', keys: ['CAS-PCPA'], after: 'CAS-6' },
]

/**
 * The exams past the end of the ladder and their hues, by practice area in the
 * order of the SOA's track, so one practice area's exams sit together on the wheel.
 *
 * Authored rather than stepped: equal steps of hue look unequal here (ten of
 * them land on the same green), so these are spaced to look equally far apart
 * as the tiles are filled. A new exam goes in its area, between its neighbours:
 * a CIA fellowship exam beside the SOA's courses in the same area.
 */
export const PAST_LADDER: Readonly<Record<string, number>> = {
  'CIA-ACIA-CAPSTONE': 9,
  ATPA: 11,
  'FSA-CP311': 18, 'FSA-CP312': 23, 'FSA-CP321': 29, 'FSA-CP341': 35, 'FSA-CP351': 42,
  'FSA-CFE101': 49, 'FSA-CFE201': 56,
  'FSA-GH101': 64, 'CIA-F1GB': 68, 'FSA-GH201': 73, 'CIA-F2GB': 78, 'FSA-GH301': 83, 'CIA-F3GB': 89,
  'FSA-GI101': 95, 'FSA-GI201': 116, 'FSA-GI301': 140, 'FSA-GI302': 152,
  'CIA-F1ILA': 157, 'FSA-ILA101': 162, 'CIA-F2ILA': 167, 'FSA-ILA201': 172, 'CIA-F3ILA': 176,
  'FSA-INV101': 181, 'CIA-F1FIE': 184.5, 'FSA-INV201': 188, 'CIA-F2FIE': 191.5,
  'FSA-RET101': 195, 'CIA-F1RET': 197.5, 'FSA-RET201': 200, 'CIA-F2RET': 202.5, 'FSA-RET301': 205, 'CIA-F3RET': 207.5,
  'CIA-F1PC': 210, 'CIA-F2PC': 213, 'CIA-F3PC': 217,
}

/** `keys` spaced evenly between two hues, touching neither. */
function huesBetween(from: number, keys: readonly string[], to: number): Record<string, number> {
  return Object.fromEntries(keys.map((key, i) => [key, from + ((to - from) * (i + 1)) / (keys.length + 1)]))
}

const LADDER_HUES: Readonly<Record<string, number>> = {
  ...ladderHues(SOA_LADDER),
  ...ladderHues(CAS_LADDER),
}

/**
 * Hue per exam key (the `exam_progress` key: `P`, `FM`, `MAS-I`, `CAS-5`, …).
 *
 * P and FM sit on both ladders. They take their position from the CAS one —
 * it is the longer ladder and the one the vault's material follows — so a
 * candidate on either track sees the same blue on the exams they share.
 */
export const EXAM_HUES: Readonly<Record<string, number>> = {
  ...LADDER_HUES,
  ...Object.assign({}, ...BETWEEN_RUNGS.map(b => huesBetween(LADDER_HUES[b.before], b.keys, LADDER_HUES[b.after]))),
  ...Object.fromEntries(Object.entries(PAST_LADDER).map(([key, hue]) => [key, hue + 360])),
}

/** Whether the exam is on the ladder itself, or sat between two of its exams as PCPA is. The DISCs are not. */
export function isLadderExam(examKey: string): boolean {
  return examKey in LADDER_HUES || examKey === 'CAS-PCPA'
}

/**
 * Sorts exam keys earliest first: up the ladder by hue, then the exams off it.
 * The ladder comes first so that what an exam on it teaches keeps that exam's
 * colour when a DISC or a fellowship exam names it too.
 */
export function compareExams(a: string, b: string): number {
  return Number(isLadderExam(b)) - Number(isLadderExam(a))
    || (EXAM_HUES[a] ?? Infinity) - (EXAM_HUES[b] ?? Infinity)
    || a.localeCompare(b)
}

/**
 * The exam's hue in degrees, or undefined for a requirement with none. Larger
 * is further along, so an exam past the ladder has one above 360.
 */
export function examHue(examKey: string): number | undefined {
  return EXAM_HUES[examKey]
}

/** WCAG contrast of white on an HSL colour. */
export function contrastWithWhite(hue: number, saturation: number, lightness: number): number {
  const l = lightness / 100
  const a = (saturation / 100) * Math.min(l, 1 - l)
  const linear = (n: number) => {
    const k = (n + hue / 30) % 12
    const c = l - a * Math.max(-1, Math.min(k - 3, 9 - k, 1))
    return c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4
  }
  return 1.05 / (0.2126 * linear(0) + 0.7152 * linear(8) + 0.0722 * linear(4) + 0.05)
}

/**
 * The lightness a hue is drawn at. One value does from blue to red; past red
 * the yellows and greens are far brighter at the same lightness, so theirs
 * comes down until white reads on them (and they read on white).
 */
function lightnessFor(hue: number, saturation: number, lightness: number, contrast: number): number {
  if (hue <= HUE_END) return lightness
  let l = lightness
  while (contrastWithWhite(hue, saturation, l) < contrast) l--
  return l
}

/**
 * The exam's accent as a CSS colour, at a given alpha (1 by default).
 * Undefined for a requirement with no hue.
 */
export function examAccent(examKey: string, alpha = 1): string | undefined {
  const hue = examHue(examKey)
  if (hue === undefined) return undefined
  const lightness = lightnessFor(hue, ACCENT_SATURATION, ACCENT_LIGHTNESS, 3)
  const base = `${cssHue(hue)} ${ACCENT_SATURATION}% ${lightness}%`
  return alpha >= 1 ? `hsl(${base})` : `hsl(${base} / ${alpha})`
}

/**
 * The exam's accent at full strength — saturated and dark enough to be filled
 * behind white text. Undefined for a requirement with no hue.
 */
export function examAccentVivid(examKey: string): string | undefined {
  const hue = examHue(examKey)
  if (hue === undefined) return undefined
  const lightness = lightnessFor(hue, VIVID_SATURATION, VIVID_LIGHTNESS, 4.5)
  return `hsl(${cssHue(hue)} ${VIVID_SATURATION}% ${lightness}%)`
}

/**
 * The accent custom properties, to be spread onto the element that
 * scopes an exam. Returns undefined for a requirement with no hue so the caller can spread it
 * unconditionally and get no vars (and so no accent) rather than a wrong one.
 */
export function examAccentStyle(examKey: string): CSSProperties | undefined {
  const solid = examAccent(examKey)
  if (!solid) return undefined
  return {
    '--exam-accent': solid,
    '--exam-accent-muted': examAccent(examKey, 0.45),
    '--exam-accent-soft': examAccent(examKey, 0.14),
    '--exam-accent-vivid': examAccentVivid(examKey),
    // Inside an exam, its marks (bars, level squares) take the exam's hue.
    // Controls don't: the pick stays black/white (style guide §7.0).
    '--tint': examAccentVivid(examKey),
  } as CSSProperties
}

/** To a tenth of a degree, wrapped back onto the wheel. Red stays 360. */
function cssHue(hue: number): number {
  return Math.round((hue > HUE_END ? hue - 360 : hue) * 10) / 10
}
