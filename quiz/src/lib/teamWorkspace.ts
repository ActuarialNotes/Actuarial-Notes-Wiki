/**
 * A team project's **workspace** (docs/team-projects.md, "The workspace"):
 * the PCPA simulator's R, Python and spreadsheet panes, one shared set of
 * files per project, kept with the team (`team_files`) so every teammate
 * opens the same scripts.
 *
 * Because the files are synced, what comes *in* is the part that needs rules.
 * The agreements keep partner data off our servers, so this module decides
 * what an import may be:
 *
 * - **Scripts and notes** (R, Python, Markdown) go straight into `code/`.
 * - **Anything else** (a CSV, a workbook, a picture) is data, and must be
 *   filed under one of the project's **public** sources, or as the team's
 *   own work. It lands in `public/<source>/`, and `public/SOURCES.md` records
 *   which file came from where, who brought it in and when.
 * - **Shared-agreement and City data is never an option**: those sources are
 *   not offered, and the dialog says to keep them on the team's own machines.
 * - **A file too large to sync is refused**, so every teammate sees the same
 *   workspace.
 *
 * Pure and tested.
 */

import { fileKind, normalizePath } from './pcpaAttempt'
import { MAX_SYNCED_CHARS, TEAM_WORKSPACE_PREFIX, teamProjectOf } from './project/syncLimits'
import type { TeamDataSource } from './teamProjects'

export { TEAM_WORKSPACE_PREFIX }

/** A team workspace's id in the file store: never an attempt's, which are uuids. */
export function teamWorkspaceId(projectId: string): string {
  return `${TEAM_WORKSPACE_PREFIX}${projectId}`
}

export const teamProjectOfWorkspace = teamProjectOf

/** Where imported data lives, and the log of where it came from. */
export const PUBLIC_FOLDER = 'public'
export const SOURCES_LOG = `${PUBLIC_FOLDER}/SOURCES.md`
/** The choice for a file the team made itself (a chart, a table of its own results). */
export const OWN_WORK = 'own-work'

/**
 * The largest file an import takes, in bytes. A synced file is stored as text,
 * or as base64 (4 characters per 3 bytes) when it isn't text.
 */
export function maxImportBytes(isText: boolean): number {
  return isText ? MAX_SYNCED_CHARS : Math.floor((MAX_SYNCED_CHARS * 3) / 4)
}

const CODE_KINDS = new Set(['r', 'python', 'markdown'])

export type ImportKind = 'code' | 'data'

/** Whether a file is a script or note (straight in) or data (needs a source). */
export function importKind(name: string): ImportKind {
  return CODE_KINDS.has(fileKind(name)) ? 'code' : 'data'
}

/** The sources a data file may be filed under: the project's public ones, then the team's own work. */
export function importChoices(sources: TeamDataSource[]): { id: string; label: string; url?: string }[] {
  return [
    ...sources.filter(s => s.tier === 'public').map(s => ({ id: s.id, label: s.name, url: s.url })),
    { id: OWN_WORK, label: 'Our own work, made from public data' },
  ]
}

/** The sources that can never be imported, named so the dialog can say which. */
export function neverImported(sources: TeamDataSource[]): TeamDataSource[] {
  return sources.filter(s => s.tier === 'shared-agreement' || s.tier === 'city' || s.tier === 'to-confirm')
}

function safeName(name: string): string {
  const base = name.split(/[\\/]/).pop() ?? 'file'
  const dot = base.lastIndexOf('.')
  const stem = (dot > 0 ? base.slice(0, dot) : base).replace(/[^\w.-]+/g, '_').replace(/^_+|_+$/g, '') || 'file'
  const ext = dot > 0 ? base.slice(dot + 1).replace(/[^\w]+/g, '').toLowerCase() : 'txt'
  return `${stem}.${ext || 'txt'}`
}

/** A path not taken yet: `name.csv`, then `name-2.csv`, `name-3.csv`… */
export function freePath(folder: string, name: string, taken: (path: string) => boolean): string {
  const file = safeName(name)
  const dot = file.lastIndexOf('.')
  const stem = file.slice(0, dot)
  const ext = file.slice(dot)
  let candidate = normalizePath(`${folder}/${file}`)!
  for (let n = 2; taken(candidate); n++) candidate = normalizePath(`${folder}/${stem}-${n}${ext}`)!
  return candidate
}

export interface ImportFile {
  name: string
  size: number
  isText: boolean
}

export type ImportResult =
  | { name: string; ok: true; path: string; kind: ImportKind }
  | { name: string; ok: false; reason: string }

/**
 * Where each file goes, or why it can't come in. `source` is the choice for
 * the data files in the batch (a public source's id, or `OWN_WORK`); with no
 * source, a data file is refused.
 */
export function planImport(
  files: ImportFile[],
  source: string | null,
  sources: TeamDataSource[],
  taken: (path: string) => boolean,
): ImportResult[] {
  const allowed = new Set(importChoices(sources).map(c => c.id))
  const planned = new Set<string>()
  const isTaken = (p: string) => taken(p) || planned.has(p)
  return files.map(file => {
    if (file.size > maxImportBytes(file.isText)) {
      const mb = (maxImportBytes(file.isText) / 1_000_000).toFixed(1)
      return { name: file.name, ok: false, reason: `Larger than ${mb} MB, too large to keep with the team.` }
    }
    const kind = importKind(file.name)
    if (kind === 'code') {
      const path = freePath('code', file.name, isTaken)
      planned.add(path)
      return { name: file.name, ok: true, path, kind }
    }
    if (!source || !allowed.has(source)) {
      return { name: file.name, ok: false, reason: 'Choose the public source it comes from.' }
    }
    const path = freePath(`${PUBLIC_FOLDER}/${source}`, file.name, isTaken)
    planned.add(path)
    return { name: file.name, ok: true, path, kind }
  })
}

/** The log's heading, written the first time data comes in. */
export const SOURCES_LOG_HEADER = [
  '# Where this data came from',
  '',
  'Every file under public/ was imported from a public source, or is the team\'s own work.',
  'Shared data (the partner\'s records) is never kept in this workspace.',
  '',
  '| File | Source | Imported by | Date |',
  '| --- | --- | --- | --- |',
  '',
].join('\n')

/** The log with one row per data file just imported. */
export function appendSourcesLog(
  current: string | null,
  imported: { path: string }[],
  source: { label: string; url?: string },
  who: string,
  day: string,
): string {
  const cell = (s: string) => s.replace(/\|/g, '\\|').replace(/\n/g, ' ')
  const where = source.url ? `[${cell(source.label)}](${source.url})` : cell(source.label)
  const rows = imported.map(f => `| ${cell(f.path)} | ${where} | ${cell(who || 'A member')} | ${day} |`)
  const base = current && current.trim() ? current.replace(/\n*$/, '\n') : SOURCES_LOG_HEADER
  return base + rows.join('\n') + '\n'
}

/** What a new team workspace opens with: a note on what belongs here. */
export function teamSeedFiles(projectTitle: string): { path: string; text: string; readOnly: boolean; updatedAt: number }[] {
  return [{
    path: 'code/README.md',
    readOnly: false,
    updatedAt: Date.now(),
    text: [
      `# ${projectTitle}`,
      '',
      'This workspace is shared with your team: every file here is kept with the project.',
      '',
      '- Scripts and notes go in code/.',
      '- Public data you import goes in public/, filed under its source (see public/SOURCES.md).',
      '- Shared data from the partner never goes here. Keep it on your own machine and delete it at handover.',
      '',
    ].join('\n'),
  }]
}
