// Mounts Send feedback once, at the app root, and fetches the sheet the first
// time it is opened (`stores/feedback.ts`).

import { lazy, Suspense } from 'react'
import { useFeedback } from '@/stores/feedback'

const FeedbackSheet = lazy(() => import('@/components/feedback/FeedbackSheet'))

export function FeedbackHost() {
  const open = useFeedback(s => s.open)
  const close = useFeedback(s => s.close)
  if (!open) return null
  return (
    <Suspense fallback={null}>
      <FeedbackSheet onClose={close} />
    </Suspense>
  )
}
