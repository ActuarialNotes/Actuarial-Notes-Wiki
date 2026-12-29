// Mounts the exam switcher once, at the app root, and fetches its screens the
// first time it is opened. The cover an added exam opens with is drawn here too,
// since it outlives the popup the exam was added in.

import { lazy, Suspense } from 'react'
import { useExamAdded } from '@/stores/examAdded'
import { useExamSwitcher } from '@/stores/examSwitcher'

const ExamSwitcherSheet = lazy(() => import('@/components/switcher/ExamSwitcherSheet'))
const ExamAddedCover = lazy(() => import('@/components/switcher/ExamAddedCover'))

export function ExamSwitcherHost() {
  const screen = useExamSwitcher(s => s.screen)
  const added = useExamAdded(s => s.exam !== null)
  return (
    <>
      {screen && (
        <Suspense fallback={null}>
          <ExamSwitcherSheet />
        </Suspense>
      )}
      {added && (
        <Suspense fallback={null}>
          <ExamAddedCover />
        </Suspense>
      )}
    </>
  )
}
