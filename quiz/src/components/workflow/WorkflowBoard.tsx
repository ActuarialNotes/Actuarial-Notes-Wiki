import { forwardRef, useCallback, useEffect, useImperativeHandle, useLayoutEffect, useRef, useState } from 'react'
import { BookOpen, Calculator, Database, FileSpreadsheet, Library, Workflow as WorkflowIcon, type LucideIcon } from 'lucide-react'
import { fitView, toScreen, zoomAt, type Insets, type Point, type View } from '@/lib/craftLayout'
import { GRID, NODE, boxes, cellCentre, edgeGeometry } from '@/lib/workflowGrid'
import { CSV_DATA, innerErrors, stepTable, type StepRun, headline } from '@/lib/workflow'
import { KIND_LABEL, lineKey, type Board, type BoardLine, type CardKind } from '@/lib/workflowBoard'
import { formatValue } from '@/lib/tools'
import { flashcardFoilClass } from '@/lib/flashcardFoil'
import type { ConceptLevels } from '@/hooks/useConceptLevels'
import { KIND_TINT } from './kindTint'
import { cn } from '@/lib/utils'

/**
 * **The workflow board** (docs/workflows.md) — Concept Craft's canvas, with the
 * physics taken out: every step is a card, laid out from what it uses
 * (`lib/workflowBoard.ts`), and every pair of steps a link joins an arrow from
 * one card's right edge into the next one's left. The board draws the workflow
 * and doesn't edit it: a link belongs to the input it fills, so it is changed on
 * the step (docs/workflows-redesign.md, Phase 1; Phase 2 replaces the board
 * with a list).
 *
 * - tap a card → `onSelect`;
 * - drag the board, or a card, to pan, pinch or wheel to zoom — the same camera
 *   as Concept Craft's (`lib/craftLayout.ts`).
 */

export interface WorkflowBoardCommands {
  fit: () => void
  zoom: (factor: number) => void
  /** Bring a step into view if it is out of it. */
  reveal: (id: string) => void
}

export interface WorkflowBoardProps {
  /** The open workflow's id: another one is framed afresh. */
  id: string
  board: Board
  runs: Map<string, StepRun>
  levels: ConceptLevels
  /** The card whose panel is open. */
  selected: string | null
  /**
   * Upstream steps whose value the open step is linked to, and which of their
   * headline figures it is (`carriedTile`, -1 for none in particular): drawn on
   * the primary colour, as the linked field is on the open step's card.
   */
  marked: ReadonlyMap<string, number>
  insets: Insets
  onSelect: (id: string) => void
  onBackground: () => void
}

const DRAG_SLOP = 5
const VIEW_MS = 380

const KIND_ICON: Record<CardKind, LucideIcon> = { source: Library, data: Database, tool: Calculator, concept: BookOpen, workflow: WorkflowIcon }
const ACCENT = 'hsl(var(--primary))'

/** A source table's figures still to be read off the document: its blank cells, past the label column. */
function blankCells(table: { rows: string[][] }): number {
  return table.rows.reduce((n, r) => n + r.slice(1).filter(c => c.trim() === '').length, 0)
}

type Gesture =
  /** `card`: the one it started on, opened if the pointer never moved. */
  | { kind: 'pan'; card: string | null; start: Point; startView: View; moved: boolean }
  | { kind: 'pinch'; startDist: number; startMid: Point; startView: View }

function prefersReducedMotion(): boolean {
  return typeof window !== 'undefined' && !!window.matchMedia?.('(prefers-reduced-motion: reduce)').matches
}

const easeOut = (t: number) => 1 - Math.pow(1 - t, 3)

function lineStroke(kind: BoardLine['kind'], lit: boolean): { width: number; color: string; dash?: string } {
  if (lit) return { width: 3, color: ACCENT }
  return kind === 'link'
    ? { width: 2.5, color: 'hsl(var(--foreground) / 0.8)' }
    : { width: 1.5, color: KIND_TINT.concept, dash: '4 5' }
}

export const WorkflowBoard = forwardRef<WorkflowBoardCommands, WorkflowBoardProps>(function WorkflowBoard(
  { id, board, runs, levels, selected, marked, insets, onSelect, onBackground },
  ref,
) {
  const rootRef = useRef<HTMLDivElement>(null)
  const view = useRef<View>({ x: 0, y: 0, k: 1 })
  const size = useRef({ w: 0, h: 0 })
  const gesture = useRef<Gesture | null>(null)
  const pointers = useRef(new Map<number, Point>())
  const viewTween = useRef<{ from: View; to: View; start: number } | null>(null)
  const raf = useRef(0)
  const fitted = useRef(false)
  const [, setFrame] = useState(0)
  const redraw = useCallback(() => setFrame(f => (f + 1) % 1_000_000), [])

  const latest = useRef({ board, insets })
  latest.current = { board, insets }

  const local = useCallback((clientX: number, clientY: number): Point => {
    const rect = rootRef.current?.getBoundingClientRect()
    return { x: clientX - (rect?.left ?? 0), y: clientY - (rect?.top ?? 0) }
  }, [])

  // ── The camera ────────────────────────────────────────────────────────────
  const tick = useCallback(() => {
    raf.current = 0
    const vt = viewTween.current
    if (!vt) return
    const t = Math.min(1, (performance.now() - vt.start) / VIEW_MS)
    const e = easeOut(t)
    view.current = {
      x: vt.from.x + (vt.to.x - vt.from.x) * e,
      y: vt.from.y + (vt.to.y - vt.from.y) * e,
      k: vt.from.k + (vt.to.k - vt.from.k) * e,
    }
    if (t >= 1) viewTween.current = null
    else raf.current = requestAnimationFrame(tick)
    redraw()
  }, [redraw])

  useEffect(() => () => {
    if (raf.current) cancelAnimationFrame(raf.current)
    raf.current = 0
  }, [])

  const moveView = useCallback((to: View) => {
    if (prefersReducedMotion()) {
      view.current = to
      viewTween.current = null
      redraw()
      return
    }
    viewTween.current = { from: view.current, to, start: performance.now() }
    if (!raf.current) raf.current = requestAnimationFrame(tick)
  }, [redraw, tick])

  const fitTo = useCallback((animate: boolean) => {
    const list = boxes(latest.current.board.cards)
    const to = fitView(list, size.current.w, size.current.h, Math.min(48, size.current.w * 0.05), latest.current.insets)
    if (animate) moveView(to)
    else {
      view.current = to
      redraw()
    }
  }, [moveView, redraw])

  useLayoutEffect(() => {
    const el = rootRef.current
    if (!el) return
    const measure = () => {
      const rect = el.getBoundingClientRect()
      size.current = { w: rect.width, h: rect.height }
      if (!fitted.current && rect.width > 0) {
        fitTo(false)
        fitted.current = true
      }
      redraw()
    }
    measure()
    const ro = new ResizeObserver(measure)
    ro.observe(el)
    return () => ro.disconnect()
  }, [fitTo, redraw])

  // A different workflow opened: frame it afresh.
  const shown = useRef(id)
  useEffect(() => {
    if (shown.current === id) return
    shown.current = id
    fitTo(false)
  }, [id, fitTo])

  useEffect(() => {
    const el = rootRef.current
    if (!el) return
    const onWheel = (e: WheelEvent) => {
      e.preventDefault()
      const rect = el.getBoundingClientRect()
      const factor = Math.exp(-e.deltaY * (e.ctrlKey ? 0.01 : 0.0015))
      viewTween.current = null
      view.current = zoomAt(view.current, { x: e.clientX - rect.left, y: e.clientY - rect.top }, factor)
      redraw()
    }
    el.addEventListener('wheel', onWheel, { passive: false })
    return () => el.removeEventListener('wheel', onWheel)
  }, [redraw])

  const reveal = useCallback((card: string) => {
    const node = latest.current.board.cards.find(n => n.id === card)
    if (!node) return
    const c = cellCentre(node)
    const { w, h } = size.current
    const inset = latest.current.insets
    const p = toScreen(view.current, c)
    const k = view.current.k
    const margin = 24
    const inside = p.x - (NODE.w / 2) * k >= inset.left + margin
      && p.x + (NODE.w / 2) * k <= w - inset.right - margin
      && p.y - (NODE.h / 2) * k >= inset.top + margin
      && p.y + (NODE.h / 2) * k <= h - inset.bottom - margin
    if (inside) return
    const nk = Math.max(k, 0.8)
    const cx = inset.left + (w - inset.left - inset.right) / 2
    const cy = inset.top + (h - inset.top - inset.bottom) / 2
    moveView({ k: nk, x: cx - c.x * nk, y: cy - c.y * nk })
  }, [moveView])

  useImperativeHandle(ref, () => ({
    fit: () => fitTo(true),
    zoom: factor => moveView(zoomAt(view.current, { x: size.current.w / 2, y: size.current.h / 2 }, factor)),
    reveal,
  }), [fitTo, moveView, reveal])

  // ── Gestures ──────────────────────────────────────────────────────────────
  const capture = (e: React.PointerEvent) => {
    pointers.current.set(e.pointerId, { x: e.clientX, y: e.clientY })
    rootRef.current?.setPointerCapture(e.pointerId)
  }

  const onPointerDown = (e: React.PointerEvent) => {
    if (e.button !== 0 && e.pointerType === 'mouse') return
    capture(e)
    if (pointers.current.size === 2) {
      const [p, q] = [...pointers.current.values()]
      gesture.current = {
        kind: 'pinch',
        startDist: Math.hypot(p.x - q.x, p.y - q.y),
        startMid: local((p.x + q.x) / 2, (p.y + q.y) / 2),
        startView: view.current,
      }
      return
    }
    viewTween.current = null
    const card = (e.target as Element).closest('[data-workflow-step]')?.getAttribute('data-workflow-step') ?? null
    gesture.current = { kind: 'pan', card, start: { x: e.clientX, y: e.clientY }, startView: view.current, moved: false }
  }

  const onPointerMove = (e: React.PointerEvent) => {
    if (!pointers.current.has(e.pointerId)) return
    pointers.current.set(e.pointerId, { x: e.clientX, y: e.clientY })
    const g = gesture.current
    if (!g) return
    if (g.kind === 'pinch') {
      const [p, q] = [...pointers.current.values()]
      if (!p || !q) return
      const mid = local((p.x + q.x) / 2, (p.y + q.y) / 2)
      const zoomed = zoomAt(g.startView, g.startMid, Math.hypot(p.x - q.x, p.y - q.y) / Math.max(1, g.startDist))
      view.current = { ...zoomed, x: zoomed.x + mid.x - g.startMid.x, y: zoomed.y + mid.y - g.startMid.y }
      redraw()
      return
    }
    const dx = e.clientX - g.start.x
    const dy = e.clientY - g.start.y
    if (!g.moved && Math.hypot(dx, dy) < DRAG_SLOP) return
    g.moved = true
    view.current = { ...g.startView, x: g.startView.x + dx, y: g.startView.y + dy }
    redraw()
  }

  const endGesture = (e: React.PointerEvent, cancelled: boolean) => {
    pointers.current.delete(e.pointerId)
    const g = gesture.current
    if (!g) return
    if (g.kind === 'pinch') {
      if (pointers.current.size === 0) gesture.current = null
      return
    }
    gesture.current = null
    if (cancelled || g.moved) redraw()
    else if (g.card) onSelect(g.card)
    else onBackground()
  }

  // ── Drawing ───────────────────────────────────────────────────────────────
  const v = view.current
  const g = gesture.current
  const k = v.k
  const byId = new Map(board.cards.map(c => [c.id, c]))
  const isLit = (l: BoardLine) => !!selected && (l.from === selected || l.to === selected)

  return (
    <div
      ref={rootRef}
      data-press="none"
      className="craft-floor relative h-full w-full touch-none select-none overflow-hidden"
      style={{
        // The floor's dots are the grid the cards are laid out on.
        backgroundSize: `${GRID * k}px ${GRID * k}px`,
        backgroundImage: 'radial-gradient(hsl(var(--muted-foreground) / 0.3) 1px, transparent 1px)',
        backgroundPosition: `${v.x - 1}px ${v.y - 1}px`,
        cursor: g?.kind === 'pan' && g.moved ? 'grabbing' : undefined,
      }}
      onPointerDown={onPointerDown}
      onPointerMove={onPointerMove}
      onPointerUp={e => endGesture(e, false)}
      onPointerCancel={e => endGesture(e, true)}
      data-testid="workflow-board"
    >
      <div className="absolute left-0 top-0 origin-top-left" style={{ transform: `translate(${v.x}px, ${v.y}px) scale(${k})` }}>
        <svg className="pointer-events-none absolute left-0 top-0 overflow-visible" width={1} height={1} aria-hidden="true">
          {board.lines.map(l => {
            const from = byId.get(l.from)
            const to = byId.get(l.to)
            if (!from || !to) return null
            const lit = isLit(l)
            const { width, color, dash } = lineStroke(l.kind, lit)
            const { d, end } = edgeGeometry(from, to)
            return (
              <g key={lineKey(l)} opacity={selected && !lit ? 0.35 : 1} data-testid="workflow-line" data-kind={l.kind}>
                <path d={d} fill="none" stroke={color} strokeWidth={width} strokeDasharray={dash} strokeLinecap="round" />
                <path d={`M${end.x - 9} ${end.y - 5.5} L${end.x} ${end.y} L${end.x - 9} ${end.y + 5.5} Z`} fill={color} />
              </g>
            )
          })}
        </svg>

        {board.cards.map(card => {
          const c = cellCentre(card)
          const isSelected = selected === card.id
          const { step, name } = card
          const Icon = card.ref === CSV_DATA ? FileSpreadsheet : KIND_ICON[card.kind]
          const run = runs.get(card.id)
          // A step the open one is linked to shows the figure it carries, on the link's colour.
          const markedTile = marked.get(card.id)
          const isMarked = markedTile !== undefined
          const tile = headline(run)?.tiles[markedTile !== undefined && markedTile >= 0 ? markedTile : 0]
          const nested = card.kind === 'workflow'
          const stuck = nested ? innerErrors(run) : 0
          const table = step && stepTable(step)
          const blanks = card.kind === 'source' && table ? blankCells(table) : 0
          const concept = card.kind === 'concept'
          return (
            <div
              key={card.id}
              className="absolute left-0 top-0 z-10"
              style={{
                width: NODE.w,
                height: NODE.h,
                transform: `translate(${c.x - NODE.w / 2}px, ${c.y - NODE.h / 2}px)`,
              }}
            >
              <button
                type="button"
                data-sound="none"
                data-workflow-step={card.id}
                data-kind={card.kind}
                // Pointer taps resolve in the board's pointerup; this is the keyboard's way in.
                onClick={e => {
                  if (e.detail !== 0) return
                  onSelect(card.id)
                }}
                aria-current={isSelected ? 'true' : undefined}
                aria-label={`${KIND_LABEL[card.kind]}: ${name}${tile ? `, ${tile.label} ${formatValue(tile.value, tile.unit)}` : ''}`}
                className={cn(
                  'relative flex h-full w-full flex-col justify-between overflow-hidden rounded-xl py-2 pl-3.5 pr-4 text-left transition-[transform,border-color] duration-150',
                  'bg-ground text-foreground focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring',
                  isSelected ? 'border-[1.5px] border-foreground' : 'border border-border hover:border-foreground',
                  concept && flashcardFoilClass(levels.isCollected(card.ref), levels.levelOf(card.ref), { tile: true }),
                  isSelected && 'outline outline-2 outline-offset-2 outline-primary',
                )}
                // A sub-workflow is a stack: a second outline offset behind it, not a shadow.
                style={nested ? { boxShadow: '4px 4px 0 -1px hsl(var(--ground)), 4px 4px 0 0 hsl(var(--border))' } : undefined}
              >
                <span className="absolute inset-y-0 left-0 w-1" style={{ background: KIND_TINT[card.kind] }} aria-hidden />
                <span className="flex items-center gap-1.5 text-[13px] font-semibold leading-none text-foreground">
                  <Icon className="h-3.5 w-3.5 shrink-0" style={{ color: KIND_TINT[card.kind] }} aria-hidden />
                  {KIND_LABEL[card.kind]}
                </span>
                <span className="line-clamp-2 text-[13px] font-semibold leading-tight">{name}</span>
                {run?.error ? (
                  <span className="truncate text-[13px] font-semibold text-foreground">{nested ? run.error : 'Needs input'}</span>
                ) : blanks > 0 ? (
                  <span className="truncate text-[13px] font-semibold text-foreground" data-testid="workflow-source-blanks">
                    {blanks} {blanks === 1 ? 'figure' : 'figures'} to fill in
                  </span>
                ) : table ? (
                  <span className="truncate text-[13px] tabular-nums text-foreground">
                    {table.rows.length} {table.rows.length === 1 ? 'row' : 'rows'} · {table.columns.length} columns
                  </span>
                ) : !tile && stuck > 0 ? (
                  <span className="truncate text-[13px] font-semibold text-foreground">{stuck} {stuck === 1 ? 'step needs' : 'steps need'} input</span>
                ) : tile ? (
                  <span className="truncate text-[13px] tabular-nums text-foreground" data-testid="workflow-step-value">
                    {tile.symbol} ={' '}
                    <span
                      className={cn('font-semibold text-foreground', isMarked && 'rounded bg-primary px-1 py-px text-primary-foreground')}
                      data-testid={isMarked ? 'workflow-step-linked' : undefined}
                    >
                      {formatValue(tile.value, tile.unit)}
                    </span>
                  </span>
                ) : step?.note ? (
                  <span className="truncate text-[13px] text-foreground">{step.note}</span>
                ) : (
                  <span className="h-[14px]" aria-hidden />
                )}
              </button>
            </div>
          )
        })}
      </div>
    </div>
  )
})
