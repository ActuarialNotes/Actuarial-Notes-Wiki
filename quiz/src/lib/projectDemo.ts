/**
 * The Projects preview's **demo** (`components/practice/ProjectDemo.tsx`): one
 * invented reserving case played through the four steps of `PROJECT_LOOP`,
 * a step every few seconds, each step a button that jumps to it.
 *
 * Everything the demo prints is here, and its figures are worked out rather
 * than typed: the selected factors are the straight averages of the triangle's
 * columns, and the factor to ultimate is their product, so the spreadsheet
 * on screen does the arithmetic it shows.
 */

import { PROJECT_LOOP } from './projectPreview'

/** How long each step plays before the next. */
export const PROJECT_DEMO_STEP_MS = 3000

/** The step after this one; the demo goes round. */
export function nextDemoStep(step: number, count: number = PROJECT_LOOP.length): number {
  return (step + 1) % count
}

/** How a step's piece of the progress bar is drawn. */
export type DemoSegment = 'done' | 'current' | 'todo'

export function demoSegment(index: number, step: number): DemoSegment {
  if (index < step) return 'done'
  return index === step ? 'current' : 'todo'
}

/** The triangle's development periods, in months, as the columns are headed. */
export const DEMO_AGES = ['12–24', '24–36', '36–48', '48–60'] as const

/**
 * Age-to-age factors by accident year, evaluated at the end of 2024: each
 * year is twelve months younger than the one before, so has one factor fewer.
 */
export const DEMO_TRIANGLE: { year: number; factors: number[] }[] = [
  { year: 2020, factors: [1.84, 1.22, 1.07, 1.03] },
  { year: 2021, factors: [1.79, 1.25, 1.05] },
  { year: 2022, factors: [1.91, 1.19] },
  { year: 2023, factors: [1.86] },
]

/** The tail factor selected beyond the last age. */
export const DEMO_TAIL = 1.02

const round2 = (x: number) => Math.round(x * 100) / 100

/** Each age's selected factor (the straight average of its column), then the tail. */
export function demoSelections(
  triangle: { factors: number[] }[] = DEMO_TRIANGLE,
  tail: number = DEMO_TAIL,
): number[] {
  const ages = Math.max(...triangle.map(r => r.factors.length))
  const selected = Array.from({ length: ages }, (_, age) => {
    const column = triangle.flatMap(r => (age < r.factors.length ? [r.factors[age]] : []))
    return round2(column.reduce((a, b) => a + b, 0) / column.length)
  })
  return [...selected, tail]
}

/** The factor from the first age to ultimate: the product of the selections. */
export function demoUltimateFactor(selections: number[] = demoSelections()): number {
  return round2(selections.reduce((a, b) => a * b, 1))
}

/**
 * The spreadsheet cells the selections sit in: a header row, then a row a year,
 * then the selections, with the years in column A.
 */
export function demoSelectionRange(triangle = DEMO_TRIANGLE, selections = demoSelections()): string {
  const row = triangle.length + 2
  const last = String.fromCharCode('B'.charCodeAt(0) + selections.length - 1)
  return `B${row}:${last}${row}`
}

/** What each step's picture shows, for a screen reader. */
export const DEMO_SCENES: string[] = [
  'A memo asks whether the reserves for auto liability are enough, with the claims data attached.',
  'In a spreadsheet, the development factors fill a triangle and a factor is selected for each age.',
  'The report with the indicated reserve is submitted.',
  'Each deliverable gets a check, and the examiner’s notes say what the data hid.',
]
