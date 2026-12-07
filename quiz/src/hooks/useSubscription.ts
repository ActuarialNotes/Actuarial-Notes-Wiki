import { useCallback, useEffect, useRef, useState } from 'react'
import { useAuth } from '@/hooks/useAuth'
import { supabase } from '@/lib/supabase'
import { NO_SUBSCRIPTION, readSubscription, type SubscriptionFields, type SubscriptionRow } from '@/lib/subscription'

export type { SubscriptionStatus, SubscriptionTier } from '@/lib/subscription'

/** The account's plan: its row read (`lib/subscription.ts`), and beta status. */
export interface SubscriptionState extends SubscriptionFields {
  isBetaTester: boolean
  loading: boolean
}

const DEFAULT: SubscriptionState = { ...NO_SUBSCRIPTION, isBetaTester: false, loading: false }

export function useSubscription(): SubscriptionState & { refresh: () => void } {
  const { user } = useAuth()
  const userId = user?.id
  // Each hook instance gets its own channel name to avoid the Supabase error
  // "cannot add postgres_changes callbacks after subscribe()" that fires when
  // multiple mounted components share the same channel topic.
  const channelId = useRef(`sub-${Math.random().toString(36).slice(2)}`)
  // Start in loading state — we don't know Pro status until the DB resolves.
  const [state, setState] = useState<SubscriptionState>({ ...DEFAULT, loading: true })
  const [refreshCount, setRefreshCount] = useState(0)

  // Fetch subscription from DB. Runs on mount, userId change, and explicit refresh.
  useEffect(() => {
    if (!userId) {
      setState(DEFAULT)
      return
    }

    let cancelled = false
    setState(prev => ({ ...prev, loading: true }))

    Promise.all([
      supabase
        .from('user_subscriptions')
        // Every column, not a list: `cancel_at_period_end` is added by a
        // migration applied by hand, and naming a column the database doesn't
        // have yet fails the whole read (and with it, the reader's Pro).
        .select('*')
        .eq('user_id', userId)
        .maybeSingle(),
      supabase
        .from('beta_code_redemptions')
        .select('id')
        .eq('user_id', userId)
        .maybeSingle(),
    ]).then(([subResult, betaResult]) => {
      if (cancelled) return
      if (subResult.error) {
        console.warn('useSubscription: failed to load subscription:', subResult.error.message)
      }
      if (betaResult.error) {
        console.warn('useSubscription: failed to load beta status:', betaResult.error.message)
      }
      const isBetaTester = !!betaResult.data
      const row = (subResult.data ?? null) as SubscriptionRow | null
      setState({ ...readSubscription(row), isBetaTester, loading: false })
    })

    return () => { cancelled = true }
  }, [userId, refreshCount])

  // Realtime channels — set up once per userId, independent of refresh.
  useEffect(() => {
    if (!userId) return

    const subChannel = supabase
      .channel(`user_subscriptions:${userId}:${channelId.current}`)
      .on(
        'postgres_changes',
        { event: '*', schema: 'public', table: 'user_subscriptions', filter: `user_id=eq.${userId}` },
        (payload: { new: Record<string, unknown> | null }) => {
          const row = payload.new as SubscriptionRow | null
          setState(prev => ({ ...readSubscription(row), isBetaTester: prev.isBetaTester, loading: false }))
        },
      )
      .subscribe()

    const betaChannel = supabase
      .channel(`beta_code_redemptions:${userId}:${channelId.current}`)
      .on(
        'postgres_changes',
        { event: '*', schema: 'public', table: 'beta_code_redemptions', filter: `user_id=eq.${userId}` },
        (payload: { new: Record<string, unknown> | null }) => {
          const isBetaTester = !!payload.new
          setState(prev => ({ ...prev, isBetaTester }))
        },
      )
      .subscribe()

    return () => {
      supabase.removeChannel(subChannel)
      supabase.removeChannel(betaChannel)
    }
  }, [userId])

  const refresh = useCallback(() => setRefreshCount(c => c + 1), [])

  return { ...state, refresh }
}
