import { describe, it, expect } from 'vitest'
import { existsSync } from 'fs'
import path from 'path'
import { fileURLToPath } from 'url'
import {
  AREAS,
  TOOLS,
  ToolInputError,
  defaultInput,
  describeTool,
  normalizeInput,
  readerMessage,
  runTool,
  toolById,
  toolBySlug,
  toolSlug,
  type ToolSpec,
} from './index'
import { canonicalJson, sha256Hex } from './hash'
import { averageFactor, factorsAt } from './reserving/ageToAge'
import { inverseNormalCdf } from './numeric'
import { lossModel } from './distributions/lossModels'
import { dateOfYear, decimalYear, parseDate } from './dates'
import { standardNormalCdf } from '../distributionMath'

const VAULT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../../../..')

const tool = (id: string): ToolSpec => {
  const spec = toolById(id)
  if (!spec) throw new Error(`no tool ${id}`)
  return spec
}
const run = (id: string, input: unknown = {}) => runTool(tool(id), input)

/** Every combination of a tool's choice fields' values (each choice's options, crossed). */
function choiceSettings(spec: ToolSpec): Record<string, string>[] {
  let settings: Record<string, string>[] = [{}]
  for (const f of spec.fields) {
    // Only a choice another field's `showWhen` reads changes what is drawn; an insurer or a line never does.
    if (f.kind !== 'choice' || !spec.fields.some(x => x.showWhen?.field === f.key)) continue
    settings = settings.flatMap(s => f.options.map(o => ({ ...s, [f.key]: o.value })))
  }
  return settings
}

describe('the registry holds every tool to one job (R9)', () => {
  it.each(TOOLS.map(t => [t.id, t] as const))('%s', (_id, spec) => {
    expect(spec.id).toMatch(/^[a-z]+\.[a-z_]+$/)
    expect(AREAS.map(a => a.id)).toContain(spec.area)
    // One question, asked as a question.
    expect(spec.answers.trim().endsWith('?')).toBe(true)
    // At most six scalar inputs on the card at once — whichever choices are
    // made, counting a field only while its `showWhen` draws it — and at most
    // three headline results.
    for (const setting of choiceSettings(spec)) {
      // A "Solve for" choice is drawn on the answer card, not among the inputs.
      const shown = spec.fields.filter(f => f.key !== spec.solveFor && (f.kind === 'number' || f.kind === 'choice' || f.kind === 'date') && (!f.showWhen || f.showWhen.in.includes(setting[f.showWhen.field])))
      expect(shown.length, JSON.stringify(setting)).toBeLessThanOrEqual(6)
    }
    const result = runTool(spec, {})
    // Three figures at most, unless they are the terms of one series: then there is one for each.
    if (!result.series) expect(result.tiles.length).toBeLessThanOrEqual(3)
    // A grid tool's grid is one of its table fields.
    if (spec.grid) expect(spec.fields.find(f => f.key === spec.grid)?.kind).toBe('table')
    // Every handoff leads to a tool that exists, and builds an input it accepts.
    for (const next of spec.next ?? []) {
      const target = tool(next.tool)
      const output = spec.compute(defaultInput(spec))
      expect(() => normalizeInput(target, { ...defaultInput(target), ...next.build(defaultInput(spec), output) })).not.toThrow()
    }
    // The method names concept pages.
    expect(spec.method.concepts.length).toBeGreaterThan(0)
  })

  it('names concept pages and readings the vault has', () => {
    for (const t of TOOLS) {
      for (const c of t.method.concepts) expect(existsSync(path.join(VAULT, 'Concepts', `${c}.md`)), `${t.id}: Concepts/${c}.md`).toBe(true)
      for (const r of t.method.readings) expect(existsSync(path.join(VAULT, 'Resources/Books', `${r.resource}.md`)), `${t.id}: ${r.resource}`).toBe(true)
    }
  })

  it('has unique ids and slugs that find their tool', () => {
    expect(new Set(TOOLS.map(t => t.id)).size).toBe(TOOLS.length)
    for (const t of TOOLS) expect(toolBySlug(toolSlug(t))).toBe(t)
    expect(toolSlug(tool('reserving.chain_ladder'))).toBe('chain-ladder')
  })

  it('describes every tool with a JSON schema whose defaults it accepts', () => {
    for (const t of TOOLS) {
      const d = describeTool(t)
      expect(d.input_schema.type).toBe('object')
      expect(Object.keys(d.input_schema.properties as object)).toEqual(t.fields.map(f => f.key))
      expect(() => runTool(t, defaultInput(t))).not.toThrow()
    }
  })
})

describe('the envelope', () => {
  it('hashes the normalised input, so key order and spelling do not change it', () => {
    const a = run('finance.annuity', { payment: 100, n: 10, i: 0.05, timing: 'immediate' })
    const b = run('finance.annuity', { timing: 'Immediate', i: '5%', n: '10', payment: '$100' })
    expect(a.inputHash).toBe(b.inputHash)
    expect(a.inputHash).toMatch(/^sha256:[0-9a-f]{64}$/)
    expect(run('finance.annuity', { payment: 101 }).inputHash).not.toBe(a.inputHash)
  })

  it('marks a judgment left at its default, and one that was chosen', () => {
    const left = run('reserving.age_to_age_factors')
    expect(left.judgments).toEqual([
      expect.objectContaining({ field: 'average', default: true, value: 'volume' }),
      expect.objectContaining({ field: 'latest', default: true, value: 0 }),
    ])
    const chosen = run('reserving.age_to_age_factors', { average: 'simple' })
    expect(chosen.judgments[0]).toMatchObject({ default: false, value: 'simple' })
    expect(chosen.judgments[1]).toMatchObject({ default: true })
  })

  it('names an unknown field rather than silently using it', () => {
    expect(run('finance.annuity', { rate: 0.05 }).warnings[0]).toMatch(/Ignored "rate"/)
  })

  it('answers a bad input with an error that says how to fix it', () => {
    expect(() => run('finance.annuity', { i: 5 })).toThrow(ToolInputError)
    expect(() => run('finance.annuity', { i: 5 })).toThrow(/write 0.05 or "5%"/)
    expect(() => run('finance.annuity', { n: 2.5 })).toThrow(/whole number/)
    expect(() => run('finance.annuity', { timing: 'sometimes' })).toThrow(/one of: immediate, due/)
    expect(() => run('reserving.chain_ladder', { rows: [{ origin: 'x', latest: 'lots', cdf: 1 }] })).toThrow(/"latest" must be a number/)
  })
})

describe('sha256', () => {
  it('matches the published test vectors', () => {
    expect(sha256Hex('')).toBe('e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b855')
    expect(sha256Hex('abc')).toBe('ba7816bf8f01cfea414140de5dae2223b00361a396177a9cb410ff61f20015ad')
    expect(sha256Hex('a'.repeat(1000))).toBe('41edece42d63e8d9bf515a9ba6932e1c20cbc9f5a5d134645adb5db1b9737ea3')
  })

  it('canonicalises object key order', () => {
    expect(canonicalJson({ b: 1, a: [1, { d: 2, c: 3 }] })).toBe('{"a":[1,{"c":3,"d":2}],"b":1}')
  })
})

describe('Interest Converter', () => {
  it('converts every form back to the same effective rate', () => {
    const base = run('finance.interest_converter', { form: 'effective_interest', rate: 0.06, m: 4 }).values
    for (const [form, rate] of [
      ['effective_discount', base.d],
      ['nominal_interest', base.nominal_interest],
      ['nominal_discount', base.nominal_discount],
      ['force', base.delta],
    ] as const) {
      const back = run('finance.interest_converter', { form, rate, m: 4 }).values
      expect(back.i as number).toBeCloseTo(0.06, 12)
    }
    expect(base.d as number).toBeCloseTo(0.06 / 1.06, 12)
    expect(base.delta as number).toBeCloseTo(Math.log(1.06), 12)
  })

  it('refuses a discount rate that leaves nothing', () => {
    expect(() => run('finance.interest_converter', { form: 'effective_discount', rate: 1 })).toThrow(/below 1/)
  })
})

describe('Annuity', () => {
  it('values an annuity-immediate and its due counterpart', () => {
    const imm = run('finance.annuity', { payment: 100, n: 10, i: 0.05 }).values
    expect(imm.annuity_factor as number).toBeCloseTo((1 - 1.05 ** -10) / 0.05, 12)
    expect(imm.present_value as number).toBeCloseTo(772.1735, 3)
    const due = run('finance.annuity', { payment: 100, n: 10, i: 0.05, timing: 'due' }).values
    expect(due.present_value as number).toBeCloseTo((imm.present_value as number) * 1.05, 9)
    // The accumulated value is the present value carried n periods forward.
    expect(imm.accumulated_value as number).toBeCloseTo((imm.present_value as number) * 1.05 ** 10, 9)
  })

  it('reduces to n payments at a zero rate', () => {
    expect(run('finance.annuity', { payment: 50, n: 4, i: 0 }).values.present_value).toBe(200)
  })
})

describe('Present Value', () => {
  it('agrees with an annuity on level flows', () => {
    const flows = Array.from({ length: 10 }, (_, k) => ({ time: k + 1, amount: 100 }))
    const pv = run('finance.present_value', { i: 0.05, flows }).values.present_value as number
    expect(pv).toBeCloseTo(run('finance.annuity', { payment: 100, n: 10, i: 0.05 }).values.present_value as number, 9)
  })
})

describe('Internal Rate of Return', () => {
  it('finds the rate that zeroes the flows, and inverts Present Value', () => {
    const flows = [{ time: 0, amount: -1000 }, { time: 1, amount: 300 }, { time: 2, amount: 400 }, { time: 3, amount: 500 }]
    const irr = run('finance.internal_rate_of_return', { flows }).values.irr as number
    const pv = run('finance.present_value', { i: irr, flows: flows.slice(1) }).values.present_value as number
    expect(pv).toBeCloseTo(1000, 8)
  })

  it('names every root when there is more than one', () => {
    // −100, +230, −132: NPV = 0 at 10% and at 20%.
    const out = run('finance.internal_rate_of_return', { flows: [{ time: 0, amount: -100 }, { time: 1, amount: 230 }, { time: 2, amount: -132 }] })
    expect((out.values.rates as number[]).map(r => Number(r.toFixed(10)))).toEqual([0.1, 0.2])
    expect(out.warnings[0]).toMatch(/2 rates/)
  })

  it('refuses flows all one way', () => {
    expect(() => run('finance.internal_rate_of_return', { flows: [{ time: 0, amount: 100 }, { time: 1, amount: 100 }] })).toThrow(/at least one payment out/)
  })
})

describe('Loan Schedule', () => {
  it('repays a level loan to exactly zero, the principal summing to the loan', () => {
    const out = run('finance.loan_schedule', { amount: 10000, i: 0.05, n: 10 })
    expect(out.values.payment as number).toBeCloseTo(10000 / ((1 - 1.05 ** -10) / 0.05), 9)
    expect((out.values.balance as number[])[9]).toBe(0)
    expect((out.values.principal as number[]).reduce((s, p) => s + p, 0)).toBeCloseTo(10000, 8)
  })

  it('ends a given payment with a drop payment, and refuses one below the interest', () => {
    const out = run('finance.loan_schedule', { solve: 'n', amount: 1000, i: 0.1, payment: 300 })
    expect(out.values.final_payment as number).toBeLessThan(300)
    expect(out.tiles[0]).toMatchObject({ symbol: 'n', value: out.values.count })
    expect(() => run('finance.loan_schedule', { solve: 'n', amount: 1000, i: 0.1, payment: 100 })).toThrow(/never repaid/)
  })

  // Solve for any unknown (docs/tool-template-v3.md §3): each answer, fed back, gives the others.
  it('solves for the amount, the rate and the balance, each the inverse of the level payment', () => {
    const level = run('finance.loan_schedule', { amount: 10000, i: 0.05, n: 10 })
    const P = level.values.payment as number
    expect(run('finance.loan_schedule', { solve: 'amount', payment: P, i: 0.05, n: 10 }).values.amount as number).toBeCloseTo(10000, 6)
    expect(run('finance.loan_schedule', { solve: 'i', amount: 10000, payment: P, n: 10 }).values.i as number).toBeCloseTo(0.05, 10)
    const b = run('finance.loan_schedule', { solve: 'balance', amount: 10000, i: 0.05, payment: 1000, n: 4 })
    expect(b.tiles[0].value).toBeCloseTo(10000 * 1.05 ** 4 - 1000 * ((1.05 ** 4 - 1) / 0.05), 8)
    expect(b.tiles[0].symbol).toBe('B₄')
  })
})

describe('Annuity, solved for any unknown', () => {
  const pv = (100 * (1 - 1.05 ** -10)) / 0.05
  it('gives the payment, the number of payments and the rate a present value implies', () => {
    expect(run('finance.annuity', { solve: 'payment', pv, n: 10, i: 0.05 }).values.payment as number).toBeCloseTo(100, 9)
    expect(run('finance.annuity', { solve: 'n', pv, payment: 100, i: 0.05 }).values.n as number).toBeCloseTo(10, 9)
    expect(run('finance.annuity', { solve: 'i', pv, payment: 100, n: 10 }).values.i as number).toBeCloseTo(0.05, 10)
    const due = run('finance.annuity', { solve: 'n', timing: 'due', pv: pv * 1.05, payment: 100, i: 0.05 })
    expect(due.values.n as number).toBeCloseTo(10, 9)
    expect(due.warnings).toEqual([])
  })
  it('says so when the payments never reach the present value, or reach it between two payments', () => {
    expect(() => run('finance.annuity', { solve: 'n', pv: 2500, payment: 100, i: 0.05 })).toThrow(/worth forever/)
    expect(run('finance.annuity', { solve: 'n', pv: 800, payment: 100, i: 0.05 }).warnings[0]).toMatch(/not a whole number/)
  })
  it('hands the solved annuity to Internal Rate of Return as cash flows that give back the rate', () => {
    const spec = toolById('finance.annuity')!
    const out = run('finance.annuity', { solve: 'payment', pv: 1000, n: 5, i: 0.06 })
    const flows = spec.next!.find(n => n.tool === 'finance.internal_rate_of_return')!.build(out.input, out as never)
    expect(run('finance.internal_rate_of_return', flows).values.irr as number).toBeCloseTo(0.06, 9)
  })
})

describe('Present Value, solved for the rate', () => {
  it('finds the rate at which the flows are worth a price, keeping spot rates where given', () => {
    const flows = [{ time: 1, amount: 100 }, { time: 2, amount: 100 }, { time: 3, amount: 1100 }]
    const at6 = run('finance.present_value', { i: 0.06, flows }).values.present_value as number
    const r = run('finance.present_value', { solve: 'i', pv: at6, flows })
    expect(r.values.i as number).toBeCloseTo(0.06, 10)
    expect(r.tiles[0]).toMatchObject({ symbol: 'i' })
    expect(() => run('finance.present_value', { solve: 'i', pv: 100, flows: [{ time: 1, amount: 100, spot: 0.05 }] })).toThrow(/spot rate/)
  })
})

describe('Bonds', () => {
  const terms = { face: 1000, coupon: 0.06, redemption: 1000, years: 10, m: 2 }

  it('prices a bond at par when it yields its coupon rate', () => {
    expect(run('finance.bond_price', { ...terms, yield: 0.06 }).values.price as number).toBeCloseTo(1000, 9)
  })

  it('finds the yield a price gives, inverting Bond Price', () => {
    const price = run('finance.bond_price', { ...terms, yield: 0.0725 }).values.price as number
    expect(run('finance.bond_yield', { ...terms, price }).values.nominal_yield as number).toBeCloseTo(0.0725, 10)
  })

  it('amortizes the book value from the price to the redemption value', () => {
    const out = run('finance.bond_amortization', { ...terms, yield: 0.05 })
    const book = out.values.book_value as number[]
    expect(book[book.length - 1]).toBe(1000)
    expect(out.values.price as number).toBeCloseTo(run('finance.bond_price', { ...terms, yield: 0.05 }).values.price as number, 9)
  })

  it('refuses a term that is not a whole number of coupons', () => {
    expect(() => run('finance.bond_price', { ...terms, years: 10.25 })).toThrow(/whole number of coupons/)
  })
})

describe('Duration & Convexity, and Redington Immunization', () => {
  it('gives a zero-coupon bond its maturity as duration', () => {
    const out = run('finance.duration_convexity', { i: 0.05, flows: [{ time: 7, amount: 100 }] })
    expect(out.values.macaulay as number).toBeCloseTo(7, 12)
    expect(out.values.modified as number).toBeCloseTo(7 / 1.05, 12)
    expect(out.values.convexity as number).toBeCloseTo((7 * 8) / 1.05 ** 2, 12)
  })

  it('finds the default portfolio immunized, and says which condition fails when it is not', () => {
    expect(run('finance.redington_immunization').values.immunized).toBe(true)
    const off = run('finance.redington_immunization', { flows: [{ time: 2, asset: 10000, liability: 10000 }] })
    expect(off.values.immunized).toBe(false)
    expect(off.warnings[0]).toMatch(/convexity/)
  })
})

describe('Loss distributions', () => {
  /** ∫₀ᵘ S(x) dx by composite Simpson: the definition the closed forms must agree with. */
  const integrate = (S: (x: number) => number, u: number, n = 20000) => {
    const h = u / n
    let sum = S(0) + S(u)
    for (let k = 1; k < n; k++) sum += S(k * h) * (k % 2 ? 4 : 2)
    return (sum * h) / 3
  }
  const models: Record<string, Record<string, number | string>> = {
    exponential: { family: 'exponential', theta: 1000 },
    uniform: { family: 'uniform', a: 200, b: 1800 },
    pareto: { family: 'pareto', alpha: 3, theta: 2000 },
    single_pareto: { family: 'single_pareto', alpha: 2.5, theta: 300 },
    gamma: { family: 'gamma', alpha: 2.5, theta: 400 },
    lognormal: { family: 'lognormal', mu: 6.5, sigma: 0.8 },
    weibull: { family: 'weibull', tau: 1.7, theta: 900 },
  }

  it.each(Object.entries(models))('holds the %s limited expected value to ∫ S(x) dx', (_name, params) => {
    const spec = tool('distributions.limited_expected_value')
    const model = lossModel(normalizeInput(spec, params).input)
    for (const u of [150, 700, 2500]) {
      expect(run('distributions.limited_expected_value', { ...params, u }).values.lev as number).toBeCloseTo(integrate(model.survival, u), 2)
    }
  })

  it('pays a franchise deductible back on every paid loss', () => {
    const base = { family: 'exponential', theta: 1000, deductible: 500 }
    const ordinary = run('distributions.expected_payment', base).values
    const franchise = run('distributions.expected_payment', { ...base, type: 'franchise' }).values
    expect(franchise.per_loss as number).toBeCloseTo((ordinary.per_loss as number) + 500 * Math.exp(-0.5), 9)
    // Memoryless: the ordinary per-payment mean is the mean itself.
    expect(ordinary.per_payment as number).toBeCloseTo(1000, 9)
  })

  it('caps the payment at the maximum covered loss, and refuses one below the deductible', () => {
    const capped = run('distributions.expected_payment', { family: 'uniform', a: 0, b: 1000, deductible: 200, limit: 600 }).values
    // ∫₂₀₀⁶⁰⁰ (1000 − x)/1000 dx = 400 − (600² − 200²)/2000 = 240.
    expect(capped.per_loss as number).toBeCloseTo(240, 9)
    expect(() => run('distributions.expected_payment', { deductible: 500, limit: 400 })).toThrow(/above the deductible/)
  })

  it('inverts the distribution function for its quantile', () => {
    for (const input of [{ family: 'normal', mu: 3, sigma: 2 }, { family: 'gamma', alpha: 3, theta: 2 }, { family: 'lognormal', mu: 0, sigma: 1 }]) {
      const q = run('distributions.distribution', { ...input, q: 0.9 }).values.quantile as number
      expect(run('distributions.distribution', { ...input, x: q }).values.cdf as number).toBeCloseTo(0.9, 9)
    }
    // A count's quantile is the smallest k with F(k) ≥ q.
    expect(run('distributions.distribution', { family: 'binomial', n: 2, p: 0.5, q: 0.75 }).values.quantile).toBe(1)
  })
})

describe('Bühlmann Credibility', () => {
  it('weights the risk by n / (n + EPV / VHM)', () => {
    const out = run('credibility.buhlmann_credibility', { epv: 100, vhm: 25, exposure: 4, observed: 80, prior: 50 }).values
    expect(out.k).toBe(4)
    expect(out.z).toBe(0.5)
    expect(out.estimate).toBe(65)
  })
})

describe('Age-to-Age Factors', () => {
  const triangle = {
    origins: ['2021', '2022', '2023'],
    ages: [12, 24, 36],
    values: [[1000, 1500, 1650], [1100, 1700, null], [1200, null, null]],
  }

  it('takes each average the way it is defined', () => {
    const pairs = factorsAt({ ...triangle, values: triangle.values }, 0)
    expect(pairs.map(p => p.factor)).toEqual([1.5, 1700 / 1100])
    expect(averageFactor(pairs, 'volume')).toBeCloseTo(3200 / 2100, 12)
    expect(averageFactor(pairs, 'simple')).toBeCloseTo((1.5 + 1700 / 1100) / 2, 12)
    expect(averageFactor(pairs, 'geometric')).toBeCloseTo(Math.sqrt(1.5 * (1700 / 1100)), 12)
    // Latest n takes the most recent origins; asking for more than there are takes them all.
    expect(averageFactor(pairs, 'volume', 1)).toBeCloseTo(1700 / 1100, 12)
    expect(averageFactor(pairs, 'volume', 9)).toBeCloseTo(3200 / 2100, 12)
    const five = [1.1, 1.3, 1.2, 1.5, 1.0].map(f => ({ factor: f, from: 100, to: 100 * f }))
    // Medial: drop the highest and lowest of the latest five.
    expect(averageFactor(five, 'medial', 5)).toBeCloseTo((1.1 + 1.3 + 1.2) / 3, 12)
    expect(averageFactor(five, 'simple', 3)).toBeCloseTo((1.2 + 1.5 + 1.0) / 3, 12)
    // Medial over two factors is their simple mean (Friedland, Chapter 7, Exhibit I's footnote).
    expect(averageFactor(five, 'medial', 2)).toBeCloseTo((1.5 + 1.0) / 2, 12)
  })

  it('says when a factor rests on one origin', () => {
    const out = run('reserving.age_to_age_factors', { triangle })
    expect(out.values.averages).toEqual([3200 / 2100, 1.1])
    expect(out.warnings).toEqual(['The 24–36 factor rests on one origin.'])
  })

  it('reads a bare matrix, and refuses a triangle with a hole', () => {
    expect(() => run('reserving.age_to_age_factors', { triangle: triangle.values })).not.toThrow()
    expect(() => run('reserving.age_to_age_factors', { triangle: [[1, null, 3], [1, 2, null]] })).toThrow(/without gaps/)
  })

  it('hands its averages to Development to Ultimate', () => {
    const spec = tool('reserving.age_to_age_factors')
    const input = normalizeInput(spec, { triangle }).input
    const built = spec.next![0].build(input, spec.compute(input))
    const cdfs = run('reserving.development_to_ultimate', built).values.cdfs as number[]
    expect(cdfs[0]).toBeCloseTo((3200 / 2100) * 1.1, 12)
    expect(cdfs[2]).toBe(1)
  })
})

describe('Development to Ultimate', () => {
  it('multiplies the factors from each age, then the tail', () => {
    const out = run('reserving.development_to_ultimate', {
      tail: 1.05,
      factors: [{ age: 12, factor: 2 }, { age: 24, factor: 1.5 }, { age: 36, factor: null }],
    })
    expect(out.values.cdfs).toEqual([2 * 1.5 * 1.05, 1.5 * 1.05, 1.05])
    expect(out.judgments[0]).toMatchObject({ field: 'tail', default: false })
  })

  it('allows a blank factor only on the last age', () => {
    expect(() => run('reserving.development_to_ultimate', { factors: [{ age: 12, factor: null }, { age: 24, factor: 1.1 }] })).toThrow(/Only the last age/)
  })
})

describe('Chain Ladder, Expected Claims and Bornhuetter-Ferguson', () => {
  const rows = [
    { origin: '2021', latest: 1650, cdf: 1, expected: 1700 },
    { origin: '2022', latest: 1700, cdf: 1.1, expected: 1850 },
    { origin: '2023', latest: 1200, cdf: (3200 / 2100) * 1.1, expected: 1950 },
  ]

  it('develops the latest values to ultimate', () => {
    const out = run('reserving.chain_ladder', { rows })
    expect((out.values.ultimate as number[])[1]).toBeCloseTo(1870, 9)
    expect(out.values.reserve_label).toBe('IBNR')
    expect(run('reserving.chain_ladder', { rows, basis: 'paid' }).values.reserve_label).toBe('Unpaid')
  })

  it('reproduces the BF worked through in docs/actuarial-tools.md §7.3', () => {
    const out = run('reserving.bornhuetter_ferguson', { rows })
    expect(out.values.total_ultimate as number).toBeCloseTo(5504.83, 2)
    expect(out.values.total_reserve as number).toBeCloseTo(954.83, 2)
    expect((out.values.percent_unreported as number[])[2]).toBeCloseTo(0.4034, 4)
  })

  it('equals chain ladder when expected claims are the chain-ladder ultimate', () => {
    const cl = run('reserving.chain_ladder', { rows }).values.ultimate as number[]
    const bf = run('reserving.bornhuetter_ferguson', { rows: rows.map((r, k) => ({ ...r, expected: cl[k] })) }).values.ultimate as number[]
    bf.forEach((u, k) => expect(u).toBeCloseTo(cl[k], 9))
  })

  it('sets expected claims at the ELR times premium', () => {
    const out = run('reserving.expected_claims', { elr: 0.7, rows: [{ origin: 'a', premium: 1000 }] })
    expect(out.values.total_expected).toBeCloseTo(700, 12)
    expect(out.judgments[0]).toMatchObject({ field: 'elr', default: false })
  })
})

describe('Benktander, Cape Cod and Ratio Triangle', () => {
  const rows = [
    { origin: '2021', latest: 1650, cdf: 1, expected: 1700, premium: 2500 },
    { origin: '2022', latest: 1700, cdf: 1.1, expected: 1850, premium: 2600 },
    { origin: '2023', latest: 1200, cdf: 1.6, expected: 1950, premium: 2700 },
  ]

  it('is the B-F after one iteration, and approaches the chain ladder after many', () => {
    const bf = run('reserving.bornhuetter_ferguson', { rows }).values.ultimate as number[]
    const one = run('reserving.benktander', { rows, iterations: 1 }).values.ultimate as number[]
    one.forEach((u, k) => expect(u).toBeCloseTo(bf[k], 9))
    const cl = run('reserving.chain_ladder', { rows }).values.ultimate as number[]
    const many = run('reserving.benktander', { rows, iterations: 100 }).values.ultimate as number[]
    many.forEach((u, k) => expect(u).toBeCloseTo(cl[k], 6))
  })

  it('takes its claim ratio from the data: latest claims over used-up premium', () => {
    const out = run('reserving.cape_cod', { rows }).values
    const elr = (1650 + 1700 + 1200) / (2500 + 2600 / 1.1 + 2700 / 1.6)
    expect(out.elr as number).toBeCloseTo(elr, 12)
    expect((out.ultimate as number[])[2]).toBeCloseTo(1200 + elr * 2700 * (1 - 1 / 1.6), 9)
  })

  it('divides two triangles of one shape cell by cell, and refuses two of different shapes', () => {
    const out = run('reserving.ratio_triangle')
    expect((out.values.ratios as (number | null)[][])[0][0]).toBeCloseTo(0.4, 12)
    expect((out.values.ratios as (number | null)[][])[2][1]).toBeNull()
    expect(() => run('reserving.ratio_triangle', { numerator: [[1, 2], [3, null]], denominator: [[1, 2, 3], [4, 5, null], [6, null, null]] })).toThrow(/same shape/)
  })
})

describe('Triangle from Claim Listing', () => {
  const rows = [
    { claim: 'A', accident: '2022-03-01', report: '2022-04-01', date: '2022-06-30', paid: 100, case: 400 },
    { claim: 'A', accident: '2022-03-01', report: '2022-04-01', date: '2023-02-15', paid: 250, case: null },
    { claim: 'A', accident: '2022-03-01', report: '2022-04-01', date: '2023-11-01', paid: 150, case: 0 },
    { claim: 'B', accident: '2022-12-20', report: '2023-01-10', date: '2023-05-05', paid: 80, case: 300 },
    { claim: 'C', accident: '2023-07-04', report: '', date: '2023-09-09', paid: 60, case: 90 },
  ]
  const triangle = (measure: string, extra: Record<string, unknown> = {}) =>
    (run('reserving.claim_triangle', { measure, valuation: '2023-12-31', rows, ...extra }).values.triangle as { origins: string[]; ages: number[]; values: (number | null)[][] })

  it('sums each claim into its accident year at each diagonal, and only once it is reported', () => {
    // B happened in 2022 and was reported in 2023, so 2022 at 12 is claim A alone.
    expect(triangle('paid')).toEqual({ origins: ['2022', '2023'], ages: [12, 24], values: [[100, 580], [60, null]] })
    expect(triangle('count').values).toEqual([[1, 2], [1, null]])
  })

  it('carries a blank case outstanding forward, and adds it to paid for reported claims', () => {
    expect(triangle('case').values).toEqual([[400, 300], [90, null]])
    expect(triangle('reported').values).toEqual([[500, 880], [150, null]])
  })

  it('counts ages from the start of the accident year to a valuation that is not a year-end', () => {
    const r = run('reserving.claim_triangle', { valuation: '2023-06-30', rows })
    expect((r.values.triangle as { ages: number[] }).ages).toEqual([6, 18])
    expect((r.values.triangle as { values: unknown }).values).toEqual([[100, 430], [null, null]].map((row, i) => (i === 0 ? row : [0, null])))
    expect(r.warnings.join(' ')).toMatch(/2 rows are dated after the valuation date/)
  })

  it('says what it found wrong with the listing, and refuses a claim with two accident dates', () => {
    const odd = [...rows, { claim: 'D', accident: '2023-05-01', report: '2023-04-01', date: '2023-04-15', paid: -20, case: 0 }]
    const w = run('reserving.claim_triangle', { valuation: '2023-12-31', rows: odd }).warnings.join(' ')
    expect(w).toMatch(/Claim D was reported on 2023-04-01, before its accident date/)
    expect(w).toMatch(/1 row is dated before the claim's accident date/)
    expect(w).toMatch(/1 row has a negative payment/)
    expect(() => run('reserving.claim_triangle', { rows: [...rows, { ...rows[0], accident: '2021-03-01' }] })).toThrow(/one accident date/)
    expect(() => run('reserving.claim_triangle', { rows: [{ ...rows[0], date: 'last June' }] })).toThrow(/must be a date/)
  })

  it('hands its triangle to Age-to-Age Factors', () => {
    const spec = tool('reserving.claim_triangle')
    const out = run('reserving.claim_triangle')
    const next = spec.next![0].build(out.input, out)
    expect(run('reserving.age_to_age_factors', next).values.intervals).toEqual(['12–24', '24–36'])
  })
})

describe('Expected Emergence', () => {
  const row = { origin: '2023', ultimate: 1000, start: 600, p_start: 0.6, p_end: 0.8, end: 790 }

  it('expects the share of the unreported claims the pattern reports in the period', () => {
    const r = run('reserving.expected_emergence', { rows: [row] })
    // 400 unreported, half of the 40% still to come: 200.
    expect(r.values.total_expected).toBeCloseTo(200, 9)
    expect(r.values.total_actual).toBe(190)
    expect(r.values.total_difference).toBeCloseTo(-10, 9)
    expect(r.tiles.map(t => t.label)).toEqual(['Expected reported emergence', 'Actual reported emergence', 'Actual less expected'])
    expect(run('reserving.expected_emergence', { basis: 'paid', rows: [row] }).tiles[0].label).toBe('Expected paid emergence')
  })

  it('expects nothing from an origin already fully reported, and says so when its ultimate disagrees', () => {
    const r = run('reserving.expected_emergence', { rows: [{ ...row, p_start: 1, p_end: 1 }] })
    expect(r.values.total_expected).toBe(0)
    expect(r.warnings[0]).toMatch(/nothing more is expected, but its ultimate and its claims differ by 400.00/)
  })

  it('leaves the actual untotalled while an origin has no claims at the end', () => {
    const r = run('reserving.expected_emergence', { rows: [row, { ...row, origin: '2022', end: null }] })
    expect(r.tiles).toHaveLength(1)
    expect(r.values.total_actual).toBeNull()
    expect(r.values.actual).toEqual([190, null])
  })

  it('takes its percentages from Development to Ultimate, keeping the reader\'s own ultimates and claims', () => {
    const spec = tool('reserving.development_to_ultimate')
    const out = run('reserving.development_to_ultimate', { factors: [{ age: 12, factor: 2 }, { age: 24, factor: 1.25 }, { age: 36, factor: null }] })
    // 40%, 80% and 100% developed at 12, 24 and 36.
    const handoff = spec.next!.find(n => n.tool === 'reserving.expected_emergence')!
    const own = { rows: [{ origin: '2022', ultimate: 1000, start: 780, p_start: 0.5, p_end: 0.5, end: 990 }, { origin: '2023', ultimate: 1000, start: 400, p_start: 0.5, p_end: 0.5, end: 800 }] }
    const next = handoff.build(out.input, out, own)
    expect(next.rows).toEqual([
      { origin: '2022', ultimate: 1000, start: 780, p_start: 0.8, p_end: 1, end: 990 },
      { origin: '2023', ultimate: 1000, start: 400, p_start: 0.4, p_end: 0.8, end: 800 },
    ])
    const r = run('reserving.expected_emergence', next)
    // 2022: all 220 unreported. 2023: 600 unreported, 0.4 of the 0.6 still to come.
    expect((r.values.expected as number[])[0]).toBeCloseTo(220, 9)
    expect((r.values.expected as number[])[1]).toBeCloseTo(400, 9)
  })

  it('refuses a percentage that is not a decimal', () => {
    expect(() => run('reserving.expected_emergence', { rows: [{ ...row, p_end: 80 }] })).toThrow(/decimal between 0 and 2/)
  })
})

describe('Frequency-Severity', () => {
  it('multiplies each origin\'s counts by its severity, and takes reported claims off for the IBNR', () => {
    const r = run('reserving.frequency_severity', { rows: [{ origin: '2023', counts: 200, severity: 5000, reported: 700000 }, { origin: '2024', counts: 150, severity: 6000, reported: 300000 }] })
    expect(r.values.ultimate).toEqual([1000000, 900000])
    expect(r.values.ibnr).toEqual([300000, 600000])
    expect(r.values.total_ultimate).toBe(1900000)
    expect(r.values.total_ibnr).toBe(900000)
    expect(r.tiles.map(t => t.label)).toEqual(['Ultimate', 'IBNR'])
  })

  it('leaves the IBNR untotalled while an origin has no reported claims', () => {
    const r = run('reserving.frequency_severity', { rows: [{ origin: '2023', counts: 200, severity: 5000, reported: 700000 }, { origin: '2024', counts: 150, severity: 6000 }] })
    expect(r.tiles).toHaveLength(1)
    expect(r.values.ibnr).toEqual([300000, null])
    expect(r.values.total_ibnr).toBeNull()
    expect(r.warnings).toEqual(['1 origin has no reported claims, so the IBNR is not totalled.'])
  })

  it('says when an ultimate is below what is already reported', () => {
    const r = run('reserving.frequency_severity', { rows: [{ origin: '2023', counts: 100, severity: 5000, reported: 520000 }] })
    expect(r.values.total_ibnr).toBe(-20000)
    expect(r.warnings[0]).toMatch(/20,000\.00 below its reported claims/)
  })
})

describe('Case Outstanding Development', () => {
  const tri = (values: (number | null)[][]) => ({ origins: ['2022', '2023'], ages: [12, 24], values })
  const input = { case: tri([[1000, 400], [2000, null]]), paid: tri([[500, 1100], [800, null]]) }

  it('pays each origin\'s case outstanding off at the ratios the older origins show', () => {
    const r = run('reserving.case_outstanding_development', input)
    // 2022 paid 600 of its 1,000 in the year and kept 400: ratios of 0.6 and 0.4.
    expect(r.values.paid_ratios).toEqual([0.6])
    expect(r.values.case_ratios).toEqual([0.4])
    // 2022: 1,100 paid and its 400 of case outstanding. 2023: 800 + 0.6 × 2,000 + 0.4 × 2,000.
    expect(r.values.ultimate).toEqual([1500, 2800])
    expect(r.values.ibnr).toEqual([0, 0])
    expect(r.values.unpaid).toEqual([400, 2000])
    expect(r.judgments.filter(j => j.default).map(j => j.field)).toEqual(['latest', 'to_ultimate'])
  })

  it('pays the last case outstanding at the ratio to ultimate', () => {
    const r = run('reserving.case_outstanding_development', { ...input, to_ultimate: 1.1 })
    expect(r.values.ultimate).toEqual([1540, 2880])
    expect(r.values.ibnr).toEqual([40, 80])
  })

  it('rounds a ratio to three decimals only when asked', () => {
    const thirds = { case: tri([[900, 300], [900, null]]), paid: tri([[0, 100], [0, null]]) }
    expect((run('reserving.case_outstanding_development', thirds).values.case_ratios as number[])[0]).toBeCloseTo(1 / 3, 12)
    expect(run('reserving.case_outstanding_development', { ...thirds, rounding: 'three' }).values.case_ratios).toEqual([0.333])
  })

  it('refuses triangles that do not line up', () => {
    expect(() => run('reserving.case_outstanding_development', { ...input, paid: tri([[500, 1100], [800, 900]]) })).toThrow(/reaches a different age/)
    expect(() => run('reserving.case_outstanding_development', { ...input, paid: { origins: ['2021', '2022', '2023'], ages: [12, 24, 36], values: [[1, 2, 3], [1, 2, null], [1, null, null]] } })).toThrow(/same shape/)
  })
})

describe('Case Outstanding Development, its warnings', () => {
  it('says once that an interval rests on one origin', () => {
    const r = run('reserving.case_outstanding_development', {})
    const thin = r.warnings.filter(w => w.includes('rest on one origin'))
    expect(new Set(thin).size).toBe(thin.length)
  })
})

describe('Case Adequacy Adjustment', () => {
  const tri = (values: (number | null)[][]) => ({ origins: ['2022', '2023'], ages: [12, 24], values })
  const input = { trend: 0.1, reported: tri([[1000, 1500], [1400, null]]), paid: tri([[400, 900], [500, null]]), open: tri([[100, 60], [90, null]]) }

  it('carries the latest average case outstanding back at the trend, and leaves the latest diagonal alone', () => {
    const r = run('reserving.case_adequacy_adjustment', input)
    const t = (r.values.triangle as { values: (number | null)[][] }).values
    // 2023 holds 900 on 90 open claims: 10 each, so 2022 at 12 is 10 ÷ 1.1 on its 100 open, plus 400 paid.
    expect(t[0][0]).toBeCloseTo(100 * (10 / 1.1) + 400, 9)
    expect(t[0][1]).toBe(1500)
    expect(t[1]).toEqual([1400, null])
    expect(r.values.latest_average_case).toEqual([10, 10])
    expect(r.values.total_change).toBeCloseTo(100 * (10 / 1.1) + 400 - 1000, 9)
  })

  it('refuses case outstanding with no open claims on the latest diagonal', () => {
    expect(() => run('reserving.case_adequacy_adjustment', { ...input, open: tri([[100, 60], [0, null]]) })).toThrow(/no open claims/)
  })

  it('hands the adjusted triangle to Age-to-Age Factors', () => {
    const out = run('reserving.case_adequacy_adjustment')
    const next = tool('reserving.case_adequacy_adjustment').next![0].build(out.input, out)
    expect(run('reserving.age_to_age_factors', next).values.intervals).toEqual(['12–24', '24–36'])
  })
})

describe('Settlement Rate Adjustment', () => {
  const tri = (values: (number | null)[][]) => ({ origins: ['2021', '2022', '2023'], ages: [12, 24, 36], values })
  const input = {
    paid: tri([[100, 400, 800], [100, 400, null], [100, null, null]]),
    closed: tri([[50, 80, 90], [50, 70, null], [40, null, null]]),
    rows: [{ origin: '2021', counts: 100 }, { origin: '2022', counts: 100 }, { origin: '2023', counts: 100 }],
  }

  it('restates closed counts at the latest disposal rates, and reads paid claims at them off each origin\'s curve', () => {
    const r = run('reserving.settlement_rate_adjustment', input)
    expect(r.values.disposal_rates).toEqual([0.4, 0.7, 0.9])
    expect(r.values.adjusted_closed).toEqual([[40, 70, 90], [40, 70, null], [40, null, null]])
    const t = (r.values.triangle as { values: (number | null)[][] }).values
    // 2021 at 24: 70 closed is inside 50 to 80, where paid runs from 100 to 400.
    expect(t[0][1]).toBeCloseTo(100 * Math.pow(4, 20 / 30), 9)
    // 2021 at 12: 40 closed is below every count it has, so the 12 to 24 curve is run back.
    expect(t[0][0]).toBeCloseTo(100 * Math.pow(4, -10 / 30), 9)
    // The latest diagonal is not touched.
    expect([t[0][2], t[1][1], t[2][0]]).toEqual([800, 400, 100])
    expect(r.warnings).toEqual(["2 cells are read past the origin's own closed counts, on the nearest curve."])
  })

  it('needs an ultimate count for every origin, and positive paid claims to fit', () => {
    expect(() => run('reserving.settlement_rate_adjustment', { ...input, rows: input.rows.slice(1) })).toThrow(/one ultimate claim count for each origin/)
    expect(() => run('reserving.settlement_rate_adjustment', { ...input, paid: tri([[0, 400, 800], [100, 400, null], [100, null, null]]) })).toThrow(/needs both to be positive/)
  })

  it('hands the adjusted triangle to Age-to-Age Factors', () => {
    const out = run('reserving.settlement_rate_adjustment')
    const next = tool('reserving.settlement_rate_adjustment').next![0].build(out.input, out)
    expect(run('reserving.age_to_age_factors', next).values.intervals).toEqual(['12–24', '24–36'])
  })
})

describe('Classical and Kittel ULAE', () => {
  const rows = [{ year: '2022', paid_ulae: 30, paid: 500, reported: 700 }, { year: '2023', paid_ulae: 50, paid: 500, reported: 900 }]

  it('takes the all-year ratio of paid ULAE to paid claims, on half the case outstanding and all the IBNR', () => {
    const r = run('reserving.ulae_classical', { rows, case: 1000, ibnr: 400 })
    expect(r.values.ratios).toEqual([0.06, 0.1])
    expect(r.values.all_year_ratio).toBe(0.08)
    // 8% of (half of 1,000 plus 400).
    expect(r.values.unpaid_ulae).toBeCloseTo(72, 9)
    expect(r.tiles[1].label).toBe('ULAE ratio, all years')
    expect(r.judgments.filter(j => j.default).map(j => j.field)).toEqual(['selected', 'opening'])
  })

  it('uses a selected ratio in place of the all-year one', () => {
    const r = run('reserving.ulae_classical', { rows, case: 1000, ibnr: 400, selected: '5%' })
    expect(r.values.unpaid_ulae).toBeCloseTo(45, 9)
    expect(r.tiles[1].label).toBe('Selected ULAE ratio')
  })

  it('treats IBNR that is not pure as development on open claims', () => {
    const r = run('reserving.ulae_classical', { rows, case: 1000, ibnr: 400, ibnr_basis: 'pure', pure: 100, selected: 0.1 })
    // Half of 1,300 open, and all of the 100 not yet opened.
    expect(r.values.unpaid_ulae).toBeCloseTo(75, 9)
    expect(run('reserving.ulae_classical', { rows, case: 1000, ibnr: 400, ibnr_basis: 'pure', pure: 500 }).warnings).toEqual(['The pure IBNR is more than the whole IBNR.'])
  })

  it('divides by the average of paid and reported claims under Kittel', () => {
    const r = run('reserving.ulae_kittel', { rows, case: 1000, ibnr: 400 })
    expect(r.values.bases).toEqual([600, 700])
    expect(r.values.ratios).toEqual([0.05, 50 / 700])
    expect(r.values.all_year_ratio).toBeCloseTo(80 / 1300, 12)
    expect(r.values.unpaid_ulae).toBeCloseTo((80 / 1300) * 900, 9)
  })

  it('moves the share spent at opening', () => {
    expect(run('reserving.ulae_classical', { rows, case: 1000, ibnr: 400, opening: 0.6, selected: 0.1 }).values.unpaid_ulae).toBeCloseTo(80, 9)
  })
})

describe('Credibility Weighting', () => {
  it('gives Z to the indication and the rest to the complement', () => {
    const r = run('ratemaking.credibility_weighting', { z: 0.6, indication: '10%', complement: '5%' })
    expect(r.values.weighted).toBeCloseTo(0.08, 12)
    expect(r.tiles[0]).toMatchObject({ label: 'Credibility-weighted change', unit: 'percent' })
    expect(r.judgments.find(j => j.field === 'complement')?.default).toBe(false)
  })

  it('blends amounts from their own two fields', () => {
    const r = run('ratemaking.credibility_weighting', { kind: 'amount', z: 0.25, indication_amount: 400, complement_amount: 600 })
    expect(r.values.weighted).toBe(550)
    expect(r.tiles[0]).toMatchObject({ label: 'Credibility-weighted amount', unit: 'money' })
  })

  it('is the indication at full credibility and the complement at none', () => {
    expect(run('ratemaking.credibility_weighting', { z: 1, indication: -0.062, complement: 0.062 }).values.weighted).toBe(-0.062)
    expect(run('ratemaking.credibility_weighting', { z: 0, indication: -0.062, complement: 0.062 }).values.weighted).toBe(0.062)
    expect(() => run('ratemaking.credibility_weighting', { z: 1.2 })).toThrow()
  })

  it('takes Z from Partial Credibility', () => {
    const out = run('credibility.partial_credibility', { claims: 683, standard: 1082 })
    const next = tool('credibility.partial_credibility').next![0].build(out.input, out)
    expect(run('ratemaking.credibility_weighting', next).input.z).toBeCloseTo(Math.sqrt(683 / 1082), 12)
  })
})

describe('Reconcile', () => {
  it('takes what is explained off the difference, as the Data Reconciliation page works it', () => {
    const r = run('general.reconcile')
    expect(r.values.unexplained).toEqual([-75, 0])
    expect(r.values.tied).toEqual([false, true])
    expect(r.values.all_tied).toBe(false)
    expect(r.warnings).toEqual(['Policies in the file: -75.00 is unexplained, -0.60% of the control.'])
    expect(r.judgments.find(j => j.field === 'tolerance')?.default).toBe(true)
  })

  it('ties a figure inside the tolerance, and one that differs only by rounding', () => {
    const r = run('general.reconcile', { tolerance: '1%', rows: [{ item: 'Count', figure: 12285, control: 12400, known: -40 }, { item: 'Sum', figure: 0.1 + 0.2, control: 0.3 }] })
    expect(r.values.all_tied).toBe(true)
    expect(r.warnings).toEqual([])
    expect(run('general.reconcile', { rows: [{ item: 'Sum', figure: 0.1 + 0.2, control: 0.3 }] }).values.all_tied).toBe(true)
  })

  it('never ties to a control of zero unless the figure is zero too', () => {
    const r = run('general.reconcile', { tolerance: 0.5, rows: [{ item: 'Recoveries', figure: 5, control: 0 }] })
    expect(r.values.open).toBe(1)
    expect(r.warnings[0]).toBe('Recoveries: 5.00 is unexplained.')
  })
})

describe('Loss Ratio Method', () => {
  it('indicates the change from the loss, expense and profit ratios', () => {
    const out = run('ratemaking.loss_ratio_method', { loss_ratio: 0.65, fixed: 0.05, variable: 0.2, profit: 0.05 })
    expect(out.values.indicated_change as number).toBeCloseTo(0.7 / 0.75 - 1, 12)
    expect(out.values.variable_permissible_loss_ratio as number).toBeCloseTo(0.75, 12)
  })

  it('refuses expenses and profit that leave no room', () => {
    expect(() => run('ratemaking.loss_ratio_method', { variable: 0.6, profit: 0.4 })).toThrow(/below 100%/)
  })
})

describe('dates', () => {
  it('reads ISO, US and the texts\' two-digit years, and refuses what is not a date', () => {
    expect(parseDate('2017-01-01')).toEqual({ y: 2017, m: 1, d: 1 })
    expect(parseDate('04/01/2011')).toEqual({ y: 2011, m: 4, d: 1 })
    expect(parseDate('10/01/10')).toEqual({ y: 2010, m: 10, d: 1 })
    expect(parseDate('02/30/2016')).toBeNull()
    expect(parseDate('soon')).toBeNull()
  })

  it('measures time in months, as the ratemaking texts do', () => {
    expect(decimalYear(parseDate('2011-04-01')!)).toBe(2011.25)
    expect(decimalYear(parseDate('2015-07-01')!)).toBe(2015.5)
    expect(dateOfYear(2017.75)).toBe('2017-10-01')
  })
})

describe('Ratemaking', () => {
  it('earns a calendar year\'s premium by the parallelogram', () => {
    // A 5% change on 1 April, annual policies: 0.75² / 2 of the year's premium earns at the new rate.
    const out = run('ratemaking.on_level_factors', { changes: [{ date: '2023-04-01', change: 0.05 }], term: 12, first: 2023, last: 2024 }).values
    expect((out.portions as number[][])[0][1]).toBeCloseTo(0.75 ** 2 / 2, 12)
    expect((out.factors as number[])[0]).toBeCloseTo(1.05 / (1 - 0.75 ** 2 / 2 + 1.05 * (0.75 ** 2 / 2)), 12)
    // By policy year the change is in for the policies written after it: three-quarters of the year.
    const py = run('ratemaking.on_level_factors', { changes: [{ date: '2023-04-01', change: 0.05 }], basis: 'policy', first: 2023, last: 2023 }).values
    expect((py.portions as number[][])[0][1]).toBeCloseTo(0.75, 12)
  })

  it('splits written premium into earned and unearned, year by year', () => {
    const out = run('ratemaking.earned_premium', { term: 12, policies: [{ policy: 'A', effective: '2023-07-01', amount: 1200 }] }).values
    expect(out.years).toEqual([2023, 2024])
    expect(out.earned).toEqual([600, 600])
    expect(out.unearned).toEqual([600, 0])
  })

  it('fits an exponential trend exactly to a series growing at a constant rate', () => {
    const points = Array.from({ length: 8 }, (_, k) => ({ period: `Q${k}`, value: 100 * 1.04 ** (k / 4) }))
    const out = run('ratemaking.trend_fit', { points }).values
    expect(out.trend as number).toBeCloseTo(0.04, 12)
    expect(out.r2 as number).toBeCloseTo(1, 12)
    expect(run('ratemaking.trend_fit', { points, latest: 4 }).values.points).toBe(4)
  })

  it('trends from the experience period\'s average accident date to the future one', () => {
    const ay = run('ratemaking.trend_factor', { trend: 0.05, year: 2023, effective: '2025-01-01', in_effect: 12, term: 12 }).values
    expect(ay.period).toBeCloseTo(2.5, 12)
    expect(ay.factor as number).toBeCloseTo(1.05 ** 2.5, 12)
    // A policy year's losses happen half a term later than the year's middle.
    expect(run('ratemaking.trend_factor', { trend: 0.05, basis: 'policy', year: 2023, effective: '2025-01-01', in_effect: 12, term: 12 }).values.period).toBeCloseTo(2, 12)
  })

  it('splits each expense type into its fixed and variable provisions', () => {
    const out = run('ratemaking.expense_ratios', { rows: [{ type: 'a', expenses: 10, premium: 100, fixed_share: 0.75 }, { type: 'b', expenses: 5, premium: 50, fixed_share: 0 }] }).values
    expect(out.fixed_provision as number).toBeCloseTo(0.075, 12)
    expect(out.variable_provision as number).toBeCloseTo(0.125, 12)
  })

  it('agrees with the Loss Ratio Method on the permissible loss ratio, and prices by the pure premium', () => {
    const plr = run('ratemaking.permissible_loss_ratio', { fixed: 0.05, variable: 0.2, profit: 0.05 }).values
    expect(plr.variable_permissible_loss_ratio).toBeCloseTo(run('ratemaking.loss_ratio_method', { variable: 0.2, profit: 0.05 }).values.variable_permissible_loss_ratio as number, 12)
    expect(plr.permissible_loss_ratio as number).toBeCloseTo(0.7, 12)
    const pp = run('ratemaking.pure_premium_method', { pure_premium: 300, fixed: 50, variable: 0.2, profit: 0.05, current: 400 }).values
    expect(pp.indicated_rate as number).toBeCloseTo(350 / 0.75, 12)
    expect(pp.indicated_change as number).toBeCloseTo(350 / 0.75 / 400 - 1, 12)
  })
})

describe('Credibility', () => {
  it('gives the classical 1,082-claim standard at p = 90%, k = 5%', () => {
    const out = run('credibility.full_credibility_standard', { p: 0.9, k: 0.05 })
    expect(out.values.z as number).toBeCloseTo(1.644854, 6)
    expect(out.values.standard as number).toBeCloseTo(1082.217, 3)
  })

  it('scales the standard for severity and pure premium', () => {
    const n0 = run('credibility.full_credibility_standard').values.n0 as number
    expect(run('credibility.full_credibility_standard', { basis: 'severity', cv: 2 }).values.standard as number).toBeCloseTo(n0 * 4, 9)
    expect(run('credibility.full_credibility_standard', { basis: 'pure_premium', cv: 2 }).values.standard as number).toBeCloseTo(n0 * 5, 9)
  })

  it('applies the square-root rule, capped at one', () => {
    expect(run('credibility.partial_credibility', { claims: 270.5, standard: 1082 }).values.z as number).toBeCloseTo(0.5, 12)
    expect(run('credibility.partial_credibility', { claims: 5000, standard: 1082 }).values.z).toBe(1)
  })

  it('inverts the normal CDF to machine precision', () => {
    for (const p of [1e-6, 0.01, 0.3, 0.5, 0.95, 0.999999]) expect(standardNormalCdf(inverseNormalCdf(p))).toBeCloseTo(p, 12)
  })
})

describe('run links', () => {
  it('round-trips an input through the URL fragment, unicode included', async () => {
    const { decodeRunInput, encodeRunInput, runPath } = await import('./share')
    const input = { rows: [{ origin: 'AY 2023 — Δ', latest: 1200.5, cdf: null }] }
    expect(decodeRunInput(`#input=${encodeRunInput(input)}`)).toEqual(input)
    expect(runPath('chain-ladder', input)).toMatch(/^\/tools\/chain-ladder#input=[A-Za-z0-9_-]+$/)
    expect(decodeRunInput('#input=!!')).toBeNull()
    expect(decodeRunInput('')).toBeNull()
  })
})

describe('arithmetic in a cell (§6.6)', () => {
  it('reads sums, products, powers, brackets and percents', async () => {
    const { readNumber, evaluateArithmetic } = await import('./input')
    expect(readNumber('1700*1.05', false)).toBeCloseTo(1785)
    expect(readNumber('=1850/1.1', false)).toBeCloseTo(1681.818181)
    expect(readNumber('1,000 + 250', false)).toBe(1250)
    expect(readNumber('(1+5%)^2', false)).toBeCloseTo(1.1025)
    expect(readNumber('2×3−1', false)).toBe(5)
    expect(readNumber('-2^2', false)).toBe(-4)
    expect(readNumber('5%', true)).toBe(0.05)
    expect(evaluateArithmetic('1/0')).toBeNull()
    expect(evaluateArithmetic('lots')).toBeNull()
    expect(evaluateArithmetic('1+')).toBeNull()
    expect(evaluateArithmetic('(1+2')).toBeNull()
    expect(evaluateArithmetic('alert(1)')).toBeNull()
  })
})

describe('readerMessage', () => {
  const caught = (id: string, input: unknown): ToolInputError => {
    try {
      runTool(toolById(id)!, input)
    } catch (err) {
      if (err instanceof ToolInputError) return err
    }
    throw new Error('expected an input error')
  }

  it('names the field by its label on the card, and leaves the engine message for agents', () => {
    const spec = toolById('ratemaking.trend_fit')!
    const err = caught('ratemaking.trend_fit', { ...defaultInput(spec), per_year: -1 })
    expect(err.message).toContain('"per_year"')
    expect(readerMessage(spec, err)).toBe(err.message.replace('"per_year"', 'Points a year'))
  })

  it('names a table column by its label', () => {
    const spec = toolById('ratemaking.trend_fit')!
    const err = caught('ratemaking.trend_fit', { ...defaultInput(spec), points: [{ period: 'Q1', value: 1 }, { period: 'Q2' }] })
    expect(readerMessage(spec, err)).toBe('Row 2 of Points is missing Value.')
  })
})

// Hand-offs that carry one column (docs/tool-template-v3.md §4): laid over the receiver's own rows.
describe('column hand-offs', () => {
  const handoff = (from: string, to: string) => toolById(from)!.next!.find(h => h.tool === to)!

  it('lays Development to Ultimate CDFs over Chain Ladder rows by position, keeping the latest values', () => {
    const dtu = run('reserving.development_to_ultimate', { factors: [{ age: 12, factor: 1.5 }, { age: 24, factor: 1.1 }, { age: 36, factor: null }] })
    const own = { rows: [{ origin: 'A', latest: 10, cdf: 9 }, { origin: 'B', latest: 20, cdf: 9 }, { origin: 'C', latest: 30, cdf: 9 }, { origin: 'D', latest: 40, cdf: 9 }] }
    const built = handoff('reserving.development_to_ultimate', 'reserving.chain_ladder').build(dtu.input, dtu as never, own)
    const cdfs = dtu.values.cdfs as number[]
    // The latest origin takes the first age's CDF; one older than every age, the last.
    expect((built.rows as { latest: number; cdf: number }[]).map(r => [r.latest, r.cdf])).toEqual([[10, cdfs[2]], [20, cdfs[2]], [30, cdfs[1]], [40, cdfs[0]]])
    // With no rows of its own, the receiver's example takes the CDFs.
    const example = handoff('reserving.development_to_ultimate', 'reserving.cape_cod').build(dtu.input, dtu as never)
    expect(() => run('reserving.cape_cod', example)).not.toThrow()
  })

  it('carries Expected Claims into Bornhuetter-Ferguson by origin', () => {
    const ec = run('reserving.expected_claims', {})
    const built = handoff('reserving.expected_claims', 'reserving.bornhuetter_ferguson').build(ec.input, ec as never)
    const bf = run('reserving.bornhuetter_ferguson', built)
    expect((bf.input.rows as { expected: number }[]).map(r => r.expected)).toEqual(ec.values.expected)
  })

  it('carries the rate per period from Interest Converter, and a solved price into Bond Yield', () => {
    const conv = run('finance.interest_converter', { form: 'nominal_interest', rate: 0.12, m: 12 })
    expect(handoff('finance.interest_converter', 'finance.annuity').build(conv.input, conv as never)).toEqual({ i: expect.closeTo(0.01, 12) })
    const bp = run('finance.bond_price', { yield: 0.05 })
    const y = run('finance.bond_yield', handoff('finance.bond_price', 'finance.bond_yield').build(bp.input, bp as never))
    expect(y.values.nominal_yield as number).toBeCloseTo(0.05, 9)
  })
})
