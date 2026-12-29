import { describe, expect, it } from 'vitest'
import { COVER_MOTIFS, coverArt } from './coverArt'

describe('coverArt', () => {
  it('draws the same picture for the same name, and another for another', () => {
    expect(coverArt('Reserve review', 'squeeze', 215)).toEqual(coverArt('Reserve review', 'squeeze', 215))
    expect(coverArt('Reserve review', 'squeeze', 215).lines).not.toBe(coverArt('Rate indication', 'squeeze', 215).lines)
  })

  it('draws every motif as closed bands with numbers only', () => {
    for (const motif of COVER_MOTIFS) {
      const art = coverArt('Q4 reserves', motif, 165)
      expect(art.bands).toHaveLength(22)
      for (const band of art.bands) {
        expect(band.d).toMatch(/^M[-\d. QL]+Z$/)
        expect(band.fill).toMatch(/^hsl\([\d.]+ [\d.]+% [\d.]+%\)$/)
      }
      expect(art.lines).not.toContain('NaN')
    }
  })

  it('keeps every band within 26 degrees of the hue', () => {
    for (const band of coverArt('Bond pricing and risk', 'rings', 345).bands) {
      const h = Number(band.fill.match(/^hsl\(([\d.]+)/)![1])
      const away = Math.min(Math.abs(h - 345), 360 - Math.abs(h - 345))
      expect(away).toBeLessThanOrEqual(26.1)
    }
  })
})
