import { describe, expect, it } from 'vitest'
import { MAS_I_CASES } from '@/data/masIProjects'
import { programmeOf } from '@/data/projects'
import {
  CLAIMS_PER_ADJUSTER,
  GLM_TRUE,
  MAS_I_CASE_IDS,
  YOUNG_UNDER,
  fitPoissonGlm,
  layerCost,
  modelStormFigures,
  paretoAlpha,
  poissonQuantile,
  reachChance,
  stormFigures,
  type GlmCell,
} from './masIData'
import { generateCase, type DataTable } from './pcpaData'
import { gradeFigure } from './figureGrade'

const SEEDS = [1, 7, 42, 2026, 99991]

/** A table's rows as records, the way a candidate reads the CSV. */
function records(table: DataTable): Record<string, string | number | null>[] {
  return table.rows.map(row => Object.fromEntries(table.columns.map((c, i) => [c, row[i]])))
}
const table = (id: string, seed: number, file: string) => generateCase(id as never, seed).tables.find(t => t.file === file)!

describe('the MAS-I cases', () => {
  it('belong to the MAS-I programme', () => {
    for (const id of MAS_I_CASE_IDS) expect(programmeOf(id)?.examKey).toBe('MAS-I')
    expect(MAS_I_CASES.map(c => c.id)).toEqual(MAS_I_CASE_IDS)
  })

  it('give the same tables for the same seed', () => {
    for (const id of MAS_I_CASE_IDS) {
      expect(generateCase(id, 42)).toEqual(generateCase(id, 42))
      expect(generateCase(id, 42).tables).not.toEqual(generateCase(id, 43).tables)
    }
  })

  it('compute every figure their brief asks for', () => {
    for (const brief of MAS_I_CASES) {
      const figures = generateCase(brief.id, 1).figures ?? {}
      for (const q of brief.questions.filter(q => q.figure)) {
        expect(figures[q.id], `${brief.id} ${q.id}`).toBeDefined()
        expect(Number.isFinite(figures[q.id].value)).toBe(true)
        expect(Number.isFinite(figures[q.id].model)).toBe(true)
      }
    }
  })

  it('keep every trap outside the right answer\'s tolerance, and give each brief at least one trap per issue', () => {
    for (const brief of MAS_I_CASES) {
      for (const seed of SEEDS) {
        const generated = generateCase(brief.id, seed)
        const named = new Set<string>()
        for (const q of brief.questions.filter(q => q.figure)) {
          const truth = generated.figures![q.id]
          expect(gradeFigure(String(truth.value), truth, q.figure!).mark).toBe('correct')
          for (const trap of truth.traps) {
            trap.issue.split('+').forEach(i => named.add(i))
            expect(gradeFigure(String(trap.value), truth, q.figure!).mark, `${brief.id} ${q.id} ${trap.issue} seed ${seed}`).toBe('incorrect')
          }
        }
        for (const issue of generated.issues) expect(named.has(issue.id), `${brief.id} ${issue.id} seed ${seed}`).toBe(true)
      }
    }
  })
})

describe('the auto rating plan', () => {
  it('fits a Poisson GLM that recovers known relativities', () => {
    const cells: GlmCell[] = []
    for (const y of [0, 1]) for (const u of [0, 1]) for (const s of [0, 1]) {
      const weight = 1000 * (1 + y + 2 * s)
      cells.push({ x: [y, u, s], weight, claims: weight * 0.1 * 1.5 ** y * 0.8 ** u * 2 ** s })
    }
    const beta = fitPoissonGlm(cells).map(Math.exp)
    expect(beta[0]).toBeCloseTo(0.1, 9)
    expect(beta[1]).toBeCloseTo(1.5, 9)
    expect(beta[2]).toBeCloseTo(0.8, 9)
    expect(beta[3]).toBeCloseTo(2, 9)
  })

  it('gives the relativities a candidate gets from the two CSVs, collision only, with an exposure offset', () => {
    for (const seed of SEEDS) {
      const policies = records(table('masi-rating-glm', seed, 'policies_2025.csv'))
      const claims = records(table('masi-rating-glm', seed, 'claims_2025.csv'))
      const count = new Map<string, number>()
      for (const c of claims) if (c.coverage === 'Collision') count.set(String(c.policy_id), (count.get(String(c.policy_id)) ?? 0) + 1)
      const cells = new Map<string, GlmCell>()
      for (const p of policies) {
        const x: [number, number, number] = [+(Number(p.driver_age) < YOUNG_UNDER), +(p.territory === 'Urban'), +(p.vehicle_class === 'Sport')]
        const cell = cells.get(x.join()) ?? { x, claims: 0, weight: 0 }
        cell.claims += count.get(String(p.policy_id)) ?? 0
        cell.weight += Number(p.exposure)
        cells.set(x.join(), cell)
      }
      const rel = fitPoissonGlm([...cells.values()]).map(Math.exp)
      const figures = generateCase('masi-rating-glm', seed).figures!
      expect(rel[1]).toBeCloseTo(figures['rel-young'].value, 9)
      expect(rel[2]).toBeCloseTo(figures['rel-urban'].value, 9)
      expect(rel[3]).toBeCloseTo(figures['rel-sport'].value, 9)
    }
  })

  it('lands near the model it was drawn from, and a fit with no offset does not', () => {
    const figures = generateCase('masi-rating-glm', 42).figures!
    expect(figures['rel-young'].value).toBeGreaterThan(GLM_TRUE.young * 0.8)
    expect(figures['rel-young'].traps.find(t => t.issue === 'no-offset')!.value).toBeLessThan(1.2)
  })
})

describe('storm-season staffing', () => {
  it('reads a Poisson quantile', () => {
    expect(poissonQuantile(1)).toBe(3) // P(N ≤ 2) = 0.920, P(N ≤ 3) = 0.981
    expect(poissonQuantile(100)).toBe(117)
  })

  it('gives the figures a candidate gets from the CSV: property only, each report once, month by month', () => {
    for (const seed of SEEDS) {
      const rows = records(table('masi-storm-staffing', seed, 'claim_reports_2023_2025.csv'))
      const seen = new Set<string>()
      const times: number[] = []
      for (const r of rows) {
        if (r.line !== 'Property' || seen.has(String(r.report_id))) continue
        seen.add(String(r.report_id))
        times.push(Date.parse(String(r.reported_at).replace(' ', 'T') + ':00Z'))
      }
      const f = stormFigures(times, true)
      const figures = generateCase('masi-storm-staffing', seed).figures!
      expect(f.mean).toBeCloseTo(figures['peak-mean'].value, 9)
      expect(f.p95).toBe(figures['peak-p95'].value)
      expect(f.adjusters).toBe(figures.adjusters.value)
      expect(f.adjusters).toBe(Math.ceil(f.p95 / CLAIMS_PER_ADJUSTER))
    }
  })

  it('peaks in late summer, so one rate for the year sizes the team far too small', () => {
    const figures = generateCase('masi-storm-staffing', 7).figures!
    const flat = figures['peak-mean'].traps.find(t => t.issue === 'flat-rate')!.value
    expect(flat).toBeLessThan(figures['peak-mean'].value * 0.7)
    expect(Math.abs(figures['peak-mean'].value / modelStormFigures().mean - 1)).toBeLessThan(0.1)
  })
})

describe('the excess layer', () => {
  it('fits α in closed form, a capped loss adding to the sum but not the count', () => {
    const losses = [
      { d: 10, x: 20, capped: false },
      { d: 10, x: 40, capped: true },
    ]
    expect(paretoAlpha(losses)).toBeCloseTo(1 / (Math.log(2) + Math.log(4)), 12)
  })

  it('prices the layer as the integral of the survival function over it', () => {
    const alpha = 1.6
    let sum = 0
    const steps = 200_000
    for (let i = 0; i < steps; i++) {
      const x = 1_000_000 + (i + 0.5) * (1_000_000 / steps)
      sum += (50_000 / x) ** alpha * (1_000_000 / steps)
    }
    expect(layerCost(alpha)).toBeCloseTo(sum, 2)
    expect(reachChance(alpha)).toBeCloseTo(0.05 ** 1.6, 12)
  })

  it('gives the α a candidate gets from the CSV, each loss from its own deductible', () => {
    for (const seed of SEEDS) {
      const rows = records(table('masi-excess-layer', seed, 'large_losses_2016_2025.csv'))
      const alpha = paretoAlpha(rows.map(r => ({ d: Number(r.deductible), x: Number(r.recorded_loss), capped: r.at_limit === 'Y' })))
      expect(alpha).toBeCloseTo(generateCase('masi-excess-layer', seed).figures!.alpha.value, 12)
    }
  })

  it('has enough losses at their limit for the censoring to matter', () => {
    const generated = generateCase('masi-excess-layer', 1)
    expect(generated.issues.find(i => i.id === 'censoring')!.count).toBeGreaterThan(25)
  })
})
