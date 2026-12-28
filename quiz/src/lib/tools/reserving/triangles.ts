import { ToolInputError, type ResultTable, type TableRow, type Triangle } from '../types'
import type { NumberUnit } from '../types'

/** What the tools that take several triangles share: reading them together, and drawing one as a result. */

/** Each origin's values up to its latest, refusing a gap or a shape the other triangle doesn't share. */
export function filled(tri: Triangle, field: string, like?: Triangle): number[][] {
  if (like && (tri.values.length !== like.values.length || tri.ages.length !== like.ages.length)) {
    throw new ToolInputError(field, `The two triangles must be the same shape: ${like.values.length} origins by ${like.ages.length} ages, and ${tri.values.length} by ${tri.ages.length}.`)
  }
  return tri.values.map((row, i) => {
    const n = row.findIndex(v => v === null)
    const known = n < 0 ? row : row.slice(0, n)
    if (!known.length) throw new ToolInputError(field, `Origin ${tri.origins[i]} has no value at ${tri.ages[0]}.`)
    if (row.slice(known.length).some(v => v !== null)) throw new ToolInputError(field, `Origin ${tri.origins[i]} has a blank before its latest value.`)
    if (like && like.values[i].filter(v => v !== null).length !== known.length) {
      throw new ToolInputError(field, `Origin ${tri.origins[i]} reaches a different age in the two triangles.`)
    }
    return known as number[]
  })
}


/** For each age, the newest origin that has reached it: the one on the latest diagonal there. */
export function diagonalOrigins(known: number[][], ages: number[]): number[] {
  return ages.map((_, j) => {
    for (let i = known.length - 1; i >= 0; i--) if (known[i].length > j) return i
    return -1
  })
}

/** `known` back as a triangle of the same origins and ages, null below each origin's latest value. */
export function asTriangle(like: Triangle, known: number[][]): Triangle {
  return { origins: like.origins.map(String), ages: like.ages, values: known.map(row => like.ages.map((_, j) => (j < row.length ? row[j] : null))) }
}

/** A triangle as a result table: an origin column, then one computed column for each age. */
export function triangleTable(tri: Triangle, unit: NumberUnit): ResultTable {
  return {
    columns: [
      { key: 'origin', label: 'Origin', kind: 'text' },
      ...tri.ages.map(age => ({ key: String(age), label: String(age), kind: 'number' as const, unit, computed: true })),
    ],
    rows: tri.origins.map((origin, i): TableRow => Object.assign({ origin }, Object.fromEntries(tri.ages.map((age, j) => [String(age), tri.values[i][j]])))),
  }
}

/** Each cell of `after` over the same cell of `before`, null where either is missing or the divisor is 0. */
export function cellRatios(after: Triangle, before: Triangle): (number | null)[][] {
  return after.values.map((row, i) => row.map((v, j) => {
    const b = before.values[i][j]
    return v === null || b === null || b === 0 ? null : v / b
  }))
}
