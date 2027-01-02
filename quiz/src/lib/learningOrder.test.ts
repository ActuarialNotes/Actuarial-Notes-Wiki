import { describe, expect, it } from 'vitest'
import { formatScore, graphCentrality } from './graphCentrality'
import {
  buildsOn, learningOrder, missingFirst, nameList, objectivesLabel, orderReason, outLinks,
  readObjectives, readOrderMetric, readOrderSet, scoreFacts, syllabusPositions, ORDER_METRICS,
} from './learningOrder'

// A small syllabus, in order: 0 Probability, 1 Sample Space, 2 Event, 3 Random Variable, 4 Expected Value, 5 Variance, 6 Deductible.
// Links as pairs; `dir` 1 = first links to second, 2 = second to first, 3 = both.
const links = [1, 0, 2, 1, 3, 2, 4, 3, 5, 4, 3, 6, 0, 4]
const dir = [1, 1, 1, 1, 1, 1, 1]
const count = 7
const adj: number[][] = Array.from({ length: count }, () => [])
for (let e = 0; e < links.length; e += 2) { adj[links[e]].push(links[e + 1]); adj[links[e + 1]].push(links[e]) }
const pos = syllabusPositions([{ nodes: [0, 1, 2] }, { nodes: [3, 4, 5, 6] }], count)
const all = [0, 1, 2, 3, 4, 5, 6]
const everything = () => true
const flat = new Float64Array(count)

describe('syllabusPositions', () => {
  it('follows the groups in order, then the nodes in none', () => {
    expect([...syllabusPositions([{ nodes: [2, 0] }, { nodes: [3, 2] }], 5)]).toEqual([1, 3, 0, 2, 4])
  })
})

describe('learningOrder', () => {
  it('never puts a concept before a linked one the syllabus lists earlier', () => {
    const order = learningOrder({ set: all, toLearn: everything, adj, pos, scores: flat })
    expect([...order].sort()).toEqual(all)
    const at = new Map(order.map((v, i) => [v, i]))
    for (const v of all) for (const p of adj[v]) if (pos[p] < pos[v]) expect(at.get(p)!).toBeLessThan(at.get(v)!)
  })

  it('holds whichever way the link points: a page linking forward does not move behind', () => {
    // Probability's page links to Expected Value (0 → 4), and still comes first.
    const order = learningOrder({ set: all, toLearn: everything, adj, pos, scores: flat })
    expect(order.indexOf(0)).toBeLessThan(order.indexOf(4))
  })

  it('takes the highest score among the concepts free to go next', () => {
    // 0 and the unlinked 7 and 8 are all free; 8 scores highest.
    const wide: number[][] = [...adj, [], []]
    const p = syllabusPositions([{ nodes: [0, 1, 2, 3, 4, 5, 6, 7, 8] }], 9)
    const scores = Float64Array.from([1, 0, 0, 0, 0, 0, 0, 2, 3])
    const order = learningOrder({ set: [0, 7, 8], toLearn: everything, adj: wide, pos: p, scores })
    expect(order).toEqual([8, 7, 0])
  })

  it('breaks a tie by the syllabus', () => {
    const order = learningOrder({ set: [5, 2, 0], toLearn: everything, adj, pos, scores: flat })
    expect(order).toEqual([0, 2, 5])
  })

  it('leaves out what is learned, which then holds nothing back', () => {
    const learned = new Set([0, 1, 2])
    const order = learningOrder({ set: all, toLearn: i => !learned.has(i), adj, pos, scores: flat })
    expect(order[0]).toBe(3)
    expect(order).not.toContain(1)
    expect(order).toHaveLength(4)
  })

  it('orders a subset by itself', () => {
    expect(learningOrder({ set: [5, 3], toLearn: everything, adj, pos, scores: Float64Array.from([0, 0, 0, 0, 0, 9, 0]) })).toEqual([5, 3])
    expect(learningOrder({ set: [4, 3], toLearn: everything, adj, pos, scores: Float64Array.from([0, 0, 0, 0, 9, 0, 0]) })).toEqual([3, 4])
  })

  it('is empty for an empty or fully learned set', () => {
    expect(learningOrder({ set: [], toLearn: everything, adj, pos, scores: flat })).toEqual([])
    expect(learningOrder({ set: all, toLearn: () => false, adj, pos, scores: flat })).toEqual([])
  })
})

describe('buildsOn and missingFirst', () => {
  const out = outLinks(count, links, dir)

  it('reads a page’s own links to earlier concepts', () => {
    expect(buildsOn(4, out, pos)).toEqual([3])
    // Random Variable links to Deductible, which comes later: not built on.
    expect(buildsOn(3, out, pos)).toEqual([2])
    expect(buildsOn(0, out, pos)).toEqual([])
  })

  it('follows the chain back to what the set leaves out', () => {
    expect(missingFirst([5], everything, out, pos, everything)).toEqual([0, 1, 2, 3, 4])
  })

  it('stops at what is learned, in the set or off the map', () => {
    const learned = new Set([2])
    expect(missingFirst([5], i => !learned.has(i), out, pos, everything)).toEqual([3, 4])
    expect(missingFirst([5, 4], everything, out, pos, i => i !== 3)).toEqual([])
    expect(missingFirst(all, everything, out, pos, everything)).toEqual([])
  })

  it('reads both directions of a two-way link', () => {
    expect(outLinks(2, [0, 1], [3])).toEqual([[1], [0]])
    expect(outLinks(2, [0, 1], [2])).toEqual([[], [0]])
  })
})

describe('orderReason', () => {
  const names = ['Probability', 'Sample Space', 'Event', 'Random Variable', 'Expected Value', 'Variance', 'Deductible']
  const nameOf = (i: number) => names[i]
  const reason = (node: number, order: number[], learned: number[] = []) =>
    orderReason({ node, rank: new Map(order.map((v, i) => [v, i])), adj, pos, learned: i => learned.includes(i), nameOf })

  it('names what it comes after', () => {
    expect(reason(4, [0, 3, 4])).toBe('After Probability, Random Variable')
  })
  it('says what the reader has learned when nothing is ahead', () => {
    expect(reason(3, [3, 4], [2])).toBe('Ready now. You have learned Event')
  })
  it('says nothing is needed first', () => {
    expect(reason(0, [0])).toBe('Nothing needed first')
  })
  it('shortens a long list', () => {
    expect(nameList(['A', 'B', 'C', 'D'])).toBe('A, B and 2 more')
    expect(nameList(['A', 'B'])).toBe('A, B')
  })
})

describe('the address', () => {
  it('reads the measure, an old one opening on the first', () => {
    expect(readOrderMetric(null)).toBeNull()
    expect(readOrderMetric('inDegree')).toBe('inDegree')
    expect(readOrderMetric('betweenness')).toBe('torque')
    expect(readOrderMetric('')).toBe('torque')
  })
  it('reads the set', () => {
    expect(readOrderSet(null, 0, true)).toBe('exam')
    expect(readOrderSet('plan', 2, true)).toBe('plan')
    expect(readOrderSet('plan', 0, false)).toBe('exam')
    expect(readOrderSet(null, 1, false)).toBe('objectives')
  })
  it('reads the objectives', () => {
    expect(readObjectives('2,0,2,9,x', 3)).toEqual([0, 2])
    expect(readObjectives(null, 3)).toEqual([])
  })
  it('names the objectives ordered', () => {
    expect(objectivesLabel([], 'Learning objectives')).toBe('Learning objectives')
    expect(objectivesLabel(['General Probability'], 'Learning objectives')).toBe('General Probability')
    expect(objectivesLabel(['A', 'B'], 'Learning objectives')).toBe('2 learning objectives')
  })
})

describe('scoreFacts', () => {
  // A star: 0 is linked from 1, 2 and 3; 3 also links to 4.
  const c = graphCentrality(5, [0, 1, 2, 3, 4], [1, 0, 2, 0, 3, 0, 3, 4], [1, 1, 1, 1])

  it('ends on the score the order is ranked by, for each measure', () => {
    for (const m of ORDER_METRICS) {
      const facts = scoreFacts(m, c, 0)
      const last = facts[facts.length - 1]
      expect(last.score).toBe(true)
      expect(last.value).toBe(formatScore(m, c[m][0]))
      expect(facts.filter(f => f.score)).toHaveLength(1)
    }
  })

  it('prints the figures the recommended path is worked out from', () => {
    // 0 has 3 links, all of them in, and every other page within two links.
    expect(scoreFacts('torque', c, 0).map(f => [f.label, f.value])).toEqual([
      ['Share of the map within two links', '100%'], ['Linked pages', '3'], ['Pages that link to it', '3'], ['Score', '1.00'],
    ])
    expect(scoreFacts('torque', c, 0)[3].what).toBe('100% \u00f7 3 \u00d7 3')
    expect(scoreFacts('inDegree', c, 0)).toEqual([{ label: 'Score', what: 'Pages that link to it', value: '3', score: true }])
  })
})
