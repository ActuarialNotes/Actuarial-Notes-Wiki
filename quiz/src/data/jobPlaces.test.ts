import { describe, expect, it } from 'vitest'
import { JOB_PLACES } from './jobPlaces'
import { KIND_ORDER } from '@/lib/jobs'

describe('JOB_PLACES', () => {
  it('holds every entry to the shape', () => {
    const ids = new Set<string>()
    for (const p of JOB_PLACES) {
      expect(ids.has(p.id), p.id).toBe(false)
      ids.add(p.id)
      expect(KIND_ORDER).toContain(p.kind)
      expect(p.url).toMatch(/^https:\/\//)
      expect(p.source).toMatch(/^https:\/\//)
      expect(p.checked).toMatch(/^\d{4}-\d{2}-\d{2}$/)
      expect(p.description).toMatch(/^[A-Z].*\.$/)
      expect(p.description).not.toMatch(/[—!]/)
      for (const c of p.countries) expect(c).toMatch(/^[A-Z]{2}$/)
      if (p.worldwide) expect(p.countries).toEqual([])
    }
  })
  it('reads a source on the place’s own site', () => {
    const site = (u: string) => new URL(u).hostname.split('.').slice(-2).join('.')
    for (const p of JOB_PLACES) {
      if (p.id === 'cia-actuarial-jobs') continue // the board refuses servers; read off the CIA's own page
      expect(site(p.source), p.id).toBe(site(p.url))
    }
  })
})
