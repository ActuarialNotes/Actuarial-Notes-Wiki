import { describe, expect, it } from 'vitest'
import { THEME_INSTRUMENT, THEME_INSTRUMENTS, pluckedString } from './examThemeVoices'

describe('the instruments an exam theme can be played on', () => {
  it('plays the app\'s themes on one of them', () => {
    expect(THEME_INSTRUMENTS).toContain(THEME_INSTRUMENT)
    expect(new Set(THEME_INSTRUMENTS).size).toBe(THEME_INSTRUMENTS.length)
  })

  describe('the plucked string', () => {
    let seed = 1
    const random = () => (seed = (seed * 16807) % 2147483647) / 2147483647
    const rate = 44100
    const power = (x: Float32Array, from: number, to: number) => x.slice(from * rate, to * rate).reduce((sum, v) => sum + v * v, 0)

    it('is in tune once played at its rate, at either end of the themes\' range', () => {
      for (const freq of [261.63, 880]) {
        const { samples, rate: speed } = pluckedString(freq, 1, rate, random)
        const period = Math.floor(rate / freq)
        expect((rate / period) * speed).toBeCloseTo(freq, 6)
        // It repeats every period: a sample is far nearer the one a period on than the one half a period on.
        let same = 0
        let half = 0
        for (let i = rate * 0.1; i < rate * 0.2; i++) {
          same += (samples[i] - samples[i + period]) ** 2
          half += (samples[i] - samples[i + Math.floor(period / 2)]) ** 2
        }
        expect(same).toBeLessThan(half / 20)
      }
    })

    it('dies away over the time asked for, whatever its pitch, and ends in silence', () => {
      for (const freq of [261.63, 880]) {
        const { samples } = pluckedString(freq, 1.2, rate, random)
        const fall = 10 * Math.log10(power(samples, 0.8, 0.9) / power(samples, 0.1, 0.2))
        expect(fall).toBeLessThan(-25)
        expect(fall).toBeGreaterThan(-55)
        expect(Math.abs(samples.at(-1) ?? 1)).toBe(0)
      }
    })
  })
})
