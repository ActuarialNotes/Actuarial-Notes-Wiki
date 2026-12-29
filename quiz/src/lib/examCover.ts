// Which cover design an exam wears (style guide §14.6), so an exam is known by
// its picture as well as its colour. The hue is `EXAM_HUES` (examColors.ts).

import { coverMotifFor, type CoverMotif } from './coverArt'
import { EXAM_HUES } from './examColors'

/** Designs chosen by hand. An exam not listed gets the one its key picks, the same each time. */
const CHOSEN: Readonly<Record<string, CoverMotif>> = {
  P: 'horizon',
  'MAS-I': 'bell',
  'CAS-5': 'cascade',
  'CAS-9': 'dunes',
}

export function examCoverMotif(examKey: string): CoverMotif {
  return CHOSEN[examKey] ?? coverMotifFor(examKey)
}

/** The hue of an exam's cover and icon tiles. An exam with no colour yet gets Exam P's blue. */
export function examCoverHue(examKey: string | null | undefined): number {
  return (examKey ? EXAM_HUES[examKey] : undefined) ?? EXAM_HUES.P
}
