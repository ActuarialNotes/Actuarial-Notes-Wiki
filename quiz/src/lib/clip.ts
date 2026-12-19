// **Clip**: the pure half of the clipping tool (docs/actuarial-tools.md §20).
// The reader drags a box over anything on screen (a PDF page, a concept's
// table, an image) and what lies under it comes back as words with their
// positions. This module turns those words into what a tool can use:
//
//   text      the words in reading order, a line per line on screen
//   table     the words cut into rows and columns where the gaps are wide,
//             for a tool that takes a table or a triangle (`lib/workflowCsv.ts`)
//   numbers   every figure in the text, each with the words before it as its
//             label, for any number field's value sheet ("From your clips")
//
// Nothing is computed from a clip: a number is read off as it is printed (a
// percent stays a percent, brackets make it negative), and a cell keeps its
// own text. The DOM half, which finds the words, is `lib/clipExtract.ts`.

import type { CsvTable } from './workflowCsv'

/** One word on screen, in page coordinates (CSS pixels). */
export interface ClipWord {
  text: string
  x: number
  y: number
  w: number
  h: number
}

/** A box on screen, in CSS pixels. */
export interface ClipRect {
  x: number
  y: number
  w: number
  h: number
}

/** A figure read off a clip. `value` is as printed: 5% is 5 with `percent` set. */
export interface ClipNumber {
  value: number
  percent: boolean
  /** The figure as it was printed ("$1,250", "(400)", "5.2%"). */
  shown: string
  /** Up to five words before it on its line: what the figure is. */
  label: string
}

/** The smallest box worth clipping, each way: a tap or a slip of the finger isn't a clip. */
export const MIN_CLIP = 8

/** A box from the two corners of a drag, either way round. */
export function rectFrom(a: { x: number; y: number }, b: { x: number; y: number }): ClipRect {
  return { x: Math.min(a.x, b.x), y: Math.min(a.y, b.y), w: Math.abs(a.x - b.x), h: Math.abs(a.y - b.y) }
}

export function bigEnough(r: ClipRect): boolean {
  return r.w >= MIN_CLIP && r.h >= MIN_CLIP
}

/** Whether two boxes overlap at all. */
export function intersects(a: ClipRect, b: ClipRect): boolean {
  return a.x < b.x + b.w && b.x < a.x + a.w && a.y < b.y + b.h && b.y < a.y + a.h
}

/** A word is in the clip when its middle is: a word the box only grazes is left out. */
export function wordInside(word: ClipRect, box: ClipRect): boolean {
  const cx = word.x + word.w / 2
  const cy = word.y + word.h / 2
  return cx >= box.x && cx <= box.x + box.w && cy >= box.y && cy <= box.y + box.h
}

/**
 * Words grouped into lines: two words are on one line when their boxes share
 * most of their height. Lines run top to bottom, words left to right.
 */
export function wordsToLines(words: readonly ClipWord[]): ClipWord[][] {
  const sorted = [...words].filter(w => w.text.trim()).sort((a, b) => a.y + a.h / 2 - (b.y + b.h / 2) || a.x - b.x)
  const lines: { mid: number; h: number; words: ClipWord[] }[] = []
  for (const w of sorted) {
    const mid = w.y + w.h / 2
    const line = lines.find(l => Math.abs(l.mid - mid) < Math.max(4, Math.min(l.h, w.h) * 0.5))
    if (line) {
      line.words.push(w)
      line.mid = (line.mid * (line.words.length - 1) + mid) / line.words.length
      line.h = Math.max(line.h, w.h)
    } else {
      lines.push({ mid, h: w.h, words: [w] })
    }
  }
  return lines.sort((a, b) => a.mid - b.mid).map(l => l.words.sort((a, b) => a.x - b.x))
}

/** The clip's text: its lines in order, words joined by a space. */
export function clipText(words: readonly ClipWord[]): string {
  return wordsToLines(words)
    .map(line => line.map(w => w.text.trim()).join(' '))
    .join('\n')
    .trim()
}

/** A gap this wide (a share of the line's height) between two words starts a new cell. */
const CELL_GAP = 1.1

/** A line cut into cells where the gap between two words is wide. */
function lineCells(line: readonly ClipWord[]): { text: string; x: number; r: number }[] {
  const cells: { text: string; x: number; r: number }[] = []
  const h = Math.max(...line.map(w => w.h), 1)
  for (const w of line) {
    const last = cells[cells.length - 1]
    if (last && w.x - last.r < h * CELL_GAP) {
      last.text += ` ${w.text.trim()}`
      last.r = Math.max(last.r, w.x + w.w)
    } else {
      cells.push({ text: w.text.trim(), x: w.x, r: w.x + w.w })
    }
  }
  return cells
}

/**
 * The clip as a table: each line a row, cut into cells at wide gaps, and the
 * cells lined up under the columns of the line with the most of them (a cell
 * goes to the column it overlaps most, or the nearest). Null when no two lines
 * have two cells: that is text, not a table.
 */
export function clipTable(words: readonly ClipWord[]): string[][] | null {
  const rows = wordsToLines(words).map(lineCells)
  if (rows.filter(r => r.length >= 2).length < 2) return null
  const widest = rows.reduce((a, b) => (b.length > a.length ? b : a))
  const columns = widest.map(c => ({ x: c.x, r: c.r }))
  const table = rows.map(cells => {
    const out: string[] = columns.map(() => '')
    for (const c of cells) {
      let best = 0
      let score = -Infinity
      columns.forEach((col, j) => {
        const overlap = Math.min(c.r, col.r) - Math.max(c.x, col.x)
        const s = overlap > 0 ? overlap : -Math.abs((c.x + c.r) / 2 - (col.x + col.r) / 2)
        if (s > score) {
          score = s
          best = j
        }
      })
      out[best] = out[best] ? `${out[best]} ${c.text}` : c.text
    }
    return out
  })
  const kept = table.filter(r => r.some(Boolean))
  // A title over the table or a sentence under it is one long cell: text, not a row.
  const prose = (r: string[]) => r.filter(Boolean).length === 1 && r.join(' ').trim().split(/\s+/).length > 3
  while (kept.length && prose(kept[0])) kept.shift()
  while (kept.length && prose(kept[kept.length - 1])) kept.pop()
  return kept.length >= 2 ? kept : null
}

/**
 * A table's figures, each labelled by its row's first cell and its column's
 * header ("2019 · 24"). The header row and the first column are the labels,
 * so their own numbers (ages, years) are not offered.
 */
export function tableNumbers(table: readonly string[][]): ClipNumber[] {
  const [head, ...rows] = table
  const out: ClipNumber[] = []
  for (const row of rows) {
    row.forEach((cell, j) => {
      if (j === 0 || !cell) return
      for (const n of clipNumbers(cell)) {
        out.push({ ...n, label: [row[0], head[j]].filter(Boolean).join(' · ') })
      }
    })
  }
  return out
}

/**
 * Every figure a clip offers: the ones in its sentences, with the words before
 * them, then its table's by row and column. A figure printed in the table
 * (or its headers) is offered once, by its row and column.
 */
export function clipFigures(text: string, table: readonly string[][] | null): ClipNumber[] {
  if (!table) return clipNumbers(text)
  const cells = new Set(table.flat().flatMap(c => [c.trim(), ...c.split(/\s+/)]))
  const prose = clipNumbers(text).filter(n => !cells.has(n.shown) && !cells.has(n.shown.replace(/^\$/, '')))
  return [...prose, ...tableNumbers(table)]
}

/**
 * A clipped table as the CSV shape a tool reads (`csvInput`): the first row its
 * header. An empty header cell is named by its column's place.
 */
export function tableToCsv(table: readonly string[][], name = 'Clip'): CsvTable {
  const [head, ...rows] = table
  return {
    name,
    columns: head.map((h, j) => h || `Column ${j + 1}`),
    rows: rows.map(r => head.map((_, j) => r[j] ?? '')),
  }
}

/** A table written out as CSV text, for the clipboard or a spreadsheet. */
export function tableCsvText(table: readonly string[][]): string {
  const cell = (s: string) => (/[",\n]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s)
  return table.map(r => r.map(cell).join(',')).join('\n')
}

const SCALE: Record<string, number> = { thousand: 1e3, million: 1e6, billion: 1e9 }

// A figure: an optional sign or bracket and currency, digits with thousands
// commas and a decimal part, then an optional percent or a scale word.
const NUMBER_RE = /(\(?)([-−]?)([$€£]?)(\d{1,3}(?:,\d{3})+(?:\.\d+)?|\d+(?:\.\d+)?|\.\d+)(\)?)(\s?%|\s(?:thousand|million|billion)\b)?/gi

/**
 * Every figure in a clip's text, in order. A year-like whole number on its own
 * (1990 to 2100) is kept: an accident year is data too. Footnote marks and the
 * "th" of "99th" are not figures and are left out.
 */
export function clipNumbers(text: string): ClipNumber[] {
  const out: ClipNumber[] = []
  for (const line of text.split('\n')) {
    NUMBER_RE.lastIndex = 0
    // A label runs from the figure before it on the line, never over it.
    let lastEnd = 0
    let m: RegExpExecArray | null
    while ((m = NUMBER_RE.exec(line))) {
      const [all, open, minus, , digits, close, suffix] = m
      const after = line.slice(m.index + all.length)
      // "99th", "2nd": an ordinal, not a figure.
      if (/^(st|nd|rd|th)\b/i.test(after)) continue
      // A digit glued to a letter is a code or a name ("Exam 5C", "MAS-I 3a").
      if (/^[A-Za-z]/.test(after) && !suffix) continue
      if (/[A-Za-z]$/.test(line.slice(0, m.index))) continue
      let value = Number(digits.replace(/,/g, ''))
      if (!Number.isFinite(value)) continue
      const bracketed = open === '(' && close === ')'
      if (bracketed || minus) value = -value
      const percent = !!suffix && suffix.trim() === '%'
      const scale = suffix && !percent ? SCALE[suffix.trim().toLowerCase()] : undefined
      if (scale) value *= scale
      const shown = (bracketed ? all : all.replace(/^\(/, '').replace(/\)$/, '')).trim()
      const before = line.slice(lastEnd, m.index).replace(/[^A-Za-z0-9%$.'’\- ]+/g, ' ').trim().split(/\s+/).filter(Boolean)
      out.push({ value, percent, shown, label: before.slice(-5).join(' ').split(/\s(?:and|or|while|but)\s/i).pop()!.replace(/^(and|or|of)\s+/i, '') })
      lastEnd = m.index + all.length
    }
  }
  return out
}

/**
 * Where a PDF text item sits on the drawn page: pdf.js gives each run of text a
 * transform in PDF space, and the page's viewport one from PDF space to the
 * canvas. Their product puts the baseline's start at (e, f) with the font's
 * height along (c, d). Returns the run's box in the canvas's CSS pixels.
 */
export function pdfItemBox(
  viewport: readonly number[],
  item: readonly number[],
  width: number,
): ClipRect {
  const [a1, b1, c1, d1, e1, f1] = viewport
  const [a2, b2, c2, d2, e2, f2] = item
  const m = [
    a1 * a2 + c1 * b2,
    b1 * a2 + d1 * b2,
    a1 * c2 + c1 * d2,
    b1 * c2 + d1 * d2,
    a1 * e2 + c1 * f2 + e1,
    b1 * e2 + d1 * f2 + f1,
  ]
  const height = Math.hypot(m[2], m[3])
  // The run's width is in text space; the viewport's scale carries it onto the canvas.
  const scale = Math.hypot(a1, b1)
  return { x: m[4], y: m[5] - height, w: width * scale, h: height }
}

/**
 * A run of text split into words, each given its share of the run's width by
 * its length: pdf.js reports a line or a phrase as one run, and a table's
 * cells need its words.
 */
export function splitRun(text: string, box: ClipRect): ClipWord[] {
  const total = text.length
  if (!total) return []
  const out: ClipWord[] = []
  const re = /\S+/g
  let m: RegExpExecArray | null
  while ((m = re.exec(text))) {
    out.push({
      text: m[0],
      x: box.x + (box.w * m.index) / total,
      y: box.y,
      w: (box.w * m[0].length) / total,
      h: box.h,
    })
  }
  return out
}
