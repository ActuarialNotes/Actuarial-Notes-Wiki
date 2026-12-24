import { useMemo } from 'react'
import { useAuth } from '@/hooks/useAuth'
import { canUseProjects, visibleProgrammes, type ProjectProgrammeId } from '@/lib/projectsAccess'
import { PROJECTS_OPEN_TO_ALL } from '@/lib/featureFlags'

/** The project programmes this viewer sees (lib/projectsAccess.ts): the ones open to everyone, or all of them in the Preview. */
export function useProjectProgrammes(): readonly ProjectProgrammeId[] {
  const { user } = useAuth()
  const signedIn = !!user
  const email = user?.email
  return useMemo(() => visibleProgrammes({ signedIn, email }, PROJECTS_OPEN_TO_ALL), [signedIn, email])
}

/** Whether this viewer has any project to open. */
export function useProjectsAccess(): boolean {
  return useProjectProgrammes().length > 0
}

/** Whether this viewer is in the Projects Preview, which Community Projects need. */
export function useProjectsPreview(): boolean {
  const { user } = useAuth()
  return canUseProjects({ signedIn: !!user, email: user?.email }, PROJECTS_OPEN_TO_ALL)
}
