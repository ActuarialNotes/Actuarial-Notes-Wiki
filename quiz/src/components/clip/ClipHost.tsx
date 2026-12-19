// Mounts the clipping tool once, at the app root (docs/actuarial-tools.md
// §20), for the accounts Tools is open to. Ctrl or ⌘ with Shift X starts a
// clip from any page; the box and the clip's popup are fetched the first time.

import { lazy, Suspense, useEffect } from 'react'
import { useToolsAccess } from '@/hooks/useToolsAccess'
import { useClips } from '@/stores/clips'

const ClipLayer = lazy(() => import('@/components/clip/ClipLayer'))

export function ClipHost() {
  const allowed = useToolsAccess()
  const mode = useClips(s => s.mode)
  useEffect(() => {
    if (!allowed) return
    const onKey = (e: KeyboardEvent) => {
      if (!(e.ctrlKey || e.metaKey) || !e.shiftKey || e.key.toLowerCase() !== 'x') return
      e.preventDefault()
      const { mode: now, start, cancel } = useClips.getState()
      if (now === 'drawing') cancel()
      else start()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [allowed])
  if (!allowed || mode === 'idle') return null
  return (
    <Suspense fallback={null}>
      <ClipLayer />
    </Suspense>
  )
}
