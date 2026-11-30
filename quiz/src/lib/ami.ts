// Ami, the voice that teaches a class (docs/classes.md §3), as numbers.
//
// She is drawn as a ribbon of closed loops of ink around a centre: each loop's
// radius is pushed out and in by six slow waves around the circle, whose
// heights are six bands of her voice's spectrum, and each inner loop is the
// outer one a moment earlier, smaller and fainter. A small ring at the centre
// pulses on every word, at the time the recorder wrote for it. This module is
// the geometry, the states and the signal; components/ami/Ami.tsx draws it.
// Pure: no DOM, no clock of its own.

export const AMI_BANDS = 6

export type AmiState =
  /** Open, not started, or paused: a near-circle, breathing. */
  | 'resting'
  /** Her words are playing: the loop follows the voice. */
  | 'speaking'
  /** A formula line is playing: she turns crystalline. */
  | 'writing'
  /** A check is on the board: a thin ring with a turning opening. */
  | 'asking'
  /** The class is over: one circle. */
  | 'done'

/** How far she is into each look, 0 to 1; resting is all of them at 0. */
export interface AmiBlend {
  speak: number
  write: number
  ask: number
  done: number
}

export const REST_BLEND: AmiBlend = { speak: 0, write: 0, ask: 0, done: 0 }

/** The look a state settles into. Missing a check has no look of its own (docs/classes.md rule 5). */
export function blendTarget(state: AmiState): AmiBlend {
  return {
    speak: state === 'speaking' || state === 'writing' ? 1 : 0,
    write: state === 'writing' ? 1 : 0,
    ask: state === 'asking' ? 1 : 0,
    done: state === 'done' ? 1 : 0,
  }
}

/** Ease every look toward its target over `dt` seconds; `tau` is the time constant (~320 ms to settle). */
export function stepBlend(blend: AmiBlend, target: AmiBlend, dt: number, tau = 0.09): AmiBlend {
  const k = 1 - Math.exp(-Math.max(0, dt) / tau)
  return {
    speak: blend.speak + (target.speak - blend.speak) * k,
    write: blend.write + (target.write - blend.write) * k,
    ask: blend.ask + (target.ask - blend.ask) * k,
    done: blend.done + (target.done - blend.done) * k,
  }
}

/** A band rises fast and falls slowly, as a meter does: `attack` and `release` are the share closed per frame. */
export function smoothBands(prev: readonly number[], next: readonly number[], attack = 0.45, release = 0.12): number[] {
  return prev.map((p, i) => {
    const n = next[i] ?? 0
    return p + (n - p) * (n > p ? attack : release)
  })
}

// ── The signal ───────────────────────────────────────────────────────────────

/** A spoken word: when it starts (seconds on the class's track) and how many letters it has. */
export interface AmiWord {
  t: number
  len: number
}

/** A word's sound: a 30 ms rise, a 220 ms fall. */
const RISE = 0.03
const FALL = 0.22

/** The same word index always lights the same bands: a seeded profile, low bands stronger. */
function wordProfile(index: number): number[] {
  let s = (index * 2654435761) % 2147483647 || 1
  const next = () => (s = (s * 16807) % 2147483647) / 2147483647
  return Array.from({ length: AMI_BANDS }, (_, k) => 0.25 + next() * (k < 2 ? 1 : 0.6))
}

/** First word starting at or after `time`, by binary search (`words` sorted by `t`). */
function firstAtOrAfter(words: readonly AmiWord[], time: number): number {
  let lo = 0
  let hi = words.length
  while (lo < hi) {
    const mid = (lo + hi) >> 1
    if (words[mid].t < time) lo = mid + 1
    else hi = mid
  }
  return lo
}

/**
 * Her bands from the word timings alone, for when the live spectrum reads
 * nothing (a locked phone, a browser that won't analyse the element, the first
 * frame): each word an envelope, longer words louder, its own band profile.
 */
export function wordEnvelope(words: readonly AmiWord[], time: number): number[] {
  const bands = new Array<number>(AMI_BANDS).fill(0)
  const from = firstAtOrAfter(words, time - FALL * 3)
  for (let i = from; i < words.length && words[i].t <= time + RISE; i++) {
    const x = time - words[i].t
    const level = x < 0 ? (x + RISE) / RISE : Math.exp(-x / FALL)
    const gain = level * (0.6 + Math.min(words[i].len, 9) / 15)
    const profile = wordProfile(i)
    for (let k = 0; k < AMI_BANDS; k++) bands[k] = Math.max(bands[k], gain * profile[k])
  }
  return bands
}

/** The centre's pulse: 1 as a word starts, decaying over ~160 ms; 0 before the first word. */
export function wordPulse(words: readonly AmiWord[], time: number): number {
  const i = firstAtOrAfter(words, time + 1e-9) - 1
  if (i < 0) return 0
  return Math.exp(-(time - words[i].t) / 0.16)
}

/**
 * The live spectrum (an AnalyserNode's byte frequency data) cut into six
 * bands, log-spaced from 90 Hz to 6 kHz — where a voice is — each 0 to 1.
 */
export function analyserBands(data: ArrayLike<number>, sampleRate: number, fftSize: number): number[] {
  const lo = 90
  const hi = 6000
  const binHz = sampleRate / fftSize
  const out: number[] = []
  for (let k = 0; k < AMI_BANDS; k++) {
    const f0 = lo * Math.pow(hi / lo, k / AMI_BANDS)
    const f1 = lo * Math.pow(hi / lo, (k + 1) / AMI_BANDS)
    const a = Math.max(0, Math.floor(f0 / binHz))
    const b = Math.min(data.length - 1, Math.max(a, Math.ceil(f1 / binHz)))
    let sum = 0
    for (let i = a; i <= b; i++) sum += data[i] ?? 0
    // A voice's spectrum falls off with frequency: lift the higher bands to read alike.
    const lift = 1 + k * 0.25
    out.push(Math.min(1, (sum / (b - a + 1) / 255) * lift * 1.4))
  }
  return out
}

/** No signal at all: every band under this is silence. */
export function isSilent(bands: readonly number[], floor = 0.02): boolean {
  return bands.every(b => b < floor)
}

// ── The shape ────────────────────────────────────────────────────────────────

/**
 * A loop's radius at angle `theta`, as a share of her resting radius.
 * `t` is seconds (the drift); `layer` 0 is the outer, newest loop.
 *
 * Speaking: harmonics 2 to 7, each one band, each turning at its own pace.
 * Writing: whole symmetric orders (3 and 6), pointed, so the loop turns crystalline.
 * Asking: the loop pulls in. Done: it settles to a circle.
 */
export function loopRadius(theta: number, bands: readonly number[], t: number, layer: number, blend: AmiBlend): number {
  const breathe = 0.012 * Math.sin(t * 1.57 + layer * 0.4)
  let speech = 0
  for (let k = 0; k < AMI_BANDS; k++) {
    speech += (bands[k] ?? 0) * 0.075 * Math.sin((k + 2) * theta + t * (0.35 + k * 0.13) + k * 1.7 + layer * 0.18)
  }
  const low = ((bands[0] ?? 0) + (bands[1] ?? 0) + (bands[2] ?? 0)) / 3
  const crystal = (0.05 + low * 0.09) * Math.pow(Math.abs(Math.cos(3 * theta + t * 0.2)), 0.5) + low * 0.05 * Math.cos(6 * theta)
  const live = (1 - blend.write) * speech + blend.write * crystal
  return (1 + breathe * (1 - blend.done) + live * blend.speak * (1 - blend.ask) * (1 - blend.done)) * (1 - 0.16 * blend.ask)
}

/** How many loops the ribbon has, and how each one is drawn. */
export const RIBBON_LAYERS = 7

export interface LoopStyle {
  /** Share of the resting radius. */
  scale: number
  /** 0 to 1, of the ink. */
  alpha: number
}

export function loopStyle(layer: number): LoopStyle {
  return {
    scale: 1 - layer * 0.055,
    alpha: layer === 0 ? 1 : Math.max(0.12, 0.75 - layer * 0.1),
  }
}

/** The opening in her ring while she asks: its centre angle and half-width (radians). */
export function askGap(t: number, ask: number): { centre: number; half: number } {
  return { centre: (t * 0.6) % (Math.PI * 2), half: 0.42 * ask }
}

function inGap(theta: number, gap: { centre: number; half: number }): boolean {
  if (gap.half <= 0) return false
  const d = Math.abs((((theta - gap.centre) % (Math.PI * 2)) + Math.PI * 3) % (Math.PI * 2) - Math.PI)
  return d < gap.half
}

/**
 * One loop as points, `null` where the pen lifts (the asking opening, on the
 * three outer loops only, so the inner ribbon still closes behind it).
 */
export function loopPoints(
  n: number,
  cx: number,
  cy: number,
  r0: number,
  bands: readonly number[],
  t: number,
  layer: number,
  blend: AmiBlend,
): Array<[number, number] | null> {
  const { scale } = loopStyle(layer)
  const gap = askGap(t, blend.ask)
  const pts: Array<[number, number] | null> = []
  for (let i = 0; i <= n; i++) {
    const theta = (i / n) * Math.PI * 2
    if (layer < 3 && inGap(theta, gap)) {
      pts.push(null)
      continue
    }
    const r = r0 * scale * loopRadius(theta, bands, t, layer, blend)
    pts.push([cx + r * Math.cos(theta), cy + r * Math.sin(theta)])
  }
  return pts
}

/** A ring leaving her edge (a check answered right, the class done): radius share and alpha at `age` seconds. */
export const RING_SECONDS = 0.7

export function ringAt(age: number): { scale: number; alpha: number } | null {
  if (age < 0 || age >= RING_SECONDS) return null
  const p = age / RING_SECONDS
  const eased = 1 - Math.pow(1 - p, 3)
  return { scale: 0.86 + eased * 0.55, alpha: (1 - p) * 0.8 }
}

/** What a screen reader hears for her. */
export function amiLabel(state: AmiState): string {
  switch (state) {
    case 'speaking': return 'Ami, speaking'
    case 'writing': return 'Ami, reading a formula'
    case 'asking': return 'Ami, waiting for your answer'
    case 'done': return 'Ami, class finished'
    default: return 'Ami'
  }
}
