// The printed study guide (docs/study-guide-book.md): which concepts are in an
// exam's book, in what order, and what of each page is printed. Nothing is
// authored here and no sentence is rewritten: a spread is its concept page,
// less what can't be printed or sold.
//
// Pure and tested; `scripts/study-guide-book.mjs` typesets it. Imports are
// relative: the script bundles this file on its own.

import { parseExamPage } from './examPage'
import { splitFormulaBoxes } from './formulaBoxes'
import { isSyllabusConcept } from './syllabusChapters'
import { normalizeVaultMath } from './vaultMath'

export interface BookConcept {
  name: string
  /** The page's markdown, ready to typeset: see `printMarkdown`. */
  markdown: string
}

export interface BookPart {
  name: string
  weight: string | null
  concepts: BookConcept[]
}

export interface Book {
  parts: BookPart[]
  /** Concepts whose page isn't fact checked, or has a finding open. A book for sale has none. */
  unchecked: string[]
  /** Concepts the syllabus names with no page to print. */
  missing: string[]
}

/** A link in the typeset markdown carries its concept behind this, for the page number beside it. */
export const CONCEPT_HREF = 'concept:'

/**
 * A concept page as it is printed. Left out: the front matter, comments, the
 * sections about other exams, and every picture that isn't one of our own
 * generated figures (the distribution plots in `Media/` belong to other people:
 * NOTICE.md).
 */
export function printMarkdown(markdown: string): string {
  const body = markdown
    .replace(/^---\n[\s\S]*?\n---\n?/, '')
    .replace(/%%[\s\S]*?%%/g, '')
  const kept: string[] = []
  let skipping = false
  for (const line of body.split('\n')) {
    if (/^##\s/.test(line)) skipping = /\b(on|in) (other|later) exams\s*$/i.test(line)
    if (!skipping) kept.push(line)
  }
  const own = kept.join('\n')
    .replace(/!\[\[(?!Media\/Figures\/)[^\]]*\]\]/g, '')
    .replace(/!\[\[([^\]|]+)(?:\|[^\]]*)?\]\]/g, (_m, path: string) => `![](<${path.trim()}>)`)
    .replace(/\[\[([^\]|]+?)(?:\\?\|([^\]]+))?\]\]/g, (_m, target: string, display?: string) => {
      const name = target.trim().split('/').pop()!.split('#')[0]!.trim()
      return `[${(display ?? name).trim()}](<${CONCEPT_HREF}${name}>)`
    })
  return splitFormulaBoxes(normalizeVaultMath(own)).trim()
}

function isChecked(markdown: string): boolean {
  const head = markdown.startsWith('---') ? markdown.slice(0, markdown.indexOf('\n---', 3)) : ''
  return /^ {2}status: verified$/m.test(head) && /^ {2}open_findings: 0$/m.test(head)
}

/** An exam's book: its objectives in syllabus order, each concept once, under the first that names it. */
export function buildBook(examMarkdown: string, read: (concept: string) => string | undefined): Book {
  const seen = new Set<string>()
  const book: Book = { parts: [], unchecked: [], missing: [] }
  for (const o of parseExamPage(examMarkdown).objectives) {
    const concepts: BookConcept[] = []
    for (const { name, ref } of o.concepts) {
      const key = name.toLowerCase()
      if (seen.has(key) || !isSyllabusConcept(ref)) continue
      seen.add(key)
      const markdown = read(name)
      if (!markdown) { book.missing.push(name); continue }
      if (!isChecked(markdown)) book.unchecked.push(name)
      concepts.push({ name, markdown: printMarkdown(markdown) })
    }
    if (concepts.length) book.parts.push({ name: o.name, weight: o.weight, concepts })
  }
  return book
}

/** P(Z ≤ z) for z ≥ 0 to well past four places (Marsaglia's series), for the normal table. */
export function standardNormalCdf(z: number): number {
  let term = z
  let sum = z
  for (let i = 3; i < 200 && term > 1e-17; i += 2) {
    term *= (z * z) / i
    sum += term
  }
  return 0.5 + (sum * Math.exp(-(z * z) / 2)) / Math.sqrt(2 * Math.PI)
}
