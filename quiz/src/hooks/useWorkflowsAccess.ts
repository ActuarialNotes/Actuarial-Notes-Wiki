import { useAuth } from '@/hooks/useAuth'
import { canUseWorkflows, waitlistRequested } from '@/lib/workflowsAccess'
import { COWORK_ENABLED, COWORK_OPEN_TO_ALL, TOOLS_ENABLED } from '@/lib/featureFlags'

const storage = (): Storage | null => {
  try {
    return typeof window === 'undefined' ? null : window.localStorage
  } catch {
    return null
  }
}

/**
 * Whether this viewer may use Workflows and the Data Sources' publishers and
 * documents (lib/workflowsAccess.ts).
 */
export function useWorkflowsAccess(): boolean {
  const { user } = useAuth()
  const openToAll = COWORK_OPEN_TO_ALL && !waitlistRequested(storage())
  return COWORK_ENABLED && TOOLS_ENABLED && canUseWorkflows({ signedIn: !!user, email: user?.email }, openToAll)
}

/** Whether Workflows is drawn at all, as the working Preview or as In Development. */
export const WORKFLOWS_SHOWN: boolean = COWORK_ENABLED && TOOLS_ENABLED
