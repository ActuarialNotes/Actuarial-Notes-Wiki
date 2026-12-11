import { useCallback, useEffect, useRef, useState } from 'react'
import { useAuth } from '@/hooks/useAuth'
import { supabase } from '@/lib/supabase'
import { NO_SUBSCRIPTION, readSubscription, type SubscriptionFields, type SubscriptionRow } from '@/lib/subscription'
import type { PassPurchase } from '@/lib/proPlans'

export type { SubscriptionStatus, SubscriptionTier } from '@/lib/subscription'

/** The account's plan: its row read (`lib/subscription.ts`), beta status and passes bought. */
export interface SubscriptionState extends SubscriptionFields {
  isBetaTester: boolean
  /** The passes the account bought, newest first (lib/proPlans.ts). */
  passes: PassPurchase[]
  loading: boolean
}

const DEFAULT: SubscriptionState = { ...NO_SUBSCRIPTION, isBetaTester: false, passes: [], loading: false }

/**
 * The account's passes. A database without the table yet (its migration is
 * applied by hand) reads as none rather than failing the plan.
 */
async function loadPasses(userId: string): Promise<PassPurchase[]> {
  const { data, error } = await supabase
    .from('pro_pass_purchases')
    .select('pass, months, amount_total, currency, pro_until, created_at')
    .eq('user_id', userId)
    .order('created_at', { ascending: false })
  if (error) {
    console.warn('useSubscription: failed to load passes:', error.message)
    return []
  }
  return (data ?? []) as PassPurchase[]
}

const applied = (passes: PassPurchase[]) => passes.some(p => !!p.pro_until)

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
      loadPasses(userId),
    ]).then(([subResult, betaResult, passes]) => {
      if (cancelled) return
      if (subResult.error) {
        console.warn('useSubscription: failed to load subscription:', subResult.error.message)
      }
      if (betaResult.error) {
        console.warn('useSubscription: failed to load beta status:', betaResult.error.message)
      }
      const isBetaTester = !!betaResult.data
      const row = (subResult.data ?? null) as SubscriptionRow | null
      setState({ ...readSubscription(row, Date.now(), applied(passes)), isBetaTester, passes, loading: false })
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
          setState(prev => ({ ...prev, ...readSubscription(row, Date.now(), applied(prev.passes)), loading: false }))
          // A pass applied by the webhook changes the row: read the passes again.
          void loadPasses(userId).then(passes => {
            setState(prev => ({ ...prev, ...readSubscription(row, Date.now(), applied(passes)), passes }))
          })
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
