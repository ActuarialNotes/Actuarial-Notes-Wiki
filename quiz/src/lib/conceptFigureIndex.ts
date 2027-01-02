// Which concepts have a picture, for the places that show one beside a
// concept's name without opening its page (Today's level squares). Worked out
// at build time from the concept pages (`virtual:concept-figures`), so nothing
// asks the server for a figure that was never drawn.
//
// Relative imports only: the vite config reads this file.

import { vaultMediaUrl } from './vaultAssets'

/** A concept's lower-cased name to its figure's file name in `Media/Figures/`. */
export type ConceptFigureIndex = Record<string, string>

const FIGURE_RE = /!\[\[Media\/Figures\/([^\]|#]+\.svg)\s*(?:\|[^\]]*)?\]\]/i

/** The index of a set of concept pages: each one's first generated figure. */
export function buildConceptFigureIndex(pages: Iterable<readonly [name: string, markdown: string]>): ConceptFigureIndex {
  const index: ConceptFigureIndex = {}
  for (const [name, markdown] of pages) {
    const file = FIGURE_RE.exec(markdown)?.[1].trim()
    if (file) index[name.toLowerCase()] = file
  }
  return index
}

/** Where a concept's figure is served from, or null for a concept with none. */
export function conceptFigureSrc(index: ConceptFigureIndex, name: string): string | null {
  const file = index[name.toLowerCase()]
  return file ? vaultMediaUrl(`Media/Figures/${file}`) ?? null : null
}

/** How tall a figure is beside a name when there is room, and the least worth drawing. */
const FIGURE_MAX = 200
const FIGURE_MIN = 96

/**
 * How big to draw a figure in `room` pixels: shrunk near the top of the
 * window, and 0 (the name alone) once it would be too small to read.
 */
export function hoverFigureSize(room: number): number {
  const size = Math.min(FIGURE_MAX, Math.floor(room))
  return size >= FIGURE_MIN ? size : 0
}
