import { describe, expect, it } from 'vitest'
import { buildFormulaSheet, conceptFormulas, countFormulas, DEFAULT_CHOICE, isMainSection, loadSheetChoice, pickSheet, saveSheetChoice } from './formulaSheet'
import type { MasteryState } from './mastery'
import { placeLabel } from './navTrail'
import { searchContextOf } from './searchContext'
import { fallbackHead } from './seoHead'
import { paperMove } from './viewTransition'

const pill = (name: string) => ({ name, ref: { kind: 'concept' as const, name } })
const page = (body: string, status = 'verified', critical = 0) =>
  `---\nverification:\n  status: ${status}\n  open_critical: ${critical}\n---\n${body}`

describe('conceptFormulas', () => {
  it('reads the boxes under their headings, one equation each, and no callout', () => {
    const md = page([
      'A **Thing** is', '', '> $$a = b$$', '', '- $a$ costs $\\$5$.', '',
      '> [!example]- How? {Example}', '> $$c = 1$$', '',
      '## Mean and variance', '', '> $$E[X] = 1, \\qquad V = 2$$', '',
      '## The [[Rule Page|rule]] for $n$', '', '> $$', '> \\begin{aligned} x &= y \\\\ &= z \\end{aligned}', '> $$',
    ].join('\n'))
    expect(conceptFormulas(md)).toEqual([
      { section: '', tex: 'a = b', main: true },
      { section: 'Mean and variance', tex: 'E[X] = 1', main: true },
      { section: 'Mean and variance', tex: 'V = 2', main: true },
      { section: 'The rule for $n$', tex: '\\begin{aligned} x &= y \\\\ &= z \\end{aligned}', main: false },
    ])
  })
  it('counts an opening and a mean and variance as main, nothing else', () => {
    expect(isMainSection('Mean and variance of the binomial distribution')).toBe(true)
    expect(isMainSection('Variance of a sum')).toBe(false)
  })
})

describe('the sheet', () => {
  const files: Record<string, string> = {
    A: page('> $$a = 1$$\n\n> $$s = 0$$'),
    B: page('> $$s  = 0$$\n\n## More\n\n> $$b = 2$$', 'stale'),
    Bad: page('> $$x = 9$$', 'in_review', 1),
    Words: page('No formula.'),
  }
  const objectives = [
    { name: 'One', weight: '40%', concepts: [pill('A'), pill('Words'), pill('Bad')] },
    { name: 'Two', weight: null, concepts: [pill('a'), pill('B'), pill('Unwritten')] },
  ]
  const sheet = buildFormulaSheet(objectives, n => files[n])
  const levels = (l: Record<string, MasteryState>) => (n: string) => l[n] ?? 'new'

  it('takes a concept once, leaves off an open critical issue and says which pages are checked', () => {
    expect(sheet.objectives.map(o => o.concepts.map(c => c.name))).toEqual([['A'], ['B']])
    expect(sheet.leftOff).toEqual(['Bad'])
    expect(sheet.objectives.flatMap(o => o.concepts.map(c => c.checked))).toEqual([true, false])
  })
  it('prints a repeated formula once, under the first concept on this sheet', () => {
    expect(countFormulas(pickSheet(sheet, 'all', 'all', levels({})))).toBe(3)
    expect(pickSheet(sheet, 'learn', 'main', levels({ A: 'level2' }))).toMatchObject([
      { name: 'Two', concepts: [{ name: 'B', formulas: [{ tex: 's  = 0' }] }] },
    ])
  })
  it('keeps a mean that repeats beside a variance that does not, and drops one that repeats whole', () => {
    const mv = (mean: string, variance: string) => page(`## Mean and variance\n\n> $$${mean}$$\n\n> $$${variance}$$`)
    const pages: Record<string, string> = { D: mv('m = 1', 'v = 2'), C: mv('m = 1', 'v = 3'), E: mv('m = 1', 'v = 2') }
    const s = buildFormulaSheet([{ name: 'One', weight: null, concepts: [pill('D'), pill('C'), pill('E')] }], n => pages[n])
    const concepts = pickSheet(s, 'all', 'all', levels({}))[0]!.concepts
    expect(concepts.map(c => [c.name, c.formulas.map(f => f.tex)])).toEqual([['D', ['m = 1', 'v = 2']], ['C', ['m = 1', 'v = 3']]])
  })
  it('knows a concept from Level 2; Level 1 and Forgotten are not known yet', () => {
    for (const [state, known] of [['new', 0], ['level1', 0], ['forgotten', 0], ['level2', 1], ['level3', 1]] as const) {
      expect(pickSheet(sheet, 'know', 'all', levels({ A: state })).length).toBe(known)
    }
  })
})

describe('the choice', () => {
  it('opens on Main formulas, keeps what was chosen and survives nonsense', () => {
    const kept: Record<string, string> = {}
    const store = { getItem: (k: string) => kept[k] ?? null, setItem: (k: string, v: string) => { kept[k] = v } }
    expect(loadSheetChoice(store)).toEqual({ show: 'all', length: 'main' })
    saveSheetChoice(store, { show: 'learn', length: 'all' })
    expect(loadSheetChoice(store)).toEqual({ show: 'learn', length: 'all' })
    expect(loadSheetChoice({ getItem: () => '{' })).toEqual(DEFAULT_CHOICE)
  })
})

describe('the page among the others', () => {
  const path = '/wiki/formulas/Exam+P-1+(SOA)'
  it('is a sheet over the study guide, named for its exam, and its search keeps the exam', () => {
    expect(paperMove('/wiki/exam/Exam+P-1+(SOA)', path, 'PUSH')).toBe('push')
    expect(placeLabel(path)).toBe('Formula sheet')
    expect(fallbackHead(path).title).toContain('Exam P Formula Sheet')
    expect(searchContextOf(path).examFile).toBe('Exam P-1 (SOA)')
  })
})
