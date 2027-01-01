import { describe, expect, it } from 'vitest'
import { ageNumber, readAges } from './triangleAges'

const ages = (headers: string, period?: number) => readAges(headers.split(','), period)?.ages ?? null

describe('ages across a header', () => {
  it('reads months however they are written', () => {
    for (const h of ['12,24,36', '12 mo,24 mo,36 mo', '12mo.,24mo.,36mo.', '12 months,24 months,36 months', '12m,24m,36m', 'Age 12,Age 24,Age 36', '@12,@24,@36', 'Dev 12,Dev 24,Dev 36', '12,24,36 months', 'Month 12,Month 24,Month 36']) {
      expect(ages(h), h).toEqual([12, 24, 36])
      expect(readAges(h.split(','))!.counts, h).toBe(false)
    }
    expect(ages('1 yr,2 yr,3 yr')).toEqual([12, 24, 36])
    expect(ages('Dev Year 0,Dev Year 1')).toEqual([12, 24])
    expect(ages('1 qtr,2 qtr,3 qtr')).toEqual([3, 6, 9])
  })

  it('says when they only count periods, and takes the length it is given', () => {
    for (const h of ['Dev 1,Dev 2,Dev 3', '1,2,3', 'Lag 0,Lag 1,Lag 2', 'Development Period 1,Development Period 2,Development Period 3']) {
      expect(readAges(h.split(','))!.counts, h).toBe(true)
      expect(ages(h, 12), h).toEqual([12, 24, 36])
      expect(ages(h, 3), h).toEqual([3, 6, 9])
    }
    // With no answer, the counts themselves: what a workflow saved before was read as.
    expect(ages('1,2,3')).toEqual([1, 2, 3])
  })

  it('refuses headers that aren’t ages', () => {
    for (const h of ['2021,2022,2023', '12-24,24-36', 'Paid,Reported', '36,24,12', '12,12', '12 mo,2 yr', '12,24,Ultimate', '']) expect(readAges(h.split(',')), h).toBeNull()
  })

  it('marks headers a plain table could have too', () => {
    expect(readAges(['Year 1', 'Year 2'])!.loose).toBe(true)
    expect(readAges(['Q1', 'Q2'])!.loose).toBe(true)
    expect(readAges(['Dev Year 1', 'Dev Year 2'])!.loose).toBe(false)
    expect(ageNumber('24 mo')).toBe(24)
    expect(ageNumber('n/a')).toBeNull()
  })
})
