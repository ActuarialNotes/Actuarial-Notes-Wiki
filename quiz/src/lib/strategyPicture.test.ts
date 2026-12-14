import { describe, it, expect } from 'vitest'
import examSyllabi from 'virtual:exam-syllabi'
import { orderConceptsForPlan } from './studyPlanOrder'
import { ordersDiffer, slotsFor, strategyBars, studyOrder } from './strategyPicture'
import type { WikiTopic } from './wikiParser'

const topic = (name: string, weight?: string): WikiTopic => ({ name, weight, concepts: [{ name: 'X', target: 'X' }] })

describe('strategyBars', () => {
  it('draws each objective at its weight, the heaviest full height', () => {
    const bars = strategyBars([topic('A. One {x}', '20–30%'), topic('B. Two', '45–55%'), topic('Three', '0%')])
    expect(bars.map(b => b.label)).toEqual(['A', 'B', '3'])
    expect(bars.map(b => b.name)).toEqual(['One {x}', 'Two', 'Three'])
    expect(bars.map(b => b.height)).toEqual([50, 100, 14])
  })

  it('leaves out an objective with no concepts, which the plan never schedules', () => {
    expect(strategyBars([topic('A. One', '50%'), { name: 'B. Empty', weight: '50%', concepts: [] }])).toHaveLength(1)
  })

  it('draws an unweighted syllabus as even bars that no strategy moves', () => {
    const bars = strategyBars([topic('1. One'), topic('2. Two'), topic('3. Three')])
    expect(new Set(bars.map(b => b.height)).size).toBe(1)
    expect(ordersDiffer(bars)).toBe(false)
  })
})

describe('studyOrder', () => {
  const bars = strategyBars([topic('A', '10%'), topic('B', '30%'), topic('C', '10%'), topic('D', '50%')])
  it('keeps syllabus order, or puts the heaviest first with ties in syllabus order', () => {
    expect(studyOrder(bars, 'strong_all')).toEqual([0, 1, 2, 3])
    expect(studyOrder(bars, 'strong_key')).toEqual([3, 1, 0, 2])
    expect(slotsFor(bars, 'strong_key')).toEqual([2, 1, 3, 0])
  })

  it('orders every bundled exam the way the plan orders its objectives', () => {
    for (const syllabus of examSyllabi) {
      const bars = strategyBars(syllabus.topics)
      const concepts = bars.map((b, i) => ({ name: String(i), numericWeight: b.weight }))
      const planned = orderConceptsForPlan(concepts, { strategy: 'strong_key' }).map(c => Number(c.name))
      expect(studyOrder(bars, 'strong_key'), syllabus.examId).toEqual(planned)
    }
  })
})
