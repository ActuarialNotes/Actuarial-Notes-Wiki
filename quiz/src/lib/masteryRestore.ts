// A level kept only as a day's completion. The write of a mastery row can fail
// while `daily_completions` records the level-up, leaving the concept New. The
// app (hooks/useConceptMastery.ts) and the daily email's planner
// (lib/planForDay.ts) both read the level back from there. Pure.

import { decayIfStale, sanitizeMasteryState, type ConceptMasteryRecord } from '@/lib/mastery'

export interface CompletionRow {
  concept_slug: string
  to_state: string
  at: string
}

/** The records, each one still New taking the level of its latest completion, decayed to `now`. */
export function restoreLevels(
  records: ConceptMasteryRecord[],
  completions: readonly CompletionRow[],
  now: Date,
): ConceptMasteryRecord[] {
  if (completions.length === 0) return records
  const latestBySlug = new Map<string, CompletionRow>()
  for (const row of completions) {
    const key = row.concept_slug.toLowerCase()
    const known = latestBySlug.get(key)
    if (!known || Date.parse(row.at) > Date.parse(known.at)) latestBySlug.set(key, row)
  }
  return records.map(r => {
    if (r.state !== 'new') return r
    const latest = latestBySlug.get(r.concept_slug.toLowerCase())
    if (!latest) return r
    const state = sanitizeMasteryState(latest.to_state)
    if (state === 'new' || state === 'forgotten') return r
    // Decayed, so an old level-up reads as Forgotten rather than Level 1 for good.
    const decayed = decayIfStale({ ...r, state, last_correct_at: latest.at, last_attempted_at: latest.at }, now)
    return decayed.state !== 'new' ? decayed : r
  })
}
