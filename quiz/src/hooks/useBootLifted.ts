import { useEffect, useState } from 'react'

const covered = () => typeof document !== 'undefined' && document.getElementById('boot') !== null

/**
 * Whether the first-load screen (#boot in index.html, components/BootDone.tsx)
 * has gone. It covers everything, so what plays once, as Quiz Battle's intro
 * does, waits for it: on a slow phone it would be over before the screen lifts.
 */
export function useBootLifted(): boolean {
  const [lifted, setLifted] = useState(() => !covered())
  useEffect(() => {
    if (lifted) return
    const check = () => { if (!covered()) setLifted(true) }
    const watch = new MutationObserver(check)
    watch.observe(document.body, { childList: true })
    check()
    return () => watch.disconnect()
  }, [lifted])
  return lifted
}
