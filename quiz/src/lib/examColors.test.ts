import { describe, it, expect } from 'vitest'
import { BETWEEN_RUNGS, EXAM_HUES, PAST_LADDER, compareExams, contrastWithWhite, examAccent, examAccentStyle, examAccentVivid, examHue, isLadderExam } from './examColors'
import { isExamInDevelopment } from './examStatus'
import { TRACKS } from '@/data/tracks'

describe('examHue', () => {
  it('starts at blue on the first preliminary exam', () => {
    expect(examHue('P')).toBe(221)
  })

  it('ends at red on the last exam of the CAS ladder', () => {
    expect(examHue('CAS-9')).toBe(360)
  })

  it('increases chromatically along the ladder', () => {
    const ladder = ['P', 'FM', 'MAS-I', 'MAS-II', 'CAS-5', 'CAS-6', 'CAS-7', 'CAS-8', 'CAS-9']
    const hues = ladder.map(k => examHue(k)!)
    expect(hues.every(h => Number.isFinite(h))).toBe(true)
    for (let i = 1; i < hues.length; i++) expect(hues[i]).toBeGreaterThan(hues[i - 1]!)
  })

  it('gives the SOA ladder the same blue-to-red span', () => {
    expect(examHue('FAM')).toBeGreaterThan(examHue('FM')!)
    expect(examHue('PA')).toBeGreaterThan(examHue('SRM')!)
    // ALTAM and ASTAM are alternatives: one rung, one hue, the end of the ramp
    expect(examHue('ALTAM')).toBe(360)
    expect(examHue('ASTAM')).toBe(examHue('ALTAM'))
  })

  it('agrees on the exams both ladders share', () => {
    // P and FM are sat by candidates on either track — one colour each.
    expect(examHue('P')).toBe(221)
    expect(examHue('FM')).toBe(238.375)
  })

  it('gives every exam that can be studied a hue', () => {
    const ids = new Set(TRACKS.flatMap(t => t.sections.flatMap(s => s.items.map(i => i.id))))
    const missing = [...ids].filter(id => !isExamInDevelopment(id) && examHue(id) === undefined)
    expect(missing).toEqual([])
  })

  it('gives each exam off the ladder a colour no other exam has', () => {
    const hues = Object.entries(EXAM_HUES).filter(([key]) => !isLadderExam(key)).map(([key]) => examAccentVivid(key))
    expect(new Set(hues).size).toBe(hues.length)
    const ladder = new Set(Object.keys(EXAM_HUES).filter(isLadderExam).map(examAccentVivid))
    for (const h of hues) expect(ladder.has(h)).toBe(false)
  })

  it('has no accent for requirements that cannot be studied yet', () => {
    for (const key of ['VEE-ECON', 'CAS-APC', 'FAP', 'FSA-DMAC', 'CIA-F3BNK', '']) {
      expect(examHue(key)).toBeUndefined()
      expect(examAccent(key)).toBeUndefined()
      expect(examAccentVivid(key)).toBeUndefined()
      expect(examAccentStyle(key)).toBeUndefined()
    }
  })
})

describe('a requirement sat between rungs', () => {
  it('takes the hue halfway between the rungs either side of it', () => {
    const pcpa = examHue('CAS-PCPA')!
    expect(pcpa).toBe((examHue('CAS-5')! + examHue('CAS-6')!) / 2)
    expect(pcpa).toBeGreaterThan(examHue('CAS-5')!)
    expect(pcpa).toBeLessThan(examHue('CAS-6')!)
  })

  it('sits between those rungs on its own track', () => {
    // The hue is only honest while the track agrees about where PCPA is sat.
    // (The ACAS track files the DISCs under its courses, so the FCAS one is read.)
    const fcas = TRACKS.find(t => t.key === 'FCAS')!.sections.flatMap(s => s.items.map(i => i.id))
    for (const { before, keys, after } of BETWEEN_RUNGS) {
      const run = [before, ...keys, after]
      expect(fcas.filter(id => run.includes(id))).toEqual(run)
      const hues = run.map(k => examHue(k)!)
      expect(hues).toEqual([...hues].sort((a, b) => a - b))
    }
  })

  it('does not move the ladder to make room', () => {
    expect(examHue('CAS-5')).toBe(290.5)
    expect(examHue('CAS-6')).toBe(307.875)
  })
})

describe('compareExams', () => {
  it('puts the ladder first, in order, then the exams off it', () => {
    expect(['FSA-GI101', 'CAS-IA', 'CAS-9', 'CAS-5', 'P'].sort(compareExams)).toEqual(['P', 'CAS-5', 'CAS-9', 'CAS-IA', 'FSA-GI101'])
  })
})

describe('the exams past the ladder', () => {
  const keys = Object.keys(PAST_LADDER)

  it('follow the order of the credential tracks, a CIA exam in the hues of its practice area', () => {
    const order = (track: string) => TRACKS.find(t => t.key === track)!.sections
      .flatMap(s => s.items.map(i => i.id)).filter(id => id in PAST_LADDER)
    expect(order('FSA')).toEqual(keys.filter(k => !k.startsWith('CIA-')))
    for (const area of ['PC', 'ILA', 'GB', 'RET']) {
      const inArea = (id: string) => /^CIA-F\d/.test(id) && id.endsWith(area)
      expect(order('FCIA').filter(inArea)).toEqual(keys.filter(inArea))
    }
    expect(Object.values(PAST_LADDER)).toEqual(Object.values(PAST_LADDER).sort((a, b) => a - b))
  })

  it('come after every rung, and are written as hues on the wheel', () => {
    for (const key of keys) {
      expect(examHue(key)).toBeGreaterThan(360)
      const css = Number(/^hsl\(([\d.]+) /.exec(examAccentVivid(key)!)![1])
      expect(css).toBeGreaterThan(0)
      expect(css).toBeLessThan(221)
    }
  })

  it('are dark enough to carry white text', () => {
    expect(contrastWithWhite(0, 0, 0)).toBeCloseTo(21)
    for (const key of keys) {
      const [h, s, l] = examAccentVivid(key)!.match(/[\d.]+/g)!.map(Number)
      expect(contrastWithWhite(h, s, l), key).toBeGreaterThanOrEqual(4.45)
    }
  })
})

describe('examAccent', () => {
  it('renders a solid colour by default and a translucent one on request', () => {
    expect(examAccent('P')).toBe('hsl(221 75% 55%)')
    expect(examAccent('P', 0.14)).toBe('hsl(221 75% 55% / 0.14)')
  })

  it('rounds the hue so the ramp stays readable in the DOM', () => {
    expect(examAccent('MAS-I')).toBe('hsl(255.8 75% 55%)')
  })
})

describe('examAccentVivid', () => {
  it('is the same hue, turned up and darkened so white text sits on it', () => {
    expect(examAccentVivid('P')).toBe('hsl(221 88% 46%)')
    // Same hue as the accent proper — only saturation and lightness differ.
    expect(examAccentVivid('MAS-I')).toBe('hsl(255.8 88% 46%)')
  })
})

describe('examAccentStyle', () => {
  it('exposes the custom properties an exam surface can paint with', () => {
    const style = examAccentStyle('CAS-5') as Record<string, string>
    expect(Object.keys(style).sort()).toEqual([
      '--exam-accent', '--exam-accent-muted', '--exam-accent-soft', '--exam-accent-vivid',
      '--tint',
    ])
    expect(style['--exam-accent']).toBe('hsl(290.5 75% 55%)')
    expect(style['--exam-accent-soft']).toContain('/ 0.14')
    expect(style['--exam-accent-vivid']).toBe('hsl(290.5 88% 46%)')
    // Its marks take the exam's vivid hue; no button does, so the pick is left alone.
    expect(style['--tint']).toBe(style['--exam-accent-vivid'])
  })
})
