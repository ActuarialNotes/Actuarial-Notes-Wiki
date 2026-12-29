import { describe, expect, it } from 'vitest'
import { TOOLS, runTool, toolById } from './tools'
import {
  answerLine,
  isCrumbPage,
  listed,
  marksDefault,
  readTyped,
  columnNumbers,
  columnSource,
  formulaLine,
  formulaText,
  comparison,
  contextLine,
  givesTo,
  inputGroups,
  isScalar,
  locatorPage,
  ownChip,
  publishedLabel,
  tilesInOrder,
  keypadValue,
  pressKey,
  readingLabel,
  scalarSource,
  solveChoices,
} from './toolTemplate'

describe('inputGroups (the Ledger template)', () => {
  it('keeps one group in the formula\'s order, judgments among the inputs', () => {
    const plr = toolById('ratemaking.permissible_loss_ratio')!.fields.filter(isScalar)
    const { choices, inputs } = inputGroups(plr)
    expect(choices).toEqual([])
    expect(inputs.map(f => f.key)).toEqual(['fixed', 'variable', 'profit'])
  })

  it('puts the choices first, whatever the count, and keeps the judgment in place', () => {
    const tf = toolById('ratemaking.trend_factor')!.fields.filter(isScalar)
    const { choices, inputs } = inputGroups(tf)
    expect(choices.map(f => f.key)).toEqual(['basis'])
    expect(inputs.map(f => f.key)).toEqual(['trend', 'year', 'effective', 'in_effect', 'term'])
  })
})

describe('the tools a result can be used in', () => {
  const gives = (from: string) => givesTo(toolById(from)!).map(n => n.tool.id)

  it('are read off the tool\'s own hand-offs', () => {
    expect(gives('ratemaking.permissible_loss_ratio')).toEqual(['ratemaking.loss_ratio_method'])
    expect(gives('ratemaking.expense_ratios').sort()).toEqual(['ratemaking.loss_ratio_method', 'ratemaking.permissible_loss_ratio'])
  })

  it('include the ones the tools review found missing (docs/tools-ux-review.md §3.7)', () => {
    for (const to of ['chain_ladder', 'bornhuetter_ferguson', 'benktander', 'cape_cod']) expect(gives('reserving.development_to_ultimate')).toContain(`reserving.${to}`)
    expect(gives('reserving.expected_claims')).toContain('reserving.bornhuetter_ferguson')
    expect(gives('finance.interest_converter')).toEqual(expect.arrayContaining(['finance.annuity', 'finance.loan_schedule']))
    expect(gives('finance.annuity')).toContain('finance.internal_rate_of_return')
    expect(gives('finance.bond_price')).toContain('finance.bond_yield')
  })
})

describe('the from chip (template v2, §3.4)', () => {
  it('is only on a value that is not the default (provenance by exception)', () => {
    expect(ownChip({ kind: 'default' })).toBe(false)
    expect(ownChip({ kind: 'yours' })).toBe(true)
    expect(ownChip({ kind: 'linked', label: 'Expense Ratios' })).toBe(true)
  })

  it('names a published figure by its short name and place', () => {
    expect(publishedLabel({ shortName: 'AIRB', publisher: 'Automobile Insurance Rate Board', jurisdiction: 'CA-AB' })).toBe('AIRB, Alberta')
    expect(publishedLabel({ publisher: 'A Board', jurisdiction: 'XX' })).toBe('A Board, XX')
  })
})

describe('a published figure in place (template v2, §3.5)', () => {
  it('says where and on what basis in one line', () => {
    expect(contextLine({ jurisdiction: 'CA-AB', line: 'Private passenger vehicles', basis: 'cap' })).toBe('Alberta, private passenger vehicles · cap')
    expect(contextLine({ jurisdiction: 'CA' })).toBe('Canada')
  })

  it('reads the page a locator cites', () => {
    expect(locatorPage('Profit (p. 7)')).toBe(7)
    expect(locatorPage('Implied factors (pp. 10–11)')).toBe(10)
    expect(locatorPage('1.2.1 MCT supervisory capital ratio')).toBeNull()
  })

  it('sets the reader\'s value against the figure only when they differ', () => {
    expect(comparison(0.2, 0.06, 'cap', '20%')).toBe('Your 20% is above this cap.')
    expect(comparison(0.04, 0.06, 'cap', '4%')).toBe('Your 4% is below this cap.')
    expect(comparison(0.0601, 0.06, 'cap', '6%')).toBeNull()
    expect(comparison(0.3, 0.278, 'selected', '30%')).toBe('Your 30% is above this figure.')
  })
})

describe('the answer card\'s lead', () => {
  it('leads Expense Ratios with the total, the others in their order', () => {
    const r = runTool(toolById('ratemaking.expense_ratios')!, {})
    expect(tilesInOrder('ratemaking.expense_ratios', r.tiles).map(t => t.symbol)).toEqual(['F + V', 'F', 'V'])
    expect(tilesInOrder('ratemaking.permissible_loss_ratio', r.tiles).map(t => t.symbol)).toEqual(['F', 'V', 'F + V'])
  })
})

describe('scalarSource', () => {
  it('reads default, yours, linked and published, most specific first', () => {
    expect(scalarSource({ touched: false })).toEqual({ kind: 'default' })
    expect(scalarSource({ touched: true })).toEqual({ kind: 'yours' })
    expect(scalarSource({ touched: true, linkedBy: 'Expense Ratios' })).toEqual({ kind: 'linked', label: 'Expense Ratios' })
    expect(scalarSource({ touched: true, linkedBy: 'Expense Ratios', published: { label: 'AIRB 2026 · p. 7', checked: false } }))
      .toEqual({ kind: 'published', label: 'AIRB 2026 · p. 7', checked: false })
  })
})

describe('columnSource', () => {
  const defaults = [{ origin: '2020', cdf: 1 }, { origin: '2021', cdf: 1.03 }]
  it('is the example\'s until a cell of that column changes', () => {
    expect(columnSource(undefined, defaults, 'cdf')).toEqual({ kind: 'default' })
    expect(columnSource([{ origin: '2020', cdf: 1 }, { origin: '2021', cdf: '1.03' }], defaults, 'cdf')).toEqual({ kind: 'default' })
    expect(columnSource([{ origin: '2020', cdf: 1.1 }, { origin: '2021', cdf: 1.03 }], defaults, 'cdf')).toEqual({ kind: 'yours' })
  })
})

describe('column numbers and formulas', () => {
  it('number every column but the origin, inputs then computed, and write a formula in them', () => {
    const bf = toolById('reserving.bornhuetter_ferguson')!
    const field = bf.fields.find(f => f.kind === 'table')!
    if (field.kind !== 'table') throw new Error()
    const numbers = columnNumbers(field.columns, [{ key: 'ultimate', label: 'Ultimate', kind: 'number' }, { key: 'reserve', label: 'IBNR', kind: 'number' }])
    expect([...numbers]).toEqual([['latest', 1], ['cdf', 2], ['expected', 3], ['ultimate', 4], ['reserve', 5]])
    expect(formulaText('{latest} + {reserve}', numbers)).toBe('(1) + (5)')
    expect(formulaText('{nope}', numbers)).toBe('{nope}')
    const labels = new Map([['latest', 'Latest'], ['reserve', 'IBNR'], ['ultimate', 'Ultimate']])
    expect(formulaLine('ultimate', '{latest} + {reserve}', numbers, labels)).toBe('(4) Ultimate = (1) Latest + (5) IBNR')
  })
  it('every formula a tool writes names only its own columns', () => {
    for (const spec of TOOLS) {
      const res = (() => { try { return spec.compute(Object.fromEntries(spec.fields.map(f => [f.key, (f as { default: unknown }).default])) as never) } catch { return null } })()
      for (const c of res?.table?.columns ?? []) {
        if (!c.formula) continue
        const keys = new Set(res!.table!.columns.map(x => x.key))
        for (const [, k] of c.formula.matchAll(/\{(\w+)\}/g)) expect(keys.has(k), `${spec.id} ${c.key} → ${k}`).toBe(true)
      }
    }
  })
})

describe('readingLabel', () => {
  it('shortens the reading to its author and locator', () => {
    expect(readingLabel([{ resource: 'Estimating Unpaid Claims Using Basic Techniques (Friedland - 2010)', locator: 'Ch. 9' }])).toBe('Friedland, Ch. 9')
    expect(readingLabel([{ resource: 'Basic Ratemaking (Werner - 2016)', locator: 'Ch. 7' }])).toBe('Werner, Ch. 7')
    expect(readingLabel([])).toBeNull()
  })
})

describe('the keypad', () => {
  const type = (keys: string, opts = {}) => [...keys].reduce((t, k) => pressKey(t, k as never, opts), '')
  it('types a number, one point at most', () => {
    expect(type('12.5.0')).toBe('12.50')
    expect(type('.5')).toBe('0.5')
    expect(type('007')).toBe('7')
  })
  it('takes no point in a whole number, and a sign only where the field takes negatives', () => {
    expect(type('2.5', { integer: true })).toBe('25')
    expect(type('5±')).toBe('5')
    expect(type('5±', { negative: true })).toBe('-5')
    expect(type('5±±', { negative: true })).toBe('5')
  })
  it('deletes back to empty', () => {
    expect(pressKey('-5', '⌫')).toBe('')
    expect(pressKey('12', '⌫')).toBe('1')
  })
  it('reads an entry as a number once it is one', () => {
    expect(keypadValue('')).toBeNull()
    expect(keypadValue('-')).toBeNull()
    expect(keypadValue('0.')).toBe(0)
    expect(keypadValue('-2.5')).toBe(-2.5)
  })
})

describe('solveChoices', () => {
  it('is null for a tool that solves for nothing', () => {
    expect(solveChoices(toolById('reserving.chain_ladder')!)).toBeNull()
  })

  it('puts each answer on the input it replaces', () => {
    for (const spec of TOOLS.filter(t => t.solveFor)) {
      const c = solveChoices(spec)!
      const field = spec.fields.find(f => f.key === c.key)!
      expect(field.kind).toBe('choice')
      if (field.kind !== 'choice') continue
      // Every option is reachable: on an input's row, or as a row of its own.
      const reachable = new Set([...Object.values(c.byField), ...c.loose.map(o => o.value)])
      expect([...reachable].sort()).toEqual(field.options.map(o => o.value).sort())
      // The input an option is offered on is hidden once that option is chosen.
      for (const [key, value] of Object.entries(c.byField)) {
        const hidden = spec.fields.find(f => f.key === key)!
        expect(hidden.showWhen?.in).not.toContain(value)
      }
    }
  })

  it("leaves a loan's balance, which no input stands for, as a row of its own", () => {
    const c = solveChoices(toolById('finance.loan_schedule')!)!
    expect(c.loose.map(o => o.value)).toContain('balance')
  })
})

describe('isCrumbPage', () => {
  it('matches the page left by path and practice area', () => {
    expect(isCrumbPage('/tools', '/tools')).toBe(true)
    expect(isCrumbPage('/tools?tab=all', '/tools')).toBe(true)
    expect(isCrumbPage('/tools?area=finance', '/tools?area=finance')).toBe(true)
    expect(isCrumbPage('/tools?area=finance', '/tools')).toBe(false)
    expect(isCrumbPage('/tools', '/tools?area=finance')).toBe(false)
    expect(isCrumbPage('/tools/present-value?from=x#input=1', '/tools/present-value')).toBe(true)
    expect(isCrumbPage('/data-sources/', '/data-sources')).toBe(true)
  })
})

describe('typing a number where it is printed', () => {
  it('reads a percent field as percents, with or without the sign', () => {
    expect(readTyped('5', 'percent')).toBe(0.05)
    expect(readTyped('5%', 'percent')).toBe(0.05)
    expect(readTyped(' 3.75 % ', 'percent')).toBeCloseTo(0.0375, 12)
    expect(readTyped('100+20', 'money')).toBe(120)
    expect(readTyped('1,250', 'money')).toBe(1250)
    expect(readTyped('', 'percent')).toBeNull()
    expect(readTyped('five', 'factor')).toBeNull()
  })

  it('marks a default only where a number could be the reader’s own', () => {
    const cl = toolById('reserving.chain_ladder')!
    const rows = cl.fields.find(f => f.key === 'rows')!
    expect(marksDefault(rows, 'cdf')).toBe(true)
    expect(marksDefault(rows, 'origin')).toBe(false)
    expect(marksDefault(cl.fields.find(f => f.kind === 'choice')!)).toBe(false)
  })

  it('lists names as a sentence does', () => {
    expect([listed([]), listed(['a']), listed(['a', 'b']), listed(['a', 'b', 'c'])]).toEqual(['', 'a', 'a and b', 'a, b and c'])
  })
})

describe('answerLine', () => {
  const tile = (label: string, value: number) => ({ symbol: 'f', label, value, unit: 'factor' as const })
  it('gives a lead figure under its own label', () => {
    expect(answerLine({ tool: 'x', tiles: [tile('Ultimate', 1.5), tile('IBNR', 2)] })).toEqual({ label: 'Ultimate', text: '1.50' })
    expect(answerLine({ tool: 'x', tiles: [] })).toBeUndefined()
  })
  it('gives a series whole, every term under the series’ name', () => {
    expect(answerLine({ tool: 'x', series: 'Average factors', tiles: [tile('12–24', 1.5152), tile('24–36', 1.09375), tile('36–48', 1.03)] }))
      .toEqual({ label: 'Average factors', text: '1.52 · 1.09 · 1.03' })
  })
  it('counts the terms a line has no room for', () => {
    const tiles = Array.from({ length: 9 }, (_, k) => tile(`${k}`, 1 + k / 10))
    expect(answerLine({ tool: 'x', series: 'Average factors', tiles })!.text).toBe('1 · 1.10 · 1.20 and 6 more')
  })
})
