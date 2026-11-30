// **Who may use Classes with Ami** (docs/classes.md). Pure, like the Tutor's
// `canUseTutor` and Workflows' `canUseWorkflows`: Today's class row and the
// class page both read this one rule, so neither decides it for itself.
//
// While in Preview a class is open only to the accounts below (and, past this
// gate, still only with Pro). To everyone else it doesn't exist: no row on
// Today, and `/class/…` goes back to Today.

/** The accounts Classes are open to while in Preview, by sign-in email, compared case-insensitively. */
export const CLASSES_APPROVED_EMAILS: readonly string[] = [
  'jordan@actuarialnotes.com',
]

export interface ClassViewer {
  signedIn: boolean
  email?: string | null
}

export function isClassesApproved(email: string | null | undefined): boolean {
  if (!email) return false
  const normalized = email.trim().toLowerCase()
  return CLASSES_APPROVED_EMAILS.some(e => e.toLowerCase() === normalized)
}

/**
 * Whether this viewer may see Classes. `openToAll` is the e2e build's override
 * (`CLASSES_OPEN_TO_ALL`); a deployed build never sets it.
 */
export function canUseClasses(viewer: ClassViewer, openToAll = false): boolean {
  if (openToAll) return true
  return viewer.signedIn && isClassesApproved(viewer.email)
}
