// The printed workbook (docs/study-guide-book.md): which concepts are in an
// exam's book, in what order, and what of each page is printed. Nothing is
// authored here and no concept page is rewritten: a spread is its concept page,
// less what can't be printed or sold.
//
// Pure and tested; `scripts/study-guide-book.mjs` typesets it. Imports are
// relative: the script bundles this file on its own.

import { keyCaps, parseKeystrokes, type KeyCap } from './calculator/keySequence'
import { parseExamPage, type ObjectiveLine } from './examPage'
import { splitFormulaBoxes } from './formulaBoxes'
import { conceptFormulas, isAnotherExams, pickSheet, type SheetObjective } from './formulaSheet'
import { isSyllabusConcept } from './syllabusChapters'
import { normalizeVaultMath } from './vaultMath'

export interface BookConcept {
  name: string
  /** The page's markdown, ready to typeset: see `printMarkdown`. */
  markdown: string
}

/** One line of the study guide on a topic's opening page. */
export interface BookLine {
  /** `start` is the guide's "Start with" line; `outcome` a numbered one; `item` a bullet. */
  kind: 'start' | 'outcome' | 'item' | 'heading' | 'prose'
  marker: string | null
  depth: number
  /** The line's words, ours or the guide's; empty for `start`, whose words are its concepts. */
  text: string
  /** The book's concepts the line names, in order: a page number beside each. */
  concepts: string[]
}

export interface BookPart {
  name: string
  weight: string | null
  lines: BookLine[]
  concepts: BookConcept[]
}

export interface Book {
  parts: BookPart[]
  /** Concepts whose page isn't fact checked, or has a finding open. A book for sale has none. */
  unchecked: string[]
  /** Concepts the syllabus names with no page to print. */
  missing: string[]
  /** Topics whose lines are still the syllabus's own text: a book for sale has none. */
  syllabusText: string[]
  /** Concepts whose page is another exam's (`isAnotherExams`): said so on a build, never dropped quietly. */
  leftOut: string[]
}

/** A link in the typeset markdown carries its concept behind this, for the page number beside it. */
export const CONCEPT_HREF = 'concept:'

const CODE = String.raw`(?:Exams? )?(?:FAM|ALTAM|ASTAM|SRM|PA|FM|P|MAS-II?|\d[A-Z]?)`
const LEAD = new RegExp(`^On (${CODE}(?:(?:, and |, | and )${CODE})*)\\b`)

/** Whether a section opens "On Exam FAM …" in the book of an exam it doesn't name. */
function isForAnother(lead: string, exam: string): boolean {
  const named = lead.match(LEAD)?.[1]
  return !!named && !!exam && !named.split(/[ ,]+/).includes(exam)
}

/**
 * A concept page as it is printed in `exam`'s book ("FM"). Left out: the front
 * matter, comments, the sections about other exams (but not a trap card at the
 * foot of one: that card is the page's), and every picture that isn't one of our own
 * generated figures (the distribution plots in `Media/` belong to other people:
 * NOTICE.md).
 */
export function printMarkdown(markdown: string, exam = ''): string {
  const body = markdown
    .replace(/^---\n[\s\S]*?\n---\n?/, '')
    .replace(/%%[\s\S]*?%%/g, '')
  const kept: string[] = []
  let skipping = false
  const lines = body.split('\n')
  for (const [i, line] of lines.entries()) {
    if (/^##\s/.test(line)) {
      const lead = lines.slice(i + 1).find(l => l.trim()) ?? ''
      skipping = /\b(on|in) (other|later) exams\s*$/i.test(line) || isForAnother(lead, exam)
    } else if (/^>\s*\[!trap\]/.test(line)) skipping = false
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

function bookLine(line: ObjectiveLine): BookLine {
  const start = /^\*Start with:\*/i.test(line.text)
  return {
    kind: start ? 'start' : line.kind === 'item' && line.marker ? 'outcome' : line.kind,
    marker: line.marker,
    depth: line.depth,
    text: start ? '' : line.text,
    concepts: line.names ?? line.pills.map(p => p.name),
  }
}

/**
 * An exam's book: its objectives in syllabus order, each concept once, under
 * the first that names it. `outcomes` are our own words for each topic
 * (data/workbookOutcomes.ts), printed in place of the syllabus's.
 */
export function buildBook(
  examMarkdown: string, read: (concept: string) => string | undefined, exam = '',
  outcomes: Record<string, readonly (readonly [text: string, concepts: readonly string[]])[]> = {},
): Book {
  const seen = new Set<string>()
  const book: Book = { parts: [], unchecked: [], missing: [], syllabusText: [], leftOut: [] }
  for (const o of parseExamPage(examMarkdown).objectives) {
    const concepts: BookConcept[] = []
    for (const { name, ref } of o.concepts) {
      const key = name.toLowerCase()
      if (seen.has(key) || !isSyllabusConcept(ref)) continue
      seen.add(key)
      if (isAnotherExams(o.name, name)) { book.leftOut.push(name); continue }
      const markdown = read(name)
      if (!markdown) { book.missing.push(name); continue }
      if (!isChecked(markdown)) book.unchecked.push(name)
      concepts.push({ name, markdown: printMarkdown(markdown, exam) })
    }
    if (!concepts.length) continue
    const own = outcomes[o.name]
    let lines = o.lines.map(bookLine)
    if (own) {
      lines = [
        ...lines.filter(l => l.kind === 'start'),
        ...own.map(([text, names], i): BookLine => ({ kind: 'outcome', marker: `${i + 1}.`, depth: 0, text, concepts: [...names] })),
      ]
    } else book.syllabusText.push(o.name)
    book.parts.push({ name: o.name, weight: o.weight, lines, concepts })
  }
  // A line can name a concept another topic teaches, so the ones not in the book are known only now.
  const printed = new Map(book.parts.flatMap(p => p.concepts.map(c => [c.name.toLowerCase(), c.name] as const)))
  for (const line of book.parts.flatMap(p => p.lines)) {
    line.concepts = line.concepts.flatMap(n => printed.get(n.toLowerCase()) ?? [])
  }
  return book
}

/**
 * The book's formula sheet: every formula box of its concepts as they are
 * printed, so nothing is on the sheet that isn't in the book, a repeated
 * formula once (lib/formulaSheet.ts, the app's own sheet).
 */
export function bookFormulas(book: Pick<Book, 'parts'>): SheetObjective[] {
  const objectives = book.parts.map(p => ({
    name: p.name,
    weight: p.weight,
    concepts: p.concepts.map(c => ({
      name: c.name,
      checked: true,
      formulas: conceptFormulas(c.markdown).map(f => ({ ...f, section: f.section.replace(/\[([^\]]+)\]\(<[^>]*>\)/g, '$1') })),
    })),
  }))
  return pickSheet({ objectives }, 'all', 'all', () => 'new')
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

/** Sets a BA II Plus for every key on the page, from any setting: one payment a year, every decimal. */
export const CALCULATOR_SETUP = '2nd IY 1 ENTER 2nd CPT 2nd . 9 ENTER 2nd CPT'

/**
 * The worked examples whose keys are the page at the back of an exam sat with
 * a financial calculator: one for each worksheet, by the start of its question.
 * The keys are the vault's (`Keystrokes/`), run in CI by calculatorKeys.test.ts.
 */
const CALCULATOR_EXAMPLES: Record<string, [concept: string, question: string][]> = {
  FM: [
    ['Loans', 'A $\\$200{,}000$ mortgage'],
    ['Bond Price', 'What is the price of a'],
    ['Yield Rate', 'A $\\$1{,}000$ 3-year bond'],
    ['Annuity Due', 'A lease requires'],
    ['Amortization', 'A $\\$10{,}000$ loan'],
    ['Net Present Value', 'A project costs'],
    ['Rate of Return', 'An insurer pays'],
    ['Nominal Interest Rate', 'What annual effective rate'],
  ],
}

export interface CalculatorExample {
  concept: string
  question: string
  steps: { label: string; caps: KeyCap[]; shows?: string }[]
}

/** The BA II Plus keys printed at the back of an exam's book; none for an exam that has no such page. */
export function calculatorExamples(exam: string, readKeys: (concept: string) => string): CalculatorExample[] {
  return (CALCULATOR_EXAMPLES[exam] ?? []).map(([concept, start]) => {
    const found = parseKeystrokes(readKeys(concept)).find(e => e.title.startsWith(start))
    if (!found) throw new Error(`No keys for "${start}" in Keystrokes/${concept}.md`)
    return { concept, question: printMarkdown(found.title), steps: found.ba.steps.map(s => ({ label: s.label, caps: keyCaps('ba', s.keys), shows: s.expect })) }
  })
}

export { keyCaps }
