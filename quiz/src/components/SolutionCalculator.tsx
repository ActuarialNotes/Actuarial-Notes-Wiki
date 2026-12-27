import { Suspense, type ComponentProps } from 'react'
import { lazyRoute } from '@/lib/lazyRoute'
import type { Question } from '@/lib/parser'

// The calculators and their keys (docs/calculator.md), fetched once a solution is on screen.
const { Component: QuestionCalculator } = lazyRoute<ComponentProps<typeof import('@/components/calculator/QuestionCalculator').default>>(
  // A solution whose calculator can't be fetched is a solution without the button.
  () => import('@/components/calculator/QuestionCalculator').catch(() => ({ default: () => null })),
)

/** The calculator keys for a question, at the foot of its solution. */
export function SolutionCalculator({ question }: { question: Question }) {
  return <Suspense fallback={null}><QuestionCalculator question={question} /></Suspense>
}
