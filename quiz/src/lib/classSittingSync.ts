// A class sitting's record (docs/classes.md §11.1, `class_sittings`): written
// by the sitting's leader while the class runs, read by the next reader into
// an empty room so the class can be picked up where it is (still playing on
// to nobody) or where it paused. Every field is read back through the room's
// own validators. A failure of either kind is silent: the class then starts
// fresh, as it did before the record existed.

import { supabase } from './supabase'
import { parsePath } from './classRoom'
import { parseHolds, type SittingRecord } from './classSitting'

/** How often the leader writes the record. */
export const HEARTBEAT_MS = 20_000

/** The exam's record, or null (none, a malformed one, or no database within `timeoutMs`). */
export async function readSitting(examKey: string, timeoutMs = 1500): Promise<SittingRecord | null> {
  const read = (async () => {
    const { data, error } = await supabase.from('class_sittings').select('start, path, holds, last_seen').eq('exam_key', examKey).maybeSingle()
    if (error || !data) return null
    const path = parsePath(data.path)
    const holds = parseHolds(data.holds)
    const lastSeen = Date.parse(data.last_seen as string)
    const start = Number(data.start)
    if (!path || !holds || !Number.isFinite(lastSeen) || !Number.isFinite(start)) return null
    return { start, path, holds, lastSeen }
  })().catch(() => null)
  const timeout = new Promise<null>(resolve => setTimeout(() => resolve(null), timeoutMs))
  return Promise.race([read, timeout])
}

/** Write where the sitting is now (signed in only; fire and forget). */
export async function writeSitting(examKey: string, userId: string | null, r: Omit<SittingRecord, 'lastSeen'>): Promise<void> {
  if (!userId) return
  try {
    await supabase.from('class_sittings').upsert({
      exam_key: examKey,
      start: r.start,
      path: r.path,
      holds: r.holds,
      last_seen: new Date().toISOString(),
      updated_by: userId,
    })
  } catch { /* the class goes on; the next heartbeat tries again */ }
}
