import { useMemo } from 'react'
import { useLocation, type Location } from 'react-router-dom'
import { upgradeUnder } from '@/lib/upgradeOver'

/**
 * The location of the page on screen: the address, or, while Upgrade is laid
 * over a page (lib/upgradeOver.ts), that page's. For the chrome outside the
 * routes (the rail, the place bar, the resume dock), which must not change
 * because a popup opened.
 */
export function usePageLocation(): Location {
  const location = useLocation()
  return useMemo(() => {
    const under = upgradeUnder(location)
    return under ? { ...location, ...under } : location
  }, [location])
}
