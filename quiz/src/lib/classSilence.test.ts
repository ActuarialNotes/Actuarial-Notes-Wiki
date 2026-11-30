import { describe, expect, it } from 'vitest'
import { silenceSeconds, silentFrames, silentMp3 } from './classSilence'

describe('silence in the class track', () => {
  it('writes MPEG-1 Layer III frames at the clips’ own format', () => {
    const b = silentMp3(1)
    expect([...b.slice(0, 4)]).toEqual([0xff, 0xfb, 0x30, 0xc4])
    // Every frame is 156 or 157 bytes and starts on a frame header.
    let at = 0
    let frames = 0
    while (at < b.length) {
      expect(b[at]).toBe(0xff)
      const pad = (b[at + 2] & 0x02) === 2
      at += 156 + (pad ? 1 : 0)
      frames++
    }
    expect(at).toBe(b.length)
    expect(frames).toBe(silentFrames(1))
  })

  it('holds its length at the clips’ bitrate, so the index’s seconds stay true', () => {
    for (const s of [0.5, 5, 20, 30, 120]) {
      const bytes = silentMp3(s).length
      // The index measures a clip as bytes × 8 ÷ 48 kb/s; silence must read the same as it plays.
      expect(Math.abs((bytes * 8) / 48000 - silenceSeconds(s))).toBeLessThan(0.01)
      expect(Math.abs(silenceSeconds(s) - s)).toBeLessThan(0.014)
    }
  })
})
