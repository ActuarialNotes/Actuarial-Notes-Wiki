// The community guidelines (docs/community-content-policy.md §1), as the app
// shows them before a profile goes live. A reader accepts one version; the
// database refuses a live profile that accepted an older one
// (`community_guidelines_version()` in 20261218_community_profiles.sql, held to
// GUIDELINES_VERSION by guidelines.test.ts). Change a rule's meaning, bump the
// version in both places. A wording fix needn't.

export const GUIDELINES_VERSION = 1

export interface GuidelineRule {
  /** Its number, which a removal notice names ("rule 2"). */
  n: number
  title: string
  body: string
}

export const GUIDELINE_RULES: readonly GuidelineRule[] = [
  { n: 1, title: 'Be kind', body: 'Argue with ideas, not people. No harassment, insults, slurs or threats.' },
  {
    n: 2,
    title: 'Keep exams confidential',
    body: 'Don’t share, ask for or hint at the questions on an exam that hasn’t been released, including your own sitting. Released papers and the questions in Actuarial Notes are fine to discuss.',
  },
  { n: 3, title: 'Don’t help anyone cheat', body: 'No answers for a project or assessment someone is being graded on while it is open.' },
  { n: 4, title: 'Be yourself', body: 'Don’t pretend to be someone else, an examining body or an employer, and don’t claim a credential you don’t hold.' },
  {
    n: 5,
    title: 'Keep personal details private',
    body: 'Don’t post anyone’s address, phone number, workplace or photos, including your own.',
  },
  { n: 6, title: 'No selling', body: 'No ads, referral links or paid tutoring pitches. Sharing something free is fine.' },
  { n: 7, title: 'Keep it safe for work', body: 'Nothing sexual, violent or illegal.' },
]

/** A report that fits no rule. */
export const OTHER_RULE = 8

export const GUIDELINES_INTRO =
  'When your profile is live, other readers can see it. We check what is shown, and we remove what breaks these rules.'

export const HOW_WE_CHECK =
  'Handles pass word checks before they are saved. Anyone can report a profile, and we read every report. If a profile breaks a rule we hide it and tell you which rule. Repeated or serious breaks close the account.'

/** "Rule 2, keep exams confidential". */
export function ruleLabel(n: number | null | undefined): string {
  const rule = GUIDELINE_RULES.find(r => r.n === n)
  if (rule) return `Rule ${rule.n}, ${rule.title.charAt(0).toLowerCase()}${rule.title.slice(1)}`
  return 'Something else'
}
