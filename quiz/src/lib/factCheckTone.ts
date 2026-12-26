import { AlertTriangle, Check, HelpCircle, Clock, Minus } from 'lucide-react'
import type { FactCheckKind, FactCheckTone, LogEntrySeverity } from '@/lib/verification'

/**
 * The one **Fact Check** palette.
 *
 * Four tones carry the whole feature — the badge in a title row, the pill in
 * the concept popup's action menu, the verdict tile at the top of the panel and
 * a finding's severity chip — so all of them read the same tinted surface. Same
 * reason `lib/masteryBadge.ts` exists: this table had two copies before the
 * panel needed a third, and a severity that is red in one place and amber in
 * another is worse than no colour at all.
 *
 * It lives in `lib/` rather than beside the badge so the panel can share it
 * without importing the component that renders it.
 */

/**
 * Tinted badge surface — background + text, light and dark. The standard
 * pairings from `docs/style-guide.md` §4.2.
 */
export const FACT_CHECK_TONE_CLASSES: Record<FactCheckTone, string> = {
  green: 'bg-green-50 text-green-900 dark:bg-green-950 dark:text-green-100',
  amber: 'bg-amber-50 text-amber-900 dark:bg-amber-950 dark:text-amber-100',
  red: 'bg-red-50 text-red-900 dark:bg-red-950 dark:text-red-100',
  grey: 'bg-muted text-muted-foreground',
}

/**
 * The verdict mark's colour: the tone as a plain text colour, which the round
 * mark (`components/FactCheckMark.tsx`) fills its disc with. These are the
 * answer colours (`docs/style-guide.md` §13): a fact check that passed is the
 * same green as a right answer, a known issue the same red as a wrong one.
 */
export const FACT_CHECK_MARK_COLORS: Record<FactCheckTone, string> = {
  green: 'text-answer-correct',
  amber: 'text-answer-partial',
  red: 'text-answer-incorrect',
  grey: 'text-answer-unanswered',
}

/**
 * Each verdict's glyph: a tick only for a page checked against a source (amber
 * or green), a dash for one nobody has checked, a question mark for one edited
 * since its check, a clock for a check under way, and a warning for something
 * known wrong. `components/FactCheckMark.tsx` cuts these out of one round disc.
 */
export const FACT_CHECK_ICONS: Record<FactCheckKind, typeof Check> = {
  checked: Check,
  'checked-open': Check,
  unchecked: Minus,
  stale: HelpCircle,
  review: Clock,
  issue: AlertTriangle,
  disputed: AlertTriangle,
}

/**
 * A finding's severity on the same four tones, so a `critical` chip is the same
 * red as the *Known issue* verdict it produces.
 */
export const SEVERITY_TONE: Record<LogEntrySeverity, FactCheckTone> = {
  critical: 'red',
  major: 'amber',
  minor: 'grey',
  nit: 'grey',
}

/**
 * The two sides of a finding, drawn as a diff: what the page said is the line
 * taken out, what the source says the line put in. Red and green because that
 * is what they mean everywhere else (`docs/style-guide.md` §4.1 — incorrect,
 * correct), but only as a wash under the text and a colour on the `−` / `+`
 * mark and its label: the words themselves stay in the foreground colour, since
 * a paragraph set in red-900 is a paragraph nobody reads to the end.
 */
export const FACT_CHECK_DIFF = {
  removed: {
    surface: 'bg-red-50 dark:bg-red-950/50',
    mark: 'text-red-600 dark:text-red-400',
  },
  added: {
    surface: 'bg-green-50 dark:bg-green-950/50',
    mark: 'text-green-600 dark:text-green-400',
  },
} as const
