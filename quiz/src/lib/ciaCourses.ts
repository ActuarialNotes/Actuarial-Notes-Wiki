/**
 * **The CIA's accredited programs, searched**: the credit checker's course
 * search (roadmap L36). A reader types a course code ("STAT 330", "act-1002"),
 * a course's title ("Corporate finance") or their university, and sees which
 * accredited programs list it as a mandatory course for Pathway 1.
 *
 * The data is `data/ciaPrograms.json`, read off the CIA's page by
 * `scripts/cia_programs.py` and never hand-edited. Rows keep the page's words
 * ("ACT 2242, et", "STA257 or STA237"); this module only matches them. The
 * functions take the data as an argument, so a surface loads the file lazily
 * (`loadCiaPrograms`) and the tests can pass their own.
 */

import { foldText } from './appSearch'

export interface CourseRow {
  number: string[]
  title: string[]
  /** Each course code in `number`, letters and digits only: "ACT-1002" → "ACT1002". */
  codes: string[]
}

export type TableRow = CourseRow | { heading: string }

export interface ProgramSection {
  /** A second table's own label ("Université Laval – Graduate program"); null for the first. */
  label: string | null
  header: string[]
  rows: TableRow[]
}

export interface AccreditedUniversity {
  name: string
  website: string | null
  programs: string[]
  sections: ProgramSection[]
  notes: string[]
}

export interface CiaPrograms {
  source: { label: string; url: string; sha256: string; read: string; notice: string }
  universities: AccreditedUniversity[]
}

export function loadCiaPrograms(): Promise<CiaPrograms> {
  return import('@/data/ciaPrograms.json').then((m) => m.default as CiaPrograms)
}

export function isCourse(row: TableRow): row is CourseRow {
  return 'codes' in row
}

/** A course code as the data stores it: upper case, letters and digits only. */
export function foldCode(text: string): string {
  return text.toUpperCase().replace(/[^A-Z0-9]/g, '')
}

export interface CourseHit {
  university: AccreditedUniversity
  section: ProgramSection
  row: CourseRow
  /** How it matched: the code itself, the start of a code, or the title's words. */
  by: 'code' | 'code-prefix' | 'title'
}

export interface CourseSearch {
  /** Universities whose name holds every word of the query. */
  universities: AccreditedUniversity[]
  courses: CourseHit[]
}

const RANK: Record<CourseHit['by'], number> = { code: 0, 'code-prefix': 1, title: 2 }

/**
 * Search the programs. A query that looks like a code ("STAT 330", "ACT1") is
 * matched against the codes, exactly first and then by its start; any query is
 * matched against the titles, every word of it, and against the universities'
 * names. Nothing is returned for an empty query or a lone character.
 */
export function searchCiaCourses(data: CiaPrograms, query: string): CourseSearch {
  const folded = foldText(query)
  if (folded.replace(/\s/g, '').length < 2) return { universities: [], courses: [] }
  const words = folded.split(' ')
  const code = foldCode(query)
  const looksLikeCode = /[A-Z]{2,}\d/.test(code)

  const universities = data.universities.filter((u) => {
    const name = foldText(u.name)
    return words.every((w) => name.includes(w))
  })

  const courses: CourseHit[] = []
  for (const university of data.universities) {
    for (const section of university.sections) {
      for (const row of section.rows) {
        if (!isCourse(row)) continue
        let by: CourseHit['by'] | null = null
        if (looksLikeCode && row.codes.includes(code)) by = 'code'
        else if (looksLikeCode && row.codes.some((c) => c.startsWith(code))) by = 'code-prefix'
        else {
          const title = foldText(row.title.join(' '))
          if (words.every((w) => title.includes(w))) by = 'title'
        }
        if (by) courses.push({ university, section, row, by })
      }
    }
  }
  courses.sort((a, b) => RANK[a.by] - RANK[b.by])
  return { universities, courses }
}

