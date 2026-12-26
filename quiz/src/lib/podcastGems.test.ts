import { describe, expect, it, vi } from 'vitest'
import { HEARD_SHARE, heardEnough, markHeard } from './podcastGems'

vi.mock('./supabase', () => ({ supabase: {} }))

function play(heard: Set<number>, from: number, to: number, step = 0.25) {
  for (let t = from; t < to; t += step) markHeard(heard, t, Math.min(to, t + step))
}

describe('what was heard', () => {
  it('counts the seconds played, each once', () => {
    const heard = new Set<number>()
    play(heard, 0, 60)
    play(heard, 0, 60)
    expect(heard.size).toBe(60)
  })

  it('hears nothing across a jump', () => {
    const heard = new Set<number>()
    markHeard(heard, 10, 25) // a 15-second skip
    markHeard(heard, 170, 0) // a drag back to the start
    expect(heard.size).toBe(0)
  })

  it('counts at double speed too', () => {
    const heard = new Set<number>()
    play(heard, 0, 120, 0.5)
    expect(heard.size).toBe(120)
  })
})

describe('enough to pay', () => {
  it(`takes ${HEARD_SHARE * 100}% of the episode`, () => {
    const heard = new Set<number>()
    play(heard, 0, 150)
    expect(heardEnough(heard, 180)).toBe(false)
    play(heard, 150, 162)
    expect(heardEnough(heard, 180)).toBe(true)
  })

  it('is never true of an episode skipped to its end', () => {
    const heard = new Set<number>()
    play(heard, 0, 20)
    markHeard(heard, 20, 179)
    play(heard, 179, 180)
    expect(heardEnough(heard, 180)).toBe(false)
  })
})
