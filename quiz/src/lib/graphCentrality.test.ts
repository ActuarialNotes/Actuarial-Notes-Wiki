import { describe, expect, it } from 'vitest'
import {
  analysisPool, CENTRALITY_ABOUT, CENTRALITY_METRICS, formatScore, rankReason, graphCentrality, isGap, placeAmong, rankBy, readMetric, readScope, relativeScores, scopeLabel, shortExam, toggleExam,
} from './graphCentrality'

// A star with a tail: 0 is the hub of 1, 2 and 3, and 3 leads on to 4.
//   1 → 0, 2 → 0, 0 ↔ 3, 3 → 4
const links = [0, 1, 0, 2, 0, 3, 3, 4]
const dir = [2, 2, 3, 1]
const nodes = [0, 1, 2, 3, 4]

describe('graphCentrality', () => {
  const c = graphCentrality(6, nodes, links, dir)

  it('counts size and in-degree from the links in view', () => {
    expect([...c.size].slice(0, 5)).toEqual([3, 1, 1, 2, 1])
    expect([...c.inDegree].slice(0, 5)).toEqual([3, 0, 0, 1, 1])
  })

  it('reaches two links out, as a share of the others', () => {
    // The hub reaches everyone; a leaf of it reaches 0, 2, 3 (not 4); the end reaches 3 and 0.
    expect(c.reach[0]).toBe(1)
    expect(c.reach[1]).toBe(3 / 4)
    expect(c.reach[4]).toBe(2 / 4)
    expect(c.reachEfficiency[0]).toBeCloseTo(1 / 3)
    expect(c.reachEfficiency[1]).toBe(3 / 4)
  })

  it('weights torque by in-degree and leverage by size', () => {
    expect(c.torque[0]).toBeCloseTo(1)
    expect(c.torque[1]).toBe(0)
    expect(c.torque[4]).toBe(2 / 4)
    expect(c.leverage[0]).toBeCloseTo(3)
    // 3 reaches everyone over 2 links, with 1 link in: 2 × (1 / 2) × 1.
    expect(c.leverage[3]).toBeCloseTo(1)
  })

  it('finds the bottlenecks on the shortest paths', () => {
    // Pairs not involving 0: 1-2, 1-3, 1-4, 2-3, 2-4, 3-4 → 0 is on the first five.
    expect(c.betweenness[0]).toBeCloseTo(5 / 6)
    // 3 is on 0-4, 1-4, 2-4 out of 6.
    expect(c.betweenness[3]).toBeCloseTo(3 / 6)
    expect(c.betweenness[1]).toBe(0)
  })

  it('leaves out what the map does not show', () => {
    const only = graphCentrality(6, [0, 1, 2], links, dir)
    expect(only.size[0]).toBe(2)
    expect(only.size[3]).toBe(0)
    expect(only.inDegree[0]).toBe(2)
  })

  it('treats a link with no direction as running both ways', () => {
    const d = graphCentrality(2, [0, 1], [0, 1], [])
    expect([...d.inDegree]).toEqual([1, 1])
  })

  it('is empty for an empty map', () => {
    expect(graphCentrality(3, [], links, dir).size.every(v => v === 0)).toBe(true)
  })
})

describe('ranking and printing', () => {
  const c = graphCentrality(6, nodes, links, dir)
  it('ranks highest first, ties by name', () => {
    const names = ['Hub', 'B', 'A', 'Tail', 'End']
    expect(rankBy(c.size, nodes, i => names[i])).toEqual([0, 3, 2, 1, 4])
  })
  it('scales each score to the highest', () => {
    const r = relativeScores(c.size, nodes)
    expect(r[0]).toBe(1)
    expect(r[3]).toBeCloseTo(2 / 3)
  })
  it('prints each measure in its own unit', () => {
    expect(formatScore('size', 3)).toBe('3')
    expect(formatScore('betweenness', 0.5)).toBe('50%')
    expect(formatScore('reachEfficiency', 0.0425)).toBe('4.3%')
    expect(formatScore('leverage', 1.234)).toBe('1.23')
  })
  it('says why a concept ranks, in facts a reader can check on the map', () => {
    expect(rankReason('size', c, 0)).toBe('3 links \u00b7 linked from 3 pages')
    expect(rankReason('inDegree', c, 3)).toBe('Linked from 1 page')
    expect(rankReason('leverage', c, 0)).toMatch(/^3 links · reaches \d+% of the map$/)
    expect(rankReason('betweenness', c, 0)).toMatch(/^On \d+(\.\d)?% of shortest paths · 3 links$/)
    expect(rankReason('reachEfficiency', c, 4)).toMatch(/^Only 1 link · /)
  })
  it('tells a learner what each measure finds and what to do with it', () => {
    for (const m of CENTRALITY_METRICS) {
      const a = CENTRALITY_ABOUT[m]
      expect(a.finds && a.what && a.use && a.how).toBeTruthy()
    }
  })
  it('reads the measure from the address', () => {
    expect(readMetric(null)).toBeNull()
    expect(readMetric('torque')).toBe('torque')
    expect(readMetric('')).toBe('torque')
  })
})

describe('the scope analysed', () => {
  it('reads the whole knowledge base only when named', () => {
    expect(readScope('vault')).toBe('vault')
    expect(readScope(null)).toBe('exams')
    expect(readScope('everything')).toBe('exams')
  })

  it('names one exam, two, or the first and a count', () => {
    expect(scopeLabel([])).toBe('')
    expect(scopeLabel(['Exam MAS-I'])).toBe('Exam MAS-I')
    expect(scopeLabel(['Exam MAS-I', 'Exam MAS-II'])).toBe('Exam MAS-I + MAS-II')
    expect(scopeLabel(['Exam P', 'Exam FM', 'Exam 5'])).toBe('Exam P + 2 exams')
    expect(shortExam('DISC-DA')).toBe('DISC-DA')
  })

  it('toggles an exam in or out, keeping the last one', () => {
    expect(toggleExam(['P'], 'FM')).toEqual(['P', 'FM'])
    expect(toggleExam(['P', 'FM'], 'P')).toEqual(['FM'])
    expect(toggleExam(['P'], 'P')).toEqual(['P'])
  })
})

describe('analysisPool', () => {
  const levels = ['level2', 'new', 'forgotten', 'level1', 'new']
  const base = {
    nodes: [0, 1, 2, 3, 4],
    faded: new Set([4]),
    isConcept: (i: number) => i !== 3,
    focusGroup: null,
    groupOf: [0, 0, 1, 1, 1],
    levels,
    gaps: false,
  }

  it('ranks the concepts measured, not the faded or the resources', () => {
    expect(analysisPool(base)).toEqual([0, 1, 2])
  })

  it('narrows to an objective and to the gaps', () => {
    expect(analysisPool({ ...base, focusGroup: 0 })).toEqual([0, 1])
    expect(analysisPool({ ...base, gaps: true })).toEqual([1, 2])
    expect(isGap('level1')).toBe(false)
  })

  it('places a concept among the pool, ties sharing the better place', () => {
    const scores = Float64Array.from([3, 5, 3, 1])
    expect(placeAmong(scores, [0, 1, 2, 3], 1)).toBe(1)
    expect(placeAmong(scores, [0, 1, 2, 3], 2)).toBe(2)
    expect(placeAmong(scores, [0, 1, 2, 3], 3)).toBe(4)
  })
})
