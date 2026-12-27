import { useAuth } from '@/hooks/useAuth'
import { canUseTools } from '@/lib/toolsAccess'
import { TOOLS_ENABLED, TOOLS_LISTED } from '@/lib/featureFlags'

/** Whether this viewer may use Tools and Data Sources (lib/toolsAccess.ts). */
export function useToolsAccess(): boolean {
  const { user } = useAuth()
  return TOOLS_ENABLED && canUseTools({ signedIn: !!user, email: user?.email }, TOOLS_LISTED)
}
