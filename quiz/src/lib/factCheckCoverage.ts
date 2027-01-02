/**
 * How much of the vault has been fact checked: every content file's
 * `verification:` status (docs/verification.md), counted by kind. Read off the
 * vault at build time (`virtual:fact-check-coverage`) and drawn as a table on
 * About › How it's checked. Counted, never typed, so the table can't go stale.
 *
 * The status is read with a plain scan of the frontmatter, not the YAML
 * library: the build runs it over thousands of files, and `verify_lib.py`
 * writes the block in one fixed shape. Pure and tested. Imports are relative:
 * the vite config pulls this module into its own Node graph.
 */

import type { VerificationStatus } from './verification'

export type CoverageKind = 'questions' | 'comprehension' | 'concepts' | 'resources' | 'exams' | 'assumptions'

/** A table's three columns of status. */
export type CoverageColumn = 'checked' | 'recheck' | 'unchecked'

export interface CoverageRow {
  kind: CoverageKind
  label: string
  total: number
  checked: number
  recheck: number
  unchecked: number
}

/** The rows in the order the table draws them. */
export const COVERAGE_KINDS: readonly { kind: CoverageKind; label: string }[] = [
  { kind: 'questions', label: 'Questions' },
  { kind: 'comprehension', label: 'Comprehension questions' },
  { kind: 'concepts', label: 'Concept pages' },
  { kind: 'resources', label: 'Resource pages' },
  { kind: 'exams', label: 'Exam pages' },
  { kind: 'assumptions', label: 'Assumption sets' },
]

/**
 * Which column a status is counted in, by what its badge says: "Fact checked",
 * "Re-check needed" (an edit since the check, or sources that disagree), or not
 * checked yet (never checked, or a check under way).
 */
export function coverageColumn(status: VerificationStatus): CoverageColumn {
  if (status === 'verified') return 'checked'
  if (status === 'stale' || status === 'disputed') return 'recheck'
  return 'unchecked'
}

/** The kind of content a vault path holds, or null for a file that isn't content. */
export function coverageKind(repoPath: string): CoverageKind | null {
  if (repoPath.startsWith('questions/')) return 'questions'
  if (repoPath.startsWith('comprehension-questions/')) return 'comprehension'
  if (repoPath.startsWith('Concepts/')) return 'concepts'
  if (repoPath.startsWith('Resources/')) return 'resources'
  if (repoPath.startsWith('Assumptions/')) return 'assumptions'
  if (!repoPath.includes('/')) return 'exams'
  return null
}

const STATUSES: readonly VerificationStatus[] = ['unverified', 'in_review', 'verified', 'disputed', 'stale']

/** The `verification:` block's status; `unverified` for a file with none or an unknown value. */
export function verificationStatusOf(markdown: string): VerificationStatus {
  const fm = /^---\r?\n([\s\S]*?)\r?\n---/.exec(markdown)
  if (!fm) return 'unverified'
  const lines = fm[1].split(/\r?\n/)
  const start = lines.findIndex(l => /^verification:\s*$/.test(l))
  if (start < 0) return 'unverified'
  for (const line of lines.slice(start + 1)) {
    if (/^\S/.test(line)) break
    const m = /^ {2}status:\s*["']?([a-z_]+)["']?\s*$/.exec(line)
    if (m) return (STATUSES as readonly string[]).includes(m[1]) ? (m[1] as VerificationStatus) : 'unverified'
  }
  return 'unverified'
}

/** One row per kind with any files, in `COVERAGE_KINDS` order. */
export function buildCoverage(files: readonly { path: string; status: VerificationStatus }[]): CoverageRow[] {
  const rows = new Map<CoverageKind, CoverageRow>(
    COVERAGE_KINDS.map(({ kind, label }) => [kind, { kind, label, total: 0, checked: 0, recheck: 0, unchecked: 0 }]),
  )
  for (const file of files) {
    const kind = coverageKind(file.path)
    if (!kind) continue
    const row = rows.get(kind)!
    row.total += 1
    row[coverageColumn(file.status)] += 1
  }
  return [...rows.values()].filter(r => r.total > 0)
}

/** The rows added up, for the table's last line. */
export function coverageTotal(rows: readonly CoverageRow[]): Omit<CoverageRow, 'kind' | 'label'> {
  return rows.reduce(
    (sum, r) => ({
      total: sum.total + r.total,
      checked: sum.checked + r.checked,
      recheck: sum.recheck + r.recheck,
      unchecked: sum.unchecked + r.unchecked,
    }),
    { total: 0, checked: 0, recheck: 0, unchecked: 0 },
  )
}

/** The share fact checked as a whole percentage, rounded down so 99.6% never reads 100%. */
export function checkedPercent(row: { total: number; checked: number }): number {
  return row.total === 0 ? 0 : Math.floor((row.checked / row.total) * 100)
}
