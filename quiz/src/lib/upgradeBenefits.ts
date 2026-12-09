/**
 * The Upgrade page's benefits, by id, and the order they are drawn in.
 *
 * Nearly every way into Upgrade starts from one Pro feature: the Analytics
 * tile, "Pace my plan" on Today, Quiz history, a question's spreadsheet, the Practice Exam
 * debrief, a project brief. That reader already knows what they want, so the
 * page leads with it: each link says where it came from (`/upgrade?for=…`,
 * `upgradePath`) and that benefit is drawn first, in the list beside the price
 * and among the cards, and the headline and lead are told for it
 * (`upgradeHeadline` in lib/upgradeExam.ts). A link with no `for`, or one this
 * list doesn't know, keeps the authored order and leads with the plan.
 */

export const UPGRADE_BENEFITS = ['plan', 'strategy', 'listen', 'analytics', 'history', 'spreadsheet', 'grade', 'project'] as const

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
