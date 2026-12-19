// **Who may use Projects** (docs/pcpa-project.md): Apply's Projects card, the
// Projects tab at `/project` (the briefs, a brief's page and an attempt) and
// the PCPA study guide's Project row. Pure, like `canUseWorkflows`: Apply's
// home, the route guard, the exam page and the search all read this one rule.
//
// While in Preview Projects is open only to the accounts below. To everyone
// else Apply shows only the Coming soon card (its popup without the way into
// `/project`), the PCPA page has no Project row, the search has no Projects
// result, and `/project…` redirects to Apply.
//
// This is a UI gate, not a security boundary: the briefs are bundled data and
// an attempt's rows are the account's own (RLS), so there is nothing shared
// behind it to guard.
//
// Community Projects (`/apply/team`, docs/team-projects.md) are behind the same
// rule, on top of their own (cohort membership): anyone else has no team card
// on Apply, and `/apply/team…`, the invite link included, redirects to Apply.

/** The accounts Projects is open to while in Preview, by sign-in email, compared case-insensitively. */
export const PROJECTS_APPROVED_EMAILS: readonly string[] = [
  'jordan@actuarialnotes.com',
]

export interface ProjectsViewer {
  signedIn: boolean
  email?: string | null
}

/** Whether an account is approved for the Projects Preview. */
export function isProjectsApproved(
  email: string | null | undefined,
  approved: readonly string[] = PROJECTS_APPROVED_EMAILS,
): boolean {
  if (!email) return false
  const normalized = email.trim().toLowerCase()
  return approved.some(e => e.toLowerCase() === normalized)
}

/**
 * Whether this viewer may use Projects. `openToAll` is the e2e build's
 * override (`PROJECTS_OPEN_TO_ALL`); a deployed build never sets it.
 */
export function canUseProjects(
  viewer: ProjectsViewer,
  openToAll = false,
  approved: readonly string[] = PROJECTS_APPROVED_EMAILS,
): boolean {
  if (openToAll) return true
  return viewer.signedIn && isProjectsApproved(viewer.email, approved)
}
