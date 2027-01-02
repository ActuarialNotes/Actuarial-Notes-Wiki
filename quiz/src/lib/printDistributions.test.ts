import { existsSync, readFileSync } from 'node:fs'
import { resolve } from 'node:path'
import { describe, expect, it } from 'vitest'
import { isMainSection } from './formulaSheet'
import { bookFormulas, buildBook } from './printBook'
import { BOOK_DISTRIBUTIONS, bookDistributions } from './printDistributions'

const VAULT = resolve(__dirname, '../../..')
const read = (name: string) => {
  const file = resolve(VAULT, 'Concepts', `${name}.md`)
  return existsSync(file) ? readFileSync(file, 'utf8') : undefined
}
const bookOf = (exam: string, code: string) => buildBook(readFileSync(resolve(VAULT, `${exam}.md`), 'utf8'), read, code)
const p = bookOf('Exam P-1 (SOA)', 'P')
const fm = bookOf('Exam FM-2 (SOA)', 'FM')

describe('the distribution pages', () => {
  it("prints nothing its concept page doesn't say", () => {
    for (const d of BOOK_DISTRIBUTIONS) {
      const page = read(d.concept)!
      for (const tex of [...d.support.split(' \\text{ to } '), ...(d.extra ? [d.extra] : [])]) expect(page, d.concept).toContain(tex)
    }
  })

  it('has every distribution Exam P teaches, each with its density, mean and variance', () => {
    const all = bookDistributions(p)
    const taught = p.parts.flatMap(x => x.concepts).map(c => c.name)
      .filter(n => /(Binomial|Geometric|Hypergeometric|Poisson|Exponential|Normal|Uniform Continuous) Distribution$|^(Beta|Gamma|Uniform Discrete)$/.test(n))
    expect(all.map(d => d.concept).sort()).toEqual(taught.sort())
    for (const d of all) {
      expect(d.opening, d.concept).toMatch(/^An? \*\*.*\.$/)
      const said = d.opening + d.formulas.join(' ')
      expect(said, d.concept).toMatch(/P\(X = k\) =|f\(x\) =/)
      expect(said, d.concept).toMatch(/E\[X\]|its mean/)
      expect(said, d.concept).toMatch(/Var|variance/)
    }
  })

  it('is not in a book whose exam has no distributions', () => {
    expect(bookDistributions(fm)).toEqual([])
  })

  it('plots densities that add to 1', () => {
    for (const d of BOOK_DISTRIBUTIONS) for (const params of d.plots) {
      const total = d.kind === 'discrete'
        ? Array.from({ length: 200 }, (_, k) => d.density(k, params)).reduce((a, b) => a + b, 0)
        : Array.from({ length: 200000 }, (_, i) => d.density((d.range[0] < 0 ? -20 : 0) + (i + 0.5) * 0.0005, params)).filter(Number.isFinite).reduce((a, b) => a + b * 0.0005, 0)
      expect(total, `${d.concept} ${JSON.stringify(params)}`).toBeCloseTo(1, 2)
    }
  })
})

describe("the book's formula sheet", () => {
  it('has only concepts in the book, each formula once', () => {
    for (const book of [p, fm]) {
      const sheet = bookFormulas(book)
      const names = new Set(book.parts.flatMap(x => x.concepts).map(c => c.name))
      const formulas = sheet.flatMap(o => o.concepts).flatMap(c => { expect(names.has(c.name)).toBe(true); return c.formulas })
      expect(formulas.length).toBeGreaterThan(200)
      // A mean and variance prints whole, so its mean may repeat; nothing else does.
      const seen = new Set<string>()
      const repeats = formulas.filter(f => { const key = f.tex.replace(/\s/g, ''); return seen.has(key) || !seen.add(key) })
      expect(repeats.filter(f => !isMainSection(f.section))).toEqual([])
      for (const f of formulas) expect(f.section).not.toMatch(/concept:|\[\[/)
    }
  })

  it('leaves out the forms of later exams', () => {
    expect(JSON.stringify(bookFormulas(p))).not.toContain('r+k}}')
    expect(JSON.stringify(bookFormulas(fm))).not.toContain("X' = (1 + r)X")
  })
})
