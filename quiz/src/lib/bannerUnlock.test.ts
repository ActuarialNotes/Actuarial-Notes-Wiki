import { describe, expect, it } from 'vitest'
import { UNLOCK_BEATS, credibilityAt, enqueueUnlock, formatZ, proUntilLabel, requestBannerUnlock, onBannerUnlockRequest } from './bannerUnlock'

describe('the count', () => {
  it('runs from 0 to exactly 1, never backwards', () => {
    expect(credibilityAt(0)).toBe(0)
    expect(credibilityAt(UNLOCK_BEATS.count)).toBe(1)
    let last = 0
    for (let ms = 0; ms <= UNLOCK_BEATS.count; ms += 25) {
      const z = credibilityAt(ms)
      expect(z).toBeGreaterThanOrEqual(last)
      last = z
    }
  })

  it('reads 1.00 only once the count is over', () => {
    expect(formatZ(credibilityAt(UNLOCK_BEATS.count - 1))).toBe('0.99')
    expect(formatZ(credibilityAt(UNLOCK_BEATS.count))).toBe('1.00')
  })

  it('stamps after the count and reveals after the stamp', () => {
    expect(UNLOCK_BEATS.stamp).toBeGreaterThan(UNLOCK_BEATS.count)
    expect(UNLOCK_BEATS.reveal).toBeGreaterThan(UNLOCK_BEATS.stamp)
  })
})

describe('proUntilLabel', () => {
  it('prints a gifted period, and nothing for a beta code\'s far future', () => {
    expect(proUntilLabel('2027-03-30T12:00:00Z')).toBe('Mar 30, 2027')
    expect(proUntilLabel('2099-12-31T23:59:59Z')).toBeNull()
    expect(proUntilLabel(null)).toBeNull()
  })
})

describe('requests', () => {
  it('holds a request made before the host listens', () => {
    requestBannerUnlock({ banner: 'fully_credible' })
    const got: string[] = []
    const off = onBannerUnlockRequest(r => got.push(r.banner))
    expect(got).toEqual(['fully_credible'])
    off()
  })
})

describe('the line', () => {
  it('plays each award once, in the order earned', () => {
    let line = enqueueUnlock([], { banner: 'fully_developed', exam: 'Exam P' })
    line = enqueueUnlock(line, { banner: 'ultimate_loss', exam: 'Exam P' })
    line = enqueueUnlock(line, { banner: 'fully_developed', exam: 'Exam P' })
    expect(line.map(r => r.banner)).toEqual(['fully_developed', 'ultimate_loss'])
  })
})
