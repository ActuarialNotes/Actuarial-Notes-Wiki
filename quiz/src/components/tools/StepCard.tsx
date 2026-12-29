import { useEffect, useMemo, useRef, useState, type ClipboardEvent, type KeyboardEvent, type ReactNode } from 'react'
import { AlertTriangle, ChevronDown, MoreHorizontal, Undo2, X } from 'lucide-react'
import { figuresFor, readNumber, type ChoiceField, type DateField, type NumberField, type NumberUnit, type ResultTable, type Tile, type TableColumn, type TableField, type ToolInput, type ToolResult, type ToolSpec, type TriangleField } from '@/lib/tools'
import { assumptionRef } from '@/lib/tools/bank'
import { filedRef } from '@/lib/tools/filings'
import { choiceOptions } from '@/lib/tools'
import { toDisplay } from '@/lib/tools/format'
import { parseClipboardBlock, pasteRows, pasteTriangle } from '@/lib/toolDraft'
import { answerLine, fieldText, hasBlank, inputLabel, listed, marksDefault, readTyped, shownValue, tilesInOrder, type InputStatus, type Neighbour } from '@/lib/toolTemplate'
import { defaultsLine } from '@/lib/toolSteps'
import type { MasteryState } from '@/lib/mastery'
import { Button } from '@/components/ui/button'
import { Popup, PopupFoot, PopupTitle } from '@/components/ui/Popup'
import { WORKED_OUT_EDGE, wellFor } from '@/components/ui/well'
import { DRAG_BOX, useValueDrag } from '@/hooks/useValueDrag'
import { cellScale, fieldScale } from '@/lib/valueDrag'
import { cn } from '@/lib/utils'
import { DragReadout } from './DragReadout'
import { FactorSelection } from './FactorSelection'
import { FigureDetails, PublishedList } from './FigureNote'
import { CapitalCard, FiledAnswerLine } from './LedgerParts'
import { ToolCard } from './ToolCard'
import { ToolFigure } from './ToolFigure'
import { ToolMoreSheet } from './ToolMoreSheet'
import { UseIn } from './ToolNeighbours'
import type { DraftRow, DraftTriangle } from './ToolGrid'
import { useToolCard, type ToolCardModel } from './useToolCard'
import { ChoiceSheet } from './ValueSheet'

/** Where an input's value comes from, when something else supplies it. */
export interface StepInputFrom {
  /** The input its link fills: columns of a table with the same one are said together. */
  id: string
  name: string
  /** Choose where it comes from. */
  onOpen: () => void
}

/** What a card's inputs can be filled from. The card draws the ways; it doesn't know what they are. */
export interface StepConnect {
  /** The input a column is chosen as: itself, or its whole table. */
  keyOf: (key: string) => string
  /** Whether it has anywhere else to come from. */
  hasSources: (key: string) => boolean
  /** How many steps, here or to add, could fill it. */
  choices?: (key: string) => number
  /** The way offered under an input nothing fills yet. Typing is not one: the box is there. */
  fillers: (key: string) => { label: string; onUse: () => void }[]
  /** Choose where it comes from. */
  onOpen: (key: string) => void
}

/** One value typed over a supplied one, said in a sentence, with its way back. */
export interface StepChange {
  /** What `onChangeBack` is told; several when they are counted in one line. */
  keys: string[]
  text: string
}

/** The way from a card to its method's page, where the page doesn't draw one itself. */
export interface CardMethod {
  level: MasteryState
  onOpen: () => void
}

/** What the page's title strip shows once a tool's answer has scrolled away. */
export interface PinnedAnswer {
  symbol: string
  value: string
}

/** The tool whose selections Age-to-Age Factors' *Use in* carries. */
const DEVELOPMENT_TOOL = 'reserving.development_to_ultimate'

/**
 * What a card draws on a tool's page (docs/workflows.md, "A tool's page"),
 * where every step offers the tools that take its result. `alone` is the tool
 * as the page's one step: its answer large with its picture, More beside it,
 * and one line for the numbers still its own in place of a mark on each.
 */
export interface CardPage {
  alone: boolean
  /** The tools that take this one's result and aren't on the page yet. */
  useIn: readonly Neighbour[]
  /** Add one below. `built` is what the reader selected for it, where that isn't what a link would bring. */
  onUseIn: (n: Neighbour, built?: Partial<ToolInput>) => void
  /** Told the answer while it is scrolled out of view, and null once it is back. */
  onPinAnswer?: (answer: PinnedAnswer | null) => void
  /** Told the answer each time it settles. */
  onAnswer?: (text: string) => void
}

/** Rows drawn on the card before the rest are left to the whole table. */
const MAX_ROWS = 12
/** The least width an age's column is read at. */
const AGE_PX = 54
/** A character of a cell, and a cell's own padding and edge. */
const CHAR_PX = 8
const CELL_PX = 14

/** The Default and Missing marks: words, never a hue. */
export function InputMark({ status }: { status: 'default' | 'missing' }) {
  return status === 'missing' ? (
    <span className="inline-flex shrink-0 items-center rounded-full bg-foreground px-2 py-0.5 text-[13px] font-bold leading-4 text-ground" data-testid="mark-missing">Missing</span>
  ) : (
    <span className="inline-flex shrink-0 items-center rounded-full border-[1.5px] border-dashed border-foreground px-2 py-px text-[13px] font-semibold leading-4" data-testid="mark-default">Default</span>
  )
}

/** A series answer: every term under what it is the term of, all one size. */
function SeriesRow({ tiles, size }: { tiles: readonly Tile[]; size: string }) {
  return (
    <dl className="flex flex-wrap gap-x-6 gap-y-2" data-testid="tool-series">
      {tiles.map(t => (
        <div key={t.label} className="min-w-0">
          <dt className="text-[13px] tabular-nums">{t.label}</dt>
          <dd className={cn('font-bold leading-tight tracking-tight tabular-nums', size)} data-testid="tool-tile">{shownValue(t.value, t.unit)}</dd>
        </div>
      ))}
    </dl>
  )
}

/**
 * **A calculation, as one step** (docs/workflows-redesign.md, Phase 2): the
 * answer, then a line per input with its value and, under it, where that
 * value came from. A number is edited where it is printed. Its tables fit the
 * width they are given: whole numbers, the columns nobody filled left out, and
 * the answer's own column at the right; the link under them (**See all 20 rows**,
 * or **See the table**) opens every row and column, with paste and the moves a
 * spreadsheet makes. The working, the method and the copies are behind **More**,
 * beside the answer, as they are on a tool's page.
 *
 * It knows a tool, an input and where each value comes from, and nothing of
 * workflows, so a tool's page can be drawn by it too (Phase 4).
 */
export function StepCard({ spec, initialInput, status, from, connect: given, changes = [], changedCells, onInput, onChangeBack, page, held, method }: {
  spec: ToolSpec
  initialInput?: ToolInput
  /** What each input holds, by field or `field.column`. */
  status: Readonly<Record<string, InputStatus>>
  /** What supplies an input, by field or `field.column`. */
  from: Readonly<Record<string, StepInputFrom>>
  /** Absent where a value can only be typed. */
  connect?: StepConnect
  changes?: readonly StepChange[]
  /** The changed cells, as `field.column.<row index>`, and changed fields by key. */
  changedCells?: ReadonlySet<string>
  /** Told each input the tool could run on, published figures kept as references. */
  onInput: (input: ToolInput) => void
  onChangeBack?: (keys: string[]) => void
  /** Set on a tool's page. */
  page?: CardPage
  /** Why the answer isn't shown: the card keeps its inputs and gives no result, working or computed column. */
  held?: string
  /** Offered in More. */
  method?: CardMethod
}) {
  const m = useToolCard({ spec, initialInput, embedded: true, keepPicks: !!page?.alone })
  // A tool by itself names a step that would fill several of its numbers once,
  // under the first of them: Bond Yield isn't offered on each of Bond Price's six.
  const connect = useMemo<StepConnect | undefined>(() => {
    if (!given || !page?.alone) return given
    const first = new Map<string, string>()
    for (const f of spec.fields) {
      if (f.kind === 'table' || f.kind === 'triangle') continue
      for (const w of given.fillers(f.key)) if (!first.has(w.label)) first.set(w.label, f.key)
    }
    return { ...given, fillers: key => given.fillers(key).filter(w => !first.has(w.label) || first.get(w.label) === key) }
  }, [given, page?.alone, spec])
  const { result, stale, draft } = m
  const told = useRef(onInput)
  told.current = onInput
  useEffect(() => {
    if (result && !stale) told.current(withReferences(spec, result.input, draft))
    // A number emptied is told too, or the workflow would go on running on the old one.
    else if (stale && hasBlank(spec, draft)) told.current(withReferences(spec, draft as ToolInput, draft))
    // The run is worked out from the draft, so it changes whenever the draft does.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [result, stale, stale && draft])

  const [whole, setWhole] = useState(false)
  const [choosing, setChoosing] = useState<ChoiceField | null>(null)
  const { ref, width } = useWidth()
  const grids: (TableField | TriangleField)[] = [...m.triangles, ...m.tables, ...(m.grid ? [m.grid] : [])]
  const tiles = result ? tilesInOrder(spec.id, result.tiles) : []
  const alone = !!page?.alone
  // A series has no lead: its terms are one row, each the same size.
  const series = result?.series
  const lead = tiles[0]
  const [more, setMore] = useState(false)
  const settled = !!result && !stale

  // Alone, the answer rides in the title strip while it is off screen.
  const answerRef = useRef<HTMLDivElement>(null)
  const [answerHidden, setAnswerHidden] = useState(false)
  useEffect(() => {
    const el = answerRef.current
    if (!alone || !el || typeof IntersectionObserver === 'undefined') return
    // The sticky search bar covers the top of the window, so the answer counts
    // as gone once it slides under the bar, not off the screen.
    const bar = document.querySelector<HTMLElement>('[data-floating-search]')
    const top = Math.round(bar?.getBoundingClientRect().height ?? 0)
    const io = new IntersectionObserver(([e]) => setAnswerHidden(!e.isIntersecting && e.boundingClientRect.top < top), { rootMargin: `-${top}px 0px 0px 0px` })
    io.observe(el)
    return () => io.disconnect()
  }, [alone, !!lead]) // eslint-disable-line react-hooks/exhaustive-deps
  const leadText = result && lead && !stale ? answerLine(result)!.text : null
  const onPin = page?.onPinAnswer
  const pinned = answerHidden && lead && !series ? `${lead.symbol}\u0000${shownValue(lead.value, lead.unit)}` : null
  useEffect(() => {
    if (!onPin) return
    const [symbol, value] = pinned?.split('\u0000') ?? []
    onPin(pinned ? { symbol, value } : null)
    return () => onPin(null)
  }, [pinned, onPin])
  const answered = useRef(page?.onAnswer)
  answered.current = page?.onAnswer
  useEffect(() => { if (leadText) answered.current?.(leadText) }, [leadText])
  const stillDefault = alone ? defaultsLine(spec, status) : null
  const moreButton = (
    <button type="button" onClick={() => setMore(true)} aria-label="More" aria-haspopup="dialog" className="-mr-2 inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full hover:bg-foreground/5" data-testid="tool-more">
      <MoreHorizontal className="h-6 w-6" aria-hidden />
    </button>
  )
  const seeTable = (label: string) => (
    <button type="button" onClick={() => setWhole(true)} aria-haspopup="dialog" className={cn(LINK, 'block min-h-11')} data-testid="step-see-table">{label}</button>
  )

  return (
    <div ref={ref} className="space-y-4" data-testid={alone ? 'tool-card' : 'step-card'}>
      {alone && (
        <section data-testid="tool-answer">
          <div className="flex min-h-11 items-center gap-2">
            <p className="min-w-0 flex-1 text-[15px]" data-testid="tool-answer-label">{series ?? lead?.label ?? ''}</p>
            {m.undo && (
              <button type="button" onClick={m.undoReset} className="inline-flex h-9 shrink-0 items-center gap-1.5 rounded-full border-[1.5px] border-foreground px-3 text-sm font-medium hover:bg-foreground/5" data-testid="tool-undo-reset">
                <Undo2 className="h-4 w-4" aria-hidden /> Undo
              </button>
            )}
            {moreButton}
          </div>
          {lead && series && (
            <div ref={answerRef} className={cn(stale && 'opacity-50')}><SeriesRow tiles={tiles} size="text-[30px]" /></div>
          )}
          {lead && !series && (
            <div ref={answerRef} className={cn(stale && 'opacity-50')}>
              <p className="break-words text-[52px] font-bold leading-[1.05] tracking-tight tabular-nums" data-testid="tool-tile">{shownValue(lead.value, lead.unit)}</p>
              {/* A span's length is drawn by the figure under it; it isn't said twice. */}
              {tiles.length > 1 && (
                <p className="mt-1.5 text-[15px] leading-snug">
                  {tiles.slice(1).filter(t => !(t.unit === 'years' && m.figure?.kind === 'span')).map((t, k) => (
                    <span key={t.symbol + t.label}>
                      {k > 0 && ' · '}
                      {t.label} <b className="font-semibold tabular-nums" data-testid="tool-tile">{shownValue(t.value, t.unit)}</b>
                    </span>
                  ))}
                </p>
              )}
            </div>
          )}
          {settled && <FiledAnswerLine result={result} />}
          {stillDefault && <p className="mt-2 text-[15px]" data-testid="tool-defaults">{stillDefault}</p>}
          {m.figure && (
            <div className={cn('-mx-1 pt-3', stale && 'opacity-50')}>
              <ToolFigure figure={m.figure} onDrag={m.dragTo} height={150} />
            </div>
          )}
        </section>
      )}
      {!alone && (
        <div className="flex items-start justify-between gap-2">
          {held ? <p className="min-w-0 pt-2 text-[16px]" data-testid="step-held"><span className="font-bold">No result yet.</span> {held}</p> : (
            series ? (
              <div className={cn('min-w-0 flex-1', stale && 'opacity-50')} data-testid="step-answer">
                <p className="pb-1 text-[13px]" data-testid="tool-answer-label">{series}</p>
                <SeriesRow tiles={tiles} size="text-[22px]" />
              </div>
            ) : (
            <dl className={cn('flex min-w-0 flex-1 flex-wrap items-end gap-x-6 gap-y-2', stale && 'opacity-50')} data-testid="step-answer">
              {tiles.map((t, i) => (
                <div key={t.symbol + t.label} className="min-w-0">
                  <dt className="text-[13px]">{t.label}</dt>
                  <dd className={cn('font-bold leading-tight tabular-nums', i === 0 ? 'text-[26px]' : 'text-[17px]')} data-testid="tool-tile">{shownValue(t.value, t.unit)}</dd>
                </div>
              ))}
            </dl>
            )
          )}
          {moreButton}
        </div>
      )}

      {m.outcome.loading && <p role="status" className="text-[15px]">Loading OSFI’s filings…</p>}
      {m.looseError && <ErrorLine>{m.looseError}</ErrorLine>}
      {!stale && !held && result?.warnings.filter(w => !m.shownUnderField.has(w)).map(w => (
        // A warning is words, not a hue (style guide §13.3): the icon and the weight say it.
        <p key={w} className="flex items-start gap-1.5 text-[15px] font-medium">
          {alone && <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden />}
          <span className="min-w-0">{w}</span>
        </p>
      ))}
      {alone && settled && <CapitalCard result={result} />}

      {!alone && !held && !grids.length && m.figure && <div className={cn(stale && 'opacity-50')}><ToolFigure figure={m.figure} height={80} /></div>}

      {grids.map((f, i) => (
        <section key={f.key} className="space-y-2" data-field={f.key} aria-label={f.label}>
          {m.labelled && <h3 className="text-[15px] font-bold">{f.label}</h3>}
          {f.kind === 'table'
            ? <StepTable model={m} field={f} width={width} status={status} from={from} changed={changedCells} held={!!held} />
            : <StepTriangle model={m} field={f} width={width} changed={!!changedCells?.has(f.key)} foot={!held && spec.foot === f.key ? result?.table : undefined} />}
          {i === grids.length - 1 ? seeTable(moreRows(f, m) ? `See all ${rowCount(f, m)} rows` : 'See the table')
            : moreRows(f, m) > 0 && <p className="text-[15px]">and {moreRows(f, m)} more rows</p>}
          <GridLines spec={spec} field={f} status={status} from={from} connect={connect} plain={alone} />
          {m.errorAt(f.key) && <ErrorLine>{m.errorAt(f.key)!}</ErrorLine>}
        </section>
      ))}

      {alone && m.selecting && settled && (
        <FactorSelection
          input={result.input}
          intervals={result.values.intervals as string[]}
          averages={result.values.averages as (number | null)[]}
          selections={m.selections}
          onSelect={m.setSelections}
        />
      )}

      {changes.map(c => (
        <p key={c.keys.join()} className="text-[15px]" data-testid="step-changed">
          {c.text}{' '}
          {onChangeBack && (
            <button type="button" onClick={() => onChangeBack(c.keys)} className="min-h-8 font-semibold underline underline-offset-4" data-testid="step-change-back">
              {c.keys.length > 1 ? 'Change them back' : 'Change it back'}
            </button>
          )}
        </p>
      ))}

      {m.scalars.length > 0 && (
        <div className="divide-y divide-border border-y border-border">
          {m.scalars.map(f => {
            const line = <FromLine at={f.key} source={from[f.key]} status={status[f.key]} connect={connect} plain={alone} />
            const error = m.errorAt(f.key)
            return (
              <div key={f.key} data-field={f.key} className="py-1.5">
                {f.kind === 'number' ? <NumberLine model={m} field={f} status={status[f.key]} source={from[f.key]} connect={connect} plain={alone} />
                  : f.kind === 'date' ? <DateLine model={m} field={f} status={status[f.key]} source={from[f.key]} connect={connect} plain={alone} />
                  : (
                    <>
                      <button type="button" onClick={() => setChoosing(f)} className="flex min-h-11 w-full items-center gap-3 text-left text-[16px] hover:bg-foreground/5">
                        <span className="shrink-0">{f.label}</span>
                        <span className="min-w-0 flex-1 text-right font-semibold">{f.options.find(o => o.value === String(m.valueOf(f)))?.label ?? String(m.valueOf(f))}</span>
                        <ChevronDown className="h-4 w-4 shrink-0" aria-hidden />
                      </button>
                      {line}
                    </>
                  )}
                {error && <ErrorLine>{error}</ErrorLine>}
              </div>
            )
          })}
        </div>
      )}
      {/* A tool that only works a table out has none above to say it under. */}
      {!grids.length && result?.table && seeTable('See the table')}

      {page && page.useIn.length > 0 && (
        <UseIn
          neighbours={page.useIn}
          ready={() => settled}
          picked={alone && m.picked}
          onSend={n => page.onUseIn(n, alone && m.picked && n.tool.id === DEVELOPMENT_TOOL ? m.buildFor(n.handoff) ?? undefined : undefined)}
        />
      )}

      {choosing && <ChoiceSheet field={{ ...choosing, options: choiceOptions(spec, choosing, m.draft) }} value={String(m.valueOf(choosing))} onChange={v => m.set(choosing.key, v)} onClose={() => setChoosing(null)} />}
      {whole && <WholeTable model={m} spec={spec} onClose={() => setWhole(false)} />}
      {more && <ToolMoreSheet model={m} notation={result ? spec.notation(result.input) : null} held={!!held} method={method} canReset={alone} onClose={() => setMore(false)} />}
    </div>
  )
}

/** An input, with each published figure or filed value left as the reference it was chosen by. */
function withReferences(spec: ToolSpec, input: ToolInput, draft: Readonly<Record<string, unknown>>): ToolInput {
  const out: Record<string, unknown> = { ...input }
  for (const f of spec.fields) if (assumptionRef(draft[f.key]) ?? filedRef(draft[f.key])) out[f.key] = draft[f.key]
  return out as ToolInput
}

const rowCount = (f: TableField | TriangleField, m: ToolCardModel) => (f.kind === 'table' ? (m.valueOf(f) as DraftRow[]).length : 0)
/** How many of a table's rows the card leaves to the whole table. A triangle says its own size. */
const moreRows = (f: TableField | TriangleField, m: ToolCardModel) => Math.max(0, rowCount(f, m) - MAX_ROWS)

function useWidth() {
  const ref = useRef<HTMLDivElement>(null)
  const [width, setWidth] = useState(320)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    const measure = () => setWidth(el.clientWidth)
    measure()
    const ro = new ResizeObserver(measure)
    ro.observe(el)
    return () => ro.disconnect()
  }, [])
  return { ref, width }
}

function ErrorLine({ children }: { children: ReactNode }) {
  return <p role="alert" className="text-[15px] font-semibold text-destructive">{children}</p>
}

const PILL = 'inline-flex min-h-9 items-center gap-1 rounded-full border-[1.5px] border-foreground px-3.5 text-[14px] font-semibold hover:bg-foreground/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring'

const LINK = 'min-h-8 text-[15px] font-semibold underline underline-offset-4'

/**
 * Under an input: "from **Trend Fit**" for one something fills, the ways to
 * fill one that is still a default or missing, and the way to stop typing it.
 */
function FromLine({ at, source, status, connect, plain = false, children }: { at: string; source?: StepInputFrom; status?: InputStatus; connect?: StepConnect; plain?: boolean; children?: ReactNode }) {
  if (source && status === 'linked') {
    return (
      <p className="pb-1 text-[15px]" data-testid="step-from">
        from <FromName source={source} />
      </p>
    )
  }
  if (status === 'default' || status === 'missing') return <Fillers at={at} connect={connect} plain={plain && status === 'default'}>{children}</Fillers>
  return <>{status === 'yours' && connect?.hasSources(at) && <UseAnother at={at} connect={connect} />}{children}</>
}

/** The way to fill an input, and `children` (the published figures it could be) beside it. */
function Fillers({ at, connect, plain = false, children }: { at: string; connect?: StepConnect; plain?: boolean; children?: ReactNode }) {
  const ways = connect?.fillers(at) ?? []
  // A tool by itself is typed into where it stands: only what could fill the input is offered, as words.
  const drawn = ways.slice(0, 1)
  if (!drawn.length && !children) return null
  return (
    <div className="flex flex-wrap items-center gap-2 pb-1.5" data-testid="step-fillers" data-for={at}>
      {drawn.map(w => <button key={w.label} type="button" onClick={w.onUse} className={plain ? LINK : PILL}>{w.label}</button>)}
      {/* A tool by itself names one step that could fill the input, and the rest are a tap away. */}
      {plain && connect && drawn.length > 0 && (connect.choices?.(at) ?? 0) > 1 && <UseAnother at={at} connect={connect} />}
      {children}
    </div>
  )
}

function UseAnother({ at, connect }: { at: string; connect: StepConnect }) {
  return (
    <button type="button" onClick={() => connect.onOpen(at)} className="min-h-8 text-[15px] font-semibold underline underline-offset-4" data-testid="step-use-another">
      Use another source
    </button>
  )
}

function FromName({ source }: { source: StepInputFrom }) {
  return (
    <button type="button" onClick={source.onOpen} className="text-left font-semibold underline-offset-4 hover:underline" data-testid="step-from-name">
      {source.name}
    </button>
  )
}

/**
 * Under a table, a line for each thing that is filled on its own: where it
 * came from ("CDF from **Development to Ultimate**"), or that it is still the
 * tool's own or has a blank in it, with the ways to fill it. Columns only a
 * file can fill are chosen, and said, together.
 */
function GridLines({ spec, field, status, from, connect, plain = false }: { spec: ToolSpec; field: TableField | TriangleField; status: Readonly<Record<string, InputStatus>>; from: Readonly<Record<string, StepInputFrom>>; connect?: StepConnect; plain?: boolean }) {
  const keys = field.kind === 'table' ? field.columns.map(c => `${field.key}.${c.key}`) : [field.key]
  const suppliers = new Map<string, { source: StepInputFrom; names: string[] }>()
  for (const key of keys) {
    const source = from[key] ?? from[field.key]
    if (!source || (status[key] !== 'linked' && status[key] !== 'missing')) continue
    const at = suppliers.get(source.id) ?? { source, names: [] }
    at.names.push(inputLabel(spec, key))
    suppliers.set(source.id, at)
  }
  const marked = keys.flatMap((key): { key: string; mark: 'default' | 'missing' }[] => {
    const mark = status[key]
    if (mark === 'missing') return [{ key, mark }]
    return mark === 'default' && marksDefault(field, key.split('.')[1]) ? [{ key, mark }] : []
  })
  const keyOf = connect?.keyOf ?? ((key: string) => key)
  const groups = new Map<string, typeof marked>()
  for (const at of marked) {
    // A tool by itself names a default only beside something that could fill it.
    if (plain && at.mark === 'default' && !connect?.fillers(keyOf(at.key)).length) continue
    groups.set(keyOf(at.key), [...(groups.get(keyOf(at.key)) ?? []), at])
  }
  const typed = connect ? keys.filter(key => status[key] === 'yours' && keyOf(key) === key && connect.hasSources(key)) : []
  if (!suppliers.size && !groups.size && !typed.length) return null
  return (
    <div className="space-y-1.5 text-[15px]">
      {[...suppliers.values()].map(({ source, names }) => (
        <p key={source.id} data-testid="step-from">{listed(names)} from <FromName source={source} /></p>
      ))}
      {typed.map(key => (
        <p key={key} className="flex flex-wrap items-center gap-x-4">{inputLabel(spec, key)}: your numbers <UseAnother at={key} connect={connect!} /></p>
      ))}
      {[...groups].map(([at, list]) => (
        <div key={at} className={plain && list.every(x => x.mark === 'default') ? 'flex flex-wrap items-center justify-between gap-x-4' : 'space-y-1.5'}>
          <p className="flex flex-wrap items-center gap-x-4 gap-y-1">
            {list.map(({ key, mark }) => (
              <span key={key} className="inline-flex items-center gap-2" data-mark={key}>{inputLabel(spec, key)} {!(plain && mark === 'default') && <InputMark status={mark} />}</span>
            ))}
          </p>
          {/* A blank in a column something fills is typed over, not filled again. */}
          {!list.every(({ key }) => from[key] ?? from[field.key]) && <Fillers at={at} connect={connect} plain={plain && list.every(x => x.mark === 'default')} />}
        </div>
      ))}
    </div>
  )
}

/** A number or a date on its own line. Its box is `wellFor`'s: shaded for the reader's own, outlined for one a step fills. */
const FIELD = 'h-10 rounded-[10px] px-2 text-right text-[16px] font-semibold tabular-nums'

/** A number, typed where it is printed; the published figures it could be, under it. */
function NumberLine({ model: m, field: f, status, source, connect, plain = false }: { model: ToolCardModel; field: NumberField; status?: InputStatus; source?: StepInputFrom; connect?: StepConnect; plain?: boolean }) {
  const [text, setText] = useState<string | null>(null)
  const [published, setPublished] = useState(false)
  const value = m.numberOf(f)
  const drawn = m.drawnFigure(f)
  const others = figuresFor(f).filter(x => x.id !== drawn?.id)
  const missing = status === 'missing'
  const blank = m.valueOf(f) == null || m.valueOf(f) === ''
  // Printed as results are; the box shows every digit while it is typed in. A year is left whole.
  const shown = blank ? '' : value === 0 && f.zeroLabel ? f.zeroLabel : f.integer ? fieldText(value, f) : shownValue(value, f.unit)
  const id = `step-${f.key}`
  const drag = useValueDrag({
    value: blank || !Number.isFinite(value) ? null : value,
    raw: m.valueOf(f),
    scale: v => fieldScale(f, v),
    display: v => toDisplay(v, f.unit),
    onChange: v => m.set(f.key, v),
  })
  const count = others.length > 0 && (
    <button type="button" onClick={() => setPublished(o => !o)} aria-expanded={published} className={PILL} data-testid="published-count">
      {others.length} published
      <ChevronDown className={cn('h-4 w-4 transition-transform', published && 'rotate-180')} aria-hidden />
    </button>
  )
  return (
    <>
      <div className="flex min-h-11 items-center gap-2">
        <label htmlFor={id} className="min-w-0 flex-1 text-[16px]">{f.label}</label>
        {missing ? <InputMark status="missing" /> : status === 'default' && !plain && <InputMark status="default" />}
        <span className="relative shrink-0">
          {drag.dragging === 'touch' && <DragReadout text={shown} />}
          <input
            id={id}
            inputMode="decimal"
            autoComplete="off"
            value={text ?? shown}
            {...drag.handlers}
            onFocus={e => {
              const raw = blank ? '' : String(Number(toDisplay(value, f.unit).toFixed(10)))
              e.currentTarget.value = raw
              e.currentTarget.select()
              setText(raw)
            }}
            onChange={e => {
              setText(e.target.value)
              const n = readTyped(e.target.value, f.unit)
              m.set(f.key, n ?? e.target.value)
            }}
            onKeyDown={e => { if (e.key === 'Enter') e.currentTarget.blur() }}
            onBlur={() => setText(null)}
            className={cn(FIELD, DRAG_BOX, shown.length > 11 ? 'w-[148px]' : 'w-[104px]', wellFor({ supplied: status === 'linked' }), drag.dragging && 'ring-2 ring-inset ring-ring')}
            data-testid="step-value"
          />
        </span>
      </div>
      <FromLine at={f.key} source={source} status={status} connect={connect} plain={plain}>{status !== 'linked' && count}</FromLine>
      {drawn && <FigureDetails figure={drawn} />}
      {status === 'linked' && count}
      {published && others.length > 0 && (
        <PublishedList
          figures={others}
          yours={{ value, shown }}
          onUse={fig => { m.set(f.key, { assumption: fig }); setPublished(false) }}
        />
      )}
    </>
  )
}

function DateLine({ model: m, field: f, status, source, connect, plain = false }: { model: ToolCardModel; field: DateField; status?: InputStatus; source?: StepInputFrom; connect?: StepConnect; plain?: boolean }) {
  const id = `step-${f.key}`
  return (
    <>
      <div className="flex min-h-11 flex-wrap items-center gap-2">
        <label htmlFor={id} className="min-w-0 flex-1 text-[16px]">{f.label}</label>
        {(status === 'missing' || (status === 'default' && !plain)) && <InputMark status={status} />}
        <input
          id={id}
          type="date"
          value={String(m.valueOf(f) ?? '')}
          onChange={e => { if (e.target.value) m.set(f.key, e.target.value) }}
          className={cn(FIELD, 'shrink-0', wellFor({ supplied: status === 'linked' }))}
        />
      </div>
      <FromLine at={f.key} source={source} status={status} connect={connect} plain={plain} />
    </>
  )
}

/** A figure in a column, printed as the column reads: `whole` for one that reads in whole numbers. */
function cellText(value: unknown, unit: NumberUnit | undefined, whole: boolean): string {
  if (value == null || value === '') return ''
  const n = readNumber(value, unit === 'percent')
  if (n === null) return String(value)
  if (whole) return unit === 'percent' ? `${Math.round(n * 100)}%` : Math.round(n).toLocaleString('en-US')
  return shownValue(n, unit ?? 'plain')
}

/** Whether a column reads in whole numbers: counts, money once it is in the hundreds, percents that all are. */
function readsWhole(values: readonly unknown[], unit: NumberUnit | undefined): boolean {
  const ns = values.flatMap(v => readNumber(v, unit === 'percent') ?? [])
  if (unit === 'percent') return ns.every(n => Math.abs(n * 100 - Math.round(n * 100)) < 1e-9)
  return unit === 'count' || (unit === 'money' && ns.some(n => Math.abs(n) >= 100))
}

/** What a column needs to print its figures and its header's longest word. */
function columnPx(label: string, texts: readonly string[], number: boolean): number {
  const longest = (words: readonly string[]) => Math.max(0, ...words.map(w => w.length))
  // A column of words wraps between them; a figure can't.
  const body = longest(number ? texts : texts.flatMap(t => t.split(/\s+/)))
  return Math.max(longest(label.split(/\s+/)) * CHAR_PX + 8, body * CHAR_PX + (number ? CELL_PX : 8), 36)
}

function Cell({ label, at, value, unit, number, left = false, whole, linked, changed, needed, onChange, onPaste }: {
  label: string
  /** `row:column`, for the keys that move between cells. */
  at: string
  value: unknown
  unit?: NumberUnit
  number: boolean
  /** The first column names the rows, so it reads from the left. */
  left?: boolean
  whole: boolean
  linked: boolean
  changed: boolean
  /** The tool can't run while this is blank. */
  needed: boolean
  onChange: (v: unknown) => void
  onPaste: (e: ClipboardEvent<HTMLInputElement>) => void
}) {
  const [text, setText] = useState<string | null>(null)
  const missing = needed && (value == null || value === '')
  const printed = number ? cellText(value, unit, whole) : String(value ?? '')
  const drag = useValueDrag({
    value: number ? readNumber(value, unit === 'percent') : null,
    raw: value,
    scale: v => cellScale(unit, v),
    display: v => toDisplay(v, unit ?? 'plain'),
    onChange,
  })
  const move = (e: KeyboardEvent<HTMLInputElement>) => {
    const by = e.key === 'Enter' || e.key === 'ArrowDown' ? 1 : e.key === 'ArrowUp' ? -1 : 0
    if (!by) return
    e.preventDefault()
    const [r, c] = at.split(':').map(Number)
    const next = e.currentTarget.closest('table')?.querySelector<HTMLInputElement>(`[data-cell="${r + by}:${c}"]`)
    if (next) next.focus()
    else e.currentTarget.blur()
  }
  return (
    <span className="relative block">
      {drag.dragging === 'touch' && <DragReadout text={printed} />}
      <input
        aria-label={label}
        data-cell={at}
        data-changed={changed || undefined}
        autoComplete="off"
        inputMode={number ? 'decimal' : 'text'}
        placeholder={missing ? 'Missing' : undefined}
        value={text ?? printed}
        {...drag.handlers}
        onFocus={e => {
          const n = number ? readNumber(value, unit === 'percent') : null
          const raw = n === null ? String(value ?? '') : String(Number(toDisplay(n, unit ?? 'plain').toFixed(10)))
          e.currentTarget.value = raw
          e.currentTarget.select()
          setText(raw)
        }}
        onChange={e => {
          setText(e.target.value)
          if (!number || !e.target.value.trim()) onChange(e.target.value)
          else onChange(readTyped(e.target.value, unit ?? 'plain') ?? e.target.value)
        }}
        onBlur={() => setText(null)}
        onKeyDown={move}
        onPaste={onPaste}
        className={cn(
          'h-9 w-full min-w-0 rounded-[8px] px-1 text-[14px] tabular-nums',
          number && !left && 'text-right',
          number && DRAG_BOX,
          // Typed over, a supplied value is the reader's own, and its box says so.
          wellFor({ missing, supplied: linked && !changed }),
          changed && 'font-semibold underline decoration-2 underline-offset-4',
          drag.dragging && 'ring-2 ring-inset ring-ring',
        )}
      />
    </span>
  )
}

const HEAD = 'px-1 pb-1 align-bottom text-[13px] font-semibold leading-tight [overflow-wrap:anywhere]'

function StepTable({ model: m, field: f, width, status, from, changed, held }: { model: ToolCardModel; field: TableField; width: number; status: Readonly<Record<string, InputStatus>>; from: Readonly<Record<string, StepInputFrom>>; changed?: ReadonlySet<string>; held?: boolean }) {
  const rows = m.valueOf(f) as DraftRow[]
  // An optional column nobody filled says nothing here; it is in the whole table.
  const inputs = f.columns
    .map((c, k) => ({ c, k }))
    .filter(({ c }) => !c.optional || rows.some(r => r[c.key] != null && r[c.key] !== ''))
  const own = !held && m.grid?.key === f.key ? m.result?.table : undefined
  const lined = own && own.rows.length === rows.length ? own : undefined
  const computed = (lined?.columns ?? []).filter(c => c.computed)
  const whole = (c: TableColumn, of: readonly Record<string, unknown>[]) => readsWhole(of.map(r => r[c.key]), c.unit)
  const need = (c: TableColumn, of: readonly Record<string, unknown>[]) =>
    columnPx(c.label, of.map(r => (c.kind === 'number' ? cellText(r[c.key], c.unit, whole(c, of)) : String(r[c.key] ?? ''))), c.kind === 'number')
  const px = inputs.map(({ c }) => need(c, rows))
  // The answer's column is the last one; the others, and it, are drawn where
  // there is room. One left out is in the answer above, and in the whole table.
  const answers: TableColumn[] = []
  let left = width - px.reduce((a, b) => a + b, 0)
  for (const c of [...computed].reverse()) {
    const wide = need(c, lined!.rows)
    if (wide > left) break
    left -= wide
    answers.unshift(c)
    px.splice(inputs.length, 0, wide)
  }
  const total = px.reduce((a, b) => a + b, 0)
  const paste = (r: number, c: number) => (e: ClipboardEvent<HTMLInputElement>) => {
    const block = parseClipboardBlock(e.clipboardData.getData('text/plain'))
    if (!block) return
    e.preventDefault()
    m.set(f.key, pasteRows(f, rows, r, c, block))
  }
  return (
    <table className="w-full table-fixed border-collapse">
      <colgroup>{px.map((w, i) => <col key={i} style={{ width: `${(100 * w) / total}%` }} />)}</colgroup>
      <thead>
        <tr>
          {inputs.map(({ c }, i) => <th key={c.key} scope="col" className={cn(HEAD, c.kind === 'number' && i > 0 ? 'text-right' : 'text-left')}>{c.label}</th>)}
          {answers.map((c, k) => <th key={c.key} scope="col" className={cn(HEAD, 'text-right', k === 0 && WORKED_OUT_EDGE)}>{c.label}</th>)}
        </tr>
      </thead>
      <tbody className={cn(m.stale && '[&_td[data-answer]]:opacity-50')}>
        {rows.slice(0, MAX_ROWS).map((row, r) => (
          <tr key={r} className="border-t border-border">
            {inputs.map(({ c, k }, i) => i === 0 && c.kind === 'text' ? (
              <th key={c.key} scope="row" className="px-1 py-1 text-left text-[14px] font-semibold leading-tight [overflow-wrap:anywhere]">{String(row[c.key] ?? '')}</th>
            ) : (
              <td key={c.key} className="p-0.5" data-column={c.key}>
                <Cell
                  label={`${c.label}, row ${r + 1}`}
                  at={`${r}:${k}`}
                  value={row[c.key]}
                  unit={c.unit}
                  number={c.kind === 'number'}
                  left={i === 0}
                  whole={whole(c, rows)}
                  linked={status[`${f.key}.${c.key}`] === 'linked' || (status[`${f.key}.${c.key}`] === 'missing' && !!(from[`${f.key}.${c.key}`] ?? from[f.key]))}
                  changed={!!changed?.has(`${f.key}.${c.key}.${r}`)}
                  needed={c.kind === 'number' && !c.optional}
                  onChange={v => m.set(f.key, rows.map((x, j) => (j === r ? { ...x, [c.key]: v } : x)))}
                  onPaste={paste(r, k)}
                />
              </td>
            ))}
            {answers.map((c, k) => (
              <td key={c.key} data-answer className={cn('px-1 text-right text-[14px] font-bold tabular-nums', k === 0 && WORKED_OUT_EDGE)}>{cellText(lined!.rows[r][c.key], c.unit, whole(c, lined!.rows))}</td>
            ))}
          </tr>
        ))}
      </tbody>
      {/* The table's own last row, its totals or averages, under the columns they are of. */}
      {lined?.footer && (
        <tfoot className={cn(m.stale && 'opacity-50')} data-testid="step-table-foot">
          <tr className="border-t-2 border-foreground">
            {inputs.map(({ c }, i) => {
              const v = lined.footer![c.key]
              return i === 0
                ? <th key={c.key} scope="row" className="px-1 py-2 text-left text-[14px] font-bold leading-tight [overflow-wrap:anywhere]">{String(v ?? 'Total')}</th>
                : <td key={c.key} className="px-1.5 py-2 text-right text-[14px] font-bold tabular-nums">{c.kind === 'number' ? cellText(v, c.unit, whole(c, [...rows, lined.footer!])) : String(v ?? '')}</td>
            })}
            {answers.map((c, k) => (
              <td key={c.key} className={cn('px-1 py-2 text-right text-[14px] font-bold tabular-nums', k === 0 && WORKED_OUT_EDGE)}>{cellText(lined.footer![c.key], c.unit, whole(c, lined.rows))}</td>
            ))}
          </tr>
        </tfoot>
      )}
    </table>
  )
}

/** A triangle of a size that fits; a larger one says its size and is read in the whole table. */
function StepTriangle({ model: m, field: f, width, changed, foot }: { model: ToolCardModel; field: TriangleField; width: number; changed: boolean; foot?: ResultTable }) {
  const t = m.valueOf(f) as DraftTriangle
  if (t.ages.length + 1 > Math.floor(width / AGE_PX) || t.origins.length > MAX_ROWS) {
    return <p className="text-[15px]">{t.origins.length} origins, {t.ages.length} ages</p>
  }
  const paste = (r: number, c: number) => (e: ClipboardEvent<HTMLInputElement>) => {
    const block = parseClipboardBlock(e.clipboardData.getData('text/plain'))
    const next = block && pasteTriangle(t, r, c, block)
    if (!next) return
    e.preventDefault()
    m.set(f.key, next)
  }
  const whole = readsWhole(t.values.flat(), 'money')
  // The row worked out of the triangle, each figure under the age it starts from and named by its own column.
  const worked = (foot?.footer ? foot.columns.filter(c => c.computed) : []).slice(0, t.ages.length)
  const named = worked.some((c, k) => c.label !== String(t.ages[k]))
  return (
    <table className="w-full table-fixed border-collapse">
      <thead>
        <tr>
          <th scope="col" className={cn(HEAD, 'text-left')}>Origin</th>
          {t.ages.map((a, c) => <th key={c} scope="col" className={cn(HEAD, 'text-right')}>{String(a)}</th>)}
        </tr>
      </thead>
      <tbody>
        {t.origins.map((o, r) => (
          <tr key={r} className="border-t border-border">
            <th scope="row" className="px-1 text-left text-[14px] font-semibold">{String(o)}</th>
            {t.ages.map((a, c) => (
              <td key={c} className="p-0.5">
                <Cell
                  label={`Origin ${String(o)}, age ${String(a)}`}
                  at={`${r}:${c}`}
                  value={t.values[r]?.[c]}
                  unit="money"
                  number
                  whole={whole}
                  linked={false}
                  changed={changed}
                  needed={false}
                  onChange={v => m.set(f.key, {
                    ...t,
                    values: t.values.map((row, j) => (j === r ? t.ages.map((_, k) => (k === c ? v : row[k] ?? '')) : row)),
                  })}
                  onPaste={paste(r, c)}
                />
              </td>
            ))}
          </tr>
        ))}
      </tbody>
      {worked.length > 0 && (
        <tfoot className={cn(m.stale && 'opacity-50')} data-testid="step-table-foot">
          {named && (
            <tr className="border-t-2 border-foreground">
              <td />
              {t.ages.map((_, c) => <th key={c} scope="col" className="px-1.5 pt-2 text-right text-[13px] font-normal tabular-nums">{worked[c]?.label ?? ''}</th>)}
            </tr>
          )}
          <tr className={cn(!named && 'border-t-2 border-foreground')}>
            <th scope="row" className={cn('px-1 pb-2 text-left text-[14px] font-bold', !named && 'pt-2')}>{String(foot!.footer![foot!.columns[0].key] ?? '')}</th>
            {t.ages.map((_, c) => (
              <td key={c} className={cn('px-1.5 pb-2 text-right text-[14px] font-bold tabular-nums', !named && 'pt-2')}>{worked[c] ? cellText(foot!.footer![worked[c].key], worked[c].unit, false) : ''}</td>
            ))}
          </tr>
        </tfoot>
      )}
    </table>
  )
}

/**
 * Every row and column, in the tool's full card: rows added and taken out, a
 * block pasted from a spreadsheet, a triangle switched to incremental. What
 * was changed there comes back to the step when it closes.
 */
function WholeTable({ model: m, spec, onClose }: { model: ToolCardModel; spec: ToolSpec; onClose: () => void }) {
  const start = useRef(m.draft as ToolInput)
  const opened = useRef(m.result && !m.stale ? m.result.input : start.current)
  const last = useRef<ToolInput | null>(null)
  const onResult = useRef((r: ToolResult | null) => { if (r) last.current = r.input }).current
  const close = () => {
    const was = opened.current as Record<string, unknown>
    for (const [key, v] of Object.entries(last.current ?? {})) if (JSON.stringify(v) !== JSON.stringify(was[key])) m.set(key, v)
    onClose()
  }
  return (
    <Popup onClose={close} label={spec.name} className="sm:max-w-3xl">
      <div className="flex flex-col gap-[18px]" data-testid="step-table">
        <div className="flex items-start justify-between gap-3">
          <PopupTitle>{spec.name}</PopupTitle>
          <button type="button" onClick={close} aria-label="Close" className="-mr-2 -mt-1 flex h-11 w-11 shrink-0 items-center justify-center rounded-full hover:bg-foreground/5">
            <X className="h-5 w-5" aria-hidden />
          </button>
        </div>
        <ToolCard spec={spec} initialInput={start.current} onResult={onResult} embedded />
        <PopupFoot><Button size="main" className="w-full" onClick={close}>Done</Button></PopupFoot>
      </div>
    </Popup>
  )
}
