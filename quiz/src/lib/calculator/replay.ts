// Following an example's keys on a calculator, as a function of the keys
// pressed so far: the calculator is run again from its starting settings each
// time, so taking a key back is running it with one key fewer. Pure.

import type { BaSettings } from './ba2plus'
import { createCalculator, keyCaps, type Calculator, type CalculatorModel, type KeyStep } from './keySequence'

export interface Replay {
  calculator: Calculator
  /** How many of the example's keys have been pressed, in order. */
  matched: number
  /** A key was pressed that isn't the next one. */
  strayed: boolean
  /** Every key has been pressed. */
  finished: boolean
  /** The key to press next, while the reader is on the sequence. */
  next: string | null
  /** The step the next key is in; the last once finished. */
  step: number
  /** What the screen read at the end of each step reached. */
  screens: (string | null)[]
}

/** Every key of the steps, in order, each with the step it belongs to. */
export function sequenceOf(model: CalculatorModel, steps: readonly KeyStep[]): { key: string; step: number }[] {
  return steps.flatMap((s, step) => keyCaps(model, s.keys).flatMap(cap => cap.presses.map(key => ({ key, step }))))
}

export function replay(
  model: CalculatorModel,
  settings: BaSettings,
  steps: readonly KeyStep[],
  pressed: readonly string[],
): Replay {
  const sequence = sequenceOf(model, steps)
  const calculator = createCalculator(model, settings)
  const screens: (string | null)[] = steps.map(() => null)
  let matched = 0
  let strayed = false
  for (const key of pressed) {
    calculator.press(key)
    // Once every key has been pressed, the calculator is the reader's to go on with.
    if (strayed || matched === sequence.length) continue
    const want = sequence[matched]
    if (want.key !== key) { strayed = true; continue }
    matched++
    if (sequence[matched]?.step !== want.step) screens[want.step] = calculator.text()
  }
  const finished = matched === sequence.length && !strayed
  return {
    calculator,
    matched,
    strayed,
    finished,
    next: strayed || finished ? null : sequence[matched].key,
    step: sequence[Math.min(matched, sequence.length - 1)]?.step ?? 0,
    screens,
  }
}
