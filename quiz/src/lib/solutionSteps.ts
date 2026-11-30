/**
 * A worked solution, cut into numbered steps at render time.
 *
 * The bank's explanations are written as running prose with formulas between
 * the paragraphs, which on a phone reads as one wall of maths. This reads the
 * markdown's own breaks into steps without touching the vault (so no question's
 * fact check goes stale):
 *
 *   - a top-level block is a paragraph, a list, a table or a `$$` formula,
 *     separated by blank lines (a blank line inside a `$$` or ``` fence is not
 *     a break);
 *   - every prose paragraph starts a step, and the formulas, lists and tables
 *     after it belong to it;
 *   - a paragraph that opens in bold (`**Population variance.** E[X] = …`)
 *     gives its step that title;
 *   - the last paragraph, when it says what the answer is, is the conclusion
 *     and is drawn after the steps, unnumbered.
 *
 * A solution that cuts into fewer than two steps, or that carries headings of
 * its own, is left whole (`null`).
 */

export interface SolutionStep {
  /** The bold lead-in, without its closing full stop or colon. */
  title?: string
  /** The step's markdown, the title taken out. */
  body: string
}

export interface SolutionSteps {
  steps: SolutionStep[]
  /** The closing "so the answer is **D**" paragraph, if there is one. */
  conclusion?: string
}

const FENCE_RE = /^\s*(```|~~~)/
const MATH_FENCE_RE = /\$\$/g

/** Top-level markdown blocks, split at blank lines outside fences. */
export function markdownBlocks(markdown: string): string[] {
  const blocks: string[] = []
  let current: string[] = []
  let inCode = false
  let inMath = false
  const flush = () => {
    const text = current.join('\n').trim()
    if (text) blocks.push(text)
    current = []
  }
  for (const line of markdown.replace(/\r\n?/g, '\n').split('\n')) {
    if (!inCode && !inMath && line.trim() === '') {
      flush()
      continue
    }
    current.push(line)
    if (FENCE_RE.test(line)) {
      inCode = !inCode
      continue
    }
    if (!inCode) {
      const fences = line.match(MATH_FENCE_RE)?.length ?? 0
      if (fences % 2 === 1) inMath = !inMath
    }
  }
  flush()
  return blocks
}

/** A paragraph of words, as opposed to a formula, list, table, quote or code. */
export function isProse(block: string): boolean {
  const first = block.trimStart()
  if (first.startsWith('$$')) return false
  if (/^([-*+]|\d+[.)])\s/.test(first)) return false
  if (first.startsWith('|') || first.startsWith('>') || FENCE_RE.test(first)) return false
  if (first.startsWith('<') || first.startsWith('![')) return false
  return true
}

const ANSWER_RE = /\banswers?\b[^.]*\b(is|are)\b|^\s*(the\s+)?answer\b|\bchoose\b|\bselect\b/i

/** The closing paragraph that names the answer. */
export function isConclusion(block: string): boolean {
  if (!isProse(block)) return false
  if (block.length > 400) return false
  return ANSWER_RE.test(block)
}

/** `**Title.** rest` → { title, rest }; a paragraph not opening in bold → no title. */
export function boldLead(block: string): { title: string; rest: string } | null {
  const m = /^\*\*(?!\*)([\s\S]+?)\*\*(?!\*)\s*([\s\S]*)$/.exec(block)
  if (!m) return null
  const title = m[1].trim().replace(/[.:]\s*$/, '').trim()
  // A bold phrase in the middle of a sentence is emphasis, not a title: the
  // lead must end the sentence (`.` or `:`), or stand alone as the paragraph.
  const closes = /[.:]\s*$/.test(m[1].trim()) || m[2].trim() === '' || /^[.:]/.test(m[2])
  if (!title || !closes) return null
  return { title, rest: m[2].replace(/^[.:]\s*/, '').trim() }
}

export function solutionSteps(markdown: string): SolutionSteps | null {
  if (/^\s{0,3}#{1,6}\s/m.test(markdown)) return null
  const blocks = markdownBlocks(markdown)
  if (blocks.length < 2) return null

  let conclusion: string | undefined
  if (isConclusion(blocks[blocks.length - 1])) conclusion = blocks.pop()

  const steps: { title?: string; parts: string[] }[] = []
  for (const block of blocks) {
    if (isProse(block) || steps.length === 0) {
      const lead = isProse(block) ? boldLead(block) : null
      steps.push(lead
        ? { title: lead.title, parts: lead.rest ? [lead.rest] : [] }
        : { parts: [block] })
    } else {
      steps[steps.length - 1].parts.push(block)
    }
  }
  if (steps.length < 2) return null
  return {
    steps: steps.map(s => ({ ...(s.title ? { title: s.title } : {}), body: s.parts.join('\n\n') })),
    ...(conclusion ? { conclusion } : {}),
  }
}
