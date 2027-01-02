import { readdirSync, readFileSync, existsSync } from 'node:fs'
import { resolve } from 'node:path'
import katex from 'katex'
import { describe, expect, it } from 'vitest'
import { parseExamPage } from './examPage'
import { parsePath } from './formulaPdf'
import { ANOTHER_EXAMS_SECTIONS, buildFormulaSheet, conceptFormulas, countFormulas, pickSheet, sheetMarkdown, wholeSheet } from './formulaSheet'
import formulaCounts from 'virtual:formula-counts'
import { markdownToHtml, staticMarkdown } from './seoPrerender'
import { isSyllabusPage } from './wikiParser'

const ROOT = resolve(__dirname, '../../..')
const read = (path: string) => (existsSync(resolve(ROOT, path)) ? readFileSync(resolve(ROOT, path), 'utf8') : undefined)
const sheetOf = (file: string) => buildFormulaSheet(parseExamPage(read(file)!).objectives, n => read(`Concepts/${n}.md`))

describe('formula sheets over the vault', () => {
  const sheets = readdirSync(ROOT).filter(isSyllabusPage).map(f => [f, sheetOf(f)] as const)

  it('typesets every formula of every exam, in shapes the PDF can draw', () => {
    const texts = new Set(sheets.flatMap(([, s]) => s.objectives.flatMap(o => o.concepts.flatMap(c => c.formulas.map(f => f.tex)))))
    expect(texts.size).toBeGreaterThan(1500)
    const broken: string[] = []
    for (const tex of texts) {
      try {
        const html = katex.renderToString(`\\displaystyle ${tex}`, { strict: false })
        // Its root signs, braces and arrows are drawn in the PDF from these.
        for (const path of html.matchAll(/<path d=['"]([^'"]*)/g)) parsePath(path[1]!)
      } catch { broken.push(tex) }
    }
    expect(broken).toEqual([])
  }, 60_000)

  it('counts each for its study guide, and leaves out an exam with none', () => {
    const counts = Object.fromEntries(sheets
      .map(([f, s]) => [f.slice(0, -3), countFormulas(pickSheet(s, 'all', 'all', () => 'new'))] as const)
      .filter(([, n]) => n > 0))
    expect(formulaCounts).toEqual(counts)
    expect(formulaCounts['COP (CAS)']).toBeUndefined()
  })

  it("leaves another exam's sections off a sheet, and keeps the rest of each page", () => {
    for (const [objective, pages] of Object.entries(ANOTHER_EXAMS_SECTIONS)) {
      const on = sheets.flatMap(([, s]) => s.objectives.filter(o => o.name === objective))
      // A renamed objective would bring every section back.
      expect(on, objective).toHaveLength(1)
      for (const [page, sections] of Object.entries(pages)) {
        // So would a heading renamed on the page.
        const written = conceptFormulas(read(`Concepts/${page}.md`)!).map(f => f.section)
        for (const section of sections) expect(written, page).toContain(section)
        const concept = on[0]!.concepts.find(c => c.name === page)
        expect(concept, `${page} is on ${objective}`).toBeDefined()
        expect(concept!.formulas.filter(f => sections.includes(f.section))).toEqual([])
      }
    }
  })

  it('gives Exam P a short sheet and a long one, in syllabus order', () => {
    const sheet = sheets.find(([f]) => f === 'Exam P-1 (SOA).md')![1]
    expect(sheet.objectives[0]!.name).toBe('General Probability')
    const main = countFormulas(pickSheet(sheet, 'all', 'main', () => 'new'))
    const all = countFormulas(pickSheet(sheet, 'all', 'all', () => 'new'))
    expect(main).toBeGreaterThan(60)
    expect(all).toBeGreaterThan(main * 2)
  })
})

it('writes the whole sheet for the static page, each concept linked', () => {
  const fm = wholeSheet(read('Exam FM-2 (SOA).md')!, n => read(`Concepts/${n}.md`))
  // Its page is about losses under a deductible and a limit, not prices.
  expect(fm.objectives.flatMap(o => o.concepts.map(c => c.name))).not.toContain('Inflation')
  const md = sheetMarkdown(wholeSheet(read('Exam FM-2 (SOA).md')!, n => read(`Concepts/${n}.md`)))
  expect(md.match(/^\$\$$/gm)).toHaveLength(2 * formulaCounts['Exam FM-2 (SOA)']!)
  const html = markdownToHtml(staticMarkdown(md, route => route))
  expect(html).toContain('<a href="/wiki/concept/Duration">Duration</a>')
  expect(html).toMatch(/<h2>Time Value of Money/)
  // Every formula is math, none left as loose dollar signs.
  expect(html).not.toContain('$$')
})
