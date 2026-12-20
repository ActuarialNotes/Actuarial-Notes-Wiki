import { useEffect, useSyncExternalStore } from 'react'
import { useLocation } from 'react-router-dom'
import { GUIDE_VOICE_ENABLED } from '@/lib/featureFlags'
import { isGuideOn, subscribeSoundtrack } from '@/lib/soundtrackSwitch'

/**
 * The voice at key moments (docs/sound-design.md, "The voice"), mounted once
 * in `App`. Off by default; its listener and lines are fetched only once the
 * reader turns it on in Settings → Sound, and never while
 * `GUIDE_VOICE_ENABLED` is off.
 */
export function GuideVoice() {
  const { pathname } = useLocation()
  const on = useSyncExternalStore(subscribeSoundtrack, isGuideOn, () => false) && GUIDE_VOICE_ENABLED
  useEffect(() => {
    if (!on) return
    let alive = true
    void import('@/lib/guideListener').then(listener => {
      if (alive) listener.guideArrive(pathname)
    }, () => undefined)
    return () => {
      alive = false
    }
  }, [on, pathname])
  return null
}
