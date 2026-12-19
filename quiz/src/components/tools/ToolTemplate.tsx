// The **tool template**: one tool on its own page, and the shape every tool's
// page draws (`ToolCard` remains for the cards embedded in a workflow step and
// a source sheet). Since 2026-12-19 it is the simplified page
// (docs/tool-template-v4.md), the same for a calculator and a Data Source:
//
//   the answer        its label, one big figure, the other figures on one
//                     line under it, with More (⋯) beside the label. Scrolled
//                     away, the answer rides in the page's title strip.
//   the picture       the tool's live figure
//   the inputs        choices first (one can change what a grid means), then
//                     the grids, then one line per number: the row opens its
//                     slider in place, the number opens the keypad sheet. An
//                     open row of a tool that can solve for it offers "Solve
//                     for this instead". A chip only on a value that isn't
//                     the default.
//   the full table    folded, for a tool whose result is a table
//   Use in            one row per tool that takes this one's result
//
// Everything else is in the More sheet (`ToolMoreSheet`): Learn the method,
// the working, what the tool reads and was tested against, where it sits in
// its chain, the copy and download actions and Start again.

import { useEffect, useRef, useState, type ReactNode } from 'react'
import { noteSticker } from '@/lib/stickerStore'
import { STICKERS_ENABLED } from '@/lib/featureFlags'
import { useNavigate } from 'react-router-dom'
import { ChevronDown, ChevronRight, Landmark, MoreHorizontal, AlertTriangle, Undo2 } from 'lucide-react'
import {
  figuresFor,
  filedPlace,
  formatValue,
  periodLabel,
  toolPath,
  toolSlug,
  type BankFigure,
  type ChoiceField,
  type DateField,
  type NumberField,
  type ToolResult,
  type ToolSpec,
  type NumberUnit,
} from '@/lib/tools'
import { examAccentStyle } from '@/lib/examColors'
import {
  columnSource,
  fills,
  handoffValue,
  inputGroups,
  ownChip,
  publishedLabel,
  scalarSource,
  fieldText,
  solveChoices,
  tilesInOrder,
  triangleLabel,
  type Neighbour,
  type ScalarField,
  type ValueSource,
} from '@/lib/toolTemplate'
import { pendingFiguresFor } from '@/lib/toolBank'
import { lastRun } from '@/lib/toolRuns'
import { recordRecent } from '@/lib/toolRecent'
import { SegmentedControl } from '@/components/ui/SegmentedControl'
import { cn } from '@/lib/utils'
import { CheckMark } from '@/components/CheckMark'
import { OUTLINE_TILE } from '@/components/ui/OutlineCard'
import type { MasteryState } from '@/lib/mastery'
import { FactorSelection } from './FactorSelection'
import { FigureDetails, FigureLine, LinkDetails } from './FigureNote'
import { ToolFigure } from './ToolFigure'
import { SourceSheet } from './SourceSheet'
import { EditableTable, ResultTableView, TriangleGrid, type DraftRow, type DraftTriangle } from './ToolGrid'
import { SourceTag } from './SourceTag'
import { UseIn } from './ToolNeighbours'
import { CapitalCard } from './LedgerParts'
import { ChoiceSheet, NumberSheet } from './ValueSheet'
import { ToolMoreSheet } from './ToolMoreSheet'
import { useToolCard, type ToolCardModel } from './useToolCard'
import { isSliderDetent } from '@/lib/distributionPlot'
import { playSound } from '@/lib/soundEngine'

/** What the page's title strip shows once the answer card has scrolled away. */
export interface PinnedAnswer {
  symbol: string
  value: string
}

/** A choice short enough to sit beside its label as a segmented control. */
const segmented = (f: ChoiceField) => f.options.length <= 3 && f.options.reduce((n, o) => n + o.label.length, 0) <= 20

/** What is open in place under a row: its figure's or link's details, or the list of figures it could take. */
type Note = { key: string; kind: 'figure' | 'link' | 'list' } | null

export function ToolTemplate({
  spec,
  initialInput,
  sender,
  onOpenMethod,
  persist = false,
  examKey,
  methodLevel,
  methodToday = false,
  onPinAnswer,
}: {
  spec: ToolSpec
  initialInput?: unknown
  /** The slug of the tool that sent this run, whose values arrive linked. */
  sender?: string | null
  onOpenMethod?: () => void
  persist?: boolean
  /** The exam that first teaches the method (`lib/toolExam.ts`), whose colour the sheets take; null draws them neutral. */
  examKey: string | null
  /** The reader's level on the tool's concept, drawn on the More sheet's "Learn the method" row. */
  methodLevel?: MasteryState
  /** The tool's concept is in today's study plan: its square wears the plan's outline. */
  methodToday?: boolean
  /** Told the answer while it is scrolled out of view, and null once it is back. */
  onPinAnswer?: (answer: PinnedAnswer | null) => void
}) {
  const m = useToolCard({ spec, initialInput, onOpenMethod, persist, sender })
  const navigate = useNavigate()
  // A tool opened counts for its sticker (lib/stickerStore.ts).
  useEffect(() => { if (STICKERS_ENABLED) noteSticker('tools') }, [spec.id])
  const accent = examKey ? examAccentStyle(examKey) : undefined
  const [editing, setEditing] = useState<string | null>(null)
  const [note, setNote] = useState<Note>(null)
  const [more, setMore] = useState(false)
  // Which way each triangle is shown (cumulative or incremental), for its name.
  const [triModes, setTriModes] = useState<Record<string, 'cumulative' | 'incremental'>>({})
  // The one row whose slider is open in place.
  const [sliding, setSliding] = useState<string | null>(null)
  const toggle = (key: string, kind: NonNullable<Note>['kind']) => setNote(n => (n?.key === key && n.kind === kind ? null : { key, kind }))
  // What the tool solves for is chosen on the input that would become the answer.
  const solve = solveChoices(spec)
  const solving = solve ? String(m.draft[solve.key] ?? solve.fallback) : null
  const { choices, inputs } = inputGroups(m.scalars.filter(f => f.key !== spec.solveFor))
  const grids = m.triangles.length + m.tables.length + (m.grid ? 1 : 0) > 0
  const tiles = m.result ? tilesInOrder(spec.id, m.result.tiles) : []
  const lead = tiles[0]

  // The answer rides in the title strip while it is off screen.
  const answerRef = useRef<HTMLDivElement>(null)
  const [answerHidden, setAnswerHidden] = useState(false)
  useEffect(() => {
    const el = answerRef.current
    if (!el || typeof IntersectionObserver === 'undefined') return
    // The page's sticky search bar covers the top of the window, so the
    // answer counts as gone once it slides under the bar, not off the screen.
    const bar = document.querySelector<HTMLElement>('[data-floating-search]')
    const top = Math.round(bar?.getBoundingClientRect().height ?? 0)
    const io = new IntersectionObserver(
      ([e]) => setAnswerHidden(!e.isIntersecting && e.boundingClientRect.top < top),
      { rootMargin: `-${top}px 0px 0px 0px` },
    )
    io.observe(el)
    return () => io.disconnect()
  }, [])
  // A tool page remembers its answer for the catalogue's recent tools.
  const leadText = lead && !m.stale ? formatValue(lead.value, lead.unit) : null
  useEffect(() => {
    if (persist && leadText) recordRecent(toolSlug(spec), leadText)
  }, [persist, leadText, spec])
  const pinned = answerHidden && lead ? `${lead.symbol}\u0000${formatValue(lead.value, lead.unit)}` : null
  useEffect(() => {
    if (!onPinAnswer) return
    if (!pinned) onPinAnswer(null)
    else {
      const [symbol, value] = pinned.split('\u0000')
      onPinAnswer({ symbol, value })
    }
  }, [pinned, onPinAnswer])
  useEffect(() => () => onPinAnswer?.(null), [onPinAnswer])

  const sourceOf = (f: ScalarField): ValueSource => {
    const fig = f.kind === 'number' ? m.drawnFigure(f) : null
    const cell = f.kind === 'number' ? m.drawnFiling(f) : null
    return scalarSource({
      touched: m.touched(f),
      published: fig ? { label: publishedLabel(fig), checked: fig.verdict === 'verified', figure: fig.id } : null,
      filed: cell ? {
        label: `OSFI · ${cell.source.name}, ${periodLabel(cell.source.period)} · line ${cell.source.line}`,
        title: `As filed with OSFI: ${filedPlace(cell.source)}, "${cell.source.label}" (${cell.source.address}, ${cell.source.units}). ${cell.source.attribution}`,
      } : null,
      origin: m.origins[f.key],
      value: m.draft[f.key],
    })
  }

  const openTool = (n: Neighbour) => navigate(toolPath(n.tool))
  const rowFor = (f: ScalarField) => (
    <InputRow
      key={f.key}
      model={m}
      field={f}
      open={sliding === f.key}
      onSlide={() => setSliding(k => (k === f.key ? null : f.key))}
      source={sourceOf(f)}
      note={note?.key === f.key ? note.kind : null}
      onToggle={kind => toggle(f.key, kind)}
      onEdit={() => setEditing(f.key)}
      onOpenTool={openTool}
      onSolve={solve && solve.byField[f.key] ? () => { m.set(solve.key, solve.byField[f.key]); setSliding(null) } : undefined}
    />
  )
  // An answer no input stands for (a loan's balance) is offered as a row of its own.
  const looseSolves = solve ? solve.loose.filter(o => o.value !== solving) : []
  const group = (fields: ScalarField[], tail?: ReactNode) =>
    fields.length || tail ? <Group>{fields.map(rowFor)}{tail}</Group> : null
  const solveRows = looseSolves.length > 0 && solve ? looseSolves.map(o => (
    <button
      key={o.value}
      type="button"
      onClick={() => m.set(solve.key, o.value)}
      className="flex min-h-[52px] w-full items-center justify-between gap-3 px-4 text-left text-[16px] font-semibold transition-colors hover:bg-foreground/5"
      data-testid="tool-solve-loose"
    >
      Solve for {o.label.toLowerCase()} instead
      <ChevronRight className="h-4 w-4 shrink-0" aria-hidden />
    </button>
  )) : null
  const editField = editing ? m.scalars.find(f => f.key === editing) : undefined
  const notation = m.result ? spec.notation(m.result.input) : null
  const table = !m.grid && spec.view === 'table' ? m.result?.table : undefined

  /** A grid column's chip: only for a column not at its default (provenance by exception). */
  const columnChip = (rows: DraftRow[] | undefined, defaults: DraftRow[], tableKey: string, key: string) => {
    const source = columnSource(rows, defaults, key, m.origins[`${tableKey}.${key}`])
    return source.kind === 'default' ? null : <SourceTag className="max-w-[7rem]" source={source} />
  }
  return (
    <div className="space-y-4" style={accent} data-testid="tool-card" data-template>
      <section data-testid="tool-answer">
        <div className="flex min-h-11 items-center gap-2">
          <p className="min-w-0 flex-1 text-[15px] text-foreground" data-testid="tool-answer-label">{lead ? lead.label : ''}</p>
          {m.undo && (
            <button
              type="button"
              onClick={m.undoReset}
              className="inline-flex h-9 shrink-0 items-center gap-1.5 rounded-full border-[1.5px] border-foreground px-3 text-sm font-medium hover:bg-foreground/5"
              data-testid="tool-undo-reset"
            >
              <Undo2 className="h-4 w-4" aria-hidden /> Undo
            </button>
          )}
          <button
            type="button"
            onClick={() => setMore(true)}
            aria-label="More"
            aria-haspopup="dialog"
            className="-mr-2 inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full text-foreground hover:bg-foreground/5"
            data-testid="tool-more"
          >
            <MoreHorizontal className="h-6 w-6" aria-hidden />
          </button>
        </div>
        {m.result && lead && (
          <div ref={answerRef} className={cn(m.stale && 'opacity-50')}>
            <p className="break-words text-[52px] font-bold leading-[1.05] tracking-tight tabular-nums" data-testid="tool-tile">{formatValue(lead.value, lead.unit)}</p>
            {/* A span's length is drawn by the figure under it; it isn't said twice. */}
            {tiles.length > 1 && (
              <p className="mt-1.5 text-[15px] leading-snug text-foreground">
                {tiles.slice(1).filter(t => !(t.unit === 'years' && m.figure?.kind === 'span')).map((t, k) => (
                  <span key={t.symbol + t.label}>
                    {k > 0 && ' · '}
                    {t.label} <b className="font-semibold tabular-nums" data-testid="tool-tile">{formatValue(t.value, t.unit)}</b>
                  </span>
                ))}
              </p>
            )}
          </div>
        )}
        {m.result && !m.stale && <FiledAnswerLine result={m.result} />}
        {m.figure && (
          <div className={cn('-mx-1 pt-3', m.stale && 'opacity-50')}>
            <ToolFigure figure={m.figure} onDrag={m.dragTo} height={150} />
          </div>
        )}
      </section>

      {m.looseError && <p role="alert" className="text-sm text-destructive">{m.looseError}</p>}
      {!m.stale && m.result?.warnings.filter(w => !m.shownUnderField.has(w)).map(w => (
        // A warning is words, not a hue (style guide §13.3): the icon and the weight say it.
        <p key={w} className="flex items-start gap-1.5 text-sm font-medium text-foreground">
          <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden />
          <span className="min-w-0">{w}</span>
        </p>
      ))}

      {m.result && !m.stale && <CapitalCard result={m.result} />}
      {/* Choices first: one can change which inputs, and what the grid means (Claims: reported or paid). */}
      {grids && group(choices)}

      {m.triangles.map(t => (
        <section key={t.key} className="space-y-1.5" aria-label={t.label} data-field={t.key}>
          {m.labelled ? null : <GroupLabel>{triangleLabel(t.label, triModes[t.key])}</GroupLabel>}
          <div className={cn(m.errorAt(t.key) && 'rounded-lg ring-2 ring-destructive/70')}>
            <TriangleGrid
              value={m.valueOf(t) as DraftTriangle}
              onChange={v => m.set(t.key, v)}
              title={m.labelled ? <span className="text-sm font-semibold">{triangleLabel(t.label, triModes[t.key])}</span> : null}
              onModeChange={mode => setTriModes(s => ({ ...s, [t.key]: mode }))}
            />
          </div>
          {m.touched(t) && <SourceTag source={{ kind: 'yours' }} />}
          {m.errorAt(t.key) && <p role="alert" className="text-sm text-destructive">{m.errorAt(t.key)}</p>}
        </section>
      ))}
      {m.tables.map(t => (
        <section key={t.key} className="space-y-1.5" aria-label={t.label} data-field={t.key}>
          <GroupLabel>{t.label}</GroupLabel>
          <EditableTable
            field={t}
            rows={m.valueOf(t) as DraftRow[]}
            onChange={rows => m.set(t.key, rows)}
            headerNote={key => columnChip(m.draft[t.key] as DraftRow[] | undefined, t.default, t.key, key)}
          />
          {m.errorAt(t.key) && <p role="alert" className="text-sm text-destructive">{m.errorAt(t.key)}</p>}
        </section>
      ))}
      {m.grid && (
        <section className="space-y-1.5" aria-label={m.grid.label} data-field={m.grid.key}>
          {(m.labelled || !m.scalars.length) && <GroupLabel>{m.grid.label}</GroupLabel>}
          <div className={cn(m.errorAt(m.grid.key) && 'rounded-lg ring-2 ring-destructive/70')}>
            <EditableTable
              field={m.grid}
              rows={m.valueOf(m.grid) as DraftRow[]}
              result={m.stale ? undefined : m.result?.table}
              onChange={rows => m.set(m.grid!.key, rows)}
              toolId={spec.id}
              onFillFrom={(key, source) => m.fillFrom(m.grid!, key, source)}
              headerNote={key => columnChip(m.draft[m.grid!.key] as DraftRow[] | undefined, m.grid!.default, m.grid!.key, key)}
            />
          </div>
          {m.errorAt(m.grid.key) && <p role="alert" className="text-sm text-destructive">{m.errorAt(m.grid.key)}</p>}
        </section>
      )}
      {m.selecting && m.result && !m.stale && (
        <FactorSelection
          input={m.result.input}
          intervals={m.result.values.intervals as string[]}
          averages={m.result.values.averages as (number | null)[]}
          selections={m.selections}
          onSelect={m.setSelections}
        />
      )}

      {grids ? group(inputs, solveRows) : group([...choices, ...inputs], solveRows)}

      {table && (
        <details className={cn(OUTLINE_TILE, 'group overflow-hidden', m.stale && 'opacity-50')} data-testid="tool-full-table">
          <summary className="flex min-h-[52px] cursor-pointer list-none items-center justify-between gap-3 px-4 text-[16px] font-semibold hover:bg-foreground/5 [&::-webkit-details-marker]:hidden">
            {spec.resultLabel ?? 'Full table'}
            <span className="flex items-center gap-2 font-normal tabular-nums">
              {table.rows.length} {table.rows.length === 1 ? 'row' : 'rows'}
              <ChevronRight className="h-4 w-4 shrink-0 transition-transform group-open:rotate-90" aria-hidden />
            </span>
          </summary>
          <div className="border-t border-border p-2">
            <ResultTableView table={table} fold />
          </div>
        </details>
      )}

      <UseIn neighbours={m.neighbours.after} ready={n => m.buildFor(n.handoff) !== null} onSend={m.sendTo} picked={m.picked} />

      {more && (
        <ToolMoreSheet
          model={m}
          notation={notation}
          onOpenMethod={onOpenMethod}
          methodLevel={methodLevel}
          methodToday={methodToday}
          onClose={() => setMore(false)}
        />
      )}
      {editField?.kind === 'number' && (
        <NumberSheet
          field={editField}
          value={m.numberOf(editField)}
          source={sourceOf(editField)}
          figure={m.drawnFigure(editField)}
          figures={figuresFor(editField)}
          pending={pendingFiguresFor(editField)}
          error={m.errorAt(editField.key)}
          format={v => fieldText(v, editField)}
          onChange={v => m.set(editField.key, v)}
          onPickFigure={id => m.set(editField.key, { assumption: id })}
          onDefault={() => m.unset(editField.key)}
          onClose={() => setEditing(null)}
          style={accent}
        />
      )}
      {editField?.kind === 'choice' && (
        <ChoiceSheet
          field={editField}
          value={String(m.valueOf(editField))}
          onChange={v => m.set(editField.key, v)}
          onClose={() => setEditing(null)}
          style={accent}
        />
      )}
      {m.sourcing && <SourceSheet sourcing={m.sourcing} onClose={() => m.setSourcing(null)} />}
    </div>
  )
}

/**
 * The filing's own figure under the answer, when every filed input came from
 * one filing (docs/osfi-tools-design.md): it agrees, or the run's warning
 * says how far apart they are.
 */
function FiledAnswerLine({ result }: { result: ToolResult }) {
  const filed = result.values.filed_answer as { value: number; unit: NumberUnit; agrees: boolean; name: string; period: string; line: string } | undefined
  if (!filed) return null
  return (
    <p className="mt-1.5 flex items-center gap-1.5 text-sm text-foreground" data-testid="tool-filed-answer">
      <Landmark className="h-3.5 w-3.5 shrink-0" aria-hidden />
      <span className="min-w-0">
        Filed <b className="font-semibold tabular-nums text-foreground">{formatValue(filed.value, filed.unit)}</b> · {filed.name}, {periodLabel(filed.period)}
        {filed.agrees ? '' : ' · differs'}
      </span>
      {filed.agrees && <CheckMark className="h-3.5 w-3.5 shrink-0" />}
    </p>
  )
}

function GroupLabel({ children }: { children: ReactNode }) {
  return <h3 className="px-1 text-[15px] font-bold text-foreground">{children}</h3>
}

function Group({ children }: { children: ReactNode }) {
  return <div className={cn(OUTLINE_TILE, 'divide-y divide-border overflow-hidden')}>{children}</div>
}

function InputRow({ model: m, field: f, open, onSlide, source, note, onToggle, onEdit, onOpenTool, onSolve }: {
  model: ToolCardModel
  field: ScalarField
  /** Whether this row's slider is open in place (every number row is one line until tapped). */
  open: boolean
  onSlide: () => void
  source: ValueSource
  note: NonNullable<Note>['kind'] | null
  onToggle: (kind: NonNullable<Note>['kind']) => void
  onEdit: () => void
  onOpenTool: (n: Neighbour) => void
  /** Make this input the answer, for a tool that can solve for it. */
  onSolve?: () => void
}) {
  const error = m.errorAt(f.key)
  const errorLine = error && <p role="alert" className="pb-2 text-sm text-destructive">{error}</p>
  const chips = <ChipLine model={m} field={f} source={source} note={note} onToggle={onToggle} onEdit={onEdit} onOpenTool={onOpenTool} />

  if (f.kind === 'date') return <DateRow model={m} field={f} chips={chips} error={errorLine} />

  if (f.kind === 'choice') {
    const value = String(m.valueOf(f))
    if (segmented(f)) {
      return (
        <div className="px-4 py-2" data-field={f.key}>
          <div className="flex min-h-9 items-center gap-3">
            <p className="min-w-0 flex-1 text-[16px]">{f.label}</p>
            <SegmentedControl size="sm" label={f.label} value={value} onChange={v => m.set(f.key, v)} options={f.options.map(o => ({ value: o.value, label: o.label }))} />
          </div>
          {chips}
        </div>
      )
    }
    const label = f.options.find(o => o.value === value)?.label ?? value
    return (
      <div data-field={f.key}>
        <button type="button" onClick={onEdit} className="flex min-h-[52px] w-full items-center gap-3 px-4 py-2 text-left transition-colors hover:bg-foreground/5" aria-label={`${f.label}: ${label}`}>
          {/* The label keeps its width; a long value (an insurer's name) wraps beside it, never under it. */}
          <span className="shrink-0 text-[16px]">{f.label}</span>
          <span className="line-clamp-2 min-w-0 flex-1 text-right text-[16px] font-semibold">{label}</span>
          <ChevronDown className="h-4 w-4 shrink-0 text-foreground" aria-hidden />
        </button>
        <div className="px-4 pb-1 empty:hidden">{chips}</div>
      </div>
    )
  }

  const value = m.numberOf(f)
  const shown = f.zeroLabel && value === 0 ? f.zeroLabel : fieldText(value, f)
  const linked = source.kind === 'linked'
  // Every number row is one line; tapping it opens its slider in place and
  // lists the tools that can supply its value. The number opens the keypad.
  const showSlider = open && !linked
  const sliderMax = Math.max(f.sliderMax ?? f.max, Math.min(value, f.max))
  const sliderMin = Math.min(f.sliderMin ?? f.min, Math.max(value, f.min))
  return (
    <div className="px-4" data-field={f.key}>
      <div className="flex min-h-[52px] items-center gap-3">
        <button
          type="button"
          onClick={onSlide}
          aria-expanded={open}
          aria-label={`${f.label}: ${shown}`}
          className="flex min-h-[52px] min-w-0 flex-1 items-center text-left text-[16px]"
        >
          {f.label}
        </button>
        <button
          type="button"
          onClick={onEdit}
          aria-label={`${f.label} value`}
          className={cn(
            '-mr-2 inline-flex h-10 shrink-0 items-center rounded-full px-2 text-[16px] font-bold tabular-nums transition-colors hover:bg-foreground/5',
            linked && 'ring-1 ring-inset ring-[var(--exam-accent,hsl(var(--foreground)/0.5))]',
          )}
          data-testid="tool-value"
          data-linked={linked || undefined}
        >
          {shown}
        </button>
      </div>
      {showSlider && (
        <input
          id={`tool-${f.key}`}
          type="range"
          aria-label={`${f.label} slider`}
          min={sliderMin}
          max={sliderMax}
          step={f.step}
          value={value}
          onChange={e => { const next = Number(e.target.value); if (isSliderDetent(next)) playSound('sliderDetent'); m.set(f.key, next) }}
          className="sim-slider mb-3"
        />
      )}
      {open && onSolve && (
        <button type="button" onClick={onSolve} className="mb-2 block min-h-9 text-[15px] font-semibold underline underline-offset-4" data-testid="tool-solve-for">
          Solve for this instead
        </button>
      )}
      {open && <TakeFrom model={m} field={f} onOpenTool={onOpenTool} />}
      {chips}
      {errorLine}
    </div>
  )
}

/**
 * The tools that can supply this one value, each an alternative: only one is
 * used, so they are listed on the input they fill, never above the card as if
 * all three went in. A tool run this session gives its value at a tap; one
 * that hasn't been run opens.
 */
function TakeFrom({ model: m, field: f, onOpenTool }: { model: ToolCardModel; field: NumberField; onOpenTool: (n: Neighbour) => void }) {
  const handoffs = m.neighbours.before.filter(n => fills(n, f.key))
  const extra = m.sourcesFor(f).filter(s => !handoffs.some(n => n.tool.name === s.label))
  if (!handoffs.length && !extra.length) return null
  const chip = 'inline-flex max-w-full items-center gap-1 rounded-full border-[1.5px] border-foreground px-2.5 py-1 text-[13px] font-medium transition-colors hover:bg-foreground/5'
  return (
    <div className="mb-2 flex flex-wrap items-center gap-1.5" data-testid="take-from">
      <span className="text-[13px] text-foreground">Or take it from</span>
      {handoffs.map(n => {
        const v = handoffValue(n, f.key, lastRun(n.tool.id))
        return v != null ? (
          <button key={n.tool.id} type="button" className={chip} onClick={() => m.takeFrom(f.key, v, n.tool)} aria-label={`${f.label} from ${n.tool.name}, ${fieldText(v, f)}`}>
            {n.tool.name} <b className="tabular-nums">{fieldText(v, f)}</b>
          </button>
        ) : (
          <button key={n.tool.id} type="button" className={chip} onClick={() => onOpenTool(n)} aria-label={`Open ${n.tool.name}`}>
            {n.tool.name} <ChevronRight className="h-3 w-3" aria-hidden />
          </button>
        )
      })}
      {extra.map(s => (
        <button key={s.label} type="button" className={chip} onClick={s.open} aria-label={`${f.label} from ${s.label}`}>
          {s.label} <ChevronRight className="h-3 w-3" aria-hidden />
        </button>
      ))}
    </div>
  )
}

/**
 * A row's "from" line: its chip (on a judgment and on any input not at its
 * default), the published figures it could take ("1 published ⌄"), and what
 * either opens in place under it.
 */
function ChipLine({ model: m, field: f, source, note, onToggle, onEdit, onOpenTool }: {
  model: ToolCardModel
  field: ScalarField
  source: ValueSource
  note: NonNullable<Note>['kind'] | null
  onToggle: (kind: NonNullable<Note>['kind']) => void
  onEdit: () => void
  onOpenTool: (n: Neighbour) => void
}) {
  const drawn: BankFigure | null = f.kind === 'number' ? m.drawnFigure(f) : null
  const others = f.kind === 'number' ? figuresFor(f).filter(x => x.id !== drawn?.id) : []
  const own = ownChip(source)
  if (!own && !others.length) return null
  const chipClick =
    source.kind === 'published' ? () => onToggle('figure')
      : source.kind === 'linked' ? () => onToggle('link')
        : onEdit
  const open = note === 'figure' && source.kind === 'published' ? true : note === 'link' && source.kind === 'linked' ? true : undefined
  const value = f.kind === 'number' ? m.numberOf(f) : null
  const shown = f.kind === 'number' && value !== null ? fieldText(value, f) : ''
  const fromTool = source.kind === 'linked' && source.tool ? m.neighbours.before.find(n => n.tool.id === source.tool) : undefined
  return (
    <div className="mb-2 space-y-1.5" data-testid="chip-line">
      <div className="flex items-center gap-1.5 text-[13px]">
        {own && (
          <>
            <span className="text-foreground">from</span>
            <SourceTag
              source={source}
              onClick={chipClick}
              open={source.kind === 'published' || source.kind === 'linked' ? !!open : undefined}
            />
          </>
        )}
        <span className="flex-1" />
        {others.length > 0 && (
          <button
            type="button"
            onClick={() => onToggle('list')}
            aria-expanded={note === 'list'}
            className="inline-flex items-center gap-0.5 rounded px-1 font-semibold text-foreground hover:bg-foreground/5"
            data-testid="published-count"
          >
            {others.length} published
            <ChevronDown className={cn('h-3.5 w-3.5 transition-transform', note === 'list' && 'rotate-180')} aria-hidden />
          </button>
        )}
      </div>
      {note === 'figure' && drawn && <FigureDetails figure={drawn} />}
      {note === 'link' && source.kind === 'linked' && (
        <LinkDetails
          tool={source.label}
          shown={shown}
          onOpen={fromTool ? () => onOpenTool(fromTool) : undefined}
          onUnlink={() => m.unlink(f.key)}
        />
      )}
      {note === 'list' && f.kind === 'number' && value !== null && (
        <PublishedList figures={others} yours={{ value, shown }} onUse={id => { m.set(f.key, { assumption: id }); onToggle('list') }} />
      )}
    </div>
  )
}

/** The figures an input could take, each one line that opens to its details. */
function PublishedList({ figures, yours, onUse }: { figures: BankFigure[]; yours: { value: number; shown: string }; onUse: (id: string) => void }) {
  const [open, setOpen] = useState<string | null>(figures.length === 1 ? figures[0].id : null)
  return (
    <div data-testid="published-list">
      {figures.map(f => (
        <div key={f.id}>
          <FigureLine figure={f} open={open === f.id} onToggle={() => setOpen(o => (o === f.id ? null : f.id))} />
          {open === f.id && <FigureDetails figure={f} yours={yours} onUse={() => onUse(f.id)} />}
        </div>
      ))}
    </div>
  )
}

function DateRow({ model: m, field: f, chips, error }: { model: ToolCardModel; field: DateField; chips: ReactNode; error: ReactNode }) {
  const id = `tool-${f.key}`
  return (
    <div className="px-4 py-2" data-field={f.key}>
      <div className="flex min-h-9 items-center gap-3">
        <label htmlFor={id} className="min-w-0 flex-1 text-[16px]">{f.label}</label>
        <input
          id={id}
          type="date"
          value={String(m.valueOf(f))}
          onChange={e => { if (e.target.value) m.set(f.key, e.target.value) }}
          className="h-9 rounded-full border-[1.5px] border-foreground bg-ground px-3 text-[15px] font-semibold tabular-nums"
        />
      </div>
      {chips}
      {error}
    </div>
  )
}

