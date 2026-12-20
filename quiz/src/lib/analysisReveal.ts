// The knowledge graph's analysis, shown as it is worked out: a few steps named
// in turn (reading the map, measuring, ranking), the squares on the map growing
// to their scores, then the ranking's rows one at a time. The measures are
// computed at once (lib/graphCentrality.ts); this paces only what is shown, so
// a reader sees what the analysis does. Pure: the page's hook feeds it the time
// since the analysis began.

export type RevealStep = 'reading' | 'measuring' | 'ranking' | 'done'

export interface RevealPlan {
  /** When measuring starts (reading ends), in ms. */
  measureAt: number
  /** When ranking starts (the squares have grown). */
  rankAt: number
  /** When the first row shows. */
  rowsAt: number
  /** The gap between rows. */
  rowGap: number
}

/** Opening the analysis reads the map first; switching measures only measures and ranks again. */
export function revealPlan(quick: boolean): RevealPlan {
  return quick
    ? { measureAt: 0, rankAt: 420, rowsAt: 480, rowGap: 45 }
    : { measureAt: 550, rankAt: 1250, rowsAt: 1350, rowGap: 70 }
}

export interface RevealFrame {
  step: RevealStep
  /** 0–1: how far the squares have grown to their scores. */
  grow: number
  /** How many of the ranking's rows show. */
  rows: number
  /** 0–1: the progress line under the panel's header. */
  progress: number
}

/** When the reveal is over, for a ranking of `rows` rows. */
export function revealEnd(plan: RevealPlan, rows: number): number {
  return plan.rowsAt + Math.max(0, rows - 1) * plan.rowGap + 200
}

const easeOut = (t: number) => 1 - (1 - t) ** 3
const clamp = (t: number) => Math.min(1, Math.max(0, t))

/** What shows `elapsed` ms after the analysis began, for a ranking of `rows` rows. */
export function revealAt(elapsed: number, rows: number, plan: RevealPlan): RevealFrame {
  const end = revealEnd(plan, rows)
  if (elapsed >= end) return { step: 'done', grow: 1, rows, progress: 1 }
  const grow = easeOut(clamp((elapsed - plan.measureAt) / (plan.rankAt - plan.measureAt)))
  const shown = elapsed < plan.rowsAt ? 0 : Math.min(rows, 1 + Math.floor((elapsed - plan.rowsAt) / plan.rowGap))
  const step: RevealStep = elapsed < plan.measureAt ? 'reading' : elapsed < plan.rankAt ? 'measuring' : 'ranking'
  return { step, grow, rows: shown, progress: easeOut(clamp(elapsed / end)) }
}

/** The line the panel shows while a step runs. */
export function revealLine(step: RevealStep, measure: string, concepts: number, links: number): string {
  switch (step) {
    case 'reading':
      return `Reading ${concepts} ${concepts === 1 ? 'concept' : 'concepts'} and ${links} ${links === 1 ? 'link' : 'links'}`
    case 'measuring':
      return `Measuring ${measure.toLowerCase()}`
    case 'ranking':
      return 'Putting them in order'
    case 'done':
      return ''
  }
}
