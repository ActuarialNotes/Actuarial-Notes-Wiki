// Which cover design an exam wears (style guide §14.6), so an exam is known by
// its picture as well as its colour. The hue is `EXAM_HUES` (examColors.ts).

import { coverMotifFor, type CoverMotif } from './coverArt'
import { EXAM_HUES } from './examColors'

/**
 * How far apart on the colour wheel two exams must be to wear the same design.
 * A cover's bands run 26° to either side of its hue, so two covers closer than
 * twice that share colours, and a shared design would make them one picture.
 */
export const SAME_DESIGN_HUES_APART = 52

/**
 * Every exam's design, chosen once and kept. No two exams within
 * `SAME_DESIGN_HUES_APART` share one, so the exams of a series, which share a
 * hue, each have their own, and so do neighbours on the ladder. Where a design
 * suits the subject the exam has it: `bell` for MAS-I's distributions, `cascade`
 * for Exam 5's development triangles, `survival` for ALTAM's survival models,
 * `drift` for SRM's time series.
 *
 * A new exam takes a design that no exam near its hue has (`examCover.test.ts`
 * names the clash). Until it is listed here it gets the one its key picks.
 */
export const EXAM_COVER_MOTIFS: Readonly<Record<string, CoverMotif>> = {
  // The ladder, bottom to top
  P: 'horizon', FM: 'squeeze', 'MAS-I': 'bell', 'MAS-II': 'storm', FAM: 'fan', 'CAS-5': 'cascade',
  'CAS-PCPA': 'rings', SRM: 'drift', 'CAS-6': 'chevron', 'CAS-7': 'weave', PA: 'petals', 'CAS-8': 'curtain',
  ALTAM: 'survival', ASTAM: 'orbit', 'CAS-9': 'dunes',
  // The DISCs
  'CAS-IA': 'crest', 'CAS-DA': 'stream', 'CAS-RM': 'saddle',
  // One exam each
  'CIA-ACIA-CAPSTONE': 'fan', ATPA: 'horizon',
  // Cross Practice
  'FSA-CP311': 'nest', 'FSA-CP312': 'squeeze', 'FSA-CP321': 'tumble', 'FSA-CP341': 'weave',
  'FSA-CP351': 'bell',
  // Corporate Finance and ERM
  'FSA-CFE101': 'dunes', 'FSA-CFE201': 'petals',
  // Group and Health
  'FSA-GH101': 'crest', 'FSA-GH201': 'storm', 'FSA-GH301': 'stream',
  // Group Benefits
  'CIA-F1GB': 'squeeze', 'CIA-F2GB': 'horizon', 'CIA-F3GB': 'nest',
  // General Insurance
  'FSA-GI101': 'rings', 'FSA-GI201': 'cascade', 'FSA-GI301': 'drift', 'FSA-GI302': 'chevron',
  // Property and Casualty
  'CIA-F1PC': 'orbit', 'CIA-F2PC': 'curtain', 'CIA-F3PC': 'survival',
  // Individual Life and Annuities
  'FSA-ILA101': 'bell', 'FSA-ILA201': 'tumble',
  // Individual Life and Annuities (CIA)
  'CIA-F1ILA': 'saddle', 'CIA-F2ILA': 'weave', 'CIA-F3ILA': 'storm',
  // Investment
  'FSA-INV101': 'drift', 'FSA-INV201': 'rings',
  // Finance, Investments and ERM
  'CIA-F1FIE': 'dunes', 'CIA-F2FIE': 'fan',
  // Retirement Benefits
  'FSA-RET101': 'petals', 'FSA-RET201': 'cascade', 'FSA-RET301': 'chevron',
  // Retirement Benefits (CIA)
  'CIA-F1RET': 'orbit', 'CIA-F2RET': 'crest', 'CIA-F3RET': 'nest',
}

export function examCoverMotif(examKey: string): CoverMotif {
  return EXAM_COVER_MOTIFS[examKey] ?? coverMotifFor(examKey)
}

/** The hue of an exam's cover and icon tiles. An exam with no colour yet gets Exam P's blue. */
export function examCoverHue(examKey: string | null | undefined): number {
  return (examKey ? EXAM_HUES[examKey] : undefined) ?? EXAM_HUES.P
}
