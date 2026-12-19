import { useAuth } from '@/hooks/useAuth'
import { canUseProjects } from '@/lib/projectsAccess'
import { PROJECTS_OPEN_TO_ALL } from '@/lib/featureFlags'

/** Whether this viewer may use Projects (lib/projectsAccess.ts). */
export function useProjectsAccess(): boolean {
  const { user } = useAuth()
  return canUseProjects({ signedIn: !!user, email: user?.email }, PROJECTS_OPEN_TO_ALL)
}
