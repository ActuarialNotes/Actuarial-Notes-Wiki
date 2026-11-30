// **Workflows' sign-up for updates** (roadmap A15). A reader who can't use
// Workflows yet leaves an address at `/workflows` to hear when it is ready.
//
// The list is `workflow_updates` (supabase/migrations/20261202_workflow_updates.sql),
// read by the service role alone; the browser joins, checks and leaves through
// three functions. Signed in, the account's own address is used and the
// database says whether it is on the list. Signed out, the browser keeps the
// address and the token that takes it off again (`StoredSignup`), since it
// can't ask. Every email will carry the same token as `/workflows?leave=<token>`.
//
// Pure and tested; `hooks/useWorkflowUpdates.ts` does the calls.

export const SIGNUP_STORAGE_KEY = 'actuarial_workflow_updates'

/** A signed-out sign-up, as this browser keeps it. */
export interface StoredSignup {
  email: string
  /** Null when the address was already on the list: it can't be taken off from here. */
  token: string | null
}

const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i

/** The address as the list stores it: trimmed, in lower case. */
export function normalizeEmail(raw: string): string {
  return raw.trim().toLowerCase()
}

/** Whether a typed address is worth sending: the database's own check, `x@y.z` with no spaces. */
export function isEmailLike(raw: string): boolean {
  const email = normalizeEmail(raw)
  return email.length >= 3 && email.length <= 254 && /^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)
}

/** A token from a `?leave=` link, or null for anything that isn't one. */
export function leaveToken(raw: string | null): string | null {
  const token = raw?.trim() ?? ''
  return UUID.test(token) ? token.toLowerCase() : null
}

/** What a join returned: `{ email, token }`, read field by field. */
export function readJoinResult(raw: unknown): StoredSignup | null {
  if (!raw || typeof raw !== 'object') return null
  const { email, token } = raw as Record<string, unknown>
  if (typeof email !== 'string' || !email) return null
  return { email, token: typeof token === 'string' && UUID.test(token) ? token : null }
}

/** The signed-out sign-up this browser kept, if any. */
export function readStoredSignup(storage: Pick<Storage, 'getItem'> | null): StoredSignup | null {
  try {
    const raw = storage?.getItem(SIGNUP_STORAGE_KEY)
    return raw ? readJoinResult(JSON.parse(raw)) : null
  } catch {
    return null
  }
}

export function writeStoredSignup(storage: Pick<Storage, 'setItem' | 'removeItem'> | null, signup: StoredSignup | null): void {
  try {
    if (!storage) return
    if (signup) storage.setItem(SIGNUP_STORAGE_KEY, JSON.stringify(signup))
    else storage.removeItem(SIGNUP_STORAGE_KEY)
  } catch {
    // Blocked storage: the sign-up still went through; the page just won't remember it.
  }
}
