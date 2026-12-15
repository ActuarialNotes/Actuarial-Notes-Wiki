/**
 * The Thinking tools (docs/actuarial-tools.md §20): frameworks from Untools
 * (untools.co), each made into a tool that computes one thing from the
 * reader's own ratings. Untools publishes them as guides to follow on paper;
 * here every rating is a judgment the reader owns (R3) and the tool does the
 * arithmetic and the sorting, nothing more.
 */

export const UNTOOLS = (slug: string) => ({ name: 'Untools', url: `https://untools.co/${slug}/` })

/** A 1–5 rating's words, as NIST SP 800-30 names its levels (Concepts/Qualitative Risk Analysis.md). */
export const LEVEL_WORDS = ['Very low', 'Low', 'Moderate', 'High', 'Very high'] as const

/**
 * NIST's table combining a likelihood and an impact, each 1–5 (very low to
 * very high), into a level of risk, 0–4. Transcribed from the vault's
 * Qualitative Risk Analysis page: rows by likelihood, very low first.
 */
const NIST_LEVEL: number[][] = [
  [0, 0, 0, 1, 1], // very low likelihood
  [0, 1, 1, 1, 2], // low
  [0, 1, 2, 2, 3], // moderate
  [0, 1, 2, 3, 4], // high
  [0, 1, 2, 3, 4], // very high
]

export function riskLevel(likelihood: number, impact: number): number {
  return NIST_LEVEL[likelihood - 1][impact - 1]
}

/** A 1–5 rating, read from a table cell: whole, and in range, or an error naming the row. */
export function rating(value: unknown, what: string, row: string, fail: (msg: string) => never): number {
  const n = Number(value)
  if (!Number.isInteger(n) || n < 1 || n > 5) fail(`"${row}": the ${what} must be a whole number from 1 to 5; got ${value}.`)
  return n
}
