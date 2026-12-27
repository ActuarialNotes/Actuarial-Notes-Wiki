// Exam accent colours — one hue per exam, stepping chromatically around the
// colour wheel from **blue** at the first preliminary exam to **red** at the
// last exam of the ladder (Exam 9 on the CAS side).
//
// The point of a ramp rather than an authored palette is that the colour
// carries information: where an exam sits in the journey. Two exams next to
// each other on the ladder are next to each other on the wheel, and how far
// round the wheel a card is says how far along the course of study it is.
//
// Every exam that can be studied (ready or beta, `lib/examStatus.ts`) has a
// colour of its own; the test fails on one that doesn't. Off the ladder an exam
// belongs to a **series** (`EXAM_SERIES`): the three DISCs, the SOA's Cross
// Practice courses, each practice area's fellowship exams. A series is one hue,
// and only its lightness moves: the first exam is the darkest and each one after
// it is brighter, up to the full colour at the last. So the hue says which
// series, the shade how far through it. The same practice area takes
// neighbouring hues at the SOA and the CIA.
//
// PCPA, on its own between Exam 5 and Exam 6, takes the hue between them.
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

/** A run of exams drawn as one hue, darkest first. */
export interface ExamSeries {
  hue: number
  /** In the order they are sat. */
  keys: readonly string[]
}

/**
 * The exams off the ladder, in the order `compareExams` puts them. The keys of a
 * series are in its track's order (`data/tracks.ts`; the test holds the two in step).
 *
 * The hues are authored, spaced to look apart as the tiles are filled. None is
 * between 40 and 90: a yellow dark enough for white text is a mustard or an olive. A new exam
 * goes in its series, and the shades around it move to make room.
 */
export const EXAM_SERIES: readonly ExamSeries[] = [
  { hue: 282, keys: ['CAS-IA', 'CAS-DA', 'CAS-RM'] },
  // One exam each.
  { hue: 9, keys: ['CIA-ACIA-CAPSTONE'] },
  { hue: 14, keys: ['ATPA'] },
  // Cross Practice
  { hue: 26, keys: ['FSA-CP311', 'FSA-CP312', 'FSA-CP321', 'FSA-CP341', 'FSA-CP351'] },
  // Corporate Finance and ERM
  { hue: 262, keys: ['FSA-CFE101', 'FSA-CFE201'] },
  // Group and Health; Group Benefits
  { hue: 338, keys: ['FSA-GH101', 'FSA-GH201', 'FSA-GH301'] },
  { hue: 320, keys: ['CIA-F1GB', 'CIA-F2GB', 'CIA-F3GB'] },
  // General Insurance; Property and Casualty
  { hue: 105, keys: ['FSA-GI101', 'FSA-GI201', 'FSA-GI301', 'FSA-GI302'] },
  { hue: 140, keys: ['CIA-F1PC', 'CIA-F2PC', 'CIA-F3PC'] },
  // Individual Life and Annuities
  { hue: 160, keys: ['FSA-ILA101', 'FSA-ILA201'] },
  { hue: 171, keys: ['CIA-F1ILA', 'CIA-F2ILA', 'CIA-F3ILA'] },
  // Investment; Finance, Investments and ERM
  { hue: 183, keys: ['FSA-INV101', 'FSA-INV201'] },
  { hue: 191, keys: ['CIA-F1FIE', 'CIA-F2FIE'] },
  // Retirement Benefits
  { hue: 199, keys: ['FSA-RET101', 'FSA-RET201', 'FSA-RET301'] },
  { hue: 207, keys: ['CIA-F1RET', 'CIA-F2RET', 'CIA-F3RET'] },
]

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
  'CAS-PCPA': (LADDER_HUES['CAS-5'] + LADDER_HUES['CAS-6']) / 2,
  ...Object.fromEntries(EXAM_SERIES.flatMap(s => s.keys.map(key => [key, s.hue]))),
}

/** Where each exam off the ladder comes among them. */
const SERIES_ORDER: Readonly<Record<string, number>> =
  Object.fromEntries(EXAM_SERIES.flatMap(s => s.keys).map((key, i) => [key, i]))

/** Whether the exam is on the ladder itself, or sat between two of its exams as PCPA is. The DISCs are not. */
export function isLadderExam(examKey: string): boolean {
  return examKey in LADDER_HUES || examKey === 'CAS-PCPA'
}

/**
 * Sorts exam keys earliest first: up the ladder by hue, then the exams off it in
 * the order of `EXAM_SERIES`.
 * The ladder comes first so that what an exam on it teaches keeps that exam's
 * colour when a DISC or a fellowship exam names it too.
 */
export function compareExams(a: string, b: string): number {
  return Number(isLadderExam(b)) - Number(isLadderExam(a))
    || (SERIES_ORDER[a] ?? EXAM_HUES[a] ?? Infinity) - (SERIES_ORDER[b] ?? EXAM_HUES[b] ?? Infinity)
    || a.localeCompare(b)
}

/** The exam's hue in degrees, or undefined for a requirement with none. */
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
 * How dark a series runs, as the contrast of white on its fill: the last exam
 * just clears WCAG AA, and each one before it multiplies that by the same step.
 * Measuring shades by contrast rather than by HSL lightness is what makes one
 * series look as light as another, since a yellow is far brighter than a blue.
 */
const VIVID_CONTRAST = 4.6
/** The darkest a series gets: any darker is lost on the black ground. */
const VIVID_CONTRAST_MAX = 9.2
const SHADE_STEP = 1.4
/** The accent is read as text on either theme, so it stays in a narrower, lighter band. */
const ACCENT_CONTRAST = 3.1

/** How much darker than its series' last exam this one is; 1 for the last. */
function shadeOf(series: ExamSeries, examKey: string): number {
  const steps = series.keys.length - 1
  if (steps === 0) return 1
  const step = Math.min(SHADE_STEP, (VIVID_CONTRAST_MAX / VIVID_CONTRAST) ** (1 / steps))
  return step ** (steps - series.keys.indexOf(examKey))
}

/** The lightest a hue can be with white still at `contrast` on it, to a tenth of a percent. */
function lightnessAt(hue: number, saturation: number, contrast: number): number {
  let low = 0
  let high = 100
  while (high - low > 0.05) {
    const mid = (low + high) / 2
    if (contrastWithWhite(hue, saturation, mid) >= contrast) low = mid
    else high = mid
  }
  return Math.floor(low * 10) / 10
}

function seriesOf(examKey: string): ExamSeries | undefined {
  return EXAM_SERIES.find(s => s.keys.includes(examKey))
}

/**
 * The exam's accent as a CSS colour, at a given alpha (1 by default).
 * Undefined for a requirement with no hue.
 */
export function examAccent(examKey: string, alpha = 1): string | undefined {
  const hue = examHue(examKey)
  if (hue === undefined) return undefined
  const series = seriesOf(examKey)
  const lightness = series
    ? lightnessAt(hue, ACCENT_SATURATION, ACCENT_CONTRAST * Math.sqrt(shadeOf(series, examKey)))
    : ACCENT_LIGHTNESS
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
  const series = seriesOf(examKey)
  const lightness = series
    ? lightnessAt(hue, VIVID_SATURATION, VIVID_CONTRAST * shadeOf(series, examKey))
    : VIVID_LIGHTNESS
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

/** To a tenth of a degree. */
function cssHue(hue: number): number {
  return Math.round(hue * 10) / 10
}
