/**
 * The workspace's **apps** (docs/pcpa-project.md, "Tools and workflows in the
 * workspace"): a calculator, a Data Source or a saved workflow opened as a tab
 * beside the project's files, so a candidate checks a figure with the same
 * engine Apply's Tools runs while the R or Python code is open next to it.
 *
 * An app is not a file. Its tab is a path the file store never holds —
 * `tool:<slug>` or `workflow:<id>` — so it lives in the same tab strip and is
 * remembered with the open files (`workspaceTabs.ts`), and a result is put into
 * the project only when the candidate saves it, as a CSV under `output/`, where
 * the code reads it like any other table.
 */

import { toCsv, type CsvValue } from '../csv'
import type { ResultTable, ToolResult } from '../tools/types'

export type AppKind = 'tool' | 'workflow'

export interface AppRef {
  kind: AppKind
  /** A tool's slug, or a workflow's id. */
  id: string
}

const PREFIX: Record<AppKind, string> = { tool: 'tool:', workflow: 'workflow:' }

/** The tab path an app is opened under. */
export function appTab(ref: AppRef): string {
  return `${PREFIX[ref.kind]}${ref.id}`
}

/** The app a tab path names, or null for a file's path. */
export function parseAppTab(path: string): AppRef | null {
  for (const kind of ['tool', 'workflow'] as const) {
    if (path.startsWith(PREFIX[kind]) && path.length > PREFIX[kind].length) return { kind, id: path.slice(PREFIX[kind].length) }
  }
  return null
}

export const isAppTab = (path: string): boolean => parseAppTab(path) !== null

/* ------------------------------------------------------------ pinned apps */

const key = (attemptId: string) => `pcpa.apps.${attemptId}`

/** The apps the candidate added to this project, in the order they were added. */
export function loadApps(attemptId: string): AppRef[] {
  try {
    const parsed = JSON.parse(localStorage.getItem(key(attemptId)) ?? '[]') as unknown
    return Array.isArray(parsed) ? parsed.filter(isAppRef) : []
  } catch {
    return []
  }
}

export function saveApps(attemptId: string, apps: AppRef[]): void {
  try {
    localStorage.setItem(key(attemptId), JSON.stringify(apps))
  } catch { /* quota */ }
}

function isAppRef(v: unknown): v is AppRef {
  if (!v || typeof v !== 'object') return false
  const r = v as Record<string, unknown>
  return (r.kind === 'tool' || r.kind === 'workflow') && typeof r.id === 'string' && r.id.length > 0
}

/** Adds an app once; a second add leaves the list as it was. */
export function withApp(apps: readonly AppRef[], ref: AppRef): AppRef[] {
  return apps.some(a => a.kind === ref.kind && a.id === ref.id) ? [...apps] : [...apps, ref]
}

export function withoutApp(apps: readonly AppRef[], ref: AppRef): AppRef[] {
  return apps.filter(a => !(a.kind === ref.kind && a.id === ref.id))
}

/* ------------------------------------------------------ results as files */

const cell = (v: unknown): CsvValue => (typeof v === 'number' || typeof v === 'string' ? v : typeof v === 'boolean' ? String(v) : null)

function tableCsv(table: ResultTable): string {
  const keys = table.columns.map(c => c.key)
  const rows = table.rows.map(r => keys.map(k => cell(r[k])))
  if (table.footer) rows.push(keys.map(k => cell(table.footer![k])))
  return toCsv(table.columns.map(c => c.label || c.key), rows)
}

/**
 * A tool's result as a CSV the project's code can read: its table when it has
 * one, else its headline figures as `result,value` rows. Numbers unrounded.
 */
export function resultCsv(result: ToolResult): string {
  if (result.table) return tableCsv(result.table)
  return toCsv(['result', 'value'], result.tiles.map(t => [t.label, t.value]))
}

/**
 * Every calculation of a workflow run as one long CSV — step, result, value —
 * so one file carries the chain's figures in run order. A step that couldn't
 * run is left out.
 */
export function workflowCsv(steps: readonly { name: string; result: ToolResult | null }[]): string {
  const rows: CsvValue[][] = []
  for (const s of steps) {
    if (!s.result) continue
    for (const t of s.result.tiles) rows.push([s.name, t.label, t.value])
  }
  return toCsv(['step', 'result', 'value'], rows)
}

/** A file name from a title: lower case, words joined by hyphens. */
export function outputPath(title: string, taken: (path: string) => boolean): string {
  const base = title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '') || 'result'
  let path = `output/${base}.csv`
  for (let n = 2; taken(path); n++) path = `output/${base}-${n}.csv`
  return path
}
