// The formula sheet as a PDF (docs/formula-sheet.md), made in the browser and
// read in the app's own PDF viewer. Nothing is typeset twice: the browser has
// already laid the sheet out (`FormulaPrintSheet`), and this copies what it
// drew — every word at its place in the sheet's own fonts, every rule, every
// root sign and brace as its path — so the text stays text and sharp at any
// zoom. What it decides itself is only which column of which page each formula
// lands in.
//
// The sheet waits on screen at `SCREEN_SCALE` times its printed size, because a
// browser rounds a font's height and a rule's thickness to whole pixels, which
// at 8pt is enough to see.

import type { jsPDF } from 'jspdf'

/** How many times its printed size the sheet is drawn at while it is off screen (`--fp` in index.css). */
const SCREEN_SCALE = 10
const PX_TO_PT = 0.75 / SCREEN_SCALE

const MM = 72 / 25.4
const COLUMNS = 3
const COLUMN_WIDTH = 58 * MM
const MARGIN = { side: 12 * MM, top: 12 * MM, bottom: 14 * MM }
/** The room the title takes at the top of page 1. */
const TITLE_HEIGHT = 26
/** Where Letter is the everyday paper; A4 everywhere else. */
const LETTER = new Set(['US', 'CA', 'MX', 'PH', 'CL', 'CO', 'CR', 'DO', 'GT', 'PA', 'PR', 'SV', 'VE'])

export const paperFor = (country: string): 'letter' | 'a4' => (LETTER.has(country) ? 'letter' : 'a4')

// ── Columns and pages ────────────────────────────────────────────────────────

/** A formula with the headings over it, which are never split from it: where it runs from and to down the sheet. */
export interface Extent { top: number; bottom: number }
export interface Placed { index: number; page: number; column: number; y: number }

/** Fills columns of these heights in order. The gap between two blocks is kept, except at a column's top. */
function fill(blocks: readonly Extent[], from: number, height: (column: number) => number) {
  const out: { index: number; column: number; y: number }[] = []
  let column = 0
  let start = blocks[from]?.top ?? 0
  for (let index = from; index < blocks.length; index++) {
    const block = blocks[index]!
    if (block.bottom - start > height(column) && block.top > start) {
      column++
      start = block.top
    }
    out.push({ index, column, y: block.top - start })
  }
  return out
}

/** Places every block, `columns` to a page, the last page's columns evened out. */
export function placeBlocks(blocks: readonly Extent[], firstHeight: number, height: number, columns = COLUMNS): Placed[] {
  const heightOf = (column: number) => (column < columns ? firstHeight : height)
  const placed = fill(blocks, 0, heightOf).map(p => ({ ...p, page: Math.floor(p.column / columns), column: p.column % columns }))
  const last = placed[placed.length - 1]
  if (!last) return []
  const from = placed.findIndex(p => p.page === last.page)
  let low = 0
  let high = heightOf(last.page * columns)
  for (let i = 0; i < 24; i++) {
    const mid = (low + high) / 2
    if (fill(blocks, from, () => mid).at(-1)!.column < columns) high = mid
    else low = mid
  }
  return [...placed.slice(0, from), ...fill(blocks, from, () => high).map(p => ({ ...p, page: last.page }))]
}

// ── A path's outline ─────────────────────────────────────────────────────────

export type PathOp = ['m' | 'l' | 'c', ...number[]] | ['h']

const ARGS: Record<string, number> = { m: 2, l: 2, h: 1, v: 1, c: 6, s: 4, z: 0 }

/** An SVG path's `d` as absolute moves, lines and curves: the commands KaTeX draws with. Throws on any other. */
export function parsePath(d: string): PathOp[] {
  const tokens = d.match(/[a-zA-Z]|[-+]?(?:\d+\.?\d*|\.\d+)(?:e[-+]?\d+)?/g) ?? []
  const out: PathOp[] = []
  let [x, y, startX, startY, controlX, controlY] = [0, 0, 0, 0, 0, 0]
  let command = ''
  for (let i = 0; i < tokens.length;) {
    if (/[a-zA-Z]/.test(tokens[i]!)) command = tokens[i++]!
    const kind = command.toLowerCase()
    const count = ARGS[kind]
    if (count === undefined) throw new Error(`Path command ${command} isn't drawn`)
    if (kind === 'z') {
      out.push(['h']);
      [x, y, controlX, controlY] = [startX, startY, startX, startY]
      continue
    }
    const args = tokens.slice(i, i + count).map(Number)
    if (args.length < count || args.some(Number.isNaN)) throw new Error('Path ends early')
    i += count
    const [dx, dy] = command === kind ? [x, y] : [0, 0]
    if (kind === 'h') { x = args[0]! + dx; out.push(['l', x, y]) }
    else if (kind === 'v') { y = args[0]! + dy; out.push(['l', x, y]) }
    else {
      const p = args.map((n, j) => n + (j % 2 ? dy : dx))
      if (kind === 's') p.unshift(2 * x - controlX, 2 * y - controlY)
      ;[x, y] = p.slice(-2) as [number, number]
      if (p.length === 6) {
        out.push(['c', ...p]);
        [controlX, controlY] = [p[2]!, p[3]!]
        continue
      }
      out.push([kind as 'm' | 'l', ...p])
      if (kind === 'm') { [startX, startY] = [x, y]; command = command === 'm' ? 'l' : 'L' }
    }
    [controlX, controlY] = [x, y]
  }
  return out
}

// ── Reading the sheet the browser drew ───────────────────────────────────────

interface Box { x: number; y: number; w: number; h: number }
type Mark =
  | { kind: 'text'; text: string; font: string; size: number; x: number; baseline: number; width: number }
  | { kind: 'rule'; box: Box }
  | { kind: 'path'; ops: PathOp[]; clip: Box; scaleX: number; scaleY: number; x: number; y: number }

const HELVETICA = { normal: 'Helvetica', bold: 'Helvetica-Bold' }

const FONT_URLS = import.meta.glob<string>('/node_modules/katex/dist/fonts/*.ttf', { query: '?url', import: 'default', eager: true })
const fontUrl = (font: string) => FONT_URLS[`/node_modules/katex/dist/fonts/${font}.ttf`]

/** The file a style is set in: `KaTeX_Main-Bold` for one of KaTeX's own faces, else Helvetica. */
function fontOf(style: CSSStyleDeclaration): string {
  const family = /^["']?(KaTeX_\w+)/.exec(style.fontFamily)?.[1]
  const bold = Number(style.fontWeight) >= 600
  if (!family) return bold ? HELVETICA.bold : HELVETICA.normal
  const italic = style.fontStyle === 'italic'
  const names = [`${bold ? 'Bold' : ''}${italic ? 'Italic' : ''}` || 'Regular', bold ? 'Bold' : 'Regular', 'Regular', 'Italic']
  return names.map(n => `${family}-${n}`).find(fontUrl) ?? HELVETICA.normal
}

const boxOf = (r: DOMRect): Box => ({ x: r.left, y: r.top, w: r.width, h: r.height })

function overlap(a: Box, b: Box): Box {
  const x = Math.max(a.x, b.x)
  const y = Math.max(a.y, b.y)
  return { x, y, w: Math.min(a.x + a.w, b.x + b.w) - x, h: Math.min(a.y + a.h, b.y + b.h) - y }
}

/** How a drawing's own units land on the page: `viewBox` and `preserveAspectRatio`, as the browser applies them. */
function readSvg(svg: SVGSVGElement, clip: Box | null, out: Mark[]) {
  const rect = boxOf(svg.getBoundingClientRect())
  const view = svg.viewBox.baseVal
  if (!rect.w || !rect.h || !view?.width || !view.height) return
  const ratio = svg.getAttribute('preserveAspectRatio') ?? 'xMidYMid meet'
  let scaleX = rect.w / view.width
  let scaleY = rect.h / view.height
  if (!ratio.startsWith('none')) scaleX = scaleY = ratio.includes('slice') ? Math.max(scaleX, scaleY) : Math.min(scaleX, scaleY)
  const share = (axis: string) => (ratio.includes(`${axis}Min`) ? 0 : ratio.includes(`${axis}Max`) ? 1 : 0.5)
  const x = rect.x + (rect.w - view.width * scaleX) * share('x') - view.x * scaleX
  const y = rect.y + (rect.h - view.height * scaleY) * share('Y') - view.y * scaleY
  for (const path of svg.querySelectorAll('path')) {
    out.push({ kind: 'path', ops: parsePath(path.getAttribute('d') ?? ''), clip: clip ? overlap(rect, clip) : rect, scaleX, scaleY, x, y })
  }
}

/** Everything drawn inside `root`, in screen pixels. */
function readMarks(root: Element, ascentOf: (style: CSSStyleDeclaration) => number): Mark[] {
  const out: Mark[] = []
  const range = document.createRange()
  const walk = (el: Element, outer: Box | null) => {
    // KaTeX's copy for screen readers draws nothing.
    if (el.classList.contains('katex-mathml')) return
    if (el instanceof SVGSVGElement) { readSvg(el, outer, out); return }
    const style = getComputedStyle(el)
    if (style.display === 'none') return
    const rect = boxOf(el.getBoundingClientRect())
    const [top, right, bottom, left] = [style.borderTopWidth, style.borderRightWidth, style.borderBottomWidth, style.borderLeftWidth].map(parseFloat) as [number, number, number, number]
    const rule = (box: Box) => { if (box.w > 0 && box.h > 0) out.push({ kind: 'rule', box }) }
    if (top && style.borderTopStyle !== 'none') rule({ ...rect, h: top })
    if (bottom && style.borderBottomStyle !== 'none') rule({ ...rect, y: rect.y + rect.h - bottom, h: bottom })
    if (left && style.borderLeftStyle !== 'none') rule({ ...rect, w: left })
    if (right && style.borderRightStyle !== 'none') rule({ ...rect, x: rect.x + rect.w - right, w: right })
    const clip = style.overflowX === 'hidden' ? (outer ? overlap(outer, rect) : rect) : outer
    for (const child of el.childNodes) {
      if (child instanceof Element) { walk(child, clip); continue }
      if (child.nodeType !== Node.TEXT_NODE) continue
      // `\phantom` is set in no colour at all.
      if (/^(transparent|rgba\(.*, 0\))$/.test(style.color)) continue
      // Word by word, and at a hyphen or a dash, where a line can also break.
      for (const word of child.nodeValue!.matchAll(/[^\s\u200b\u2013\u2014/-]+[\u2013\u2014/-]*|[\u2013\u2014/-]+/g)) {
        range.setStart(child, word.index)
        range.setEnd(child, word.index + word[0].length)
        const at = range.getBoundingClientRect()
        out.push({ kind: 'text', text: word[0], font: fontOf(style), size: parseFloat(style.fontSize), x: at.left, baseline: at.top + at.height * ascentOf(style), width: at.width })
      }
    }
  }
  walk(root, null)
  return out
}

/** Where a font's baseline falls in its line of text, as a share of the height. */
function ascentReader() {
  const context = document.createElement('canvas').getContext('2d')!
  const known = new Map<string, number>()
  return (style: CSSStyleDeclaration) => {
    const font = `${style.fontStyle} ${style.fontWeight} 100px ${style.fontFamily}`
    let share = known.get(font)
    if (share === undefined) {
      context.font = font
      const m = context.measureText('x')
      share = m.fontBoundingBoxAscent / (m.fontBoundingBoxAscent + m.fontBoundingBoxDescent)
      known.set(font, share)
    }
    return share
  }
}

// ── Drawing it ───────────────────────────────────────────────────────────────

async function embedFonts(doc: jsPDF, fonts: Iterable<string>) {
  await Promise.all([...fonts].filter(fontUrl).map(async font => {
    const response = await fetch(fontUrl(font)!)
    if (!response.ok) throw new Error(`${font} didn't load`)
    const bytes = new Uint8Array(await response.arrayBuffer())
    let binary = ''
    for (let i = 0; i < bytes.length; i += 8192) binary += String.fromCharCode(...bytes.subarray(i, i + 8192))
    doc.addFileToVFS(`${font}.ttf`, btoa(binary))
    doc.addFont(`${font}.ttf`, font, 'normal')
  }))
}

function setFont(doc: jsPDF, font: string) {
  if (font === HELVETICA.normal || font === HELVETICA.bold) doc.setFont('helvetica', font === HELVETICA.bold ? 'bold' : 'normal')
  else doc.setFont(font, 'normal')
}

/** Helvetica holds the Latin-1 letters and a few marks; any other accented letter prints without its accent. */
const latin = (text: string) =>
  text.replace(/[^\u0020-\u00ff\u2013\u2014\u2018\u2019\u201c\u201d\u2022\u2026]/g, ch => ch.normalize('NFD').replace(/[\u0300-\u036f]/g, ''))

const BRAND = 'Actuarial Notes'

/** The logo as a data URL, or null: a sheet without it is still a sheet. */
async function loadLogo(): Promise<string | null> {
  try {
    const response = await fetch('/actuarialnotes-logo-black-512.png')
    if (!response.ok) return null
    const blob = await response.blob()
    return await new Promise(resolve => {
      const reader = new FileReader()
      reader.onload = () => resolve(reader.result as string)
      reader.onerror = () => resolve(null)
      reader.readAsDataURL(blob)
    })
  } catch { return null }
}

export interface FormulaPdfInput {
  /** The sheet as the browser laid it out: `[data-formula-paper]`. */
  sheet: HTMLElement
  title: string
  choice: string
  /** The sheet's own address, which the name on every page links to. */
  url: string
  paper: 'letter' | 'a4'
}

export async function makeFormulaPdf({ sheet, title, choice, url, paper }: FormulaPdfInput): Promise<Blob> {
  const { jsPDF } = await import('jspdf')
  const origin = sheet.getBoundingClientRect()
  const ascentOf = ascentReader()

  // A formula takes the headings over it with it.
  const groups: { extent: Extent; marks: Mark[]; objective?: string }[] = []
  let open: (typeof groups)[number] | null = null
  for (const el of sheet.querySelectorAll<HTMLElement>('h2, h3, p, .formula-print-tex')) {
    const rect = el.getBoundingClientRect()
    if (!open) groups.push(open = { extent: { top: (rect.top - origin.top) * PX_TO_PT, bottom: 0 }, marks: [] })
    open.extent.bottom = (rect.bottom - origin.top) * PX_TO_PT
    open.marks.push(...readMarks(el, ascentOf))
    if (el.dataset.objective) open.objective = el.dataset.objective
    if (el.classList.contains('formula-print-tex')) open = null
  }

  const doc = new jsPDF({ unit: 'pt', format: paper, compress: true })
  doc.setCharSpace(0)
  doc.setProperties({ title: `${title}: ${choice}`, author: BRAND, creator: BRAND })
  const logo = await loadLogo()
  await embedFonts(doc, new Set(groups.flatMap(g => g.marks.flatMap(m => (m.kind === 'text' ? [m.font] : [])))))

  const width = doc.internal.pageSize.getWidth()
  const height = doc.internal.pageSize.getHeight()
  const gutter = (width - 2 * MARGIN.side - COLUMNS * COLUMN_WIDTH) / (COLUMNS - 1)
  const columnHeight = height - MARGIN.top - MARGIN.bottom
  const topOf = (page: number) => MARGIN.top + (page === 0 ? TITLE_HEIGHT : 0)
  const placed = placeBlocks(groups.map(g => g.extent), columnHeight - TITLE_HEIGHT, columnHeight)
  const pages = (placed.at(-1)?.page ?? 0) + 1
  for (let i = 1; i < pages; i++) doc.addPage()

  const write = (line: string) => (doc.internal as unknown as { write: (s: string) => void }).write(line)
  const n = (value: number) => value.toFixed(3)

  for (const { index, page, column, y } of placed) {
    const { extent, marks, objective } = groups[index]!
    doc.setPage(page + 1)
    // The viewer cuts its page bar at these.
    if (objective) doc.outline.add(null, objective, { pageNumber: page + 1 })
    const left = MARGIN.side + column * (COLUMN_WIDTH + gutter)
    const toX = (x: number) => left + (x - origin.left) * PX_TO_PT
    const toY = (v: number) => topOf(page) + y + (v - origin.top) * PX_TO_PT - extent.top
    for (const mark of marks) {
      if (mark.kind === 'rule') {
        doc.rect(toX(mark.box.x), toY(mark.box.y), mark.box.w * PX_TO_PT, mark.box.h * PX_TO_PT, 'F')
      } else if (mark.kind === 'text') {
        setFont(doc, mark.font)
        doc.setFontSize(mark.size * PX_TO_PT)
        const text = fontUrl(mark.font) ? mark.text : latin(mark.text)
        // Set to the width the browser gave it: its Helvetica may be another face.
        const spare = (mark.width * PX_TO_PT - doc.getTextWidth(text)) / text.length
        doc.text(text, toX(mark.x), toY(mark.baseline), { charSpace: text.length > 1 ? spare : 0 })
      } else {
        const { clip, scaleX, scaleY } = mark
        if (clip.w <= 0 || clip.h <= 0) continue
        const point = (px: number, py: number) => `${n(toX(mark.x + px * scaleX))} ${n(height - toY(mark.y + py * scaleY))}`
        write(`q ${n(toX(clip.x))} ${n(height - toY(clip.y + clip.h))} ${n(clip.w * PX_TO_PT)} ${n(clip.h * PX_TO_PT)} re W n`)
        for (const [op, ...args] of mark.ops) {
          const points: string[] = []
          for (let i = 0; i < args.length; i += 2) points.push(point(args[i]!, args[i + 1]!))
          write(`${points.join(' ')} ${op}`)
        }
        write('f Q')
      }
    }
  }

  /** The logo and the name, its left edge at `x`, linked to the sheet. Returns its width. */
  const brand = (x: number, baseline: number, size: number) => {
    setFont(doc, HELVETICA.bold)
    doc.setFontSize(size)
    const mark = logo ? size * 1.25 : 0
    const lead = logo ? mark + size * 0.4 : 0
    const w = lead + doc.getTextWidth(BRAND)
    // One copy of the image in the file, whatever the page count.
    if (logo) doc.addImage(logo, 'PNG', x, baseline - size * 0.36 - mark / 2, mark, mark, 'logo')
    doc.text(BRAND, x + lead, baseline)
    doc.link(x, baseline - size, w, size * 1.4, { url })
    return w
  }
  const brandWidth = (size: number) => {
    setFont(doc, HELVETICA.bold)
    doc.setFontSize(size)
    return doc.getTextWidth(BRAND) + (logo ? size * 1.65 : 0)
  }

  const printed = new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })
  for (let page = 0; page < pages; page++) {
    doc.setPage(page + 1)
    const here = placed.filter(p => p.page === page)
    const depth = Math.max(...here.map(p => p.y + groups[p.index]!.extent.bottom - groups[p.index]!.extent.top))
    doc.setDrawColor(187).setLineWidth(0.5)
    for (let c = 1; c <= Math.max(...here.map(p => p.column)); c++) {
      const x = MARGIN.side + c * (COLUMN_WIDTH + gutter) - gutter / 2
      doc.line(x, topOf(page), x, topOf(page) + depth)
    }
    if (page === 0) {
      setFont(doc, HELVETICA.bold)
      doc.setFontSize(13).text(latin(title), MARGIN.side, MARGIN.top + 11)
      const after = MARGIN.side + doc.getTextWidth(latin(title)) + 8
      setFont(doc, HELVETICA.normal)
      doc.setFontSize(8.5).text(latin(choice), after, MARGIN.top + 11)
      brand(width - MARGIN.side - brandWidth(10.5), MARGIN.top + 11, 10.5)
      doc.setDrawColor(0).setLineWidth(1.2).line(MARGIN.side, MARGIN.top + 17, width - MARGIN.side, MARGIN.top + 17)
    }
    const foot = MARGIN.side + brand(MARGIN.side, height - 7 * MM, 7.5)
    setFont(doc, HELVETICA.normal)
    doc.setFontSize(7.5)
    doc.text(latin(` · ${title} · ${choice} · quiz.actuarialnotes.com · ${printed}`), foot, height - 7 * MM)
    doc.text(`${page + 1} of ${pages}`, width - MARGIN.side, height - 7 * MM, { align: 'right' })
  }
  return doc.output('blob')
}
