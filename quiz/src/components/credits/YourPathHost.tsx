// Mounts Your path once, at the app root, and fetches it the first time it is
// opened (`stores/yourPath.ts`).

import { lazy, Suspense } from 'react'
import { useYourPath } from '@/stores/yourPath'

const YourPathSheet = lazy(() => import('@/components/credits/YourPathSheet'))

export function YourPathHost() {
  const open = useYourPath(s => s.open)
  const view = useYourPath(s => s.view)
  const close = useYourPath(s => s.close)
  if (!open) return null
  return (
    <Suspense fallback={null}>
      <YourPathSheet start={view} onClose={close} />
    </Suspense>
  )
}
