// Ami's canvas (docs/classes.md §11.7): the picture a concept is taught over,
// put together as she speaks. Beside the words, the class shows the concept's
// own figure drawn in while she defines it, each formula written up as she
// reads it, the worked example's question set down as she asks it, and each
// line of its working added under it as she says it. Then it clears for the
// next concept.
//
// Nothing here is drawn for the class: the figure is the concept page's own
// (Media/Figures, generated from the vault), and every formula and line of
// working is the page's own LaTeX, read off the clip's read-along. The canvas
// only decides *when* each piece appears, from the recorder's word timings.
// Pure: the drawing is components/ami/ClassCanvas.tsx.

import { blockStart, type ReadAlong, type ReadAlongBlock } from './podcastReadAlong'
import type { InlineToken } from './listenTokens'

export type CanvasCue =
  /** The concept's figure, drawn in from `from` to `to` (track seconds). */
  | { kind: 'figure'; path: string; from: number; to: number }
  /** A formula box, written when it is first read. */
  | { kind: 'formula'; latex: string; at: number }
  /** The worked example's question, in the page's markdown. */
  | { kind: 'given'; markdown: string; at: number }
  /** A line of the example's working: an equation the page writes inline. */
  | { kind: 'step'; latex: string; at: number }

/** A step of the class, as the canvas reads it. */
export interface CanvasStep {
  kind: string
  concept: string | null
  /** Where the step starts on the track, and how long it is. */
  start: number
  seconds: number
  along: ReadAlong | null
}

const FIGURE_RE = /!\[\[(Media\/Figures\/[^\]|#]+\.svg)(?:[|#][^\]]*)?\]\]/

/** The concept's own figure: the first generated figure the page embeds, as a vault path. */
export function pageFigure(markdown: string | null | undefined): string | null {
  const m = markdown ? FIGURE_RE.exec(markdown) : null
  return m ? m[1] : null
}

function blockMarkdown(tokens: readonly InlineToken[]): string {
  return tokens.map(t => (t.type === 'math' ? `$${t.latex}$` : t.text)).join(' ').replace(/\s+([,.;:?!)])/g, '$1')
}

function tokenAt(along: ReadAlong, index: number): number | null {
  const m = along.marks.find(([i]) => i === index)
  return m ? m[1] : null
}

/** An inline equation worth a line of working: it states something equals something. */
export function isWorking(latex: string): boolean {
  return /=/.test(latex) && /\d/.test(latex)
}

/**
 * Every concept's cues, in track seconds and in order. A brief gives the
 * figure (drawn over its title and first sentence) and its formulas; an
 * example gives its question and each line of working. Refreshers and
 * bridges give nothing: the recap's board is the words alone.
 */
export function canvasCues(steps: readonly CanvasStep[], pages: Readonly<Record<string, string | null>>): Map<string, CanvasCue[]> {
  const out = new Map<string, CanvasCue[]>()
  const push = (concept: string, cue: CanvasCue) => out.set(concept, [...(out.get(concept) ?? []), cue])
  for (const s of steps) {
    if (!s.concept || !s.along || (s.kind !== 'brief' && s.kind !== 'example')) continue
    const blocks = s.along.blocks
    const at = (b: ReadAlongBlock) => {
      const t = blockStart(b, s.along!.marks)
      return t == null ? null : s.start + t
    }
    if (s.kind === 'brief') {
      const path = pageFigure(pages[s.concept])
      if (path) {
        // Drawn while she names the concept and says its first sentence.
        const firstBody = blocks.findIndex(b => b.role === 'body')
        const next = firstBody >= 0 ? blocks.slice(firstBody + 1).map(at).find(t => t != null) : null
        const to = next ?? s.start + s.seconds
        push(s.concept, { kind: 'figure', path, from: s.start, to: Math.max(s.start + 0.5, to) })
      }
      for (const b of blocks) {
        if (b.role !== 'formula') continue
        const latex = b.tokens.filter(t => t.type === 'math').map(t => (t as { latex: string }).latex).join(' \\qquad ')
        const t = at(b)
        if (latex && t != null) push(s.concept, { kind: 'formula', latex, at: t })
      }
    } else {
      for (const b of blocks) {
        const t = at(b)
        if (t == null) continue
        if (b.role === 'title') { push(s.concept, { kind: 'given', markdown: blockMarkdown(b.tokens), at: t }); continue }
        if (b.role === 'formula') {
          const latex = b.tokens.filter(x => x.type === 'math').map(x => (x as { latex: string }).latex).join(' \\qquad ')
          if (latex) push(s.concept, { kind: 'formula', latex, at: t })
          continue
        }
        for (const tok of b.tokens) {
          if (tok.type !== 'math' || !isWorking(tok.latex)) continue
          const tt = tokenAt(s.along, tok.index)
          if (tt != null) push(s.concept, { kind: 'step', latex: tok.latex, at: s.start + tt })
        }
      }
    }
  }
  return out
}

/** The canvas at a track time: the cues already said, the figure's share drawn, and the newest cue. */
export function canvasAt(cues: readonly CanvasCue[], time: number): { shown: CanvasCue[]; drawn: number; newest: number } {
  const shown: CanvasCue[] = []
  let drawn = 0
  for (const c of cues) {
    if (c.kind === 'figure') {
      if (time < c.from) continue
      drawn = Math.min(1, (time - c.from) / Math.max(0.001, c.to - c.from))
      shown.push(c)
    } else if (time >= c.at) shown.push(c)
  }
  return { shown, drawn, newest: shown.length - 1 }
}
