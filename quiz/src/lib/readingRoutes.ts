// Readings in the daily study plan (docs/study-plan-generation.md, "Readings").
//
// The plan schedules concepts; this module says which of the exam's readings
// to read for a day's new ones. Nothing is scheduled on its own: the Read step
// on Today's card is derived from the day's Learn concepts.
//
// Two halves:
//
//   1. `buildReadingRoutes` runs at bundle time (`virtual:reading-routes` in
//      `vite.config.ts`). For every exam page it lists the readings on the
//      current syllabus and, under each of a reading's own `##` divisions, the
//      syllabus concepts tied to it. A concept is tied to a division two ways,
//      both already written in the vault:
//        - the reading's resource page links the concept under that heading;
//        - the concept page was fact checked against that reading, and the
//          citation names the chapter ("Werner & Modlin, Basic Ratemaking,
//          Ch. 6 p. 94") whose heading the resource page carries.
//      A concept neither names has no reading. Nothing is guessed from the
//      syllabus's task codes: they tie a concept to a whole book.
//
//   2. `dayReadings` runs in the app: the fewest readings that cover a day's
//      concepts (a greedy cover, as `scripts/verify_route.py` packs its
//      packets), leaving out what the reader has already ticked as read.
//
// A link on a resource page is a mention, not always the place a concept is
// taught, so the cover can pick a reading that only names a concept. Exam 6C
// is where that shows most (docs/study-plan-generation.md lists it as open).
//
// Imports are relative, not `@/`-aliased: the vite config pulls this module
// into its own Node graph, as it does `storeBooks.ts`.

import { extractSourceMaterial } from './sourceMaterial'

// ── The build-time half ──────────────────────────────────────────────────────

/** One of a reading's own divisions, and the syllabus concepts tied to it. */
export interface ReadingSection {
  /** The `##` heading as the resource page writes it: "6 Losses and LAE". */
  heading: string
  /** Concept page names, in the order the page links them. */
  concepts: string[]
}

export interface ExamReading {
  /** The resource page's name. */
  name: string
  /** `Title` from its front matter, else the name. */
  title: string
  /** The page's repo path: "Resources/Books/Basic Ratemaking (Werner - 2016).md". */
  path: string
  /** Divisions with at least one syllabus concept, in page order. */
  sections: ReadingSection[]
}

/** Exam page name ("Exam 6C (CAS)") → its readings, in Source Material order. */
export type ReadingRoutes = Record<string, ExamReading[]>

export interface ExamPageInput {
  /** File name without `.md`. */
  name: string
  markdown: string
  /** Readings the syllabus has retired (`retiredReadings`), which the page keeps for the record. */
  dropped?: readonly string[]
}

export interface ResourcePageInput {
  name: string
  path: string
  title?: string
  /** The page's markdown, front matter included or not. */
  markdown: string
}

export interface ConceptPageInput {
  name: string
  /** `verification.sources` from its front matter. */
  sources: readonly string[]
}

const LINK_RE = /\[\[([^\]|#]+?)(?:#[^\]|]*?)?(?:\\?\|[^\]]*)?\]\]/g

/** Every wiki-link target in a piece of markdown, as a bare page name, in order. */
export function linkedNames(md: string): string[] {
  const out: string[] = []
  for (const m of md.matchAll(LINK_RE)) {
    const target = m[1].trim()
    const name = target.includes('/') ? target.split('/').pop()!.trim() : target
    if (name) out.push(name)
  }
  return out
}

/** Divisions that are about the page, not the document: never a place to read a concept. */
const NOT_A_DIVISION = new Set(['related readings', 'sources', 'changes', 'bibliography', 'references'])

/** A resource page's `##` divisions with the markdown under each. */
export function pageDivisions(md: string): { heading: string; body: string }[] {
  const text = md.replace(/^---\n[\s\S]*?\n---\n/, '')
  const out: { heading: string; body: string }[] = []
  let current: { heading: string; lines: string[] } | null = null
  const close = () => {
    if (current && !NOT_A_DIVISION.has(current.heading.toLowerCase())) {
      out.push({ heading: current.heading, body: current.lines.join('\n') })
    }
  }
  for (const line of text.split('\n')) {
    const h = /^##\s+(.+?)\s*$/.exec(line)
    if (h) {
      close()
      current = { heading: h[1], lines: [] }
    } else if (current) {
      current.lines.push(line)
    }
  }
  close()
  return out
}

const STOP_WORDS = new Set([
  'a', 'an', 'and', 'the', 'of', 'for', 'in', 'on', 'to', 'with', 'using', 'its',
  'et', 'al', 'ed', 'eds', 'vol', 'no',
])

function words(text: string): string[] {
  return text.toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim().split(' ').filter(Boolean)
}

/**
 * Whether a fact-check citation names this reading: every word of the page's
 * title (its name less the `(Author - Year)` tail) is in the citation. The
 * rule `matchSourcePage` in `lib/factCheckSources.ts` keeps, restated here
 * because that module can't be loaded by the vite config.
 */
export function citationNames(citation: string, readingName: string): boolean {
  const work = readingName.replace(/\s*\([^()]*\)\s*$/, '').trim() || readingName
  const required = words(work).filter(w => !STOP_WORDS.has(w))
  if (required.length === 0) return false
  if (required.length === 1 && required[0].length < 5) return false
  const cited = new Set(words(citation))
  return required.every(w => cited.has(w))
}

/** The chapter numbers a citation names: "Ch. 6 p. 94", "Chapters 3 and 4" → the first of each run. */
export function citedChapters(citation: string): number[] {
  const out: number[] = []
  for (const m of citation.matchAll(/\bCh(?:apters?|s)?\.?\s*(\d{1,2})\b/gi)) {
    const n = Number(m[1])
    if (!out.includes(n)) out.push(n)
  }
  return out
}

/** The division a chapter number names: "6 Losses and LAE", "Chapter 6: …". */
function chapterHeading(headings: readonly string[], chapter: number): string | undefined {
  const re = new RegExp(`^(?:chapter\\s+)?${chapter}(?![\\d.])\\b`, 'i')
  return headings.find(h => re.test(h))
}

export function buildReadingRoutes(
  exams: readonly ExamPageInput[],
  resources: readonly ResourcePageInput[],
  concepts: readonly ConceptPageInput[],
): ReadingRoutes {
  const resourceByName = new Map(resources.map(r => [r.name.toLowerCase(), r]))
  const conceptByName = new Map(concepts.map(c => [c.name.toLowerCase(), c]))
  const divisionsOf = new Map<string, { heading: string; links: string[] }[]>()
  const divisions = (r: ResourcePageInput) => {
    let d = divisionsOf.get(r.name)
    if (!d) {
      d = pageDivisions(r.markdown).map(s => ({ heading: s.heading, links: linkedNames(s.body) }))
      divisionsOf.set(r.name, d)
    }
    return d
  }

  const routes: ReadingRoutes = {}
  for (const exam of exams) {
    const { markdown, entries } = extractSourceMaterial(exam.markdown)
    // The syllabus's concepts: every concept page the exam page links.
    const syllabus = new Map<string, string>()
    for (const name of linkedNames(markdown)) {
      const concept = conceptByName.get(name.toLowerCase())
      if (concept) syllabus.set(concept.name.toLowerCase(), concept.name)
    }
    if (syllabus.size === 0) continue
    const dropped = new Set((exam.dropped ?? []).map(n => n.toLowerCase()))

    const readings: ExamReading[] = []
    for (const entry of entries) {
      const page = resourceByName.get(entry.name.toLowerCase())
      if (!page || dropped.has(page.name.toLowerCase())) continue
      const sections = divisions(page).map(d => {
        const seen = new Set<string>()
        const names: string[] = []
        for (const link of d.links) {
          const key = link.toLowerCase()
          const name = syllabus.get(key)
          if (!name || seen.has(key)) continue
          seen.add(key)
          names.push(name)
        }
        return { heading: d.heading, concepts: names }
      })
      // The chapters each concept's fact check cites in this reading.
      const headings = sections.map(s => s.heading)
      for (const name of syllabus.values()) {
        for (const citation of conceptByName.get(name.toLowerCase())!.sources) {
          if (!citationNames(citation, page.name)) continue
          for (const chapter of citedChapters(citation)) {
            const heading = chapterHeading(headings, chapter)
            const section = heading && sections.find(s => s.heading === heading)
            if (section && !section.concepts.includes(name)) section.concepts.push(name)
          }
        }
      }
      const kept = sections.filter(s => s.concepts.length > 0)
      if (kept.length > 0) readings.push({ name: page.name, title: page.title || page.name, path: page.path, sections: kept })
    }
    if (readings.length > 0) routes[exam.name] = readings
  }
  return routes
}

/** How many of an exam's concepts some reading covers: the coverage a test prints. */
export function routedConcepts(readings: readonly ExamReading[]): Set<string> {
  const set = new Set<string>()
  for (const r of readings) for (const s of r.sections) for (const c of s.concepts) set.add(c.toLowerCase())
  return set
}

// ── The app's half ───────────────────────────────────────────────────────────

/** What the reader has ticked: a division's key → the day it was ticked. */
export type ReadLog = Record<string, string>

export function unitKey(reading: string, heading: string): string {
  return `${reading}#${heading}`
}

export function readLogFromStored(raw: unknown): ReadLog {
  const out: ReadLog = {}
  if (!raw || typeof raw !== 'object' || Array.isArray(raw)) return out
  for (const [key, day] of Object.entries(raw as Record<string, unknown>)) {
    if (typeof day === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(day)) out[key] = day
  }
  return out
}

/** One reading to read on a day. */
export interface ReadRow {
  reading: string
  title: string
  path: string
  /** The divisions to read, in page order, each with the day's concepts it is there for. */
  sections: ReadingSection[]
  /** The day's concepts this reading is there for, once each. */
  concepts: string[]
  /** Every division of the row is ticked. */
  read: boolean
}

/**
 * The readings for a day's new concepts: the fewest that cover them.
 *
 * A concept tied to a division ticked on an earlier day needs nothing more. A
 * tick made on `day` itself (or later) leaves the row where it is, as read, so
 * ticking never reshuffles the list under the reader's finger. Among readings
 * that cover as many of the concepts still open, one the reader has ticked a
 * division of before goes first (the textbook they are using, where a syllabus
 * offers several), then the one covering more of the syllabus, then Source
 * Material order. Within a reading a concept is listed under the first
 * division tied to it.
 */
export function dayReadings(
  readings: readonly ExamReading[],
  concepts: readonly string[],
  log: ReadLog,
  day: string,
): ReadRow[] {
  const before = (reading: string, heading: string) => {
    const ticked = log[unitKey(reading, heading)]
    return ticked !== undefined && ticked < day
  }

  const open = new Map<string, string>()
  for (const name of concepts) open.set(name.toLowerCase(), name)
  for (const r of readings) {
    for (const s of r.sections) {
      if (!before(r.name, s.heading)) continue
      for (const c of s.concepts) open.delete(c.toLowerCase())
    }
  }

  const candidates = readings.map((r, order) => ({
    reading: r,
    order,
    sections: r.sections.filter(s => !before(r.name, s.heading)),
    inUse: r.sections.some(s => before(r.name, s.heading)),
    breadth: routedConcepts([r]).size,
  }))

  const rows: ReadRow[] = []
  const picked = new Set<string>()
  while (open.size > 0) {
    let best: { c: (typeof candidates)[number]; covers: number } | null = null
    for (const c of candidates) {
      if (picked.has(c.reading.name)) continue
      const covered = new Set<string>()
      for (const s of c.sections) for (const name of s.concepts) if (open.has(name.toLowerCase())) covered.add(name.toLowerCase())
      const covers = covered.size
      if (covers === 0) continue
      if (
        !best
        || covers > best.covers
        || (covers === best.covers && c.inUse !== best.c.inUse && c.inUse)
        || (covers === best.covers && c.inUse === best.c.inUse && c.breadth > best.c.breadth)
      ) best = { c, covers }
    }
    if (!best) break
    const { reading, sections } = best.c
    picked.add(reading.name)
    const rowSections: ReadingSection[] = []
    const rowConcepts: string[] = []
    for (const s of sections) {
      const here: string[] = []
      for (const name of s.concepts) {
        const key = name.toLowerCase()
        if (!open.has(key)) continue
        open.delete(key)
        here.push(name)
        rowConcepts.push(name)
      }
      if (here.length > 0) rowSections.push({ heading: s.heading, concepts: here })
    }
    rows.push({
      reading: reading.name,
      title: reading.title,
      path: reading.path,
      sections: rowSections,
      concepts: rowConcepts,
      read: rowSections.every(s => log[unitKey(reading.name, s.heading)] !== undefined),
    })
  }
  return rows
}

/** Tick a row as read on `day`, or take its ticks back. */
export function withRowRead(log: ReadLog, row: ReadRow, day: string, read: boolean): ReadLog {
  const next = { ...log }
  for (const s of row.sections) {
    const key = unitKey(row.reading, s.heading)
    if (read) next[key] ??= day
    else delete next[key]
  }
  return next
}

/** The concepts a session card lists under Learn: what the day's readings are for. */
export function learnConcepts(view: { steps: readonly { kind: string; items: readonly { key: string }[] }[] } | null): string[] {
  if (!view) return []
  return view.steps.filter(s => s.kind === 'learn').flatMap(s => s.items.map(i => i.key))
}

/** "A General Information · C Guidelines for Private Passenger Automobile" */
export function sectionsLine(row: ReadRow): string {
  return row.sections.map(s => s.heading).join(' · ')
}
