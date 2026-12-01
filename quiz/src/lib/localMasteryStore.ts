// localStorage fallback for concept mastery records.
// Written after each quiz so mastery state survives even when the
// concept_mastery Supabase table is unavailable (e.g. migration not applied).
// DB records take precedence when available — localStorage is a cache/backup.

import type { ConceptMasteryRecord } from '@/lib/mastery'
import { sanitizeMasteryState } from '@/lib/mastery'

const KEY = 'actuarial_local_mastery_v1'

/** The user id a signed-out visitor's records are kept under. */
export const GUEST_MASTERY_ID = 'guest'

type LocalStore = Record<string, ConceptMasteryRecord>

function load(): LocalStore {
  try {
    const raw = localStorage.getItem(KEY)
    return raw ? (JSON.parse(raw) as LocalStore) : {}
  } catch {
    return {}
  }
}

function save(store: LocalStore): void {
  try {
    localStorage.setItem(KEY, JSON.stringify(store))
  } catch { /* quota exceeded */ }
}

export function mergeLocalMastery(updates: ConceptMasteryRecord[]): void {
  const store = load()
  for (const r of updates) {
    store[`${r.exam_id}::${r.concept_slug}`] = r
  }
  save(store)
}

export function readLocalMastery(userId: string): ConceptMasteryRecord[] {
  return Object.values(load())
    .filter(r => r.user_id === userId)
    .map(r => ({ ...r, state: sanitizeMasteryState(r.state) }))
}

export function syncLocalMastery(records: ConceptMasteryRecord[]): void {
  const store = load()
  for (const r of records) {
    const key = `${r.exam_id}::${r.concept_slug}`
    const existing = store[key]
    // Only overwrite local if DB record is newer or local doesn't exist
    if (!existing || (r.last_attempted_at ?? '') >= (existing.last_attempted_at ?? '')) {
      store[key] = r
    }
  }
  save(store)
}

// Clears cached mastery records — either everything (examId omitted) or just
// the entries for one exam (used by the Settings "reset progress" controls).
export function clearLocalMastery(examId?: string): void {
  if (!examId) {
    try {
      localStorage.removeItem(KEY)
    } catch { /* ignore */ }
    return
  }
  const store = load()
  const prefix = `${examId}::`
  for (const key of Object.keys(store)) {
    if (key.startsWith(prefix)) delete store[key]
  }
  save(store)
}

const keyOf = (r: ConceptMasteryRecord) => `${r.exam_id}::${r.concept_slug}`

/**
 * The database's records, with this browser's in place of any it holds a
 * newer copy of (by `last_attempted_at`) and added where the
 * database has none.
 */
export function preferNewer(db: ConceptMasteryRecord[], local: ConceptMasteryRecord[]): ConceptMasteryRecord[] {
  const stamp = (r: ConceptMasteryRecord) => r.last_attempted_at ?? ''
  const localByKey = new Map(local.map(r => [keyOf(r), r]))
  const out = db.map(r => {
    const l = localByKey.get(keyOf(r))
    return l && stamp(l) > stamp(r) ? l : r
  })
  const dbKeys = new Set(db.map(keyOf))
  for (const r of local) if (!dbKeys.has(keyOf(r))) out.push(r)
  return out
}
