/**
 * **A workflow, drawn as a board** — the thin adapter that keeps the board on
 * screen while the model behind it is a list of steps (docs/workflows-redesign.md,
 * Phase 1). It lays the steps out from what they use: a column for each step of
 * a chain, a line for each pair of steps a link joins, and a card for each
 * concept page and document a step rests on. Nothing here is stored. Phase 2
 * replaces the board with the list and deletes this file with it.
 */

import { STEP, type Cell } from './workflowGrid'
import { isDocument, runOrder, stepName, uses, type StepKind, type Workflow, type WorkflowStep } from './workflow'

/** What a card is: a step, by its kind, a document (with its table or without), or a concept page. */
export type CardKind = StepKind | 'source' | 'concept'

export const KIND_LABEL: Record<CardKind, string> = {
  source: 'Source',
  data: 'Data',
  tool: 'Calculation',
  concept: 'Concept',
  workflow: 'Workflow',
}

export interface BoardCard extends Cell {
  id: string
  kind: CardKind
  /** The step it draws; none for a concept page or a document with no table. */
  step?: WorkflowStep
  /** The concept page's name, the document's id, or the step's own ref. */
  ref: string
  name: string
}

export interface BoardLine {
  from: string
  to: string
  /** `link`: the second step takes values from the first. `informs`: a page or a document the step rests on. */
  kind: 'link' | 'informs'
}

export interface Board {
  cards: BoardCard[]
  lines: BoardLine[]
}

export const lineKey = (l: Pick<BoardLine, 'from' | 'to'>) => `${l.from}>${l.to}`

/** The card a concept page or a document is drawn as, once however many steps rest on it. */
export const attachedId = (key: 'concepts' | 'documents', ref: string) => `${key}:${ref}`

/** A workflow as cards and lines. `titleOf` names a document by its id in Data Sources. */
export function boardOf(wf: Workflow, titleOf: (ref: string) => string | undefined = () => undefined): Board {
  const cards: BoardCard[] = []
  const lines: BoardLine[] = []
  const places = new Map<string, { col: number; row: number }>()
  const taken = new Set<string>()
  const put = (id: string, col: number, row: number) => {
    places.set(id, { col, row })
    taken.add(`${col},${row}`)
    return { col: col * STEP.cols, row: row * STEP.rows }
  }

  // Each step one column past the furthest it uses, level with it where there is room.
  for (const step of runOrder(wf)) {
    const behind = uses(step).flatMap(id => (places.has(id) ? [{ id, ...places.get(id)! }] : []))
    const last = behind.reduce<{ col: number; row: number } | null>((a, b) => (a && a.col >= b.col ? a : b), null)
    const col = last ? last.col + 1 : 0
    let row = last?.row ?? 0
    while (taken.has(`${col},${row}`)) row++
    cards.push({ id: step.id, kind: isDocument(step) ? 'source' : step.kind, step, ref: step.ref, name: stepName(step), ...put(step.id, col, row) })
    for (const { id } of behind) lines.push({ from: id, to: step.id, kind: 'link' })
  }

  // The pages and documents behind a step sit in front of the first one that rests on them.
  for (const key of ['concepts', 'documents'] as const) {
    for (const step of runOrder(wf)) {
      for (const ref of step[key] ?? []) {
        const id = attachedId(key, ref)
        if (!places.has(id)) {
          const at = places.get(step.id)!
          let off = 0
          while (taken.has(`${at.col - 1},${at.row + off}`)) off = off < 0 ? -off : -off - 1
          const kind = key === 'concepts' ? 'concept' : 'source'
          cards.push({ id, kind, ref, name: kind === 'concept' ? ref : titleOf(ref) ?? 'Source', ...put(id, at.col - 1, at.row + off) })
        }
        lines.push({ from: id, to: step.id, kind: 'informs' })
      }
    }
  }
  return { cards, lines }
}
