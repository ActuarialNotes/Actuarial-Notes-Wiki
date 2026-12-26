import { readdirSync, readFileSync } from 'node:fs'
import { resolve } from 'node:path'
import katex from 'katex'
import { expect, it } from 'vitest'
import sharedPages from 'virtual:formula-pages'
import { conceptFormulas } from './formulaSheet'
import { formulaSymbols, texKey, unexplained } from './formulaSymbols'

const DIR = resolve(__dirname, '../../../Concepts')
const read = (name: string) => readFileSync(resolve(DIR, `${name}.md`), 'utf8')

it('explains the vault’s formulas in words that typeset', () => {
  let formulas = 0
  let explained = 0
  const broken = new Set<string>()
  const math = new Set<string>()
  for (const file of readdirSync(DIR).filter(f => f.endsWith('.md'))) {
    const markdown = readFileSync(resolve(DIR, file), 'utf8')
    for (const { tex } of conceptFormulas(markdown)) {
      const notes = formulaSymbols(tex, [markdown])
      formulas++
      if (notes.length > 0) explained++
      for (const n of notes) {
        n.symbols.forEach(s => math.add(s))
        // A link, a held piece or half a formula left in a row is a misread.
        if (/\[\[|[\uE000\uE001]|\*\*/.test(n.text) || (n.text.replace(/\\\$/g, '').match(/\$/g)?.length ?? 0) % 2) broken.add(`${file}: ${n.text}`)
        for (const m of n.text.replace(/\\\$/g, '').matchAll(/\$([^$]+)\$/g)) math.add(m[1]!)
      }
    }
  }
  for (const tex of math) {
    try { katex.renderToString(tex, { strict: false }) } catch { broken.add(tex) }
  }
  expect([...broken]).toEqual([])
  expect(formulas).toBeGreaterThan(4000)
  // A page rewritten so that this no longer reads it shows up here.
  expect(explained / formulas).toBeGreaterThan(0.88)
})

it('explains all of the bond price from the Yield Rate page, with the pages that share the formula', () => {
  const tex = String.raw`P = Fr\,a_{\overline{n}|i} + C\,v^n`
  const others = sharedPages[texKey(tex)]!
  expect(others).toContain('Bond Price')
  const notes = formulaSymbols(tex, ['Yield Rate', ...others].map(read))
  expect(unexplained(tex, notes)).toEqual([])
})
