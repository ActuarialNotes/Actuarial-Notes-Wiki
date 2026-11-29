import { useCallback, useContext, useEffect, useSyncExternalStore } from 'react'
import { AuthContext } from '@/contexts/auth'
import { parseCountry, readerCountry } from '@/lib/copyPlaces'

/** Where a choice is kept: the browser, and the account (`user_metadata.copy_country`). */
const KEY = 'actuarial_copy_country'
export const COPY_COUNTRY_METADATA = 'copy_country'

const listeners = new Set<() => void>()
let current: string | null = null

function stored(): string | null {
  try {
    return parseCountry(localStorage.getItem(KEY))
  } catch {
    return null
  }
}

function read(): string {
  if (current) return current
  current = stored()
  if (current) return current
  try {
    current = readerCountry(Intl.DateTimeFormat().resolvedOptions().timeZone, navigator.languages ?? [])
  } catch {
    current = 'US'
  }
  return current
}

function keep(code: string) {
  current = code
  try {
    localStorage.setItem(KEY, code)
  } catch {
    // Kept for this visit only.
  }
  listeners.forEach(l => l())
}

/** Put the choice on the account. Loaded when needed, so the card renders without the client. */
function saveToAccount(code: string) {
  import('@/lib/supabase')
    .then(({ supabase }) => supabase.auth.updateUser({ data: { [COPY_COUNTRY_METADATA]: code } }))
    .catch(() => { /* best-effort: the browser still has it */ })
}

function subscribe(listener: () => void) {
  listeners.add(listener)
  return () => listeners.delete(listener)
}

/**
 * The country whose stores "Get a copy" lists. A choice is kept in the browser
 * and, signed in, on the account, so it follows the reader to another device:
 * the account's choice wins when they sign in, and a choice made before
 * signing in is carried up to an account that has none. With no choice at all,
 * a guess from the time zone and language; no location is asked for.
 */
export function useCopyCountry(): [string, (code: string) => void] {
  const auth = useContext(AuthContext)
  const user = auth?.user ?? null
  const country = useSyncExternalStore(subscribe, read, read)
  const accountCountry = parseCountry((user?.user_metadata as Record<string, unknown> | undefined)?.[COPY_COUNTRY_METADATA])

  useEffect(() => {
    if (!user) return
    if (accountCountry) {
      if (accountCountry !== current || stored() !== accountCountry) keep(accountCountry)
      return
    }
    const local = stored()
    if (local) {
      saveToAccount(local)
    }
  }, [user, accountCountry])

  const choose = useCallback(
    (code: string) => {
      const valid = parseCountry(code)
      if (!valid) return
      keep(valid)
      if (user) {
        saveToAccount(valid)
      }
    },
    [user],
  )
  return [country, choose]
}
