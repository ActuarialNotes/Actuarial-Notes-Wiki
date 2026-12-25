/**
 * Updates (`/updates`, docs/updates.md): the weekly public post on what changed
 * in the app and the study notes. A post is two files in the vault's `Updates/`
 * folder, named by the week's Monday: the words (`2026-12-21.md`) and the
 * figures `scripts/weekly_update.py` counted (`2026-12-21.json`). This module
 * reads them into what the pages draw.
 *
 * **A post is public once its introduction is written.** The maintainer writes
 * that; until then the post is a draft, which a production build leaves out.
 *
 * Runs in the vite config as well as the app, so its imports are relative.
 * Pure and tested.
 */

import { pathToEntryRef, requirementDisplayName, wikiRoute } from './wikiRoutes'

export type UpdateKind = 'questions' | 'concepts' | 'readings' | 'syllabuses'
export type UpdateTally = Partial<Record<UpdateKind, number>>

/** The file `weekly_update.py count` writes. */
export interface UpdateCounts {
  week: string
  /** The last day counted: the Sunday, or earlier for a week that isn't over. */
  through: string
  corrected: { path: string; severity: string; exams: string[] }[]
  added: UpdateTally
  checked: UpdateTally
  /** How many of the pages checked were also added that week. */
  checkedNew: number
  exams: Record<string, { added: UpdateTally; checked: UpdateTally }>
}

export interface UpdateItem {
  title: string
  pro: boolean
  /** Markdown. */
  body: string
  /** The picture of marks under it: each row's marks, how many were earned, and its caption. */
  marks: { got: number; of: number; label: string }[]
}

export interface UpdateCorrection {
  path: string
  name: string
  kind: UpdateKind
  /** Its page in the app, absent for one that is no longer there. */
  to?: string
  /** The syllabus pages it is on. */
  exams: string[]
  before?: string
  now?: string
}

/** A tile of the post's picture: an exam_progress key and the words on it. */
export interface UpdateTile {
  examKey: string
  lines: string[]
}

export interface UpdatePost {
  week: string
  through: string
  draft: boolean
  title: string
  summary: string
  tiles: UpdateTile[]
  tilesLabel: string
  /** The maintainer's words. Markdown. */
  introduction: string
  lead: string
  items: UpdateItem[]
  /** The ones with a before and after first, in the post's order. */
  corrected: UpdateCorrection[]
  added: UpdateTally
  checked: UpdateTally
  checkedNew: number
  exams: Record<string, { added: UpdateTally; checked: UpdateTally }>
}

// ── Reading the files ────────────────────────────────────────────────────────

/** `## Heading` → its text, comments taken out. */
function sectionsOf(body: string): Record<string, string> {
  const parts = body.replace(/<!--[\s\S]*?-->/g, '').split(/^## (.+)$/m)
  const out: Record<string, string> = {}
  for (let i = 1; i < parts.length; i += 2) out[parts[i]!.trim()] = (parts[i + 1] ?? '').trim()
  return out
}

function subsections(text: string | undefined): { heading: string; body: string }[] {
  return (text ?? '').split(/^### /m).slice(1).map(block => {
    const end = block.indexOf('\n')
    return end < 0
      ? { heading: block.trim(), body: '' }
      : { heading: block.slice(0, end).trim(), body: block.slice(end + 1).trim() }
  })
}

/** `FSA-CP311` → CP over 311; `CAS-6=6I` → 6I. The key gives the colour. */
export function readTile(entry: string): UpdateTile {
  const [examKey = '', label] = entry.split('=').map(s => s.trim())
  const name = label || examKey.replace(/^(?:FSA|CIA|CAS)-/, '')
  const split = /^([A-Z]+)(\d+)$/.exec(name)
  return { examKey, lines: split ? [split[1]!, split[2]!] : [name] }
}

const MARKS_BLOCK = /```marks\n([\s\S]*?)```/

function readItem({ heading, body }: { heading: string; body: string }): UpdateItem {
  const pro = /\{Pro\}\s*$/.test(heading)
  const marks = (MARKS_BLOCK.exec(body)?.[1] ?? '').split('\n').flatMap(line => {
    const m = /^(\d+)\/(\d+)\s+(.+)$/.exec(line.trim())
    return m ? [{ got: Number(m[1]), of: Number(m[2]), label: m[3]! }] : []
  })
  return { title: heading.replace(/\s*\{Pro\}\s*$/, ''), pro, body: body.replace(MARKS_BLOCK, '').trim(), marks }
}

export function kindOfPath(path: string): UpdateKind {
  if (path.startsWith('questions/')) return 'questions'
  if (path.startsWith('Concepts/')) return 'concepts'
  return path.startsWith('Resources/') ? 'readings' : 'syllabuses'
}

/** What a page is called and where it is; a question's comes from the build, which has read it. */
export interface PageLookup {
  exists: (path: string) => boolean
  question: (path: string) => { name: string; to?: string } | null
}

function correctionPage(path: string, pages: PageLookup): { name: string; to?: string } {
  if (path.startsWith('questions/')) {
    return pages.question(path) ?? { name: path.split('/').pop()!.replace(/\.md$/, '') }
  }
  const ref = pathToEntryRef(path)
  const base = path.split('/').pop()!.replace(/\.md$/, '')
  const name = ref?.kind === 'exam' ? `${requirementDisplayName(base)} syllabus` : base
  return { name, to: ref && pages.exists(path) ? wikiRoute(ref) : undefined }
}

export function readUpdate(markdown: string, counts: UpdateCounts, pages: PageLookup): UpdatePost {
  const front = /^---\n([\s\S]*?)\n---\n?/.exec(markdown)
  const fields: Record<string, string> = {}
  for (const line of (front?.[1] ?? '').split('\n')) {
    const m = /^(\w+):\s*(.*)$/.exec(line)
    if (m) fields[m[1]!] = m[2]!.trim().replace(/^"(.*)"$/, '$1')
  }
  const sections = sectionsOf(markdown.slice(front?.[0].length ?? 0))
  const introduction = sections['Introduction'] ?? ''

  const counted = new Map(counts.corrected.map(c => [c.path, c]))
  const written = subsections(sections['Corrected']).flatMap(({ heading, body }) => {
    const page = counted.get(heading)
    if (!page) return []
    counted.delete(heading)
    return [{ page, before: /^- Before: (.+)$/m.exec(body)?.[1], now: /^- Now: (.+)$/m.exec(body)?.[1] }]
  })
  const corrected = [...written, ...[...counted.values()].map(page => ({ page, before: undefined, now: undefined }))]
    .map(({ page, before, now }) => ({
      path: page.path, kind: kindOfPath(page.path), exams: page.exams, before, now, ...correctionPage(page.path, pages),
    }))

  return {
    week: counts.week,
    through: counts.through,
    draft: !introduction,
    title: fields.title ?? '',
    summary: fields.summary ?? '',
    tiles: (fields.tiles ?? '').split(',').map(s => s.trim()).filter(Boolean).map(readTile),
    tilesLabel: fields.tiles_label ?? '',
    introduction,
    lead: sections['Lead'] ?? '',
    items: subsections(sections['In the app']).map(readItem),
    corrected,
    added: counts.added,
    checked: counts.checked,
    checkedNew: counts.checkedNew,
    exams: counts.exams,
  }
}

// ── What the pages say ───────────────────────────────────────────────────────

const KIND_ORDER: readonly UpdateKind[] = ['questions', 'concepts', 'readings', 'syllabuses']
const KIND_WORD: Record<UpdateKind, [one: string, many: string]> = {
  questions: ['question', 'questions'],
  concepts: ['concept', 'concepts'],
  readings: ['reading', 'readings'],
  syllabuses: ['syllabus page', 'syllabus pages'],
}

export function tallyTotal(tally: UpdateTally): number {
  return KIND_ORDER.reduce((n, k) => n + (tally[k] ?? 0), 0)
}

/** "147 questions, 5 concepts, 1 reading". */
export function tallyLine(tally: UpdateTally): string {
  return KIND_ORDER.flatMap(k => {
    const n = tally[k] ?? 0
    return n > 0 ? [`${n.toLocaleString('en-US')} ${KIND_WORD[k][n === 1 ? 0 : 1]}`] : []
  }).join(', ')
}

/** One row per kind, for the fact-checked table. */
export function tallyRows(tally: UpdateTally): { label: string; count: number }[] {
  return KIND_ORDER.flatMap(k => {
    const count = tally[k] ?? 0
    const word = KIND_WORD[k][1]
    return count > 0 ? [{ label: word[0]!.toUpperCase() + word.slice(1), count }] : []
  })
}

const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']

/** The whole week, Monday to Sunday: "Dec 21 – 27, 2026", "Dec 28, 2026 – Jan 3, 2027". */
export function weekLabel(week: string): string {
  const from = new Date(`${week}T00:00:00Z`)
  const to = new Date(from.getTime() + 6 * 86_400_000)
  const day = (d: Date) => `${MONTHS[d.getUTCMonth()]} ${d.getUTCDate()}`
  const [y1, y2] = [from.getUTCFullYear(), to.getUTCFullYear()]
  if (y1 !== y2) return `${day(from)}, ${y1} – ${day(to)}, ${y2}`
  return `${day(from)} – ${from.getUTCMonth() === to.getUTCMonth() ? to.getUTCDate() : day(to)}, ${y2}`
}

/** "Exam INV-201 (SOA)" → "INV-201"; "ACIA Capstone Exam" → "ACIA Capstone". */
function examCode(page: string): string {
  return requirementDisplayName(page).replace(/^Exam\s+|\s+Exam$/g, '')
}

const KIND_LABEL: Record<UpdateKind, string> = {
  questions: 'Question', concepts: 'Concept', readings: 'Reading', syllabuses: 'Syllabus page',
}

/** Under a correction's name: what it is and which exams it is on, three at most. */
export function correctionWhere(c: Pick<UpdateCorrection, 'kind' | 'exams'>): string {
  // A question's and a syllabus's own name says its exam.
  if (c.kind === 'questions' || c.kind === 'syllabuses' || c.exams.length === 0) return KIND_LABEL[c.kind]
  const codes = c.exams.map(examCode)
  const shown = codes.slice(0, 3).join(', ')
  const lead = codes.length > 1 ? 'Exams' : 'Exam'
  return `${KIND_LABEL[c.kind]} · ${lead} ${shown}${codes.length > 3 ? ' and others' : ''}`
}

export interface UpdateExamRow {
  page: string
  name: string
  to: string
  added: UpdateTally
}

/** The exams that gained pages, the most first. */
export function addedByExam(post: Pick<UpdatePost, 'exams'>): UpdateExamRow[] {
  return Object.entries(post.exams)
    .filter(([, t]) => tallyTotal(t.added) > 0)
    .map(([page, t]) => ({ page, name: requirementDisplayName(page), to: wikiRoute({ kind: 'exam', name: page }), added: t.added }))
    .sort((a, b) => tallyTotal(b.added) - tallyTotal(a.added) || a.name.localeCompare(b.name))
}

/** The post's study-note half for one exam's page (`Exam 5 (CAS)`), or every exam's with none. */
export function updateNotes(post: UpdatePost, examPage: string | null): {
  corrected: UpdateCorrection[]
  added: UpdateTally
  checked: UpdateTally
  checkedNew: number
  exams: UpdateExamRow[]
} {
  if (!examPage) {
    return { corrected: post.corrected, added: post.added, checked: post.checked, checkedNew: post.checkedNew, exams: addedByExam(post) }
  }
  const own = post.exams[examPage]
  return {
    corrected: post.corrected.filter(c => c.exams.includes(examPage)),
    added: own?.added ?? {},
    checked: own?.checked ?? {},
    checkedNew: 0,
    exams: addedByExam({ exams: own ? { [examPage]: own } : {} }),
  }
}

/** "52 corrected · 2,793 added · 2,831 fact checked", leaving out a zero. */
export function updateFigures(post: Pick<UpdatePost, 'corrected' | 'added' | 'checked'>): string {
  const figures: [number, string][] = [
    [post.corrected.length, 'corrected'], [tallyTotal(post.added), 'added'], [tallyTotal(post.checked), 'fact checked'],
  ]
  return figures.filter(([n]) => n > 0).map(([n, word]) => `${n.toLocaleString('en-US')} ${word}`).join(' · ')
}

// ── The static page ──────────────────────────────────────────────────────────

/** A post as plain markdown, for the page a crawler reads (lib/seoPrerender.ts). */
export function updateMarkdown(post: UpdatePost): string {
  const link = (name: string, to?: string) => (to ? `[${name}](${to})` : name)
  return [
    weekLabel(post.week),
    post.introduction,
    post.lead,
    post.items.length ? '## In the app' : '',
    ...post.items.flatMap(i => [`### ${i.title}`, i.body]),
    '## In the study notes',
    updateFigures(post),
    post.corrected.length ? '### Corrected' : '',
    post.corrected.map(c => `- ${link(c.name, c.to)}${c.before && c.now ? `. Before: ${c.before} Now: ${c.now}` : ''}`).join('\n'),
    post.exams && addedByExam(post).length ? '### Added' : '',
    addedByExam(post).map(e => `- ${link(e.name, e.to)}: ${tallyLine(e.added)}`).join('\n'),
  ].filter(Boolean).join('\n\n')
}
