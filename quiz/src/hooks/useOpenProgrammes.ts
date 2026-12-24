import { useMemo } from 'react'
import { PROJECT_PROGRAMMES, type ProjectProgramme } from '@/data/projects'
import { useProjectProgrammes } from './useProjectsAccess'

/**
 * The programmes with projects this reader can open (lib/projectsAccess.ts),
 * with their briefs. It brings every brief with it, so a surface in the first
 * paint asks `useProjectProgrammes` for the ids instead.
 */
export function useOpenProgrammes(): ProjectProgramme[] {
  const ids = useProjectProgrammes()
  return useMemo(() => PROJECT_PROGRAMMES.filter(p => ids.some(id => id === p.id)), [ids])
}
