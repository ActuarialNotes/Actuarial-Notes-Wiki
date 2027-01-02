import { describe, expect, it } from 'vitest'
import { SLICE_MS, inSlices, yieldToPage } from './slices'

describe('inSlices', () => {
  it('does every item once, in order', async () => {
    const done: number[] = []
    await inSlices([1, 2, 3, 4], n => done.push(n))
    expect(done).toEqual([1, 2, 3, 4])
  })
  it('stops for the page once a slice is used up', async () => {
    let clock = 0
    let pauses = 0
    const perItem = SLICE_MS / 2
    await inSlices([1, 2, 3, 4, 5], () => { clock += perItem }, () => clock, async () => { pauses++ })
    expect(pauses).toBe(2)
  })
})

describe('yieldToPage', () => {
  it('comes back', async () => {
    await expect(yieldToPage()).resolves.toBeUndefined()
  })
})
