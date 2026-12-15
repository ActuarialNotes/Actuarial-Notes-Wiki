// **Who may use Classes with Ami** (docs/classes.md). Pure, like the Tutor's
// `canUseTutor` and Workflows' `canUseWorkflows`: Today's class row and the
// class page both read this one rule, so neither decides it for itself.
//
// While in Preview a class is open only to the accounts below (and, past this
// gate, still only with Pro). To everyone else it doesn't exist: no row on
// Today, and `/class/…` goes back to Today.

/**
 * The accounts Classes are open to while in Preview, by sign-in email, compared
 * case-insensitively. Empty for now (2026-12-15): Classes are off for every
 * account. Put an email back to open them again.
 */
export const CLASSES_APPROVED_EMAILS: readonly string[] = []

export interface ClassViewer {
  signedIn: boolean
  email?: string | null
}

export function isClassesApproved(
  email: string | null | undefined,
  approved: readonly string[] = CLASSES_APPROVED_EMAILS,
): boolean {
  if (!email) return false
  const normalized = email.trim().toLowerCase()
  return approved.some(e => e.toLowerCase() === normalized)
}

/**
 * Whether this viewer may see Classes. `openToAll` is the e2e build's override
 * (`CLASSES_OPEN_TO_ALL`); a deployed build never sets it.
 */
export function canUseClasses(
  viewer: ClassViewer,
  openToAll = false,
  approved: readonly string[] = CLASSES_APPROVED_EMAILS,
): boolean {
  if (openToAll) return true
  return viewer.signedIn && isClassesApproved(viewer.email, approved)
}
