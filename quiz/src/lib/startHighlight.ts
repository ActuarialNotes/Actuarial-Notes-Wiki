// Start's highlight (Today's session card): before the intro, each concept the
// session is about to test lights up in the exam's tint, one after another, so
// the reader sees what the quiz is on before the screen moves. A concept already
// got right today is not tested again and stays dark.

import type { SessionStep } from './todaySession'

/** The longest a row waits for the one before it. */
export const HIGHLIGHT_STEP_MS = 160
/** The whole run is held to this, however many concepts there are. */
export const HIGHLIGHT_RUN_MS = 900
/** Every concept lit, held for a moment before the intro. */
export const HIGHLIGHT_HOLD_MS = 280

/** The rows to light, in the card's order: `<step kind>:<item key>`. */
export function highlightOrder(steps: readonly SessionStep[]): string[] {
  return steps.flatMap(step =>
    step.items
      .filter(item => item.concept !== null && !item.achieved)
      .map(item => `${step.kind}:${item.key}`),
  )
}

/** The gap between two rows lighting up, so the run ends within `HIGHLIGHT_RUN_MS`. */
export function highlightStepMs(count: number): number {
  if (count <= 1) return HIGHLIGHT_STEP_MS
  return Math.min(HIGHLIGHT_STEP_MS, Math.floor(HIGHLIGHT_RUN_MS / (count - 1)))
}

/** How long from the press until the intro opens. */
export function highlightTotalMs(count: number): number {
  if (count === 0) return 0
  return (count - 1) * highlightStepMs(count) + HIGHLIGHT_HOLD_MS
}
