// Read marks across devices (`user_read_concepts`). The store
// (`hooks/useReadConcepts.ts`) is synchronous and localStorage-first; this is
// the pure merge and the Supabase reads and writes.
//
// A read mark is only added, never taken away, so the merge is a union and no
// write can lose another device's. The one case that is not a union: this
// browser last synced a different account, whose marks are not this reader's.

import { supabase } from './supabase'

export interface ReadConcept {
  name: string
  readAt: number
}

const key = (name: string) => name.toLowerCase()

/** Both sets as one, keyed by lowercased name, the earlier time kept, oldest first. */
export function mergeReadConcepts(a: readonly ReadConcept[], b: readonly ReadConcept[]): ReadConcept[] {
  const byKey = new Map<string, ReadConcept>()
  for (const mark of [...a, ...b]) {
    const seen = byKey.get(key(mark.name))
    if (!seen || mark.readAt < seen.readAt) byKey.set(key(mark.name), mark)
  }
  return [...byKey.values()].sort((x, y) => x.readAt - y.readAt)
}

/** The marks in `local` the server doesn't have. */
export function unsyncedReadConcepts(local: readonly ReadConcept[], remote: readonly ReadConcept[]): ReadConcept[] {
  const have = new Set(remote.map(m => key(m.name)))
  return local.filter(m => !have.has(key(m.name)))
}

/**
 * What this browser holds once `userId` signs in: its own marks with the
 * server's, unless the marks here were last synced for someone else.
 */
export function reconcileReadConcepts(
  local: readonly ReadConcept[],
  remote: readonly ReadConcept[],
  syncedUser: string | null,
  userId: string,
): ReadConcept[] {
  return syncedUser !== null && syncedUser !== userId ? mergeReadConcepts(remote, []) : mergeReadConcepts(local, remote)
}

const SYNCED_USER_KEY = 'actuarial_read_concepts_sync_user'

export function readSyncedReader(): string | null {
  try { return localStorage.getItem(SYNCED_USER_KEY) } catch { return null }
}

export function writeSyncedReader(userId: string): void {
  try { localStorage.setItem(SYNCED_USER_KEY, userId) } catch { /* quota exceeded */ }
}

// ── Server IO ─────────────────────────────────────────────────────────────────

interface ReadRow {
  concept_name: string
  read_at: string
}

/** The account's marks, or null when they can't be read (offline, signed out). */
export async function fetchReadConcepts(userId: string): Promise<ReadConcept[] | null> {
  try {
    const { data, error } = await supabase.from('user_read_concepts').select('concept_name, read_at').eq('user_id', userId)
    if (error) {
      console.error('read marks: could not be read from the account:', error.message)
      return null
    }
    return ((data ?? []) as ReadRow[]).map(r => ({ name: r.concept_name, readAt: Date.parse(r.read_at) || Date.now() }))
  } catch {
    return null
  }
}

/** Adds marks to the account. A failure is left for the next sign-in's union. */
export async function pushReadConcepts(userId: string, marks: readonly ReadConcept[]): Promise<void> {
  if (marks.length === 0) return
  try {
    const { error } = await supabase.from('user_read_concepts').upsert(
      marks.map(m => ({
        user_id: userId,
        concept_key: key(m.name),
        concept_name: m.name,
        read_at: new Date(m.readAt).toISOString(),
      })),
      { onConflict: 'user_id,concept_key', ignoreDuplicates: true },
    )
    if (error) console.error('read marks: could not be saved to the account:', error.message)
  } catch { /* offline: the union on the next sign-in sends it */ }
}

// The signed-in reader, for the store's own writes.
let syncUser: string | null = null

export function setReadSyncUser(userId: string | null): void {
  syncUser = userId
}

/** Sends one new mark to the account of whoever is signed in. */
export function queueReadConceptSync(mark: ReadConcept): void {
  if (syncUser) void pushReadConcepts(syncUser, [mark])
}
