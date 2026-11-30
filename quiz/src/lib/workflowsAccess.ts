// **Who may use Workflows and the Data Sources' publishers** (docs/cowork.md).
// Pure, like the Tutor's `canUseTutor` and Community's `canEnterCommunity`:
// Apply's home, the Data Sources page and the route guard all read this one
// rule, so none of them decides it for itself.
//
// While in Preview they are open only to the accounts below. Everyone else
// sees Workflows as In Development (roadmap A15): a card on Apply and, at
// `/workflows`, a page saying what it will be with a sign-up for updates
// (`pages/WorkflowsSoon.tsx`, `lib/workflowUpdates.ts`). Data Sources is open
// to everyone.
//
// This is a UI gate, not a security boundary: the catalogue is bundled seed
// data and the library and workflow stores are localStorage, so there is no
// server data behind it to guard.

/** The accounts Workflows is open to while in Preview, by sign-in email, compared case-insensitively. */
export const PREVIEW_APPROVED_EMAILS: readonly string[] = [
  'jordan@actuarialnotes.com',
]

export interface WorkflowsViewer {
  signedIn: boolean
  email?: string | null
}

/** Whether an account is approved for the Preview. */
export function isPreviewApproved(email: string | null | undefined): boolean {
  if (!email) return false
  const normalized = email.trim().toLowerCase()
  return PREVIEW_APPROVED_EMAILS.some(e => e.toLowerCase() === normalized)
}

/**
 * Whether this viewer may use Workflows and the publishers. `openToAll` is the
 * e2e build's override (`COWORK_OPEN_TO_ALL`); a deployed build never sets it.
 */
export function canUseWorkflows(viewer: WorkflowsViewer, openToAll = false): boolean {
  if (openToAll) return true
  return viewer.signedIn && isPreviewApproved(viewer.email)
}

/**
 * The e2e build opens Workflows to every viewer; a spec that needs the page a
 * reader without access sees sets this key to `off` (`waitlistRequested`).
 */
export const WORKFLOWS_PREVIEW_KEY = 'actuarial_workflows_preview'

/** Whether this page asked to be shown Workflows as a reader without access would. */
export function waitlistRequested(storage: Pick<Storage, 'getItem'> | null): boolean {
  try {
    return storage?.getItem(WORKFLOWS_PREVIEW_KEY) === 'off'
  } catch {
    return false
  }
}
