/**
 * **What a file was read as** (docs/workflows.md, "Your data, as a CSV"): the
 * step between a table of cells (`workflowCsv.ts`) and a workflow. It says what
 * the file is, what was left out of it, and what it leaves open.
 *
 * Nothing that could be read two ways is chosen here. Each such thing is a
 * `Question`, and the table carries the reader's answer (`answer`), so changing
 * it later changes every step that uses the file. Pure and tested.
 */

import { listed } from './toolTemplate'
import { readNumber } from './tools'
import { PERIODS, ageNumber, readAges } from './triangleAges'
import { agesOf, columnKind, putBack, putTitleBack, readCsvFile, staircase, triangleShaped, type ClaimsBasis, type CsvList, type CsvParse, type CsvTable } from './workflowCsv'

const plain = (s: string) => s.toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim()

const ORIGIN = /^((accident|acc|policy|underwriting|uw|origin|report|loss|exposure|fiscal) )?(year|yr|quarter|qtr|half year)$|^(ay|py|uy|uwy|ry|origin|origin period|accident period|cohort)$/
const AGE = /^(dev|development|age|lag|maturity)( (age|lag|period|month|months|year|years|quarter|quarters|qtr|mo|mos|yr|in months|in years))?$|^(months|mths)( of development)?$|^age (at|in) .*$/

/** The columns of a list with a row for each year and age, or null when it isn't one. */
function listOf(table: CsvTable): CsvList | null {
  const names = table.columns.map(plain)
  const only = (test: RegExp) => {
    const found = names.flatMap((n, j) => (test.test(n) ? [j] : []))
    return found.length === 1 ? found[0] : -1
  }
  const origin = only(ORIGIN)
  const age = only(AGE)
  if (origin < 0 || age < 0 || origin === age) return null
  const amounts = names.flatMap((_, j) => (j !== origin && j !== age && columnKind(table, j) === 'number' ? [j] : []))
  if (!amounts.length || table.rows.some(r => !r[origin] || ageNumber(r[age]) === null)) return null
  return { columns: table.columns, rows: table.rows, origin, age, amounts }
}

/** An age from a list as a header, with the unit its column's name gives: "Development Month" and 12 is "12 mo". */
function ageHeader(cell: string, column: string): string {
  if (!/^\d+(\.\d+)?$/.test(cell)) return cell
  const unit = /\b(months?|mos?|mths)\b/.test(plain(column)) ? ' mo' : /\b(quarters?|qtr)\b/.test(plain(column)) ? ' qtr' : /\b(years?|yr)\b/.test(plain(column)) ? ' yr' : ''
  return cell + unit
}

const spot = (list: CsvList, row: readonly string[]) => `${row[list.origin]}\u0000${ageNumber(row[list.age])}`

/** The first two rows of a list that give the same year and age, which leaves no one amount to put there. */
function twice(list: CsvList): string[] | undefined {
  const seen = new Set<string>()
  return list.rows.find(r => seen.size === seen.add(spot(list, r)).size)
}

/** The triangle a list makes of one of its amounts, or null when it doesn't make one. */
function pivot(table: CsvTable, list: CsvList, amount: number): CsvTable | null {
  if (twice(list)) return null
  const heads = new Map(list.rows.map(r => [ageNumber(r[list.age])!, ageHeader(r[list.age], list.columns[list.age])] as const))
  const ages = [...heads.keys()].sort((a, b) => a - b)
  const origins = [...new Set(list.rows.map(r => r[list.origin]))]
  if (origins.every(o => /^\d{4}\b/.test(o))) origins.sort()
  const cells = new Map(list.rows.map(r => [spot(list, r), r[amount]] as const))
  const made: CsvTable = {
    name: table.name,
    columns: [list.columns[list.origin], ...ages.map(a => heads.get(a)!)],
    rows: origins.map(o => [o, ...ages.map(a => cells.get(`${o}\u0000${a}`) ?? '')]),
    ...(table.left ? { left: table.left } : {}),
    ...(table.above ? { above: table.above } : {}),
    ...(table.period ? { period: table.period } : {}),
    ...(table.claims ? { claims: table.claims } : {}),
    list: { ...list, amount },
  }
  // A list by year and age that is full to the corner is some other table: deaths, or rates, by age.
  return triangleShaped(made) && staircase(made.rows) ? made : null
}

/** Does a name say paid or reported? Neither when it says both. */
function claimsIn(...texts: readonly string[]): ClaimsBasis | undefined {
  const text = texts.map(plain).join(' ')
  const paid = /\bpaid\b/.test(text) && !/\bunpaid\b/.test(text)
  const reported = /\b(reported|incurred)\b/.test(text)
  // "Reported counts" is of claims, and no amount.
  if (paid === reported || /\b(counts?|numbers?|cwp|cnt)\b/.test(text)) return undefined
  return paid ? 'paid' : 'reported'
}

/** What the file itself says its claims are, by the amount's own column, else its title, its headers and its name. */
export function claimsSaid(table: CsvTable): ClaimsBasis | undefined {
  const amount = table.list?.amount
  const own = amount === undefined ? undefined : claimsIn(table.list!.columns[amount])
  return own ?? claimsIn(...(table.above ?? []).flat(), table.columns[0], table.name)
}

const withClaims = (table: CsvTable): CsvTable => {
  const { claims: _claims, ...rest } = table
  const said = triangleShaped(table) ? claimsSaid(table) : undefined
  return said ? { ...rest, claims: said } : rest
}

/** Read a table as the triangle it is, or the one it lists. */
export function interpret(table: CsvTable): CsvTable {
  if (triangleShaped(table)) return withClaims(table)
  const list = listOf(table)
  if (!list || !pivot(table, list, list.amounts[0])) return table
  if (list.amounts.length > 1) return { ...table, list }
  return withClaims(pivot(table, list, list.amounts[0])!)
}

/** Read a chosen file, and what it is. */
export async function readDataFile(file: Pick<File, 'name' | 'text'>): Promise<CsvParse> {
  const read = await readCsvFile(file)
  return read.ok ? { ok: true, table: interpret(read.table) } : read
}

/** A triangle made from a list, back as the list the file has. */
export function keepAsList(table: CsvTable): CsvTable {
  if (!table.list) return table
  return { name: table.name, columns: table.list.columns, rows: table.list.rows, ...(table.left ? { left: table.left } : {}), ...(table.above ? { above: table.above } : {}) }
}

/** Undo one thing done as the file was read (`notesOf`), and read what is there now. */
export function undoNote(table: CsvTable, kind: Note['kind']): CsvTable {
  if (kind === 'list') return keepAsList(table)
  const { amounts, ...rest } = table
  const filed: CsvTable = table.list ? keepAsList(table) : { ...rest, rows: asFiled(table) }
  if (kind === 'title') return interpret(putTitleBack(filed))
  const back = putBack(filed)
  if (table.list) return interpret(back)
  return amounts ? answer(back, { running: amounts === 'running' }) : back
}

// ─── What the file leaves open ───────────────────────────────────────────────

/** Which of a list's amounts; how long a period is; whether a row's amounts are running totals; paid or reported. */
export type Question = 'amount' | 'period' | 'running' | 'claims'

const num = (cell: string) => readNumber(cell, false)

/** The rows as the file has them, before anything was added up. */
const asFiled = (table: CsvTable) => (typeof table.amounts === 'object' ? table.amounts.each : table.rows)

/** Where an amount is below the one before it on its row: "2021 falls from 300 to 250". */
export function fall(table: CsvTable): { origin: string; from: string; to: string } | null {
  for (const row of asFiled(table)) {
    for (let j = 2; j < row.length; j++) {
      const [a, b] = [num(row[j - 1]), num(row[j])]
      if (a !== null && b !== null && b < a) return { origin: row[0], from: row[j - 1], to: row[j] }
    }
  }
  return null
}

/** What a file asks of the reader, in the order it is asked. */
export function questionsFor(table: CsvTable): Question[] {
  if (table.list && table.list.amount === undefined) return ['amount']
  const ages = agesOf(table)
  if (!ages) return []
  return [
    ...(table.list && table.list.amounts.length > 1 ? ['amount' as const] : []),
    ...(ages.counts ? ['period' as const] : []),
    ...(fall(table) ? ['running' as const] : []),
    'claims',
  ]
}

/** The ones with no answer yet. */
export function unanswered(table: CsvTable): Question[] {
  return questionsFor(table).filter(q => (q === 'amount' ? table.list!.amount === undefined : q === 'period' ? !table.period : q === 'running' ? !table.amounts : !table.claims))
}

const tidySum = (n: number) => String(Number(n.toPrecision(14)))

/** Each row added up along the ages. A blank ends the row's sum: what follows it can't be known. */
function addUp(rows: readonly string[][]): string[][] {
  return rows.map(row => {
    let sum: number | null = 0
    return row.map((cell, j) => {
      if (j === 0) return cell
      const n = num(cell)
      sum = sum === null || n === null ? null : sum + n
      return sum === null ? '' : tidySum(sum)
    })
  })
}

export type Answer =
  | { amount: number }
  | { period: number }
  | { running: boolean }
  | { claims: ClaimsBasis }

/** A table with one of its questions answered. A new amount is a new triangle, so what was said of the last one's figures goes. */
export function answer(table: CsvTable, a: Answer): CsvTable {
  if ('amount' in a) return table.list ? withClaims(pivot(table, table.list, a.amount) ?? table) : table
  if ('period' in a) return { ...table, period: a.period }
  if ('claims' in a) return { ...table, claims: a.claims }
  const rows = asFiled(table)
  return a.running ? { ...table, rows, amounts: 'running' } : { ...table, rows: addUp(rows), amounts: { each: rows } }
}

/**
 * A file put in another's place, with the answers given for the last one: the
 * same figures a quarter later aren't asked about again. What the new file
 * says for itself wins, and so does a triangle where there was none.
 */
export function carryAnswers(was: CsvTable, now: CsvTable): CsvTable {
  let next = now
  const amount = was.list?.amount
  if (next.list && next.list.amounts.length > 1 && amount !== undefined) {
    const same = next.list.amounts.find(j => next.list!.columns[j] === was.list!.columns[amount])
    if (same !== undefined) next = answer(next, { amount: same })
  }
  if (!triangleShaped(next) || !triangleShaped(was)) return next
  if (agesOf(next)!.counts && was.period) next = answer(next, { period: was.period })
  if (fall(next) && was.amounts) next = answer(next, { running: was.amounts === 'running' })
  // Amounts for each period that happen not to fall this time are still amounts for each period.
  else if (typeof was.amounts === 'object') next = answer(next, { running: false })
  if (!next.claims && was.claims) next = answer(next, { claims: was.claims })
  return next
}

// ─── What it was read as, in words ───────────────────────────────────────────

const count = (n: number, one: string) => `${n.toLocaleString('en-US')} ${one}${n === 1 ? '' : 's'}`

/** What a triangle's rows are, by the header over them: "3 accident years". */
function originsText(table: CsvTable): string {
  const name = plain(table.columns[0])
  const short: Record<string, string> = { ay: 'accident year', py: 'policy year', uy: 'underwriting year', uwy: 'underwriting year', ry: 'report year', yr: 'year' }
  return count(table.rows.length, short[name] ?? (/^[a-z]+( [a-z]+)? (year|quarter|month)$|^(year|quarter|month)$/.test(name) ? name : 'row'))
}

export interface Reading { title: string; detail: string }

/** What a file was read as: "A claims triangle", "3 accident years, ages 12 to 36 months". */
export function readingOf(table: CsvTable): Reading {
  const ages = agesOf(table)
  if (ages) {
    const [first, last] = [ages.ages[0], ages.ages[ages.ages.length - 1]]
    const across = ages.counts && !table.period ? `${ages.ages.length} development periods` : `ages ${first} to ${last} months`
    return { title: 'A claims triangle', detail: `${originsText(table)}, ${across}` }
  }
  if (table.list) return { title: 'A list of claims by year and age', detail: `${count(table.rows.length, 'row')}, ${count(table.columns.length, 'column')}` }
  return { title: 'A table', detail: `${count(table.rows.length, 'row')}, ${count(table.columns.length, 'column')}` }
}

/** One thing done to a file as it was read, and the way to undo it. */
export interface Note { kind: 'title' | 'total' | 'list'; text: string; undo: string }

/** What was left out of a file or changed in it, a sentence each. */
export function notesOf(table: CsvTable): Note[] {
  const notes: Note[] = []
  const { above = [], left = [], list } = table
  if (above.length) {
    const first = above[0].filter(c => c !== '').join(' ')
    notes.push({ kind: 'title', text: above.length === 1 ? `Left out the title, “${first}”.` : `Left out ${above.length} rows above the headers, from “${first}”.`, undo: 'Put it back' })
    if (above.length > 1) notes[0].undo = 'Put them back'
  }
  if (left.length) {
    const label = left[0].find(c => c !== '')
    notes.push(left.length === 1
      ? { kind: 'total', text: `Left out the ${label} row, so it isn’t counted with the others.`, undo: 'Put it back' }
      : { kind: 'total', text: `Left out ${left.length} total rows, so they aren’t counted with the others.`, undo: 'Put them back' })
  }
  if (list?.amount !== undefined && triangleShaped(table)) {
    notes.push({ kind: 'list', text: `Turned ${count(list.rows.length, 'row')} of ${listed([list.origin, list.age, list.amount].map(j => list.columns[j]))} into a triangle.`, undo: 'Keep it as a list' })
  }
  return notes
}

/** Why a list by year and age couldn't be made a triangle, in a sentence. */
export function whyNoTriangle(table: CsvTable): string | null {
  if (triangleShaped(table) || table.list) return null
  const list = listOf(table)
  const row = list && twice(list)
  return row ? `It has more than one row for ${row[list.origin]} at ${row[list.age]}, so it can’t be read as one triangle.` : null
}

const EVERY = (months: number) => PERIODS.find(p => p.months === months)?.every ?? `${months} months`

/** What the reader said of a triangle, for the brief: "The claims are paid. Each period is a year." */
export function answersText(table: CsvTable): string {
  if (!triangleShaped(table)) return ''
  const ages = readAges(table.columns.slice(1), table.period)
  return [
    table.claims === 'paid' || table.claims === 'reported' ? `The claims are ${table.claims}.` : table.claims === 'other' ? 'The figures are neither paid nor reported claims.' : '',
    ages?.counts && table.period ? `Each development period is a ${EVERY(table.period)}.` : '',
    typeof table.amounts === 'object' ? 'The file has each period’s own amount, and they are added up here.' : '',
  ].filter(Boolean).join(' ')
}
