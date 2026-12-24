import { useCallback, useEffect, useState } from 'react'
import { loadWeights, saveWeights, toggleWeight, type Weight, type Weights } from '@/lib/briefWeights'

/** The colleagues' notes of one brief as the reader has sorted them, and the way to sort one. */
export function useBriefWeights(key: string, count: number): [Weights, (index: number, weight: Weight) => void] {
  const [weights, setWeights] = useState<Weights>(() => loadWeights(key, count))
  useEffect(() => { setWeights(loadWeights(key, count)) }, [key, count])
  const weigh = useCallback((index: number, weight: Weight) => {
    setWeights(prev => {
      const next = toggleWeight(prev, index, weight)
      saveWeights(key, next)
      return next
    })
  }, [key])
  return [weights, weigh]
}
