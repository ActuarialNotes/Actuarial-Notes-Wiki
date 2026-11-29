import { useCallback, useState } from 'react'
import { parseRegion, readerRegion, type CopyRegion } from '@/lib/copyPlaces'

const KEY = 'actuarial_copy_region'

function initialRegion(): CopyRegion {
  try {
    const stored = parseRegion(localStorage.getItem(KEY))
    if (stored) return stored
  } catch {
    // Storage blocked: fall through to the browser's hints.
  }
  try {
    return readerRegion(Intl.DateTimeFormat().resolvedOptions().timeZone, navigator.languages ?? [])
  } catch {
    return 'US'
  }
}

/**
 * Which country's stores the "Get a copy" menu lists: the reader's own choice
 * if they made one, else a guess from their time zone and language. No
 * location is asked for.
 */
export function useCopyRegion(): [CopyRegion, (region: CopyRegion) => void] {
  const [region, setRegion] = useState<CopyRegion>(initialRegion)
  const choose = useCallback((next: CopyRegion) => {
    setRegion(next)
    try {
      localStorage.setItem(KEY, next)
    } catch {
      // Kept for this page only.
    }
  }, [])
  return [region, choose]
}
