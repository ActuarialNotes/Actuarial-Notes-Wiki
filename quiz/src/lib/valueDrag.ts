// The maths behind dragging a number box: sideways to change the number in it
// (docs/style-guide.md §13.17). The pointer's part is `hooks/useValueDrag.ts`.
//
// The number moves in steps that suit its size, onto round numbers, and comes
// back to exactly what it was when the pointer returns to where it started.

import { stepFor } from './toolColumns'
import type { NumberField, NumberUnit } from './tools'

/** How far a pointer moves sideways before a press is a drag and not a tap. */
export const DRAG_START_PX = 6
/** A step's worth of travel close to where the drag started, where a value is set finely. */
const FINE_PX = 6
/** How far the fine part reaches; past it each step takes a third of the travel. */
const FINE_REACH = 48
const FAST_PX = 2

export interface DragScale {
  /** What one step moves the value by, in stored units (0.0025 for a quarter-point). */
  step: number
  min: number
  max: number
}

/**
 * A press becomes a drag once it has gone further sideways than up or down;
 * one that goes up or down first is the page being scrolled.
 */
export function dragIntent(dx: number, dy: number): 'drag' | 'scroll' | null {
  if (Math.max(Math.abs(dx), Math.abs(dy)) < DRAG_START_PX) return null
  return Math.abs(dx) > Math.abs(dy) ? 'drag' : 'scroll'
}

/**
 * How many steps a sideways travel is worth: a step every few pixels at first,
 * then three times as many. A box sits near a phone's right edge, so the
 * room to raise a value is short.
 */
export function dragSteps(dx: number): number {
  const far = Math.max(0, Math.abs(dx) - DRAG_START_PX)
  const steps = Math.min(far, FINE_REACH) / FINE_PX + Math.max(0, far - FINE_REACH) / FAST_PX
  return Math.sign(dx) * Math.floor(steps) || 0
}

/** A number field's steps: its own for a rate, a count or a term, by size for an amount. */
export function fieldScale(field: NumberField, value: number): DragScale {
  const bySize = value !== 0 && (field.unit === 'money' || (field.unit === 'plain' && Math.abs(value) >= 10))
  return {
    step: field.integer ? Math.max(1, Math.round(field.step)) : bySize ? stepFor(field.unit, value) : field.step,
    min: field.min,
    max: field.max,
  }
}

/** A table cell's steps. A cell has no bounds of its own: an amount, a count or a factor doesn't cross zero. */
export function cellScale(unit: NumberUnit | undefined, value: number): DragScale {
  const signed = unit === 'percent' || unit === 'plain' || unit === undefined
  return {
    step: stepFor(unit, value),
    min: signed || value < 0 ? -Infinity : 0,
    max: !signed && value < 0 ? 0 : Infinity,
  }
}

/**
 * The value `steps` away from `start`, on a multiple of the step: from 772.17
 * in tens, one step up is 780 and one down is 770. No steps is `start` itself.
 */
export function draggedValue(start: number, steps: number, { step, min, max }: DragScale): number {
  if (!steps || !(step > 0) || !Number.isFinite(start)) return start
  const at = start / step
  const near = Math.round(at)
  const onGrid = Math.abs(at - near) < 1e-6
  const from = onGrid ? near : steps > 0 ? Math.floor(at) : Math.ceil(at)
  const value = Number(((from + steps) * step).toFixed(10))
  // A value already past a bound isn't pulled back to it by a drag the other way.
  const held = steps > 0 ? Math.min(value, Math.max(max, start)) : Math.max(value, Math.min(min, start))
  return held || 0
}
