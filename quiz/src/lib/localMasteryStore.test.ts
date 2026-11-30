import { describe, expect, it } from 'vitest'
import type { ConceptMasteryRecord } from '@/lib/mastery'
import { preferNewer } from './localMasteryStore'

const rec = (slug: string, state: ConceptMasteryRecord['state'], at: string | null): ConceptMasteryRecord => ({
  user_id: 'u', exam_id: 'CAS-8', concept_slug: slug, state,
  correct_count: 0, incorrect_streak: 0, hard_correct_count: 0,
  last_correct_at: at, last_attempted_at: at,
})

describe('preferNewer', () => {
  it('takes this browser’s copy where it is newer than the database’s', () => {
    const db = [rec('a', 'new', '2026-11-29T10:00:00Z'), rec('b', 'level2', '2026-11-30T10:00:00Z')]
    const local = [rec('a', 'level1', '2026-11-30T11:00:00Z'), rec('b', 'level1', '2026-11-29T10:00:00Z')]
    const out = preferNewer(db, local)
    expect(out.find(r => r.concept_slug === 'a')?.state).toBe('level1')
    expect(out.find(r => r.concept_slug === 'b')?.state).toBe('level2')
  })

  it('adds what only the browser holds, and keeps the database’s on a tie', () => {
    const db = [rec('a', 'level2', '2026-11-30T10:00:00Z')]
    const local = [rec('a', 'level1', '2026-11-30T10:00:00Z'), rec('c', 'level1', null)]
    const out = preferNewer(db, local)
    expect(out.map(r => `${r.concept_slug}:${r.state}`)).toEqual(['a:level2', 'c:level1'])
  })
})
