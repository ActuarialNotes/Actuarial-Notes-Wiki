/**
 * The Upgrade page's benefits, by id, and the order they are drawn in.
 *
 * Nearly every way into Upgrade starts from one Pro feature: the Analytics
 * tile, "Pace my plan" on Today, Quiz history, a question's spreadsheet, the Practice Exam
 * debrief, a project brief. That reader already knows what they want, so the
 * page leads with it: each link says where it came from (`/upgrade?for=…`,
 * `upgradePath`) and that benefit is the first of Pro's rows in the table and
 * the one already open, and the headline and lead are told for it
 * (`upgradeHeadline` in lib/upgradeExam.ts). A link with no `for`, or one this
 * list doesn't know, keeps the authored order and leads with the plan.
 */

export const UPGRADE_BENEFITS = ['plan', 'strategy', 'listen', 'analytics', 'history', 'spreadsheet', 'grade', 'email', 'voices', 'project'] as const

export type UpgradeBenefit = (typeof UPGRADE_BENEFITS)[number]

export function isUpgradeBenefit(value: string | null | undefined): value is UpgradeBenefit {
  return !!value && (UPGRADE_BENEFITS as readonly string[]).includes(value)
}

/** The address of the Upgrade page, opened for one benefit. */
export function upgradePath(benefit?: UpgradeBenefit): string {
  return benefit ? `/upgrade?for=${benefit}` : '/upgrade'
}

/** The benefits in drawing order: the one asked for first, the rest as authored. */
export function orderBenefits<T extends { id: UpgradeBenefit }>(items: readonly T[], focus: string | null | undefined): T[] {
  if (!isUpgradeBenefit(focus)) return [...items]
  const first = items.filter(item => item.id === focus)
  return [...first, ...items.filter(item => item.id !== focus)]
}

/**
 * The Free column of the Upgrade page's table, which says under it that these
 * stay free (the maintainer's guarantee, 2027-01-02; docs/pro-plans.md). So
 * nothing listed here may be put behind Pro, and a line goes in only when no
 * surface checks `isPro` for it. Each has a name, as Pro's do (Upgrade.tsx),
 * and one short line saying what it is.
 */
export interface TierFeature {
  title: string
  line: string
}

export const FREE_FEATURES: readonly TierFeature[] = [
  { title: 'All Exams', line: 'Every exam on Actuarial Notes' },
  { title: 'Study Guides', line: 'Every guide and concept page' },
  { title: 'Question Bank', line: 'Every practice question' },
  { title: 'Practice Exams', line: 'As long as the real one' },
  { title: 'Past Papers', line: 'Questions from released exams' },
  { title: 'Sprints', line: '90 seconds of quick calculations' },
  { title: 'Flashcards', line: 'Build a deck from any concept' },
  { title: 'Formula Sheets', line: 'Print one or save it as a PDF' },
  { title: 'Daily Session', line: 'Fix mistakes, learn and review' },
  { title: 'Concept Levels', line: 'How well you know each one' },
  { title: 'AI Assistants', line: 'Study in Claude or ChatGPT' },
]
