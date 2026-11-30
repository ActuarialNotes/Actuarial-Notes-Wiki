import { describe, expect, it } from 'vitest'
import {
  AMI_BANDS,
  REST_BLEND,
  analyserBands,
  blendTarget,
  isSilent,
  loopPoints,
  loopRadius,
  ringAt,
  smoothBands,
  stepBlend,
  wordEnvelope,
  wordPulse,
  type AmiWord,
} from './ami'

const loud = new Array(AMI_BANDS).fill(0.8)
const quiet = new Array(AMI_BANDS).fill(0)

describe('her states', () => {
  it('missing a check has no look of its own: it is speaking', () => {
    expect(blendTarget('speaking')).toEqual({ speak: 1, write: 0, ask: 0, done: 0 })
    expect(blendTarget('writing')).toEqual({ speak: 1, write: 1, ask: 0, done: 0 })
    expect(blendTarget('resting')).toEqual(REST_BLEND)
  })

  it('eases toward a state and settles within about 320 ms', () => {
    let b = REST_BLEND
    for (let i = 0; i < 20; i++) b = stepBlend(b, blendTarget('asking'), 1 / 60)
    expect(b.ask).toBeGreaterThan(0.95)
    expect(stepBlend(REST_BLEND, blendTarget('asking'), 0).ask).toBe(0)
  })

  it('a band rises faster than it falls', () => {
    const up = smoothBands([0], [1])[0]
    const down = 1 - smoothBands([1], [0])[0]
    expect(up).toBeGreaterThan(down)
  })
})

describe('the signal from word timings', () => {
  const words: AmiWord[] = [{ t: 1, len: 4 }, { t: 1.5, len: 9 }, { t: 3, len: 2 }]

  it('is silent before the first word and long after the last', () => {
    expect(isSilent(wordEnvelope(words, 0))).toBe(true)
    expect(isSilent(wordEnvelope(words, 10))).toBe(true)
    expect(isSilent(wordEnvelope(words, 1.05))).toBe(false)
  })

  it('the same word lights the same bands every time', () => {
    expect(wordEnvelope(words, 1.6)).toEqual(wordEnvelope(words, 1.6))
  })

  it('the centre pulses as each word starts', () => {
    expect(wordPulse(words, 0.5)).toBe(0)
    expect(wordPulse(words, 1.5)).toBeCloseTo(1)
    expect(wordPulse(words, 2.4)).toBeLessThan(0.01)
  })
})

describe('the live spectrum', () => {
  it('reads six bands, 0 to 1', () => {
    const data = new Uint8Array(1024).fill(255)
    const bands = analyserBands(data, 44100, 2048)
    expect(bands).toHaveLength(AMI_BANDS)
    for (const b of bands) expect(b).toBeLessThanOrEqual(1)
    expect(isSilent(analyserBands(new Uint8Array(1024), 44100, 2048))).toBe(true)
  })
})

describe('the shape', () => {
  it('rests as a near-circle and moves when she speaks', () => {
    const spread = (bands: number[], blend = blendTarget('speaking')) => {
      const r = Array.from({ length: 60 }, (_, i) => loopRadius((i / 60) * Math.PI * 2, bands, 1, 0, blend))
      return Math.max(...r) - Math.min(...r)
    }
    expect(spread(quiet, REST_BLEND)).toBeLessThan(0.001)
    expect(spread(loud)).toBeGreaterThan(0.05)
  })

  it('done settles to a circle even with a voice', () => {
    const r = Array.from({ length: 60 }, (_, i) => loopRadius((i / 60) * Math.PI * 2, loud, 2, 0, blendTarget('done')))
    expect(Math.max(...r) - Math.min(...r)).toBeLessThan(1e-9)
  })

  it('asking opens a gap in the outer loops, not the inner ones', () => {
    const ask = blendTarget('asking')
    expect(loopPoints(120, 0, 0, 100, quiet, 1, 0, ask).some(p => p === null)).toBe(true)
    expect(loopPoints(120, 0, 0, 100, quiet, 1, 5, ask).some(p => p === null)).toBe(false)
    expect(loopPoints(120, 0, 0, 100, quiet, 1, 0, REST_BLEND).some(p => p === null)).toBe(false)
  })

  it('a ring leaves her edge and is gone', () => {
    expect(ringAt(0)!.alpha).toBeCloseTo(0.8)
    expect(ringAt(0.69)!.scale).toBeGreaterThan(1.3)
    expect(ringAt(0.8)).toBeNull()
  })
})
