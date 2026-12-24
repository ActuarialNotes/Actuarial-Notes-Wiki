/**
 * The collapsed preview of a question stem — the few lines a search result
 * shows before it is expanded.
 *
 * A stem is prose wrapped around data: a bulleted list of given figures, a
 * development triangle, an exhibit image. Six words of it ("Given the
 * following information: …") name the *shape* of the question and nothing
 * about which question it is, so the preview runs to a few lines instead.
 *
 * What it leaves out is the point. A markdown table flattened into one line is
 * noise — pipes, separators and bare numbers — so the tables and images are
 * dropped and their captions kept, which is the part that says what the data
 * is. Anything dropped or cut is marked with an ellipsis: the preview never
 * reads as the whole stem.
 *
 * The result is plain prose with markdown emphasis removed, so a surface can
 * cut it at a search match and wrap that in a `<mark>`. Escapes (`\$480`) and
 * math (`$X$`) are left as authored — the vault's own spelling — for the
 * markdown renderer to typeset.
 */

/** Roughly three lines at a search row's width. */
export const STEM_PREVIEW_CHARS = 320

/** How much of the run-up to a search match a snippet keeps in front of it. */
const SNIPPET_LEAD_CHARS = 60

interface FlatStem {
  text: string
  /** True when a table, an image or a fenced block was left out. */
  omitted: boolean
}

/** A table row — two or more cells, so a lone pipe in prose isn't one. */
function isTableRow(line: string): boolean {
  return line.includes('|') && line.split('|').length > 2
}

/** An image line: a markdown embed (`![alt](src)`) or an Obsidian one (`![[…]]`). */
function isImageLine(line: string): boolean {
  return line.startsWith('![')
}

/** A fill-in blank in a preview: a line to write on, safe as markdown and as plain text. */
export const BLANK_LINE = '▁▁▁'

/** Strips the markup that only means something in a block layout. */
function readableLine(line: string): string {
  return line
    // blockquote and heading markers
    .replace(/^\s*>+\s*/, '')
    .replace(/^#{1,6}\s+/, '')
    // list markers become bullets: flattened into a sentence, "- " reads as a
    // dash mid-line, where "•" still reads as a list
    .replace(/^\s*(?:[-*+]|\d+[.)])\s+/, '• ')
    // bold/italic wrappers, which would otherwise show as literal asterisks
    .replace(/\*\*([^*]+)\*\*/g, '$1')
    .replace(/__([^_]+)__/g, '$1')
    // a fill-in blank, `{{1}}`, as the line a reader would write on
    .replace(/\{\{\d+\}\}/g, BLANK_LINE)
    .trim()
}

function flattenStem(stem: string): FlatStem {
  const parts: string[] = []
  let omitted = false
  let fenced = false

  for (const raw of stem.split('\n')) {
    const line = raw.trim()
    if (line.startsWith('```')) {
      fenced = !fenced
      omitted = true
      continue
    }
    if (fenced) continue
    if (!line) continue
    if (isTableRow(line) || isImageLine(line)) {
      omitted = true
      continue
    }
    const readable = readableLine(line)
    if (readable) parts.push(readable)
  }

  return { text: parts.join(' ').replace(/\s+/g, ' ').trim(), omitted }
}

/**
 * "…" continues a cut sentence, so it sits tight against the last word — but
 * after a full stop or a colon it needs the space, or it reads as "year....".
 */
function withEllipsis(text: string): string {
  return /[.!?:;,]$/.test(text) ? `${text} …` : `${text}…`
}

/** Where the unescaped `$` signs sit: `\$480` is a price, not a math delimiter. */
function mathMarks(text: string): number[] {
  const marks: number[] = []
  for (let i = 0; i < text.length; i++) {
    if (text[i] === '$' && text[i - 1] !== '\\') marks.push(i)
  }
  return marks
}

/**
 * A cut that lands inside `$…$` leaves a formula with no end: the renderer
 * then prints raw LaTeX, or typesets the prose after it as an equation. The
 * unfinished formula is dropped instead.
 */
function closeMath(text: string): string {
  const marks = mathMarks(text)
  if (marks.length % 2 === 0) return text
  return text.slice(0, marks[marks.length - 1]).replace(/[\s•]+$/, '')
}

/** `index`, moved back to the start of the formula it falls inside, if it does. */
function outsideMath(text: string, index: number): number {
  const before = mathMarks(text.slice(0, index))
  return before.length % 2 === 0 ? index : before[before.length - 1]!
}

/** Cuts at the last word boundary inside `maxChars`, ellipsis appended. */
function truncate(text: string, maxChars: number): string {
  if (text.length <= maxChars) return text
  const cut = text.slice(0, maxChars)
  const lastSpace = cut.lastIndexOf(' ')
  const kept = closeMath(lastSpace > 0 ? cut.slice(0, lastSpace) : cut)
  return withEllipsis(kept.replace(/[\s•]+$/, ''))
}

/** The word boundary at or before `index`, so a snippet starts on a word. */
function wordStart(text: string, index: number): number {
  if (index <= 0) return 0
  const space = text.lastIndexOf(' ', index)
  return space < 0 ? 0 : space + 1
}

/** The stem's opening, flattened to a few lines of readable prose. */
export function stemPreview(stem: string, maxChars: number = STEM_PREVIEW_CHARS): string {
  const { text, omitted } = flattenStem(stem)
  const cut = truncate(text, maxChars)
  if (cut !== text) return cut
  return omitted && text ? withEllipsis(text) : text
}

/**
 * What of `query` a preview can show: the query as written, or, for a query
 * whose words are apart in the text, the first of its words the text holds.
 */
export function matchedRun(text: string, query: string): { index: number; length: number } | null {
  const hay = text.toLowerCase()
  const whole = query.trim().toLowerCase()
  if (!whole) return null
  for (const needle of [whole, ...whole.split(/\s+/)]) {
    const index = needle ? hay.indexOf(needle) : -1
    if (index >= 0) return { index, length: needle.length }
  }
  return null
}

/**
 * The same preview, but windowed onto a search match that falls past it — so
 * searching for a term buried in the third sentence shows that sentence rather
 * than an opening the term isn't in. The window always holds the match: a
 * short preview keeps less of the run-up, never a run-up with no match after it.
 */
export function stemSnippet(
  stem: string,
  query: string,
  maxChars: number = STEM_PREVIEW_CHARS,
): string {
  const plain = stemPreview(stem, maxChars)
  const { text, omitted } = flattenStem(stem)
  const run = matchedRun(text, query)
  // No match in the prose (it may sit in a dropped table), or a match the
  // ordinary preview already shows: nothing to window.
  if (!run) return plain
  const needle = text.slice(run.index, run.index + run.length).toLowerCase()
  if (plain.toLowerCase().includes(needle)) return plain

  const lead = Math.min(SNIPPET_LEAD_CHARS, Math.floor(Math.max(0, maxChars - run.length) * 0.4))
  const window = (from: number) => {
    const start = outsideMath(text, wordStart(text, Math.max(0, from)))
    const tail = text.slice(start)
    const cut = truncate(tail, maxChars)
    return `${start > 0 ? '…' : ''}${cut === tail && omitted ? withEllipsis(tail) : cut}`
  }
  const led = window(run.index - lead)
  // A long formula before the match can use the window up: start at the match.
  return led.toLowerCase().includes(needle) ? led : window(run.index)
}

/**
 * The preview for a whole question — its stem, or, when the stem is empty, the
 * first part that has a prompt of its own.
 *
 * A multi-part CAS question often has no shared preamble at all: every word of
 * it lives in "Part a", "Part b"… Previewing the stem alone leaves those rows
 * blank, which is the one thing a search result must never be.
 */
export function questionPreview(
  question: {
    stem: string
    parts?: { label: string; stem: string }[]
  },
  query: string = '',
  maxChars: number = STEM_PREVIEW_CHARS,
): string {
  const own = stemSnippet(question.stem, query, maxChars)
  if (own) return own
  for (const part of question.parts ?? []) {
    const text = stemSnippet(part.stem, query, maxChars)
    if (text) return `${part.label}) ${text}`
  }
  return ''
}

/** A stem that only hands over data: "Given the following information: …". */
const ONLY_DATA = /\bfollowing\b[^.:]*\b(information|data|tables?)\b/i

/**
 * What a question asks, for a card showing one question on its own: its
 * preview, or its first part's words when the stem only introduces a table.
 */
export function askPreview(
  question: { stem: string; parts?: { label: string; stem: string }[] },
  maxChars: number = STEM_PREVIEW_CHARS,
): string {
  const first = question.parts?.[0]
  const ask = first && ONLY_DATA.test(stemPreview(question.stem, maxChars)) ? stemPreview(first.stem, maxChars) : ''
  return ask || questionPreview(question, '', maxChars)
}
