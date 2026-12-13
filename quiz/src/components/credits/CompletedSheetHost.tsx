// Mounts the Completed sheet once, at the app root, and fetches it the first
// time it is opened (`stores/completedSheet.ts`).

import { lazy, Suspense } from 'react'
import { useCompletedSheet } from '@/stores/completedSheet'

const CompletedSheet = lazy(() => import('@/components/credits/CompletedSheet'))

export function CompletedSheetHost() {
  const open = useCompletedSheet(s => s.open)
  const close = useCompletedSheet(s => s.close)
  if (!open) return null
  return (
    <Suspense fallback={null}>
      <CompletedSheet onClose={close} />
    </Suspense>
  )
}
