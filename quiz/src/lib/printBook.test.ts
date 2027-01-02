import { existsSync, readFileSync } from 'node:fs'
import { resolve } from 'node:path'
import { describe, expect, it } from 'vitest'
import { BA_READY, BA_RESET } from './calculator/ba2plus'
import { createCalculator, pressAll } from './calculator/keySequence'
import { workbookOutcomes } from '../data/workbookOutcomes'
import { buildBook, CALCULATOR_SETUP, calculatorExamples, printMarkdown, standardNormalCdf } from './printBook'

const VAULT = resolve(__dirname, '../../..')
const read = (name: string) => {
  const file = resolve(VAULT, 'Concepts', `${name}.md`)
  return existsSync(file) ? readFileSync(file, 'utf8') : undefined
}

describe('printMarkdown', () => {
  it('leaves out what is about other exams, and picks up again after it', () => {
    const out = printMarkdown('Lead.\n\n## Claims on other exams\n\nFAM text.\n\n## Next\n\nKept.')
    expect(out).toContain('Lead.')
    expect(out).not.toContain('FAM')
    expect(out).toContain('Kept.')
  })

  it("leaves out a section written for another exam, but not the page's trap card at its foot", () => {
    const page = 'Lead.\n\n## Lives\n\nOn Exam FAM and ALTAM, random.\n\n> [!trap] Mine\n> Kept.'
    expect(printMarkdown(page, 'FM')).toBe('Lead.\n\n> [!trap] Mine\n> Kept.')
    expect(printMarkdown(page, 'FAM')).toContain('random.')
    expect(printMarkdown('## Rates\n\nOn Exam FM, a rate.', 'FM')).toContain('a rate.')
  })

  it("prints only the vault's own figures", () => {
    const out = printMarkdown('![[Media/Figures/Beta.svg|340]]\n\n![[Media/Beta_distribution_pdf.svg|500]]')
    expect(out).toBe('![](<Media/Figures/Beta.svg>)')
  })

  it('keeps the words of a link and the concept it names', () => {
    expect(printMarkdown('An [[Event|event]] and [[Mode#Heading|its rule]].'))
      .toBe('An [event](<concept:Event>) and [its rule](<concept:Mode>).')
  })
})

describe("Exam P's book", () => {
  const book = buildBook(readFileSync(resolve(VAULT, 'Exam P-1 (SOA).md'), 'utf8'), read, 'P')

  it('has every concept of the syllabus once', () => {
    const names = book.parts.flatMap(p => p.concepts.map(c => c.name))
    expect(book.missing).toEqual([])
    expect(new Set(names).size).toBe(names.length)
    expect(names.length).toBeGreaterThan(60)
    expect(book.parts).toHaveLength(3)
  })

  it('carries no picture that belongs to someone else, and no unread vault syntax', () => {
    for (const c of book.parts.flatMap(p => p.concepts)) {
      expect(c.markdown, c.name).not.toMatch(/\[\[|%%/)
      for (const m of c.markdown.matchAll(/!\[\]\(<([^>]+)>\)/g)) {
        expect(m[1], c.name).toMatch(/^Media\/Figures\//)
        expect(existsSync(resolve(VAULT, m[1]!)), m[1]).toBe(true)
      }
    }
  })
})

describe("Exam FM's book", () => {
  const book = buildBook(readFileSync(resolve(VAULT, 'Exam FM-2 (SOA).md'), 'utf8'), read, 'FM')
  const concepts = book.parts.flatMap(p => p.concepts)

  it("has every concept once, less the page that is another exam's", () => {
    expect(book.missing).toEqual([])
    expect(book.leftOut).toEqual(['Inflation'])
    expect(new Set(concepts.map(c => c.name)).size).toBe(concepts.length)
    expect(concepts.find(c => c.name === 'Real Rate of Interest')!.markdown).toContain('Inflation is')
    for (const c of concepts) expect(c.markdown, c.name).not.toMatch(/^On Exam FAM|\[\[|%%/m)
    expect(concepts.find(c => c.name === 'Annuity Due')!.markdown).toContain('Counting the last payment')
  })

  it('has calculator keys that give the figures beside them, from a calculator just reset', () => {
    const readKeys = (c: string) => readFileSync(resolve(VAULT, 'Keystrokes', `${c}.md`), 'utf8')
    const examples = calculatorExamples('FM', readKeys)
    expect(examples).toHaveLength(8)
    for (const e of examples) {
      expect(concepts.map(c => c.name)).toContain(e.concept)
      expect(e.steps.some(s => s.shows), e.concept).toBe(true)
    }
    const calculator = createCalculator('ba', BA_RESET)
    pressAll(calculator, 'ba', CALCULATOR_SETUP)
    expect((calculator as unknown as { settings: unknown }).settings).toEqual(BA_READY)
  })
})

it('works out the normal table', () => {
  const cdf = (z: number) => standardNormalCdf(z).toFixed(4)
  expect([0, 1, 1.645, 1.96, 3.49].map(cdf)).toEqual(['0.5000', '0.8413', '0.9500', '0.9750', '0.9998'])
})

describe("a topic's opening page", () => {
  const book = (exam: string, code: string) => buildBook(readFileSync(resolve(VAULT, `${exam}.md`), 'utf8'), read, code)

  it("has the guide's Start with line first, and those concepts open the topic", () => {
    for (const part of book('Exam P-1 (SOA)', 'P').parts) {
      const [start] = part.lines
      expect(start!.kind).toBe('start')
      expect(start!.concepts.length).toBeGreaterThan(3)
      expect(part.concepts.slice(0, start!.concepts.length).map(c => c.name)).toEqual(start!.concepts)
    }
  })

  it.each([['Exam P-1 (SOA)', 'P'], ['Exam FM-2 (SOA)', 'FM']])('names every concept of %s, and none the book leaves out', (exam, code) => {
    const { parts } = book(exam, code)
    const printed = new Set(parts.flatMap(p => p.concepts.map(c => c.name)))
    for (const part of parts) {
      const named = part.lines.flatMap(l => l.concepts)
      expect(part.lines.some(l => l.kind === 'outcome')).toBe(true)
      expect(named.filter(n => !printed.has(n))).toEqual([])
      expect(part.concepts.filter(c => !named.includes(c.name))).toEqual([])
    }
  })

  it.each([['Exam P-1 (SOA)', 'P'], ['Exam FM-2 (SOA)', 'FM']])("says %s's outcomes in our words, and still names every concept", (exam, code) => {
    const markdown = readFileSync(resolve(VAULT, `${exam}.md`), 'utf8')
    const own = buildBook(markdown, read, code, workbookOutcomes(code))
    expect(own.syllabusText).toEqual([])
    const words = (t: string) => t.toLowerCase().replace(/[^a-z ]+/g, ' ').split(/\s+/).filter(Boolean)
    const runs = (t: string) => words(t).map((_, i, all) => all.slice(i, i + 5)).filter(r => r.length === 5).map(r => r.join(' '))
    const syllabus = new Set(book(exam, code).parts.flatMap(p => p.lines.flatMap(l => runs(l.text))))
    for (const part of own.parts) {
      const outcomes = part.lines.filter(l => l.kind !== 'start')
      expect(part.concepts.filter(c => !outcomes.some(l => l.concepts.includes(c.name))).map(c => c.name)).toEqual([])
      expect(outcomes.flatMap(l => runs(l.text)).filter(r => syllabus.has(r))).toEqual([])
    }
    // A name that isn't a concept of the book would be dropped without a word.
    const asked = Object.values(workbookOutcomes(code)).flatMap(t => t.flatMap(([, names]) => names))
    expect(own.parts.flatMap(p => p.lines.filter(l => l.kind === 'outcome').flatMap(l => l.concepts))).toEqual(asked)
  })

  it("says which topics still carry the syllabus's own text", () => {
    expect(book('Exam P-1 (SOA)', 'P').syllabusText).toHaveLength(3)
  })
})
