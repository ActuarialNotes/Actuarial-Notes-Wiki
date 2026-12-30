/**
 * **The ages across a triangle's header** (docs/workflows.md, "Your data, as a
 * CSV"), read as people write them: "12", "12 mo", "Age 12", "Dev 1", "Lag 0".
 *
 * A header that gives months is read as months. One that only counts periods
 * ("Dev 1", "1") doesn't say how long a period is, so `counts` is set and the
 * reader is asked (`PERIODS`); nothing here chooses for them. A header of
 * calendar years, or of link ratios ("12-24"), isn't one of ages. Pure and tested.
 */

/** How long one period can be, in months. */
export const PERIODS: readonly { months: number; label: string; every: string }[] = [
  { months: 12, label: 'A year', every: 'year' },
  { months: 6, label: 'Half a year', every: 'half-year' },
  { months: 3, label: 'A quarter', every: 'quarter' },
  { months: 1, label: 'A month', every: 'month' },
]

type Unit = 'month' | 'quarter' | 'year' | 'period' | null

const UNIT = '(?:m|mo|mos|mth|mths|months?|q|qtrs?|quarters?|y|yrs?|years?|periods?|lags?|ages?)'
const HEADER = new RegExp(`^(@|at|age|dev|development|lag|maturity|valued at)?\\s*(${UNIT})?\\s*#?(\\d+(?:\\.\\d+)?)\\s*(${UNIT})?$`)

const unitOf = (word: string | undefined): Unit => {
  if (!word) return null
  if (/^m/.test(word)) return 'month'
  if (/^q/.test(word)) return 'quarter'
  if (/^y/.test(word)) return 'year'
  return 'period'
}

interface Read { n: number; unit: Unit; lead: boolean }

function readHeader(text: string): Read | null {
  const m = HEADER.exec(text.toLowerCase().replace(/[()_]/g, ' ').replace(/[.:]$/, '').replace(/\s+/g, ' ').trim())
  if (!m) return null
  const [, word, before, n, after] = m
  if (before && after) return null
  return { n: Number(n), unit: unitOf(before ?? after), lead: !!before && !word }
}

/** The number in one header or age cell, whatever its unit: for putting a list's ages in order. */
export const ageNumber = (text: string): number | null => readHeader(text)?.n ?? null

export interface Ages {
  /** Each header's number: months, or how many periods while `counts` is set. */
  ages: number[]
  /** The headers count periods whose length they don't give. */
  counts: boolean
  /** "Year 1", "Q1", "Month 1": as likely the columns of a plain table, so its cells have to have a triangle's shape as well. */
  loose: boolean
}

/** Read a row of headers as ages, or null when they aren't. `period` is the length the reader gave for one period. */
export function readAges(headers: readonly string[], period?: number): Ages | null {
  const read = headers.map(readHeader)
  if (!read.length || read.some(r => !r)) return null
  const all = read as Read[]
  const units = new Set(all.flatMap(r => (r.unit && r.unit !== 'period' ? [r.unit] : [])))
  if (units.size > 1) return null
  const [unit] = units
  const n = all.map(r => r.n)
  const rising = n.every((v, i) => i === 0 || v > n[i - 1])
  if (!rising) return null
  const counting = Number.isInteger(n[0]) && n[0] <= 1 && n.every((v, i) => i === 0 || v === n[i - 1] + 1)
  // 2021, 2022, 2023: calendar years, not ages.
  if (!unit && n.every(v => Number.isInteger(v) && v >= 1900 && v <= 2100)) return null
  // "Dev 0" is the first period, valued at its end.
  const from = n[0] === 0 ? 1 : 0
  const scaled = (months: number) => n.map(v => (v + from) * months)
  const loose = all.some(r => r.lead)
  if (unit === 'year') return { ages: scaled(12), counts: false, loose }
  if (unit === 'quarter') return { ages: scaled(3), counts: false, loose }
  if (unit === 'month') return n[0] === 0 && !counting ? null : { ages: counting ? scaled(1) : n, counts: false, loose }
  if (!counting) return { ages: n, counts: false, loose }
  return period ? { ages: scaled(period), counts: true, loose } : { ages: n, counts: true, loose }
}
