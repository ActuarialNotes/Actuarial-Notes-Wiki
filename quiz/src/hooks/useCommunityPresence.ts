// The map's people (supabase/migrations/20261220_community_presence.sql): the
// readers counted on the reader's exam and sitting, by city; how many are going
// to each event; and the readers the reader follows. Counts only below the
// floors the functions keep (five a city, three in all, three going); a visitor
// gets nothing and asks for nothing.

import { useCallback, useEffect, useState } from 'react'
import { useAuth } from '@/hooks/useAuth'
import { supabase } from '@/lib/supabase'
import { parseReader, type Reader } from '@/lib/community/profile'
import type { LoadStatus } from '@/hooks/useCommunityProfile'

export interface SittingCrowd {
  /** Cities with five readers or more on the sitting, by city key (a catalogue city's label). */
  cities: { cityKey: string; readers: number }[]
  /** Every reader counted on the sitting, from three up; null under three. */
  total: number | null
}

const NO_CROWD: SittingCrowd = { cities: [], total: null }

/** The readers counted on one exam and sitting. */
export function useSittingCrowd(examKey: string | null, sitting: string | null, enabled: boolean, version = 0): SittingCrowd {
  const { user } = useAuth()
  const [crowd, setCrowd] = useState<SittingCrowd>(NO_CROWD)
  useEffect(() => {
    if (!enabled || !user || !examKey) {
      setCrowd(NO_CROWD)
      return
    }
    let live = true
    void (async () => {
      const { data, error } = await supabase.rpc('community_sitting_counts', { p_exam: examKey, p_sitting: sitting })
      if (!live || error) return
      const out: SittingCrowd = { cities: [], total: null }
      for (const row of (data ?? []) as Record<string, unknown>[]) {
        const readers = typeof row.readers === 'number' ? row.readers : null
        if (readers === null) continue
        if (typeof row.city_key === 'string') out.cities.push({ cityKey: row.city_key, readers })
        else out.total = readers
      }
      setCrowd(out)
    })()
    return () => {
      live = false
    }
  }, [enabled, user, examKey, sitting, version])
  return crowd
}

/** The reader's own row: counted on the map in a city, or not. */
export function useOwnPresence() {
  const { user } = useAuth()
  const userId = user?.id ?? null
  const [cityKey, setCityKey] = useState<string | null>(null)
  const [version, setVersion] = useState(0)
  useEffect(() => {
    if (!userId) {
      setCityKey(null)
      return
    }
    let live = true
    void (async () => {
      const { data, error } = await supabase.from('community_presence').select('city_key').eq('user_id', userId).maybeSingle()
      if (!live || error) return
      const row = data as { city_key?: unknown } | null
      setCityKey(typeof row?.city_key === 'string' ? row.city_key : null)
    })()
    return () => {
      live = false
    }
  }, [userId])

  /** Count the reader in a city on an exam and sitting, or stop (null). */
  const set = useCallback(
    async (next: { cityKey: string; examKey: string; sitting: string | null } | null) => {
      if (!userId) return false
      const { error } = next
        ? await supabase
            .from('community_presence')
            .upsert({ user_id: userId, city_key: next.cityKey, exam_key: next.examKey, sitting: next.sitting, updated_at: new Date().toISOString() })
        : await supabase.from('community_presence').delete().eq('user_id', userId)
      if (error) return false
      setCityKey(next?.cityKey ?? null)
      setVersion(v => v + 1)
      return true
    },
    [userId],
  )
  return { signedIn: !!userId, cityKey, set, version }
}

/** How many readers are going to each event, three up. */
export function useEventGoing(ids: readonly string[], enabled: boolean): Record<string, number> {
  const { user } = useAuth()
  const [going, setGoing] = useState<Record<string, number>>({})
  const key = ids.join('|')
  useEffect(() => {
    if (!enabled || !user || !key) {
      setGoing({})
      return
    }
    let live = true
    void (async () => {
      const { data, error } = await supabase.rpc('community_event_going', { p_ids: key.split('|') })
      if (!live || error) return
      const out: Record<string, number> = {}
      for (const row of (data ?? []) as Record<string, unknown>[]) {
        if (typeof row.event_id === 'string' && typeof row.going === 'number') out[row.event_id] = row.going
      }
      setGoing(out)
    })()
    return () => {
      live = false
    }
  }, [enabled, user, key])
  return going
}

/** The readers the reader follows, with a way to stop following one in place. */
export function useFollowedReaders(enabled: boolean) {
  const { user } = useAuth()
  const [status, setStatus] = useState<LoadStatus>(user ? 'loading' : 'signed-out')
  const [readers, setReaders] = useState<Reader[]>([])

  const reload = useCallback(async () => {
    if (!user) {
      setStatus('signed-out')
      setReaders([])
      return
    }
    const { data, error } = await supabase.rpc('community_followed_readers')
    if (error) {
      setStatus('unavailable')
      return
    }
    setReaders(((data ?? []) as Record<string, unknown>[]).map(r => parseReader({ ...r, followed: true })).filter((r): r is Reader => !!r))
    setStatus('ready')
  }, [user])

  useEffect(() => {
    if (enabled) void reload()
  }, [enabled, reload])

  const unfollow = useCallback(async (handle: string) => {
    const { error } = await supabase.rpc('follow_community_reader', { p_handle: handle, p_on: false })
    if (!error) setReaders(rs => rs.filter(r => r.handle !== handle))
    return !error
  }, [])

  return { status, readers, reload, unfollow }
}
