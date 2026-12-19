import { describe, expect, it } from 'vitest'
import { resumePoint } from './showPosition'

describe('resumePoint', () => {
  it('starts at the top with nothing saved or a few seconds in', () => {
    expect(resumePoint(null, 600)).toBe(0)
    expect(resumePoint(10, 600)).toBe(0)
  })
  it('goes back a few seconds from where it was left', () => {
    expect(resumePoint(639, 1723)).toBe(636)
  })
  it('starts again once it was all but heard', () => {
    expect(resumePoint(1710, 1723)).toBe(0)
  })
  it('resumes when the length is unknown', () => {
    expect(resumePoint(120, null)).toBe(117)
  })
})

