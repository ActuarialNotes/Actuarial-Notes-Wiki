import { describe, expect, it } from 'vitest'
import { arriveKeyframes, MAX_DELAY_MS, planArrivals, STAGGER_MS, type Arrival } from './arrive'

const at = (item: string, top: number, kind: Arrival<string>['kind'] = 'rise'): Arrival<string> =>
  ({ item, kind, top, bottom: top + 40 })

describe('planArrivals', () => {
  it('sends them top to bottom, one stagger apart', () => {
    const { scheduled, freeIn } = planArrivals([at('c', 300), at('a', 10), at('b', 120)], 800)
    expect(scheduled.map(s => [s.item, s.delay])).toEqual([['a', 0], ['b', STAGGER_MS], ['c', 2 * STAGGER_MS]])
    expect(freeIn).toBe(3 * STAGGER_MS)
  })

  it('waits for the queue when another batch is still arriving', () => {
    const { scheduled } = planArrivals([at('a', 10)], 800, 140)
    expect(scheduled[0].delay).toBe(140)
  })

  it('leaves out what is off screen', () => {
    const { scheduled } = planArrivals([at('above', -100), at('in', 100), at('below', 900)], 800)
    expect(scheduled.map(s => s.item)).toEqual(['in'])
  })

  it('gives a frame no turn of its own, so its first child goes with it', () => {
    const { scheduled } = planArrivals([at('card', 100, 'fade'), at('row', 100), at('button', 200)], 800)
    expect(scheduled.map(s => [s.item, s.delay])).toEqual([['card', 0], ['row', 0], ['button', STAGGER_MS]])
  })

  it('never holds anything back longer than the cap', () => {
    const many = Array.from({ length: 20 }, (_, i) => at(String(i), i * 30))
    const { scheduled } = planArrivals(many, 800)
    expect(Math.max(...scheduled.map(s => s.delay))).toBe(MAX_DELAY_MS)
    expect(scheduled.map(s => s.delay)).toEqual([...scheduled.map(s => s.delay)].sort((a, b) => a - b))
  })

  it('leaves an idle queue idle when nothing is shown', () => {
    expect(planArrivals([at('below', 900)], 800, -50)).toEqual({ scheduled: [], freeIn: 0 })
  })
})

describe('arriveKeyframes', () => {
  it('rises from below and ends in place', () => {
    const [from, to] = arriveKeyframes('rise')
    expect(from.opacity).toBe(0)
    expect(String(from.transform)).toMatch(/translateY/)
    expect(to).toEqual({ opacity: 1, transform: 'none' })
  })
  it('only fades a frame', () => {
    expect(arriveKeyframes('fade')).toEqual([{ opacity: 0 }, { opacity: 1 }])
  })
})
