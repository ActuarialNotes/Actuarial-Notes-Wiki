import { useEffect, useRef, useState } from 'react'
import { MEDIA_ENDPOINT, parseMedia, type CommunityMedia } from '@/lib/community/media'

export type MediaStatus = 'idle' | 'loading' | 'ready' | 'unavailable'

/**
 * Media (`/api/community-media`): the podcasts, videos and articles the
 * publishers' feeds hold. Fetched the first time it is `wanted` (the Media tab,
 * or a group's popup) and kept for the rest of the page view; the endpoint's
 * CDN entry is an hour old at most.
 */
export function useCommunityMedia(wanted: boolean): CommunityMedia & { status: MediaStatus } {
  const [state, setState] = useState<CommunityMedia & { status: 'idle' | 'ready' | 'unavailable' }>({ feeds: [], items: [], asOf: null, status: 'idle' })
  const asked = useRef(false)
  useEffect(() => {
    if (!wanted || asked.current) return
    asked.current = true
    fetch(MEDIA_ENDPOINT)
      .then(r => (r.ok ? r.json() : null))
      .then(json => {
        const media = parseMedia(json)
        setState({ ...media, status: media.items.length ? 'ready' : 'unavailable' })
      })
      .catch(() => setState({ feeds: [], items: [], asOf: null, status: 'unavailable' }))
  }, [wanted])
  const status: MediaStatus = state.status === 'idle' && wanted ? 'loading' : state.status
  return { ...state, status }
}
