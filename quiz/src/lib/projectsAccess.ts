// **Who may use Projects** (docs/pcpa-project.md): Apply's Projects card, the
// Projects tab at `/project` (the briefs, a brief's page and an attempt) and
// the PCPA study guide's Project row. Pure, like `canUseWorkflows`: Apply's
// home, the route guard, the exam page and the search all read this one rule.
//
// Two rules. The **Preview** (`canUseProjects`): the accounts below see every
// programme. And the **launch switch** (`OPEN_PROGRAMMES`): a programme named
// there is open to everyone, one exam at a time. A reader who sees no
// programme gets only Apply's Coming soon card, no Projects result in the
// search, no benefit on Upgrade, and is sent from `/project…` to Apply; one who
// sees some gets Projects with those programmes alone.
//
// This is a UI gate, not a security boundary: the briefs are bundled data and
// an attempt's rows are the account's own (RLS), so there is nothing shared
// behind it to guard.
//
// Community Projects (`/apply/team`, docs/team-projects.md) are behind the
// Preview rule, never the switch, on top of their own (cohort membership): anyone else has no team card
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
 * Whether this viewer is in the Projects Preview, which has every programme. `openToAll` is the e2e build's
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

/**
 * Every programme, as `data/projects.ts` ids them (held together by
 * `projectsAccess.test.ts`). Kept here so a surface can ask what is open
 * without loading the briefs.
 */
export const PROJECT_PROGRAMME_IDS = ['exam-p', 'exam-fm', 'mas-i', 'pcpa'] as const
export type ProjectProgrammeId = (typeof PROJECT_PROGRAMME_IDS)[number]

/**
 * **The launch switch.** The programmes open to every reader: anyone reads their
 * briefs, and Pro starts one. Exam P and FM opened 2026-12-24, tagged Preview
 * on screen; MAS-I, PCPA and Community Projects stay with the approved accounts
 * (docs/projects-launch-plan.md, Phase 4). Taking one out closes it again, and
 * attempts already made stay saved.
 */
export const OPEN_PROGRAMMES: readonly ProjectProgrammeId[] = ['exam-p', 'exam-fm']

/** The programmes this viewer sees: all of them in the Preview, else the ones open to everyone. */
export function visibleProgrammes(
  viewer: ProjectsViewer,
  openToAll = false,
  open: readonly ProjectProgrammeId[] = OPEN_PROGRAMMES,
): readonly ProjectProgrammeId[] {
  return canUseProjects(viewer, openToAll) ? PROJECT_PROGRAMME_IDS : PROJECT_PROGRAMME_IDS.filter(id => open.includes(id))
}
