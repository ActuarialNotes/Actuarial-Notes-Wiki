/**
 * **Fact Check on the page**: the page's own text marked by what the record
 * says about it, so a reader sees *where* a page can be trusted rather than one
 * verdict for the whole of it.
 *
 * - **checked** (green): words that were on the page when it was last checked
 *   against its sources, and are still there.
 * - **changed** (yellow): words written after that check, or a page with no
 *   check that covers every sentence (never checked, under review).
 * - **issue** (red): a sentence an open finding is about.
 *
 * A check is bound to the page's bytes (docs/verification.md, P4), so an edit
 * turns the whole page *Re-check needed*. This module narrows that back down to
 * the words that actually changed: the page as it was checked (its text at the
 * commit before the first edit since) against the page now. A word counts as
 * checked when some run of {@link RUN} words around it was on the checked page
 * as well — an inserted word, a changed figure or a new sentence fails that,
 * while a sentence moved from one paragraph to another keeps it, since its
 * words were checked where they stood before. Words are compared without case
 * or punctuation, so markdown syntax and a changed comma decide nothing.
 *
 * Nothing here judges the text: every mark is read off the verification block,
 * the page's history and the open findings' own `claim` and `locus`. A finding
 * that can't be placed on a sentence is left unplaced and counted, never put on
 * a guess.
 *
 * The marks are offsets into the article's source (`articleSource` in
 * `components/wiki/WikiArticle.tsx`), and {@link remarkFactCheckMarks} wraps the
 * text the parser read from those offsets.
 */

import type { LogEntry, Verification } from './verification'
import { formatCheckedDate, logField } from './verification'

export type FactCheckMarkKind = 'checked' | 'changed' | 'issue'

export interface FactCheckRange {
  start: number
  end: number
  kind: FactCheckMarkKind
  /** For an issue: index into {@link FactCheckMarks.issues}. */
  issue?: number
}

export interface FactCheckIssue {
  id: string
  title: string
  severity: string
  /** The correction the checker proposed (`proposed_action`), or ''. */
  action: string
  /** False when no sentence of the page could be matched to the finding. */
  placed: boolean
}

export interface FactCheckMarks {
  /** What text outside every range is. */
  base: FactCheckMarkKind
  /** Sorted, non-overlapping. */
  ranges: FactCheckRange[]
  issues: FactCheckIssue[]
  /** How many words are marked changed (0 when the base is changed). */
  changedWords: number
}

/** How long a run of words must be found on the checked page to count as checked. */
export const RUN = 5

export interface WordToken {
  start: number
  end: number
  norm: string
}

/** The page's words, each with its place in the source and its compared form. */
export function wordTokens(source: string): WordToken[] {
  const out: WordToken[] = []
  const re = /\S+/g
  let m: RegExpExecArray | null
  while ((m = re.exec(source))) {
    // Inside one whitespace-separated chunk, `[[Risk|category]]`-style joins and
    // `a/b` are split on punctuation so each word stands for itself.
    const chunk = m[0]
    const inner = /[\p{L}\p{N}]+/gu
    let w: RegExpExecArray | null
    while ((w = inner.exec(chunk))) {
      out.push({ start: m.index + w.index, end: m.index + w.index + w[0].length, norm: w[0].toLowerCase() })
    }
  }
  return out
}

/**
 * Which of `current`'s words were on `checked`: true for a word inside some run
 * of {@link RUN} consecutive words that `checked` also has, in that order. A
 * page shorter than a run compares word for word.
 */
export function checkedWords(checked: WordToken[], current: WordToken[]): boolean[] {
  const n = Math.min(RUN, checked.length, current.length)
  const result = new Array<boolean>(current.length).fill(false)
  if (n === 0) return result
  const grams = new Set<string>()
  for (let i = 0; i + n <= checked.length; i++) {
    grams.add(checked.slice(i, i + n).map(t => t.norm).join(' '))
  }
  for (let i = 0; i + n <= current.length; i++) {
    if (grams.has(current.slice(i, i + n).map(t => t.norm).join(' '))) {
      for (let k = i; k < i + n; k++) result[k] = true
    }
  }
  return result
}

/**
 * The changed runs of `current`, as source ranges: consecutive changed words
 * joined into one range with the space between them, so a new sentence is one
 * mark rather than a mark a word.
 */
export function changedRanges(checkedSource: string, currentSource: string): FactCheckRange[] {
  const current = wordTokens(currentSource)
  const seen = checkedWords(wordTokens(checkedSource), current)
  const out: FactCheckRange[] = []
  for (let i = 0; i < current.length; i++) {
    if (seen[i]) continue
    const last = out[out.length - 1]
    if (last && i > 0 && !seen[i - 1]) last.end = current[i].end
    else out.push({ start: current[i].start, end: current[i].end, kind: 'changed' })
  }
  return out
}

/** The page's sentences, as source ranges: cut at a full stop and at every line break. */
export function sentenceRanges(source: string): Array<{ start: number; end: number }> {
  const out: Array<{ start: number; end: number }> = []
  const re = /[^\n.!?]+(?:[.!?]+(?=\s|$)|$)?/g
  let m: RegExpExecArray | null
  while ((m = re.exec(source))) {
    if (!m[0]) { re.lastIndex++; continue }
    const lead = m[0].length - m[0].trimStart().length
    const text = m[0].trim()
    if (/[\p{L}\p{N}]/u.test(text)) out.push({ start: m.index + lead, end: m.index + lead + text.length })
  }
  return out
}

/** The fragments a finding's `locus` quotes: `'The four phases' bullet` → `The four phases`. */
export function locusQuotes(locus: string): string[] {
  return [...locus.matchAll(/['‘"“]([^'’"”]{4,})['’"”]/g)].map(m => m[1].trim())
}

/** A sentence counts as the claim's when this share of its words are the claim's. */
const CLAIM_COVER = 0.7
/**
 * …and it has at least this many words of three letters or more: a short line
 * of working (`The accumulated value is $800 \times 1.05^3$`) matches anything.
 */
const CLAIM_MIN_WORDS = 6

const isWord = (t: WordToken) => t.norm.length >= 3 && /\p{L}/u.test(t.norm)

/**
 * The sentences an open finding is about: those holding a fragment its locus
 * quotes, else those whose words are mostly the claim's. Empty when nothing on
 * the page matches — the finding is then counted as unplaced.
 */
export function findingSentences(source: string, finding: LogEntry): Array<{ start: number; end: number }> {
  const sentences = sentenceRanges(source)
  const lower = source.toLowerCase()
  const quoted: Array<{ start: number; end: number }> = []
  for (const q of locusQuotes(logField(finding, 'locus'))) {
    const at = lower.indexOf(q.toLowerCase())
    if (at < 0) continue
    const hit = sentences.find(s => s.start <= at && at < s.end)
    if (hit && !quoted.includes(hit)) quoted.push(hit)
  }
  if (quoted.length > 0) return quoted
  // An answerability gap is about what the page doesn't say: nothing on it to mark.
  if (/answerability/i.test(logField(finding, 'locus'))) return []
  const claimWords = new Set(wordTokens(logField(finding, 'claim')).filter(isWord).map(t => t.norm))
  if (claimWords.size === 0) return []
  return sentences.filter(s => {
    const words = wordTokens(source.slice(s.start, s.end)).filter(isWord)
    if (words.length < CLAIM_MIN_WORDS) return false
    const covered = words.filter(w => claimWords.has(w.norm)).length
    return covered / words.length >= CLAIM_COVER
  })
}

/** Lay `over` onto `under`: where they overlap, `over` wins. Both sorted. */
export function overlayRanges(under: FactCheckRange[], over: FactCheckRange[]): FactCheckRange[] {
  if (over.length === 0) return under
  const out: FactCheckRange[] = []
  for (const r of under) {
    let pieces: FactCheckRange[] = [r]
    for (const o of over) {
      pieces = pieces.flatMap(p => {
        if (o.end <= p.start || o.start >= p.end) return [p]
        const left = p.start < o.start ? [{ ...p, end: o.start }] : []
        const right = p.end > o.end ? [{ ...p, start: o.end }] : []
        return [...left, ...right]
      })
    }
    out.push(...pieces)
  }
  return [...out, ...over].sort((a, b) => a.start - b.start)
}

export interface FactCheckMarksInput {
  verification: Verification | null
  /** The article source now. */
  current: string
  /**
   * The article source as it was checked: given for a stale page whose earlier
   * version could be read; null when it couldn't (the whole page reads changed).
   */
  checked?: string | null
  /** The open findings, from the page's log. */
  findings?: LogEntry[]
}

/** What the page's text is marked, from its record. */
export function factCheckMarks({ verification, current, checked, findings = [] }: FactCheckMarksInput): FactCheckMarks {
  const status = verification?.status ?? 'unverified'
  let base: FactCheckMarkKind = 'changed'
  let ranges: FactCheckRange[] = []
  if (status === 'verified' || status === 'disputed') base = 'checked'
  if (status === 'stale' && checked != null) {
    base = 'checked'
    ranges = changedRanges(checked, current)
  }
  const changedWords = base === 'checked'
    ? ranges.reduce((sum, r) => sum + wordTokens(current.slice(r.start, r.end)).length, 0)
    : 0

  const issues: FactCheckIssue[] = []
  const issueRanges: FactCheckRange[] = []
  for (const finding of findings) {
    const index = issues.length
    const hits = findingSentences(current, finding)
    issues.push({
      id: finding.id,
      title: finding.title,
      severity: finding.severity,
      action: logField(finding, 'proposed_action'),
      placed: hits.length > 0,
    })
    for (const h of hits) issueRanges.push({ ...h, kind: 'issue', issue: index })
  }
  issueRanges.sort((a, b) => a.start - b.start)
  // Two findings on one sentence: the first keeps it.
  const distinct = issueRanges.filter((r, i) => i === 0 || r.start >= issueRanges[i - 1].end)
  return { base, ranges: overlayRanges(ranges, distinct), issues, changedWords }
}

/** The kind of the text from `start` to `end`: the worst kind any of it has. */
export function kindAt(marks: FactCheckMarks, start: number, end: number): { kind: FactCheckMarkKind; issue?: number } {
  let worst: { kind: FactCheckMarkKind; issue?: number } = { kind: marks.base }
  for (const r of marks.ranges) {
    if (r.end <= start || r.start >= end) continue
    if (r.kind === 'issue') return { kind: 'issue', issue: r.issue }
    if (r.kind === 'changed') worst = { kind: 'changed' }
  }
  return worst
}

/** One stretch of a text node: its kind and where it falls in the node's value. */
export interface MarkPiece {
  from: number
  to: number
  kind: FactCheckMarkKind
  issue?: number
}

/**
 * A text node's value cut into pieces of one kind each. `offset` is where the
 * value starts in the source; a value the source doesn't hold verbatim (an
 * escape, an entity) is not cut but given its worst kind whole.
 */
export function splitText(marks: FactCheckMarks, value: string, offset: number, sourceSlice: string): MarkPiece[] {
  if (sourceSlice !== value) {
    return [{ from: 0, to: value.length, ...kindAt(marks, offset, offset + sourceSlice.length) }]
  }
  const end = offset + value.length
  const cuts = new Set<number>([offset, end])
  for (const r of marks.ranges) {
    if (r.start > offset && r.start < end) cuts.add(r.start)
    if (r.end > offset && r.end < end) cuts.add(r.end)
  }
  const points = [...cuts].sort((a, b) => a - b)
  const pieces: MarkPiece[] = []
  for (let i = 0; i + 1 < points.length; i++) {
    const at = kindAt(marks, points[i], points[i + 1])
    const last = pieces[pieces.length - 1]
    if (last && last.kind === at.kind && last.issue === at.issue) last.to = points[i + 1] - offset
    else pieces.push({ from: points[i] - offset, to: points[i + 1] - offset, ...at })
  }
  return pieces
}

// ── The remark plugin ────────────────────────────────────────────────────────

interface Point { offset?: number }
interface MdNode {
  type: string
  value?: string
  children?: MdNode[]
  position?: { start: Point; end: Point }
  data?: Record<string, unknown>
}

function markNode(kind: FactCheckMarkKind, issue: number | undefined, children: MdNode[], block = false): MdNode {
  return {
    type: 'factCheckMark',
    children,
    data: {
      hName: block ? 'div' : 'mark',
      hProperties: {
        className: ['fc-mark', `fc-${kind}`],
        dataFc: kind,
        ...(issue !== undefined ? { dataFcIssue: String(issue) } : {}),
      },
    },
  }
}

const WHOLE = new Set(['inlineMath', 'inlineCode'])

/**
 * Wraps the article's text in `<mark class="fc-mark fc-<kind>">` by the marks'
 * offsets into `source` — the string the parser read. Math is marked whole.
 * Nodes the earlier plugins made (no position) are left as they are.
 */
export function remarkFactCheckMarks(options: { marks: FactCheckMarks; source: string }) {
  const { marks, source } = options
  return (tree: MdNode) => {
    const walk = (node: MdNode) => {
      if (!node.children) return
      const next: MdNode[] = []
      for (const child of node.children) {
        const start = child.position?.start.offset
        const end = child.position?.end.offset
        if (start === undefined || end === undefined) {
          walk(child)
          next.push(child)
          continue
        }
        if (child.type === 'text' && child.value !== undefined) {
          for (const piece of splitText(marks, child.value, start, source.slice(start, end))) {
            next.push(markNode(piece.kind, piece.issue, [{ type: 'text', value: child.value.slice(piece.from, piece.to) }]))
          }
        } else if (WHOLE.has(child.type)) {
          const at = kindAt(marks, start, end)
          next.push(markNode(at.kind, at.issue, [child]))
        } else if (child.type === 'math') {
          const at = kindAt(marks, start, end)
          next.push(markNode(at.kind, at.issue, [child], true))
        } else {
          walk(child)
          next.push(child)
        }
      }
      node.children = next
    }
    walk(tree)
  }
}

// ── What a mark says when tapped ─────────────────────────────────────────────

/** The sentence a tapped mark explains itself with. */
export function markExplanation(
  kind: FactCheckMarkKind,
  verification: Verification | null,
  issue: FactCheckIssue | undefined,
): string {
  const date = formatCheckedDate(verification?.lastChecked ?? null)
  const status = verification?.status ?? 'unverified'
  if (kind === 'issue') return issue ? `Open issue: ${issue.title}` : 'An open issue is about this sentence.'
  if (kind === 'checked') {
    const sources = verification?.sources.length ?? 0
    const against = sources > 0 ? ` against ${sources} ${sources === 1 ? 'source' : 'sources'}` : ''
    return `Checked${date ? ` on ${date}` : ''}${against}, and unchanged since.`
  }
  if (status === 'stale') return `Changed after the check${date ? ` on ${date}` : ''}. Not checked yet.`
  if (status === 'in_review') return 'Under review: not every sentence on this page has been checked yet.'
  return 'Not fact checked yet.'
}
