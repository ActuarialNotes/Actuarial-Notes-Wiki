import { describe, it, expect } from 'vitest'
import { COVER_ART_SIZE, COVER_MOTIFS, FLOW_MOTIFS, coverArt, coverBands, coverHues, coverMotifFor, isCoverMotif } from './coverArt'

const numbers = (d: string) => d.match(/-?\d+(\.\d+)?/g)!.map(Number)

describe('cover art', () => {
  it('has twenty motifs, the last ten drawn for workflows', () => {
    expect(COVER_MOTIFS).toEqual([
      'squeeze', 'storm', 'weave', 'rings', 'dunes', 'fan', 'petals', 'horizon', 'cascade', 'bell',
      'bend', 'chevron', 'vortex', 'eclipse', 'aurora', 'coil', 'meander', 'infinity', 'stone', 'planet',
    ])
    expect(FLOW_MOTIFS).toEqual(COVER_MOTIFS.slice(10))
    expect(isCoverMotif('bell')).toBe(true)
    expect(isCoverMotif('chart')).toBe(false)
  })

  it('draws the same picture for the same name, motif and hue', () => {
    for (const motif of COVER_MOTIFS) {
      expect(coverArt('Exam P', motif, 221)).toEqual(coverArt('Exam P', motif, 221))
    }
  })

  it('draws a different picture for a different name, and for a different motif', () => {
    for (const motif of COVER_MOTIFS) {
      expect(coverArt('Exam P', motif, 221).lines).not.toBe(coverArt('Exam FM', motif, 221).lines)
    }
    expect(new Set(COVER_MOTIFS.map(m => coverArt('Exam P', m, 221).lines)).size).toBe(COVER_MOTIFS.length)
  })

  it('keeps the shape and changes only the colours when the hue changes', () => {
    const blue = coverArt('Tools', 'weave', 221)
    const green = coverArt('Tools', 'weave', 140)
    expect(green.lines).toBe(blue.lines)
    expect(green.bands.map(b => b.d)).toEqual(blue.bands.map(b => b.d))
    expect(green.bands.map(b => b.fill)).not.toEqual(blue.bands.map(b => b.fill))
  })

  it('draws 22 closed bands of real numbers, some of them on the square', () => {
    for (const motif of COVER_MOTIFS) {
      for (const seed of ['Exam P', 'Workflows', 'Reserve review', '']) {
        const art = coverArt(seed, motif, 221)
        expect(art.size).toBe(COVER_ART_SIZE)
        expect(art.bands).toHaveLength(22)
        let inside = 0
        for (const band of art.bands) {
          expect(band.d.startsWith('M')).toBe(true)
          expect(band.d.endsWith('Z')).toBe(true)
          expect(band.d).not.toMatch(/NaN|Infinity/)
          expect(band.fill).toMatch(/^hsl\(\d+(\.\d)? \d+(\.\d)?% \d+(\.\d)?%\)$/)
          const n = numbers(band.d)
          for (let i = 0; i < n.length; i += 2) {
            if (n[i] >= 0 && n[i] <= COVER_ART_SIZE && n[i + 1] >= 0 && n[i + 1] <= COVER_ART_SIZE) inside++
          }
        }
        expect(inside).toBeGreaterThan(200)
      }
    }
  })

  it('keeps every band within 26 degrees of the hue, round the wheel', () => {
    for (const hue of [0, 10, 221, 350]) {
      for (const band of coverArt('Exam 9', 'rings', hue).bands) {
        const h = Number(band.fill.match(/^hsl\(([\d.]+)/)![1])
        const away = Math.min(Math.abs(h - hue), 360 - Math.abs(h - hue))
        expect(away).toBeLessThanOrEqual(26.05)
      }
    }
  })

  it('makes every hue about as bright as the blue: a green or an amber is darkened, the blue left alone', () => {
    const lightOf = (fill: string) => Number(fill.match(/ ([\d.]+)%\)$/)![1])
    const middle = (hue: number) => lightOf(coverArt('Tools', 'weave', hue).bands[11].fill)
    expect(middle(140)).toBeLessThan(middle(221) - 10)
    expect(middle(40)).toBeLessThan(middle(221) - 10)
    expect(middle(270)).toBeGreaterThan(middle(140))
  })

  it('picks a motif for a name, the same one each time, from the first ten or from a list given', () => {
    expect(coverMotifFor('Exam P')).toBe(coverMotifFor('Exam P'))
    const picked = new Set(Array.from({ length: 400 }, (_, i) => coverMotifFor(`name ${i}`)))
    expect([...picked].sort()).toEqual([...COVER_MOTIFS.slice(0, 10)].sort())
    const flow = new Set(Array.from({ length: 400 }, (_, i) => coverMotifFor(`name ${i}`, FLOW_MOTIFS)))
    expect([...flow].sort()).toEqual([...FLOW_MOTIFS].sort())
  })

  describe('in several colours', () => {
    const hueOf = (fill: string) => Number(fill.match(/^hsl\(([\d.]+)/)![1])
    const away = (a: number, b: number) => Math.min(Math.abs(a - b), 360 - Math.abs(a - b))

    it('splits the bands by weight, in the order given, and every colour gets at least two', () => {
      expect(coverBands([{ hue: 140, weight: 1 }, { hue: 215, weight: 3 }])).toEqual([{ hue: 140, bands: 7 }, { hue: 215, bands: 15 }])
      expect(coverBands([{ hue: 140, weight: 1 }, { hue: 215, weight: 40 }])).toEqual([{ hue: 140, bands: 2 }, { hue: 215, bands: 20 }])
      expect(coverBands([{ hue: 1, weight: 1 }, { hue: 2, weight: 1 }, { hue: 3, weight: 1 }]).map(b => b.bands)).toEqual([8, 7, 7])
      expect(coverBands([{ hue: 140, weight: 0 }, { hue: 215, weight: 2 }])).toEqual([{ hue: 215, bands: 22 }])
      expect(coverBands([])).toEqual([])
      for (let n = 1; n <= 30; n++) {
        const split = coverBands(Array.from({ length: n }, (_, i) => ({ hue: i * 10, weight: 1 + (i % 4) })))
        expect(split.reduce((sum, b) => sum + b.bands, 0)).toBe(22)
        expect(Math.min(...split.map(b => b.bands))).toBeGreaterThanOrEqual(n <= 11 ? 2 : 1)
      }
    })

    it('shades smoothly from one colour to the next, each its own at the middle of its run', () => {
      const hues = coverHues([{ hue: 174, weight: 1 }, { hue: 246, weight: 1 }])
      expect(hues).toHaveLength(22)
      expect(away(hues[5], 174)).toBeLessThan(2)
      expect(away(hues[16], 246)).toBeLessThan(2)
      for (let j = 1; j < 22; j++) {
        expect(hues[j]).toBeGreaterThanOrEqual(hues[j - 1])
        expect(hues[j] - hues[j - 1]).toBeLessThan(12)
      }
      expect(away(hues[0], 174)).toBeLessThanOrEqual(9)
      expect(away(hues[21], 246)).toBeLessThanOrEqual(9)
      const art = coverArt('Rate review', 'bend', [{ hue: 174, weight: 1 }, { hue: 246, weight: 1 }])
      expect(away(hueOf(art.bands[5].fill), 174)).toBeLessThan(2)
    })

    it('goes round by blue and red, never across the greens', () => {
      // Teal to amber is shorter through lime. It goes the long way.
      for (const pair of [[174, 28], [28, 174], [196, 28], [342, 28], [28, 221]]) {
        const hues = coverHues(pair.map(hue => ({ hue, weight: 1 })))
        for (const h of hues.slice(1, -1)) expect(h > 60 && h < 165).toBe(false)
      }
    })

    it('draws the same shape as one colour does, and one share as its hue alone', () => {
      const one = coverArt('Rate review', 'coil', 215)
      const two = coverArt('Rate review', 'coil', [{ hue: 140, weight: 1 }, { hue: 215, weight: 1 }])
      expect(two.lines).toBe(one.lines)
      expect(two.bands.map(b => b.fill)).not.toEqual(one.bands.map(b => b.fill))
      // One share alone is its hue, held 16 degrees to either side where a hue alone runs 26.
      const lone = coverArt('Rate review', 'coil', [{ hue: 215, weight: 5 }])
      expect(lone.lines).toBe(one.lines)
      for (const band of lone.bands) expect(away(hueOf(band.fill), 215)).toBeLessThanOrEqual(16.05)
      expect(coverArt('Rate review', 'coil', [])).toEqual(coverArt('Rate review', 'coil', [{ hue: 0, weight: 1 }]))
    })
  })
})
