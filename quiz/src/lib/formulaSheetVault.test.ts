import { readdirSync, readFileSync, existsSync } from 'node:fs'
import { resolve } from 'node:path'
import katex from 'katex'
import { describe, expect, it } from 'vitest'
import { parseExamPage } from './examPage'
import { parsePath } from './formulaPdf'
import { buildFormulaSheet, countFormulas, pickSheet } from './formulaSheet'
import formulaCounts from 'virtual:formula-counts'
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

  it('gives Exam P a short sheet and a long one, in syllabus order', () => {
    const sheet = sheets.find(([f]) => f === 'Exam P-1 (SOA).md')![1]
    expect(sheet.objectives[0]!.name).toBe('General Probability')
    const main = countFormulas(pickSheet(sheet, 'all', 'main', () => 'new'))
    const all = countFormulas(pickSheet(sheet, 'all', 'all', () => 'new'))
    expect(main).toBeGreaterThan(60)
    expect(all).toBeGreaterThan(main * 2)
  })
})
