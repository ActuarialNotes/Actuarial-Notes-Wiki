import { describe, it, expect } from 'vitest'
import { COVER_MOTIFS } from './coverArt'
import { EXAM_HUES } from './examColors'
import { examCoverHue, examCoverMotif } from './examCover'

describe("an exam's cover", () => {
  it('gives every exam a design, the same one each time', () => {
    for (const key of Object.keys(EXAM_HUES)) {
      expect(COVER_MOTIFS).toContain(examCoverMotif(key))
      expect(examCoverMotif(key)).toBe(examCoverMotif(key))
    }
  })

  it('keeps the designs chosen by hand', () => {
    expect(examCoverMotif('P')).toBe('horizon')
    expect(examCoverMotif('CAS-5')).toBe('cascade')
  })

  it("uses the exam's own hue, and Exam P's for an exam with none", () => {
    expect(examCoverHue('CAS-9')).toBe(EXAM_HUES['CAS-9'])
    expect(examCoverHue('NOT-AN-EXAM')).toBe(EXAM_HUES.P)
    expect(examCoverHue(null)).toBe(EXAM_HUES.P)
  })
})
