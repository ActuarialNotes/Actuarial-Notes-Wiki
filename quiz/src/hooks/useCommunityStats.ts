import { useEffect, useState } from 'react'
import { parseStats, STATS_ENDPOINT, type CommunityStats } from '@/lib/community/stats'

/**
 * The groups' figures (`/api/community-stats`), fetched once per page view.
 * Until they arrive, and for good if they can't be read, every group is drawn
 * as it was before there were figures: nothing on the screen waits on them.
 */
export function useCommunityStats(): CommunityStats {
  const [stats, setStats] = useState<CommunityStats>({ groups: {}, asOf: null })
  useEffect(() => {
    const controller = new AbortController()
    fetch(STATS_ENDPOINT, { signal: controller.signal })
      .then(r => (r.ok ? r.json() : null))
      .then(json => setStats(parseStats(json)))
      .catch(() => { /* no figures: the rows stay as they are */ })
    return () => controller.abort()
  }, [])
  return stats
}
