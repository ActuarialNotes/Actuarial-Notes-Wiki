// A sitting's session: how the bank's spellings read, and where each comes in its
// year. No imports, since the vite config reads it too (lib/seoQuestions.ts).

/** The season, or for the SOA's fellowship exams since November 2025 the month it names. */
export type ExamSession = 'Spring' | 'Fall' | 'March' | 'July' | 'November'

/** Session strings in question frontmatter aren't consistent — `Sp`, `spring`, `Spring`. */
export function normalizeSession(session?: string | null): ExamSession | undefined {
  const s = session?.trim().toLowerCase()
  if (s === 'spring' || s === 'sp') return 'Spring'
  if (s === 'fall' || s === 'fa' || s === 'autumn') return 'Fall'
  if (s === 'march') return 'March'
  if (s === 'july') return 'July'
  if (s === 'november') return 'November'
  return undefined
}

/** The later sitting of a year sorts first, newest-first. */
const NEWEST_FIRST: ExamSession[] = ['November', 'Fall', 'July', 'Spring', 'March']

/** Where a sitting comes in its year, 0 the latest; one with no session comes last. */
export function sessionRank(session?: ExamSession): number {
  const at = session ? NEWEST_FIRST.indexOf(session) : -1
  return at < 0 ? NEWEST_FIRST.length : at
}
