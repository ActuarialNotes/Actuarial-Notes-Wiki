import { describe, it, expect } from 'vitest'
import { EXAM_HUES } from './examColors'
import { FAMILY_SATURATION, contrast, familyStyle, familyTones, luminance } from './familyColor'

const lum = (hue: number, l: number) => luminance(hue, FAMILY_SATURATION, l)

describe('the family colour', () => {
  it('measures black, white and their contrast as WCAG does', () => {
    expect(luminance(0, 0, 0)).toBe(0)
    expect(luminance(0, 0, 100)).toBeCloseTo(1, 6)
    expect(contrast(1, 0)).toBeCloseTo(21, 6)
  })

  it('keeps a white icon readable on the solid tile, at every hue', () => {
    for (let hue = 0; hue < 360; hue++) {
      expect(contrast(1, lum(hue, familyTones(hue).solid))).toBeGreaterThanOrEqual(3)
    }
  })

  it('keeps the colour readable as text on a tinted chip, in both themes', () => {
    for (let hue = 0; hue < 360; hue++) {
      const tones = familyTones(hue)
      expect(contrast(luminance(0, 0, 92), lum(hue, tones.inkLight))).toBeGreaterThanOrEqual(4.5)
      expect(contrast(lum(hue, tones.inkDark), luminance(0, 0, 14))).toBeGreaterThanOrEqual(4.5)
    }
  })

  it('draws a bright hue darker than a dim one', () => {
    expect(familyTones(120).solid).toBeLessThan(familyTones(240).solid)
  })

  it('gives every exam a style, the same one each time', () => {
    for (const hue of Object.values(EXAM_HUES)) {
      expect(familyStyle(hue)).toEqual(familyStyle(hue))
      expect(familyStyle(hue)).toHaveProperty('--family-hue')
    }
    expect(familyStyle(360)).toEqual(familyStyle(0))
    expect(familyStyle(-20)).toEqual(familyStyle(340))
  })
})
