// The **simple tool** (2026-12-15): a tool drawn as its title, one picture and
// its sliders, and nothing else. The answers, the formula, the working, the
// sources and every action are behind the card's More button, in one sheet
// (`components/tools/SimpleTool.tsx`). It is being tried on two tools first;
// a tool joins by being added here, and leaves the same way.

/** The tools drawn the simple way, on their own page and in a workflow step. */
export const SIMPLE_TOOLS: ReadonlySet<string> = new Set([
  'distributions.limited_expected_value',
  'distributions.expected_payment',
])

export function isSimpleTool(toolId: string): boolean {
  return SIMPLE_TOOLS.has(toolId)
}

// ── Snapping ────────────────────────────────────────────────────────────────
// With snapping on (the More sheet's switch, on by default), a slider and the
// figure's dragged point land only on round values: the unit an exam question
// would state the input in. A typed value is never snapped.

/** How many stops a slider has when a field names no unit of its own. */
const STOPS = 20

/**
 * The unit each simple tool's inputs snap to, where the slider's range alone
 * would pick a poor one: amounts in hundreds, deductibles in 250s (250, 500,
 * 1,000), maximum covered losses in thousands.
 */
const SNAP_UNITS: Record<string, Record<string, number>> = {
  'distributions.limited_expected_value': { theta: 100, a: 100, b: 100, u: 250 },
  'distributions.expected_payment': { theta: 100, a: 100, b: 100, deductible: 250, limit: 1000 },
}

/** The largest 1, 2, 2.5 or 5 × 10ⁿ at or below `x`. */
export function niceStep(x: number): number {
  if (!(x > 0) || !Number.isFinite(x)) return 1
  const p = 10 ** Math.floor(Math.log10(x))
  const m = [5, 2.5, 2, 1].find(k => k * p <= x * (1 + 1e-4)) ?? 1
  return Number((m * p).toPrecision(12))
}

interface SnapField {
  key: string
  step: number
  min: number
  max: number
  sliderMin?: number
  sliderMax?: number
  integer?: boolean
}

/** The unit a field's slider snaps to: the tool's own, else a round twentieth of the slider, never finer than the field's step. */
export function snapUnit(toolId: string, field: SnapField): number {
  const own = SNAP_UNITS[toolId]?.[field.key]
  if (own) return own
  // A field with no slider floor of its own is measured from zero: a log-mean
  // may go negative, but its slider's useful reach is its positive end.
  const span = (field.sliderMax ?? field.max) - (field.sliderMin ?? Math.max(field.min, 0))
  const unit = Math.max(field.step, niceStep(span / STOPS))
  return field.integer ? Math.max(1, Math.round(unit)) : unit
}

/** A value moved onto the nearest multiple of `unit`, kept inside the field's bounds (on a multiple where one fits). */
export function snapValue(value: number, unit: number, field: Pick<SnapField, 'min' | 'max'>): number {
  let v = Math.round(value / unit) * unit
  if (v < field.min) v = Math.ceil(field.min / unit) * unit
  if (v > field.max) v = Math.floor(field.max / unit) * unit
  if (v < field.min || v > field.max) v = Math.min(field.max, Math.max(field.min, value))
  return Number(v.toPrecision(12))
}

const SNAP_STORE = 'actuarial_tool_snap'

/** Whether sliders snap: on unless the reader turned it off on this device. */
export function readSnap(): boolean {
  try {
    return window.localStorage.getItem(SNAP_STORE) !== 'off'
  } catch {
    return true
  }
}

export function writeSnap(on: boolean): void {
  try {
    window.localStorage.setItem(SNAP_STORE, on ? 'on' : 'off')
  } catch {
    // Storage blocked: the choice lasts for this page only.
  }
}
