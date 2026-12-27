// Upgrade over the page it was opened from (lib/upgradeOver.ts): the same
// screen, drawn in a popup. The ✕, the dimmed page, Escape, the handle and the
// browser's Back all return to that page as it was left.

import { useCallback, useEffect, useRef, type ComponentType } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import { useNavTrail } from '@/hooks/useBack'
import { stepsBackTo, upgradeUnder } from '@/lib/upgradeOver'

export function UpgradeOverlay({ Upgrade }: { Upgrade: ComponentType<{ onClose?: () => void }> }) {
  const navigate = useNavigate()
  const location = useLocation()
  const trail = useNavTrail()
  const under = upgradeUnder(location)
  // Going back lands a moment later, so a second press must not go back twice.
  const closing = useRef(false)
  useEffect(() => { closing.current = false }, [location.key])

  const close = useCallback(() => {
    if (!under || closing.current) return
    closing.current = true
    const steps = stepsBackTo(trail, under.key)
    if (steps !== null) navigate(steps)
    else navigate(`${under.pathname}${under.search}${under.hash}`, { replace: true, state: under.state })
  }, [navigate, trail, under])

  return <Upgrade onClose={close} />
}
