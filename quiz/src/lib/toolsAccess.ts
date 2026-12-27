// **Who may use Tools and Data Sources** (docs/actuarial-tools.md, docs/cowork.md):
// Apply's Tools card, the Tools screen and a tool's page (`/tools…`), Data
// Sources (`/data-sources…`, the row at the foot of Tools, whose tables are
// tool pages) and the search's Tools tab and results. Pure, like
// `canUseProjects`: the routes, Apply and the search all read this one rule.
//
// While in Preview they are open only to the accounts below. To everyone else
// they don't exist: no card, no Tools tab or result in the search, and the
// addresses redirect to Apply. Workflows has its own, equal list
// (`lib/workflowsAccess.ts`). The AI connector's calculators are unaffected,
// but the `app_url` links it hands out open only for these accounts.
//
// This is a UI gate, not a security boundary: the engine and its tables are
// bundled, and nothing on a server sits behind it.

/** The accounts Tools is open to while in Preview, by sign-in email, compared case-insensitively. */
export const TOOLS_APPROVED_EMAILS: readonly string[] = [
  'jordan@actuarialnotes.com',
]

export interface ToolsViewer {
  signedIn: boolean
  email?: string | null
}

export function isToolsApproved(
  email: string | null | undefined,
  approved: readonly string[] = TOOLS_APPROVED_EMAILS,
): boolean {
  if (!email) return false
  const normalized = email.trim().toLowerCase()
  return approved.some(e => e.toLowerCase() === normalized)
}

/**
 * Whether this viewer may use Tools and Data Sources. `openToAll` is the e2e
 * build's override (`TOOLS_LISTED`); a deployed build never sets it.
 */
export function canUseTools(
  viewer: ToolsViewer,
  openToAll = false,
  approved: readonly string[] = TOOLS_APPROVED_EMAILS,
): boolean {
  if (openToAll) return true
  return viewer.signedIn && isToolsApproved(viewer.email, approved)
}
