// Fill in the blank (docs/question-formats.md §3.2): where a question's blanks
// sit in its stem, and the rehype plugin that turns each `{{n}}` into an
// element the question card draws as a box to type in. The marking is in
// `parser.ts` (`blanksMarked`), which the first paint needs; this module is
// for reading a stem and drawing it.
import type { Element, ElementContent, Root, RootContent, Text } from 'hast'

/** A blank in a stem: `{{1}}`, `{{2}}`, … */
export const BLANK_RE = /\{\{(\d+)\}\}/g

/** The tag a blank is drawn as; `MarkdownText` maps it to its `blank` renderer. */
export const BLANK_TAG = 'fill-blank'

// Math and code are left alone: `\frac{{1}}{2}` is LaTeX, not a blank.
const MATH_OR_CODE_RE = /\$\$[\s\S]*?\$\$|(?<!\\)\$(?:\\.|[^$\\\n])+\$|```[\s\S]*?```|`[^`\n]*`/g

/** The blank numbers in a stem, in the order they appear, math and code left out. */
export function blankNumbers(stem: string): number[] {
  const text = stem.replace(MATH_OR_CODE_RE, ' ')
  return [...text.matchAll(BLANK_RE)].map(m => Number(m[1]))
}

/**
 * How many blanks a stem has when they are numbered 1 to n, each once, and n
 * matches the key's count; 0 for a stem whose blanks don't add up, so the
 * parser can drop the question rather than draw boxes nobody can mark.
 */
export function blankCount(stem: string, keyCount: number): number {
  const numbers = blankNumbers(stem)
  if (numbers.length === 0 || numbers.length !== keyCount) return 0
  const sorted = [...numbers].sort((a, b) => a - b)
  return sorted.every((n, i) => n === i + 1) ? numbers.length : 0
}

/** The stem with each blank shown as a line, for a read-only copy (the question's static page). */
export function stemWithLines(stem: string): string {
  return stem.replace(BLANK_RE, '▁▁▁')
}

function isSkipped(el: Element): boolean {
  const cls = el.properties?.className
  const classes = Array.isArray(cls) ? cls.map(String) : typeof cls === 'string' ? cls.split(' ') : []
  return el.tagName === 'code' || el.tagName === 'pre' || classes.some(c => c === 'katex' || c === 'katex-display')
}

function splitText(node: Text): ElementContent[] | null {
  const value = node.value
  const matches = [...value.matchAll(BLANK_RE)]
  if (matches.length === 0) return null
  const out: ElementContent[] = []
  let at = 0
  for (const m of matches) {
    const start = m.index ?? 0
    if (start > at) out.push({ type: 'text', value: value.slice(at, start) })
    out.push({ type: 'element', tagName: BLANK_TAG, properties: { dataBlank: m[1] }, children: [] })
    at = start + m[0].length
  }
  if (at < value.length) out.push({ type: 'text', value: value.slice(at) })
  return out
}

function walk(parent: Root | Element): void {
  const next: (RootContent | ElementContent)[] = []
  let changed = false
  for (const child of parent.children) {
    if (child.type === 'text') {
      const split = splitText(child)
      if (split) {
        next.push(...split)
        changed = true
        continue
      }
    } else if (child.type === 'element' && !isSkipped(child)) {
      walk(child)
    }
    next.push(child)
  }
  if (changed) parent.children = next as typeof parent.children
}

/** A rehype plugin turning every `{{n}}` outside math and code into a `fill-blank` element. Run it after `rehype-katex`. */
export function rehypeBlanks() {
  return (tree: Root) => walk(tree)
}

/**
 * A stem as a read-only surface prints it: each blank a line, and a matching's
 * items under it as the numbered list they were written as (its matches are
 * its options, which those surfaces print already).
 */
export function readingStem(stem: string, items?: readonly string[]): string {
  const text = stemWithLines(stem)
  if (!items?.length) return text
  const list = items.map((item, i) => `${i + 1}. ${item}`).join('\n')
  return text.trim() ? `${text}\n\n${list}` : list
}
