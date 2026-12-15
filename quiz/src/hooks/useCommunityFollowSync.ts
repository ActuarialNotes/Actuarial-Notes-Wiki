// Keeps a signed-in reader's event replies and group follows with the account
// (lib/community/followSync.ts has the rule): on sign-in the browser's are
// joined in once per device, then the account's are read into the screen's
// store, and every change after that is written as it is made. A visitor's
// stay in the browser alone.

import { useEffect } from 'react'
import { useAuth } from '@/hooks/useAuth'
import { useCommunity } from '@/hooks/useCommunity'
import { supabase } from '@/lib/supabase'
import type { Follows } from '@/lib/community/calendar'
import { followsFromRows, followWrites, hasWrites, joinedKey, unionFollows, type RsvpRow, type GroupRow } from '@/lib/community/followSync'

async function write(before: Follows, after: Follows) {
  const w = followWrites(before, after)
  if (!hasWrites(w)) return
  await Promise.all([
    w.upsertRsvps.length ? supabase.from('community_rsvps').upsert(w.upsertRsvps.map(r => ({ ...r, updated_at: new Date().toISOString() }))) : null,
    w.deleteRsvps.length ? supabase.from('community_rsvps').delete().in('event_id', w.deleteRsvps) : null,
    w.addGroups.length ? supabase.from('community_group_follows').upsert(w.addGroups.map(group_id => ({ group_id }))) : null,
    w.removeGroups.length ? supabase.from('community_group_follows').delete().in('group_id', w.removeGroups) : null,
  ])
}

export function useCommunityFollowSync() {
  const { user } = useAuth()
  const userId = user?.id ?? null

  useEffect(() => {
    if (!userId) return
    let live = true
    let server: Follows | null = null
    let unsubscribe = () => {}

    void (async () => {
      const [rsvps, groups] = await Promise.all([
        supabase.from('community_rsvps').select('event_id, reply'),
        supabase.from('community_group_follows').select('group_id'),
      ])
      if (!live || rsvps.error || groups.error) return
      const account = followsFromRows((rsvps.data ?? []) as RsvpRow[], (groups.data ?? []) as GroupRow[])
      let joined = false
      try {
        joined = localStorage.getItem(joinedKey(userId)) === '1'
      } catch { /* private mode: join every time, which is harmless */ }
      const next = joined ? account : unionFollows(useCommunity.getState().follows, account)
      if (!joined) {
        await write(account, next)
        try {
          localStorage.setItem(joinedKey(userId), '1')
        } catch { /* ignore */ }
      }
      if (!live) return
      server = next
      useCommunity.getState().replaceFollows(next)
      unsubscribe = useCommunity.subscribe(state => {
        if (!server || state.follows === server) return
        const before = server
        server = state.follows
        void write(before, state.follows)
      })
    })()

    return () => {
      live = false
      unsubscribe()
    }
  }, [userId])
}
