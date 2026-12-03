/**
 * **Edited since the check** — why a page reads *Re-check needed*.
 *
 * A fact check is bound to the bytes of the page (`docs/verification.md`, P4),
 * so any edit after it turns the page `stale`. The verification block says
 * *that* it was edited, not *what*. The page's own history says what: the
 * commits that touched the file after the day it was checked, each with the
 * lines it changed. This module is the pure half — which commits count, and a
 * commit's patch cut down to the page's text — and `lib/github.ts` fetches them.
 *
 * Two kinds of commit are left out because they are not edits a reader cares
 * about: a merge (its changes are already in the commits it merges) and the CI's
 * record sync, which rewrites only the `verification:` block. The block itself
 * is dropped from every patch for the same reason.
 */

/** One commit from the GitHub commits API, as much of it as is read here. */
export interface RawCommit {
  sha: string
  html_url?: string
  parents?: unknown[]
  commit: {
    message: string
    author?: { date?: string } | null
    committer?: { date?: string } | null
  }
}

export interface PageEdit {
  sha: string
  /** ISO `YYYY-MM-DD`. */
  date: string
  /** The commit message's first line. */
  summary: string
  url: string
}

/** The message `.github/workflows/verify-check.yml` commits its repairs under. */
const SYNC_MESSAGE = /^Sync validation record\b/

/**
 * The commits that edited the page after it was checked, newest first. A commit
 * on the check's own day is left out: the check's corrections are made that day,
 * and a date can't tell them apart from an edit after it.
 */
export function editsSinceCheck(commits: RawCommit[], lastChecked: string): PageEdit[] {
  const out: PageEdit[] = []
  for (const c of commits) {
    if ((c.parents?.length ?? 1) > 1) continue
    const summary = c.commit.message.split('\n')[0].trim()
    if (SYNC_MESSAGE.test(summary)) continue
    const date = (c.commit.committer?.date ?? c.commit.author?.date ?? '').slice(0, 10)
    if (!date || date <= lastChecked) continue
    out.push({ sha: c.sha, date, summary, url: c.html_url ?? '' })
  }
  return out.sort((a, b) => (a.date < b.date ? 1 : a.date > b.date ? -1 : 0))
}

/** The day after `YYYY-MM-DD`, as the `since` the commits API takes. */
export function sinceAfter(lastChecked: string): string {
  const d = new Date(`${lastChecked}T00:00:00Z`)
  d.setUTCDate(d.getUTCDate() + 1)
  return d.toISOString().replace(/\.\d{3}Z$/, 'Z')
}

export type PatchLineKind = 'add' | 'remove' | 'context' | 'gap'

export interface PatchLine {
  kind: PatchLineKind
  text: string
}

/** How many lines the file's frontmatter takes, closing `---` included; 0 for none. */
export function frontmatterLines(markdown: string): number {
  const lines = markdown.split('\n')
  if (lines[0]?.trim() !== '---') return 0
  for (let i = 1; i < lines.length; i++) {
    if (lines[i].trim() === '---') return i + 1
  }
  return 0
}

const HUNK = /^@@ -(\d+)(?:,\d+)? \+(\d+)(?:,\d+)? @@/

/**
 * A unified diff of one file, cut to what a reader reads: the frontmatter's
 * lines (the first `fmLines` of either side) dropped, each hunk's changed lines
 * with the context around them, and a `gap` between hunks. A hunk left with no
 * change once the frontmatter is gone is dropped whole.
 */
export function readablePatch(patch: string, fmLines: number): PatchLine[] {
  const hunks: PatchLine[][] = []
  let current: PatchLine[] | null = null
  let oldLine = 0
  let newLine = 0
  for (const raw of patch.split('\n')) {
    const header = HUNK.exec(raw)
    if (header) {
      oldLine = Number(header[1])
      newLine = Number(header[2])
      current = []
      hunks.push(current)
      continue
    }
    if (!current || raw.startsWith('\\')) continue
    const mark = raw[0]
    const text = raw.slice(1)
    if (mark === '+') {
      if (newLine > fmLines) current.push({ kind: 'add', text })
      newLine++
    } else if (mark === '-') {
      if (oldLine > fmLines) current.push({ kind: 'remove', text })
      oldLine++
    } else {
      if (newLine > fmLines) current.push({ kind: 'context', text })
      oldLine++
      newLine++
    }
  }
  const out: PatchLine[] = []
  for (const hunk of hunks) {
    if (!hunk.some((l) => l.kind !== 'context')) continue
    // Blank context at a hunk's edges says nothing.
    let start = 0
    let end = hunk.length
    while (start < end && hunk[start].kind === 'context' && !hunk[start].text.trim()) start++
    while (end > start && hunk[end - 1].kind === 'context' && !hunk[end - 1].text.trim()) end--
    if (out.length > 0) out.push({ kind: 'gap', text: '' })
    out.push(...hunk.slice(start, end))
  }
  return out
}
