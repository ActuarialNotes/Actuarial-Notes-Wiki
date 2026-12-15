// The reader's live profile and the people around it
// (docs/community-makeover.md §4): reads and writes through the functions in
// supabase/migrations/20261218_community_profiles.sql, the only way in.
// Nothing here is cached beyond the screen: a profile switched off is gone the
// next time anyone opens Community.

import { useCallback, useEffect, useState } from 'react'
import { useAuth } from '@/hooks/useAuth'
import { supabase } from '@/lib/supabase'
import {
  parseOwnProfile,
  parsePile,
  parseReader,
  type AnimalAvatar,
  type OwnProfile,
  type PathStep,
  type Reader,
  type ReaderPile,
  type ShowFields,
} from '@/lib/community/profile'
import { GUIDELINES_VERSION } from '@/lib/community/guidelines'

export type LoadStatus = 'signed-out' | 'loading' | 'ready' | 'unavailable'

export interface ProfileInput {
  handle: string
  avatar: AnimalAvatar
  show: ShowFields
  examKey: string | null
  sitting: string | null
  city: string | null
  path: PathStep[]
  streak: number | null
  live: boolean
  adult: boolean
  guidelines: boolean
}

/** The reader's own profile: null until they make one. */
export function useOwnCommunityProfile() {
  const { user } = useAuth()
  const userId = user?.id ?? null
  const [status, setStatus] = useState<LoadStatus>(userId ? 'loading' : 'signed-out')
  const [profile, setProfile] = useState<OwnProfile | null>(null)

  const reload = useCallback(async () => {
    if (!userId) {
      setStatus('signed-out')
      setProfile(null)
      return
    }
    const { data, error } = await supabase.from('community_profiles').select('*').eq('user_id', userId).maybeSingle()
    if (error) {
      setStatus('unavailable')
      return
    }
    setProfile(parseOwnProfile(data as Record<string, unknown> | null))
    setStatus('ready')
  }, [userId])

  useEffect(() => {
    void reload()
  }, [reload])

  /** Saves the profile; answers 'saved' or what the database refused (SAVE_PROBLEM's keys). */
  const save = useCallback(
    async (input: ProfileInput): Promise<string> => {
      const { data, error } = await supabase.rpc('save_community_profile', {
        p_handle: input.handle.trim(),
        p_avatar: input.avatar,
        p_show: input.show,
        p_exam_key: input.examKey,
        p_sitting: input.sitting,
        p_city: input.city,
        p_path: input.path,
        p_streak: input.streak,
        p_live: input.live,
        p_adult: input.adult,
        p_guidelines: input.guidelines ? GUIDELINES_VERSION : null,
      })
      if (error) return 'error'
      if (data === 'saved') await reload()
      return typeof data === 'string' ? data : 'error'
    },
    [reload],
  )

  const pause = useCallback(async () => {
    const { error } = await supabase.rpc('pause_community_profile')
    if (!error) await reload()
    return !error
  }, [reload])

  const remove = useCallback(async () => {
    const { error } = await supabase.rpc('delete_community_profile')
    if (!error) await reload()
    return !error
  }, [reload])

  const requestReview = useCallback(async (note: string) => {
    const { data, error } = await supabase.rpc('request_community_review', { p_note: note.slice(0, 1000) })
    return error ? 'error' : String(data)
  }, [])

  return { status, profile, reload, save, pause, remove, requestReview }
}

/** The live readers on one exam, nearest sitting first. */
export function useCommunityPeople(exam: string | null, enabled: boolean) {
  const [status, setStatus] = useState<LoadStatus>('loading')
  const [people, setPeople] = useState<Reader[]>([])
  const [nonce, setNonce] = useState(0)

  useEffect(() => {
    if (!enabled || !exam) {
      setStatus(enabled ? 'ready' : 'signed-out')
      setPeople([])
      return
    }
    let live = true
    setStatus('loading')
    void (async () => {
      const { data, error } = await supabase.rpc('community_people', { p_exam: exam })
      if (!live) return
      if (error) {
        setStatus('unavailable')
        return
      }
      setPeople(((data ?? []) as Record<string, unknown>[]).map(r => parseReader({ ...r, exam_key: exam })).filter((r): r is Reader => !!r))
      setStatus('ready')
    })()
    return () => {
      live = false
    }
  }, [exam, enabled, nonce])

  return { status, people, reload: () => setNonce(n => n + 1) }
}

/** Face piles for events (readers going) or groups (readers following); none under three readers. */
export function useReaderPiles(kind: 'event' | 'group', ids: readonly string[], enabled: boolean) {
  const [piles, setPiles] = useState<Record<string, ReaderPile>>({})
  const key = ids.join('|')
  useEffect(() => {
    if (!enabled || !key) {
      setPiles({})
      return
    }
    let live = true
    const fn = kind === 'event' ? 'community_event_readers' : 'community_group_readers'
    void (async () => {
      const { data, error } = await supabase.rpc(fn, { p_ids: key.split('|') })
      if (!live || error) return
      const out: Record<string, ReaderPile> = {}
      for (const row of (data ?? []) as Record<string, unknown>[]) {
        const id = row.event_id ?? row.group_id
        const pile = parsePile(row)
        if (typeof id === 'string' && pile) out[id] = pile
      }
      setPiles(out)
    })()
    return () => {
      live = false
    }
  }, [kind, key, enabled])
  return piles
}

/** One reader's profile, and what the reader viewing it can do about them. */
export function useCommunityReader(handle: string | null) {
  const [status, setStatus] = useState<LoadStatus>('loading')
  const [reader, setReader] = useState<Reader | null>(null)

  const load = useCallback(async () => {
    if (!handle) return
    const { data, error } = await supabase.rpc('community_profile', { p_handle: handle })
    if (error) {
      setStatus('unavailable')
      return
    }
    const row = ((data ?? []) as Record<string, unknown>[])[0]
    setReader(row ? parseReader(row) : null)
    setStatus('ready')
  }, [handle])

  useEffect(() => {
    setStatus('loading')
    void load()
  }, [load])

  const follow = useCallback(
    async (on: boolean) => {
      if (!handle) return false
      const { error } = await supabase.rpc('follow_community_reader', { p_handle: handle, p_on: on })
      if (!error) setReader(r => (r ? { ...r, followed: on } : r))
      return !error
    },
    [handle],
  )

  const block = useCallback(
    async (on: boolean) => {
      if (!handle) return false
      const { error } = await supabase.rpc('block_community_reader', { p_handle: handle, p_on: on })
      return !error
    },
    [handle],
  )

  const report = useCallback(
    async (rule: number, note: string) => {
      if (!handle) return 'error'
      const { data, error } = await supabase.rpc('report_community_reader', { p_handle: handle, p_rule: rule, p_note: note.slice(0, 1000) })
      return error ? 'error' : String(data)
    },
    [handle],
  )

  return { status, reader, follow, block, report }
}

/** Whether the signed-in account is a Community moderator (`community_moderators`). */
export function useIsCommunityModerator() {
  const { user } = useAuth()
  const [moderator, setModerator] = useState(false)
  useEffect(() => {
    if (!user) {
      setModerator(false)
      return
    }
    let live = true
    void (async () => {
      const { data } = await supabase.rpc('is_community_moderator')
      if (live) setModerator(data === true)
    })()
    return () => {
      live = false
    }
  }, [user])
  return moderator
}
