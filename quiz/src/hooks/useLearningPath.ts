import { useEffect, useState } from 'react'
import { loadChunk } from '@/lib/lazyRoute'
import type { LearningPath, LearningPaths } from '@/lib/learningPath'

let loaded: LearningPaths | null = null

export interface LearningPathState {
  /** Null while loading, for an exam with no path, and when the chunk couldn't be fetched. */
  path: LearningPath | null
  loading: boolean
  /** The chunk couldn't be fetched, so whether there is a path isn't known. */
  failed: boolean
}

/** One syllabus's Recommended path (lib/learningPath.ts), fetched only while `wanted`. */
export function useLearningPath(examId: string | null, wanted: boolean): LearningPathState {
  const [paths, setPaths] = useState(loaded)
  const [failed, setFailed] = useState(false)
  useEffect(() => {
    if (!wanted || paths) return
    let cancelled = false
    setFailed(false)
    loadChunk(() => import('virtual:learning-paths'))
      .then(mod => { loaded = mod.default; if (!cancelled) setPaths(mod.default) })
      .catch(() => { if (!cancelled) setFailed(true) })
    return () => { cancelled = true }
  }, [wanted, paths])
  return {
    path: wanted && examId ? paths?.[examId] ?? null : null,
    loading: wanted && !paths && !failed,
    failed: wanted && failed,
  }
}
