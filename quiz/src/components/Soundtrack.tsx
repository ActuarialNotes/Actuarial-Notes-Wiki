import { useEffect, useSyncExternalStore } from 'react'
import { useLocation } from 'react-router-dom'
import { moodFor } from '@/lib/soundtrack'
import { isSoundtrackOn, subscribeSoundtrack } from '@/lib/soundtrackSwitch'

/**
 * The soundtrack (docs/sound-design.md, "The soundtrack"), mounted once in
 * `App`. It tells the player the mood of the page on screen; the player itself
 * is fetched only once the reader turns the soundtrack on, which it is not by
 * default.
 */
export function Soundtrack() {
  const { pathname } = useLocation()
  const on = useSyncExternalStore(subscribeSoundtrack, isSoundtrackOn, () => false)
  const mood = moodFor(pathname)
  useEffect(() => {
    if (!on) return
    let alive = true
    void import('@/lib/soundtrackPlayer').then(player => {
      if (alive) player.setSoundtrackMood(mood)
    }, () => undefined)
    return () => {
      alive = false
    }
  }, [on, mood])
  return null
}
