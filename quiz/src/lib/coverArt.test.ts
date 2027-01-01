import { describe, it, expect } from 'vitest'
import { COVER_ART_SIZE, COVER_MOTIFS, COVER_MOVES, coverArt, coverMotifFor, isCoverMotif } from './coverArt'

const numbers = (d: string) => d.match(/-?\d+(\.\d+)?/g)!.map(Number)

describe('cover art', () => {
  it('has twenty motifs', () => {
    expect(COVER_MOTIFS).toEqual([
      'squeeze', 'storm', 'weave', 'rings', 'dunes', 'fan', 'petals', 'horizon', 'cascade', 'bell',
      'drift', 'orbit', 'nest', 'tumble', 'stream', 'chevron', 'curtain', 'crest', 'survival', 'saddle',
    ])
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

  it('leaves no hole in the middle of a design that grows from a point', () => {
    // The ground showed through as a dot at the centre of the cover (a white one in the light theme).
    for (const motif of ['rings', 'petals', 'orbit', 'tumble', 'nest'] as const) {
      const first = numbers(coverArt('Exam P', motif, 221).lines.split('M')[1])
      const xs = first.filter((_, i) => i % 2 === 0)
      const ys = first.filter((_, i) => i % 2 === 1)
      expect(Math.max(...xs) - Math.min(...xs)).toBeLessThan(1)
      expect(Math.max(...ys) - Math.min(...ys)).toBeLessThan(1)
    }
    const starts = new Set(coverArt('Exam P', 'storm', 221).bands.map(band => band.d.match(/^M(-?[\d.]+ -?[\d.]+)/)![1]))
    expect(starts.size).toBe(1)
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

  it('is light enough on white for black text over any band, at any hue', () => {
    // `CoverArt` draws the bands at 60% in the light theme: mixed
    // with white in sRGB, as the browser does it.
    const channel = (v: number) => (v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4)
    for (let hue = 0; hue < 360; hue += 10) {
      for (const band of coverArt('Exam P', 'horizon', hue).bands) {
        const [h, sat, light] = numbers(band.fill)
        const a = (sat / 100) * Math.min(light / 100, 1 - light / 100)
        const rgb = [0, 8, 4].map(n => {
          const k = (n + h / 30) % 12
          return channel(0.4 + 0.6 * (light / 100 - a * Math.max(-1, Math.min(k - 3, 9 - k, 1))))
        })
        expect(0.2126 * rgb[0] + 0.7152 * rgb[1] + 0.0722 * rgb[2] + 0.05).toBeGreaterThan(4.5 * 0.05)
      }
    }
  })

  it('gives every design a way of arriving, and uses all six', () => {
    expect(Object.keys(COVER_MOVES).sort()).toEqual([...COVER_MOTIFS].sort())
    expect([...new Set(Object.values(COVER_MOVES))].sort()).toEqual(['drop', 'grow', 'open', 'rise', 'spin', 'sweep'])
    for (const motif of COVER_MOTIFS) {
      const art = coverArt('Exam P', motif, 221)
      expect(art.move).toBe(COVER_MOVES[motif])
      expect([1, -1]).toContain(art.turn)
    }
  })

  it('grows, turns and opens a design about a point of its own picture', () => {
    for (const motif of COVER_MOTIFS) {
      for (const seed of ['Exam P', 'Exam FM', 'Workflows', 'CAS-9', '']) {
        const art = coverArt(seed, motif, 221)
        if (art.move === 'grow' || art.move === 'spin') {
          const [x, y] = art.origin
          expect(x).toBeGreaterThan(0)
          expect(x).toBeLessThan(COVER_ART_SIZE)
          expect(y).toBeGreaterThan(0)
          expect(y).toBeLessThan(COVER_ART_SIZE)
        }
        // What grows from a point starts at it: the first edge is that point.
        if (['rings', 'petals', 'orbit', 'tumble', 'nest'].includes(motif)) {
          const [x, y] = numbers(art.lines.split('M')[1])
          expect(Math.abs(x - art.origin[0])).toBeLessThanOrEqual(1)
          expect(Math.abs(y - art.origin[1])).toBeLessThanOrEqual(1)
        }
      }
    }
  })

  it('opens the fan from the corner it is drawn from, turning the way that corner needs', () => {
    const sides = new Set<number>()
    for (let i = 0; i < 40; i++) {
      const art = coverArt(`name ${i}`, 'fan', 221)
      // Its first ray leaves the corner: the band starts within 80 of the origin.
      const [x, y] = numbers(art.bands[0].d)
      expect(Math.hypot(x - art.origin[0], y - art.origin[1])).toBeLessThan(80)
      expect(art.turn).toBe(art.origin[0] < COVER_ART_SIZE / 2 ? 1 : -1)
      sides.add(art.turn)
    }
    expect(sides.size).toBe(2)
  })

  it('picks a motif for a name, the same one each time, and uses them all', () => {
    expect(coverMotifFor('Exam P')).toBe(coverMotifFor('Exam P'))
    const picked = new Set(Array.from({ length: 400 }, (_, i) => coverMotifFor(`name ${i}`)))
    expect(picked.size).toBe(COVER_MOTIFS.length)
  })
})
