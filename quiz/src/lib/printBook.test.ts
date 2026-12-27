import { existsSync, readFileSync } from 'node:fs'
import { resolve } from 'node:path'
import { describe, expect, it } from 'vitest'
import { buildBook, printMarkdown, standardNormalCdf } from './printBook'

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
  const book = buildBook(readFileSync(resolve(VAULT, 'Exam P-1 (SOA).md'), 'utf8'), read)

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

it('works out the normal table', () => {
  const cdf = (z: number) => standardNormalCdf(z).toFixed(4)
  expect([0, 1, 1.645, 1.96, 3.49].map(cdf)).toEqual(['0.5000', '0.8413', '0.9500', '0.9750', '0.9998'])
})
