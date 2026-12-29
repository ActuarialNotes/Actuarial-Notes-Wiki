// What the sprint skills are drawn with (docs/sprints.md).

import type { Rng } from '@/lib/distributionMath'
import { formatFigure } from '@/lib/sprint'

export const f = formatFigure

/** A figure worked out in floating point, without its tail. */
export const clean = (n: number) => Number(n.toFixed(6))

/** A figure from `a` to `b` in steps. */
export function from(rng: Rng, a: number, b: number, step = 1): number {
  const steps = Math.round((b - a) / step)
  return clean(a + step * Math.min(steps, Math.floor(rng() * (steps + 1))))
}

export function pick<T>(rng: Rng, list: readonly T[]): T {
  return list[Math.min(list.length - 1, Math.floor(rng() * list.length))]!
}
