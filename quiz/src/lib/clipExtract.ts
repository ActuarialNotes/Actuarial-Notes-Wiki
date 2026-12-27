// The DOM half of the clipping tool (docs/actuarial-tools.md §20): what lies
// under a box the reader drew. Three kinds of thing are read:
//
//   text on the page   every word whose middle is in the box (a Range per
//                      word), with a formula read as its TeX, not its glyphs
//   a clip source      an element that knows its own words better than the
//                      DOM does: the PDF reader's page is a canvas, and it
//                      registers its text runs here (`registerClipSource`)
//   pictures           the part of every canvas and image under the box,
//                      drawn onto one picture
//
// The pure work (lines, tables, figures) is `lib/clip.ts`.

import { intersects, wordInside, type ClipRect, type ClipWord } from './clip'
import type { ClipSource } from './clipStore'

/** What a registered element can say about the part of it under a box. */
export interface ClipSourceReader {
  /** The words under the box, in viewport coordinates. */
  words: (box: ClipRect) => Promise<ClipWord[]>
  /** Where the words come from (a PDF's title and page). */
  source?: () => Partial<ClipSource>
}

const sources = new Map<Element, ClipSourceReader>()

/** Register an element that reads its own words (a PDF page). Returns the way to take it off. */
export function registerClipSource(el: Element, reader: ClipSourceReader): () => void {
  sources.set(el, reader)
  return () => {
    if (sources.get(el) === reader) sources.delete(el)
  }
}

/** Anything marked with this is never clipped: the clipping tool's own layer. */
export const CLIP_IGNORE = 'data-clip-ignore'

const asRect = (r: DOMRect): ClipRect => ({ x: r.left, y: r.top, w: r.width, h: r.height })

function visible(el: Element): boolean {
  if (el.closest(`[${CLIP_IGNORE}]`)) return false
  const style = getComputedStyle(el)
  return style.visibility !== 'hidden' && style.display !== 'none' && Number(style.opacity) > 0
}

/** The formula's TeX, from the annotation KaTeX writes beside what it draws. */
function texOf(katex: Element): string | null {
  const tex = katex.querySelector('annotation[encoding="application/x-tex"]')?.textContent?.trim()
  return tex ? `$${tex}$` : null
}

/** The words of the page's own text under the box. */
function domWords(box: ClipRect, skip: (node: Node) => boolean): ClipWord[] {
  const out: ClipWord[] = []
  for (const k of Array.from(document.querySelectorAll('.katex'))) {
    if (!visible(k)) continue
    const r = asRect((k.querySelector('.katex-html') ?? k).getBoundingClientRect())
    if (r.w && wordInside(r, box)) {
      const tex = texOf(k)
      if (tex) out.push({ text: tex, ...r })
    }
  }
  const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT)
  const range = document.createRange()
  for (let node = walker.nextNode(); node; node = walker.nextNode()) {
    const text = node.textContent ?? ''
    if (!text.trim()) continue
    const parent = node.parentElement
    if (!parent || skip(node)) continue
    // A formula is read whole, as its TeX, above.
    if (parent.closest('.katex')) continue
    if (parent.closest('script, style, noscript')) continue
    range.selectNodeContents(node)
    const whole = range.getBoundingClientRect()
    if (!whole.width || !intersects(asRect(whole), box)) continue
    if (!visible(parent)) continue
    const re = /\S+/g
    let m: RegExpExecArray | null
    while ((m = re.exec(text))) {
      range.setStart(node, m.index)
      range.setEnd(node, m.index + m[0].length)
      // A word broken over two lines has two boxes; its first is where it starts.
      const r = range.getClientRects()[0] ?? range.getBoundingClientRect()
      if (r && r.width && wordInside(asRect(r), box)) out.push({ text: m[0], ...asRect(r) })
    }
  }
  return out
}

/** The registered elements under the box, frontmost last. */
function sourcesUnder(box: ClipRect): [Element, ClipSourceReader][] {
  return [...sources].filter(([el]) => el.isConnected && visible(el) && intersects(asRect(el.getBoundingClientRect()), box))
}

/** The biggest side a clip's picture is kept at, in pixels. */
const PICTURE_MAX = 1600

/**
 * A picture of the box: the part of every canvas and image under it, drawn in
 * page order on the page's own ground. Null when there was nothing to draw, or
 * when every picture under it came from another site and can't be read.
 */
function picture(box: ClipRect): string | null {
  const els = Array.from(document.querySelectorAll('canvas, img')).filter(
    el => visible(el) && intersects(asRect(el.getBoundingClientRect()), box),
  ) as (HTMLCanvasElement | HTMLImageElement)[]
  if (!els.length) return null
  const ratio = Math.min(window.devicePixelRatio || 1, 2, PICTURE_MAX / Math.max(box.w, box.h))
  const out = document.createElement('canvas')
  out.width = Math.max(1, Math.round(box.w * ratio))
  out.height = Math.max(1, Math.round(box.h * ratio))
  const ctx = out.getContext('2d')
  if (!ctx) return null
  ctx.fillStyle = getComputedStyle(document.body).backgroundColor || '#fff'
  ctx.fillRect(0, 0, out.width, out.height)
  let drew = false
  for (const el of els) {
    const r = el.getBoundingClientRect()
    const natW = el instanceof HTMLCanvasElement ? el.width : el.naturalWidth
    const natH = el instanceof HTMLCanvasElement ? el.height : el.naturalHeight
    if (!natW || !natH || !r.width || !r.height) continue
    // The overlap of the element and the box, in screen pixels, then in the element's own.
    const x0 = Math.max(r.left, box.x)
    const y0 = Math.max(r.top, box.y)
    const x1 = Math.min(r.right, box.x + box.w)
    const y1 = Math.min(r.bottom, box.y + box.h)
    if (x1 <= x0 || y1 <= y0) continue
    const sx = ((x0 - r.left) / r.width) * natW
    const sy = ((y0 - r.top) / r.height) * natH
    const sw = ((x1 - x0) / r.width) * natW
    const sh = ((y1 - y0) / r.height) * natH
    try {
      ctx.drawImage(el, sx, sy, sw, sh, (x0 - box.x) * ratio, (y0 - box.y) * ratio, (x1 - x0) * ratio, (y1 - y0) * ratio)
      drew = true
    } catch {
      // An image that hasn't decoded: nothing to draw.
    }
  }
  if (!drew) return null
  try {
    const png = out.toDataURL('image/png')
    // A photograph is far smaller as a JPEG; a page of text is sharper as a PNG.
    return png.length > 600_000 ? out.toDataURL('image/jpeg', 0.85) : png
  } catch {
    // A picture from another site taints the canvas, which then can't be read.
    return null
  }
}

export interface ClipCapture {
  words: ClipWord[]
  image: string | null
  source: ClipSource
}

/** Everything under the box: its words, its picture, and where it was taken. */
export async function captureBox(box: ClipRect): Promise<ClipCapture> {
  const under = sourcesUnder(box)
  const covered = under.map(([el]) => el)
  // Text the page draws over a registered element is read from the element itself.
  const words = domWords(box, node => covered.some(el => el.contains(node)))
  let extra: Partial<ClipSource> = {}
  for (const [, reader] of under) {
    try {
      words.push(...(await reader.words(box)))
      extra = { ...extra, ...reader.source?.() }
    } catch {
      // A page that can't be read gives no words; its picture is still taken.
    }
  }
  const title = extra.title ?? document.title.replace(/\s*[·|–-]\s*Actuarial Notes\s*$/i, '').trim()
  return {
    words,
    image: picture(box),
    source: { path: location.pathname + location.search, ...extra, title: title || 'Actuarial Notes' },
  }
}
