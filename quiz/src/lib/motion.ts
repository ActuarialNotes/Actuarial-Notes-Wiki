// **The smear cut**, the app's one curve for anything that moves. A thing
// leaves its place at once, the middle of the journey is skipped in a single
// frame, and it eases into its new place: the "snap" of hand-drawn
// animation, where the in-betweens of a fast move are left out. It is
// `--paper-ease` in index.css, `SMEAR_EASING` for `element.animate`, and
// `smearAt` for a value a script steps itself (a number counting).
// docs/style-guide.md §9.

/** Where in the move (0 to 1) the cut falls: early, so the move is mostly made at once. */
export const SMEAR_CUT = 0.25
/** How far along the thing has come when the cut is made. */
export const SMEAR_FROM = 0.25
/** How far along it is the frame after the cut. */
export const SMEAR_TO = 0.8

/**
 * The two ramps, as cubic Béziers: into the cut, and slowing after it. The
 * first leaves its place already moving: a ramp that starts at rest (it was
 * `cubic-bezier(0.6, 0, 1, 0.6)`) holds the old picture still for the first
 * tenth of a second after a tap, which reads as the app lagging, not as a snap.
 */
const RAMP_IN: Bezier = [0.3, 0.2, 0.7, 0.7]
const RAMP_OUT: Bezier = [0, 0.6, 0.35, 1]

/** The curve the app used before the smear, for a browser without `linear()`. */
export const FALLBACK_EASE = 'cubic-bezier(0.25, 0.6, 0.3, 1)'

type Bezier = [number, number, number, number]

/** A CSS `cubic-bezier`, evaluated: the progress `y` at time `x`. */
export function cubicBezier([x1, y1, x2, y2]: Bezier, x: number): number {
  if (x <= 0) return 0
  if (x >= 1) return 1
  const cx = 3 * x1, bx = 3 * (x2 - x1) - cx, ax = 1 - cx - bx
  const cy = 3 * y1, by = 3 * (y2 - y1) - cy, ay = 1 - cy - by
  const atX = (t: number) => ((ax * t + bx) * t + cx) * t
  let lo = 0, hi = 1, t = x
  for (let i = 0; i < 40; i++) {
    const v = atX(t)
    if (Math.abs(v - x) < 1e-7) break
    if (v < x) lo = t
    else hi = t
    t = (lo + hi) / 2
  }
  return ((ay * t + by) * t + cy) * t
}

/** How far along a smeared move is at time `t` (0 to 1). Never goes back, never overshoots. */
export function smearAt(t: number): number {
  if (!(t > 0)) return 0
  if (t >= 1) return 1
  if (t < SMEAR_CUT) return SMEAR_FROM * cubicBezier(RAMP_IN, t / SMEAR_CUT)
  return SMEAR_TO + (1 - SMEAR_TO) * cubicBezier(RAMP_OUT, (t - SMEAR_CUT) / (1 - SMEAR_CUT))
}

const round = (n: number, places: number) => Number(n.toFixed(places))

/**
 * The smear as a CSS `linear()` easing: each ramp sampled, and two points at
 * the same time for the cut, which `linear()` draws as a jump.
 */
export function smearLinear(samples = 8): string {
  const points: string[] = ['0']
  for (let i = 1; i <= samples; i++) {
    const t = (SMEAR_CUT * i) / samples
    points.push(`${round(SMEAR_FROM * cubicBezier(RAMP_IN, i / samples), 3)} ${round(t * 100, 2)}%`)
  }
  points.push(`${SMEAR_TO} ${SMEAR_CUT * 100}%`)
  for (let i = 1; i < samples; i++) {
    const t = SMEAR_CUT + ((1 - SMEAR_CUT) * i) / samples
    points.push(`${round(SMEAR_TO + (1 - SMEAR_TO) * cubicBezier(RAMP_OUT, i / samples), 3)} ${round(t * 100, 2)}%`)
  }
  points.push('1')
  return `linear(${points.join(', ')})`
}

/** The smear, written out once: what index.css holds as `--paper-ease` (held to it by a test). */
export const SMEAR_LINEAR = smearLinear()

/** Does this browser draw `linear()` easings? Old ones keep the fallback curve. */
export function supportsLinearEasing(): boolean {
  try {
    return typeof CSS !== 'undefined' && typeof CSS.supports === 'function'
      && CSS.supports('animation-timing-function', 'linear(0, 1)')
  } catch {
    return false
  }
}

/** The easing every `element.animate` call passes. */
export const SMEAR_EASING: string = supportsLinearEasing() ? SMEAR_LINEAR : FALLBACK_EASE
