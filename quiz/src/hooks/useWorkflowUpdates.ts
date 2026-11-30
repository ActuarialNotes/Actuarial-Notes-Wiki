import { useCallback, useEffect, useState } from 'react'
import { useAuth } from '@/hooks/useAuth'
import { supabase } from '@/lib/supabase'
import { trackWorkflowUpdatesSignup } from '@/lib/analytics'
import { normalizeEmail, readJoinResult, readStoredSignup, writeStoredSignup, type StoredSignup } from '@/lib/workflowUpdates'

const storage = (): Storage | null => {
  try {
    return typeof window === 'undefined' ? null : window.localStorage
  } catch {
    return null
  }
}

export type SignupState =
  /** Asking the database whether a signed-in reader is on the list. */
  | { kind: 'loading' }
  | { kind: 'out' }
  | { kind: 'in'; email: string; canLeave: boolean }

export interface WorkflowUpdates {
  state: SignupState
  busy: boolean
  /** The last call failed. */
  failed: boolean
  /** Join with the account's address (signed in) or the one typed (signed out). */
  join: (email?: string) => Promise<void>
  /** Take the address off the list. */
  leave: () => Promise<void>
  /** A `?leave=` link: take the address with this token off. Resolves to whether one was removed. */
  leaveWithToken: (token: string) => Promise<boolean>
}

/**
 * Workflows' sign-up for updates (roadmap A15, `lib/workflowUpdates.ts`):
 * whether this reader is on the list, and joining and leaving it.
 */
export function useWorkflowUpdates(): WorkflowUpdates {
  const { user, loading: authLoading } = useAuth()
  const userId = user?.id ?? null
  const [state, setState] = useState<SignupState>({ kind: 'loading' })
  const [busy, setBusy] = useState(false)
  const [failed, setFailed] = useState(false)

  useEffect(() => {
    if (authLoading) return
    if (!userId) {
      const kept = readStoredSignup(storage())
      setState(kept ? { kind: 'in', email: kept.email, canLeave: !!kept.token } : { kind: 'out' })
      return
    }
    let live = true
    setState({ kind: 'loading' })
    void (async () => {
      const { data, error } = await supabase.rpc('workflow_updates_status')
      if (!live) return
      setState(!error && typeof data === 'string' && data ? { kind: 'in', email: data, canLeave: true } : { kind: 'out' })
    })()
    return () => { live = false }
  }, [userId, authLoading])

  const join = useCallback(async (email?: string) => {
    setBusy(true)
    setFailed(false)
    const { data, error } = await supabase.rpc('join_workflow_updates', userId ? {} : { p_email: normalizeEmail(email ?? '') })
    const joined = error ? null : readJoinResult(data)
    setBusy(false)
    if (!joined) {
      setFailed(true)
      return
    }
    if (!userId) writeStoredSignup(storage(), joined)
    setState({ kind: 'in', email: joined.email, canLeave: !!userId || !!joined.token })
    trackWorkflowUpdatesSignup({ signed_in: !!userId })
  }, [userId])

  const leave = useCallback(async () => {
    const kept: StoredSignup | null = userId ? null : readStoredSignup(storage())
    if (!userId && !kept?.token) return
    setBusy(true)
    setFailed(false)
    const { error } = await supabase.rpc('leave_workflow_updates', { p_token: kept?.token ?? null })
    setBusy(false)
    if (error) {
      setFailed(true)
      return
    }
    writeStoredSignup(storage(), null)
    setState({ kind: 'out' })
  }, [userId])

  const leaveWithToken = useCallback(async (token: string) => {
    const { data, error } = await supabase.rpc('leave_workflow_updates', { p_token: token })
    if (error) return false
    if (readStoredSignup(storage())?.token === token) writeStoredSignup(storage(), null)
    // A signed-in reader's row may have been the one removed; ask again.
    if (userId) {
      const status = await supabase.rpc('workflow_updates_status')
      setState(typeof status.data === 'string' && status.data ? { kind: 'in', email: status.data, canLeave: true } : { kind: 'out' })
    } else {
      setState({ kind: 'out' })
    }
    return data === true
  }, [userId])

  return { state, busy, failed, join, leave, leaveWithToken }
}
