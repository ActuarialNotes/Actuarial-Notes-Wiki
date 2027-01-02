import { describe, it, expect } from 'vitest'
import { COVER_MOTIFS } from './coverArt'
import { EXAM_HUES } from './examColors'
import { EXAM_COVER_MOTIFS, SAME_DESIGN_HUES_APART, examCoverHue, examCoverMotif } from './examCover'

const exams = Object.keys(EXAM_HUES)

/** How far apart two exams' hues are, the short way round the wheel. */
function apart(a: string, b: string): number {
  const d = Math.abs(EXAM_HUES[a] - EXAM_HUES[b]) % 360
  return Math.min(d, 360 - d)
}

describe("an exam's cover", () => {
  it('has a design chosen for every exam with a colour, and for nothing else', () => {
    expect(Object.keys(EXAM_COVER_MOTIFS).sort()).toEqual([...exams].sort())
    for (const key of exams) {
      expect(COVER_MOTIFS).toContain(examCoverMotif(key))
      expect(examCoverMotif(key)).toBe(EXAM_COVER_MOTIFS[key])
    }
  })

  it('gives an exam that is not listed the design its key picks, the same one each time', () => {
    expect(COVER_MOTIFS).toContain(examCoverMotif('NOT-AN-EXAM'))
    expect(examCoverMotif('NOT-AN-EXAM')).toBe(examCoverMotif('NOT-AN-EXAM'))
  })

  it('never gives one design to two exams of a near colour', () => {
    const clashes: string[] = []
    exams.forEach((a, i) => {
      for (const b of exams.slice(i + 1)) {
        if (examCoverMotif(a) === examCoverMotif(b) && apart(a, b) < SAME_DESIGN_HUES_APART) {
          clashes.push(`${a} and ${b} are both ${examCoverMotif(a)}, ${Math.round(apart(a, b))}° apart`)
        }
      }
    })
    expect(clashes).toEqual([])
  })

  it('uses every design, and none more than three times', () => {
    const worn = new Map<string, number>()
    for (const key of exams) worn.set(examCoverMotif(key), (worn.get(examCoverMotif(key)) ?? 0) + 1)
    expect([...worn.keys()].sort()).toEqual([...COVER_MOTIFS].sort())
    expect(Math.max(...worn.values())).toBeLessThanOrEqual(3)
  })

  it('keeps the designs chosen for their subject', () => {
    expect(examCoverMotif('P')).toBe('horizon')
    expect(examCoverMotif('MAS-I')).toBe('bell')
    expect(examCoverMotif('CAS-5')).toBe('cascade')
    expect(examCoverMotif('CAS-9')).toBe('dunes')
    expect(examCoverMotif('ALTAM')).toBe('survival')
    expect(examCoverMotif('SRM')).toBe('drift')
  })

  it("uses the exam's own hue, and Exam P's for an exam with none", () => {
    expect(examCoverHue('CAS-9')).toBe(EXAM_HUES['CAS-9'])
    expect(examCoverHue('NOT-AN-EXAM')).toBe(EXAM_HUES.P)
    expect(examCoverHue(null)).toBe(EXAM_HUES.P)
  })
})
