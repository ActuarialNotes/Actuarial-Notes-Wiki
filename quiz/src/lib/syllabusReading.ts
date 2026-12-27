/**
 * What an exam assigns of a resource, as the lines a reader scans it by. The
 * vault writes it as one bullet ("Chapter 3 (Sections 4 and 10); Chapter 8.
 * Exercises are …"): the parts between its semicolons become a line each, a
 * part that opens on a chapter number leads with it, and what the syllabus says
 * after the list is a note under it. Words are only moved, never changed or
 * dropped; a part this can't read stays a line as written.
 */
export interface ReadingLine {
  /** "Chapter 3", when the part opens on one. */
  lead?: string
  /** The rest, a line for each bracketed remark: "Sections 4 and 10". */
  text: string[]
}

export interface SyllabusReading {
  lines: ReadingLine[]
  /** The sentences after the list. */
  note?: string
}

const OPEN = '(['
const CLOSE = ')]'

/** Positions in `s` outside every bracket where `at` holds. */
function topLevel(s: string, at: (i: number) => boolean): number[] {
  const found: number[] = []
  let depth = 0
  for (let i = 0; i < s.length; i++) {
    if (OPEN.includes(s[i])) depth++
    else if (CLOSE.includes(s[i])) depth = Math.max(0, depth - 1)
    else if (depth === 0 && at(i)) found.push(i)
  }
  return found
}

/** "(Sections 5 and 6) [Note: …]" as its remarks, or null when anything stands outside the brackets. */
function bracketed(s: string): string[] | null {
  const parts: string[] = []
  let depth = 0
  let start = 0
  for (let i = 0; i < s.length; i++) {
    if (OPEN.includes(s[i])) { if (depth++ === 0) start = i + 1 }
    else if (CLOSE.includes(s[i])) { if (--depth === 0) parts.push(s.slice(start, i).trim()) }
    else if (depth === 0 && s[i] !== ' ') return null
    if (depth < 0) return null
  }
  return depth === 0 && parts.length > 0 ? parts : null
}

/** A line opens on a capital, unless its first word is an abbreviation ("pp."). */
const capital = (s: string) => (/^[a-z]{3,}(?![.\w])/.test(s) ? s[0].toUpperCase() + s.slice(1) : s)

const LEAD_RE = /^((?:Chapters?|Ch\.|SSAP) \d+(?:\.\d+)*(?:(?:, | and |[-–])\d+(?:\.\d+)*)*)(.*)$/
/** Past this a lead crowds out what stands beside it on a phone. */
const LEAD_MAX = 18

function readLine(part: string): ReadingLine {
  const m = LEAD_RE.exec(part)
  if (m && m[1].length <= LEAD_MAX) {
    const rest = m[2].trim()
    if (!rest) return { lead: m[1], text: [] }
    const remarks = bracketed(rest)
    if (remarks) return { lead: m[1], text: remarks.map(capital) }
    const after = /^(?::|,|[–—-](?= ))\s*(.+)$/.exec(rest)
    if (after) return { lead: m[1], text: [capital(after[1])] }
  }
  return { text: [capital(part)] }
}

export function readSyllabusReading(detail: string): SyllabusReading {
  // The first full stop that ends a sentence with another after it, not one in "Ch. 2" or "Vol. III".
  const stop = topLevel(detail, i => detail[i] === '.' && /^\. [A-Z][a-z]{2,} \w/.test(detail.slice(i, i + 24)) && /(?:[a-z]{4}|\d[a-z]?|[)\]])$/.test(detail.slice(0, i)))[0]
  const list = (stop === undefined ? detail : detail.slice(0, stop)).replace(/\.$/, '')
  const note = stop === undefined ? undefined : detail.slice(stop + 1).trim()
  // Several lists run together ("Domain A: …. Domain B: …; …"): no one list with a note, so left as written.
  if (note && topLevel(note, i => note[i] === ';').length > 0) return { lines: [{ text: [detail] }] }
  const cuts = [-1, ...topLevel(list, i => list[i] === ';'), list.length]
  const parts: string[] = []
  for (let i = 1; i < cuts.length; i++) {
    const part = list.slice(cuts[i - 1] + 1, cuts[i]).trim()
    if (!part) continue
    // "Outcomes 2a, 2d; 3b": the last is still one of the outcomes.
    if (parts.length > 0 && /^\d+[a-z]\b/.test(part)) parts[parts.length - 1] += `; ${part}`
    else parts.push(part)
  }
  return { lines: parts.map(readLine), ...(note ? { note } : {}) }
}
