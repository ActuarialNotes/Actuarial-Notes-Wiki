// Mounts the credit checker once, at the app root, and fetches it the first
// time it is opened (`stores/creditChecker.ts`).

import { lazy, Suspense } from 'react'
import { useCreditChecker } from '@/stores/creditChecker'

const CreditChecker = lazy(() => import('@/components/credits/CreditChecker'))

export function CreditCheckerHost() {
  const open = useCreditChecker(s => s.open)
  const close = useCreditChecker(s => s.close)
  if (!open) return null
  return (
    <Suspense fallback={null}>
      <CreditChecker onClose={close} />
    </Suspense>
  )
}
