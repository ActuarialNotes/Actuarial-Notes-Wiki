// Mounts the plan-change popups once, at the app root, and fetches each the
// first time it is needed (stores/planChange.ts).

import { lazy, Suspense } from 'react'
import { usePlanChange } from '@/stores/planChange'

const PlanChangeSheet = lazy(() => import('@/components/switcher/PlanChangeSheet'))
const PlanFormingSheet = lazy(() => import('@/components/switcher/PlanFormingSheet'))

export function PlanChangeHost() {
  const asking = usePlanChange(s => s.ask !== null)
  const forming = usePlanChange(s => s.forming !== null)
  return (
    <>
      {asking && <Suspense fallback={null}><PlanChangeSheet /></Suspense>}
      {forming && <Suspense fallback={null}><PlanFormingSheet /></Suspense>}
    </>
  )
}
