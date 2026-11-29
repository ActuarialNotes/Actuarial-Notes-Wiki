import { useCallback, useSyncExternalStore } from 'react'
import { parseCountry, readerCountry } from '@/lib/copyPlaces'

const KEY = 'actuarial_copy_country'
const listeners = new Set<() => void>()
let current: string | null = null

function read(): string {
  if (current) return current
  try {
    const stored = parseCountry(localStorage.getItem(KEY))
    if (stored) return (current = stored)
  } catch {
    // Storage blocked: fall through to the browser's hints.
  }
  try {
    current = readerCountry(Intl.DateTimeFormat().resolvedOptions().timeZone, navigator.languages ?? [])
  } catch {
    current = 'US'
  }
  return current
}

function subscribe(listener: () => void) {
  listeners.add(listener)
  return () => listeners.delete(listener)
}

/**
 * The country whose stores "Get a copy" lists: the reader's own choice, kept in
 * the browser, else a guess from their time zone and language. No location is
 * asked for. One value for every surface (the resource page and the Store).
 */
export function useCopyCountry(): [string, (code: string) => void] {
  const country = useSyncExternalStore(subscribe, read, read)
  const choose = useCallback((code: string) => {
    current = code
    try {
      localStorage.setItem(KEY, code)
    } catch {
      // Kept for this visit only.
    }
    listeners.forEach(l => l())
  }, [])
  return [country, choose]
}
