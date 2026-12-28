// A tool card's state and moves, shared by the two ways a card is drawn: the
// original `ToolCard` and the template (`ToolTemplate`, docs/actuarial-tools.md
// §19). Both run the same engine on the same draft, so moving a tool from one
// to the other changes how it looks and nothing it computes.
//
// The draft leaves out every judgment the reader hasn't touched, so the
// result's judgments say honestly which were left at their default (R3). The
// tool page keeps it between visits (`persist`), and a reset can be undone
// for a few seconds.

import { useEffect, useMemo, useRef, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useSettledSound } from '@/hooks/useSettledSound'
import {
  ToolInputError,
  toolBySlug,
  assumptionRef,
  bankFigure,
  filedCell,
  filedRef,
  filingsInstalled,
  readerMessage,
  runPath,
  runTool,
  toolById,
  toolSlug,
  uncheckedWarning,
  type BankFigure,
  type FiledCell,
  type ChoiceField,
  type DateField,
  type NumberField,
  type TableField,
  type ToolHandoff,
  type ToolInput,
  type ToolResult,
  type ToolSpec,
  type TriangleField,
} from '@/lib/tools'
import {
  averageRows,
  fillColumn,
  picksFragment,
  picksFromHash,
  picksFromStore,
  picksToSelections,
  readerRows,
  scalarSources,
  selectionsToFactors,
  selectionsToPicks,
  TRIANGLE_METHODS,
  TRIANGLE_TOOL,
  triangleRows,
  type ColumnSource,
  type Pick,
  type Selection,
} from '@/lib/toolColumns'
import { figureFor } from '@/lib/toolFigures'
import { lastRun, rememberRun } from '@/lib/toolRuns'
import { runToolCall, toolResultSheets } from '@/lib/toolExport'
import { draftFromStore, draftToStore, fieldVisible, initialDraft, type Draft } from '@/lib/toolDraft'
import { arrivalOrigins, columnValues, givesTo, handoffPath, originHolds, originOf, takesFrom, type Neighbour, type Origin } from '@/lib/toolTemplate'
import { downloadWorkbook } from '@/lib/xlsx'
import type { Sourcing } from './SourceSheet'
import type { ToolMenuItem } from './ToolMenu'
import type { DraftRow } from './ToolGrid'
// Installs the vault's Assumptions Bank into the engine, for every card.
import '@/lib/toolBank'
import { loadFilings, needsFilings } from '@/lib/toolFilings'

/** The tool whose card carries the LDF selection exhibit (§6.6). */
export const SELECTING_TOOL = 'reserving.age_to_age_factors'

/** The key a tool page keeps its draft under (localStorage, this device only — R7). */
const DRAFT_STORE = 'actuarial_tool_draft:'

/** Where a tool's page keeps the reader's own numbers for the tool between visits. */
export const toolDraftKey = (spec: { id: string }) => `${DRAFT_STORE}${spec.id}`

function readStore(key: string): string | null {
  try {
    return window.localStorage.getItem(key)
  } catch {
    return null
  }
}

function writeStore(key: string, value: string | null) {
  try {
    if (value === null) window.localStorage.removeItem(key)
    else window.localStorage.setItem(key, value)
  } catch {
    // Storage blocked (a private window): the card works, it just won't remember.
  }
}

/** The rows a triangle last brought to a method, kept so the next triangle isn't taken for the reader's own typing. */
const ARRIVED_STORE = 'actuarial_tool_arrived:'

function arrivedRows(toolId: string): Record<string, unknown>[] | null {
  try {
    const rows: unknown = JSON.parse(readStore(`${ARRIVED_STORE}${toolId}`) ?? 'null')
    return Array.isArray(rows) ? (rows as Record<string, unknown>[]) : null
  } catch {
    return null
  }
}

/**
 * The draft a tool keeps on this device, for a hand-off to lay one column over.
 * A method's rows are kept only when the reader typed them: the example's, and
 * the rows an earlier triangle brought, are not theirs, and are left out so the
 * hand-off starts again from the triangle or the example.
 */
function receiverDraft(toolId: string): Partial<ToolInput> | undefined {
  const spec = toolById(toolId)
  const draft = spec ? (draftFromStore(spec, readStore(`${DRAFT_STORE}${toolId}`)) ?? undefined) as Partial<ToolInput> | undefined : undefined
  if (!spec || !draft || !TRIANGLE_METHODS.includes(toolId) || readerRows(spec, draft.rows, arrivedRows(toolId))) return draft
  const rest = { ...draft }
  delete rest.rows
  return rest
}

const DEVELOPMENT_TOOL = 'reserving.development_to_ultimate'

/**
 * The triangle behind Development to Ultimate's factors, as rows for the
 * method they are being sent to (docs/workflows-redesign.md, Phase 0.1): the
 * session's last run of Age-to-Age Factors, run again through the engine, when
 * the factors' ages are that triangle's. Null when there is none.
 */
function triangleRowsFor(method: ToolSpec, factors: unknown): ToolInput['rows'] | null {
  const input = lastRun(TRIANGLE_TOOL)
  const tool = toolById(TRIANGLE_TOOL)
  if (!input || !tool || !Array.isArray(factors)) return null
  try {
    const result = runTool(tool, input)
    const ages = (result.values.ages as number[]).map(Number)
    const same = ages.length === factors.length && factors.every((f, k) => Number((f as { age?: unknown })?.age) === ages[k])
    return same ? triangleRows(method, result) : null
  } catch {
    return null
  }
}

/** A tool another value can be taken from, opening in the source sheet. */
export interface ScalarSourceLink {
  label: string
  open: () => void
}

export interface ToolCardOptions {
  spec: ToolSpec
  initialInput?: unknown
  onOpenMethod?: () => void
  onResult?: (result: ToolResult | null) => void
  embedded?: boolean
  persist?: boolean
  /** Keep Age-to-Age Factors' picks on this device, where the page keeps the draft itself (a tool's page as steps). */
  keepPicks?: boolean
  /**
   * The slug of the tool that sent this run (the run URL's `?from=`): every
   * value it carried arrives **linked** to it, not as the reader's own
   * (docs/tool-template-v2.md §3.3).
   */
  sender?: string | null
}

export function useToolCard({ spec, initialInput, onOpenMethod, onResult, embedded = false, persist = false, keepPicks = false, sender = null }: ToolCardOptions) {
  const navigate = useNavigate()
  const storeKey = `${DRAFT_STORE}${spec.id}`
  const [draft, setDraft] = useState<Draft>(() =>
    (persist && initialInput === undefined ? draftFromStore(spec, readStore(storeKey)) : null) ?? initialDraft(spec, initialInput),
  )
  useEffect(() => {
    if (persist) writeStore(storeKey, draftToStore(spec, draft))
  }, [persist, storeKey, spec, draft])

  // A reset can be taken back for a few seconds: one tap shouldn't cost a
  // reader the triangle they typed in.
  const [undo, setUndo] = useState<Draft | null>(null)
  useEffect(() => {
    if (!undo) return
    const t = window.setTimeout(() => setUndo(null), 8000)
    return () => window.clearTimeout(t)
  }, [undo])
  const undonePicks = useRef<Pick[]>([])
  const reset = () => {
    if (draftToStore(spec, draft) !== null) setUndo(draft)
    undonePicks.current = picks
    setDraft(initialDraft(spec))
    setPicks([])
  }
  const undoReset = () => {
    if (undo) {
      setDraft(undo)
      setPicks(undonePicks.current)
    }
    setUndo(null)
  }

  // OSFI's filings are fetched the first time a card needs them; the run waits for them.
  const wantsFilings = needsFilings(spec, draft)
  const [filingsReady, setFilingsReady] = useState(() => filingsInstalled() !== null)
  const [filingsFailed, setFilingsFailed] = useState(false)
  useEffect(() => {
    if (!wantsFilings || filingsReady) return
    let live = true
    loadFilings().then(() => live && setFilingsReady(true), () => live && setFilingsFailed(true))
    return () => { live = false }
  }, [wantsFilings, filingsReady])

  const lastGood = useRef<ToolResult | null>(null)
  const [sourcing, setSourcing] = useState<Sourcing | null>(null)
  // What another tool filled, and with what (the template's "linked" tag).
  const [origins, setOrigins] = useState<Record<string, Origin>>(() =>
    arrivalOrigins(spec, sender ? toolBySlug(sender) : undefined, initialInput),
  )
  /** Drop a link: the value stays, and is the reader's own. */
  const unlink = (key: string) => setOrigins(o => {
    const next = { ...o }
    delete next[key]
    return next
  })
  /** Set a field from another tool's result, remembered as linked to it. */
  const takeFrom = (key: string, value: number, tool: ToolSpec) => {
    set(key, value)
    setOrigins(o => ({ ...o, [key]: originOf(tool.name, value, tool.id) }))
  }
  // Age-to-Age Factors' selection exhibit (§6.6): the picks, one per interval,
  // each the average it names (`Pick`), so an edit to the triangle keeps them.
  // They are kept with the draft on this device and ride a run link after its
  // input, so Back and a shared link come back to them.
  const selecting = spec.id === SELECTING_TOOL
  const picksKey = `${storeKey}:picks`
  const [picks, setPicks] = useState<Pick[]>(() => {
    if (!selecting) return []
    const fromLink = typeof window === 'undefined' ? null : picksFromHash(window.location.hash)
    if (fromLink) return fromLink
    return (keepPicks || (persist && initialInput === undefined) ? picksFromStore(readStore(picksKey)) : null) ?? []
  })
  useEffect(() => {
    if ((persist || keepPicks) && selecting) writeStore(picksKey, picks.some(Boolean) ? JSON.stringify(picks) : null)
  }, [persist, keepPicks, selecting, picksKey, picks])

  const outcome = useMemo(() => {
    if (wantsFilings && !filingsReady) {
      return {
        result: null as ToolResult | null,
        error: filingsFailed ? "OSFI's filings couldn't be loaded. Check your connection and reload the page." : (null as string | null),
        errorField: null as string | null,
        loading: !filingsFailed,
      }
    }
    try {
      const result = runTool(spec, draft)
      lastGood.current = result
      return { result, error: null as string | null, errorField: null as string | null, loading: false }
    } catch (err) {
      if (err instanceof ToolInputError) return { result: lastGood.current, error: readerMessage(spec, err), errorField: err.field, loading: false }
      throw err
    }
  }, [spec, draft, wantsFilings, filingsReady, filingsFailed])
  const result = outcome.result
  const stale = outcome.error !== null
  // The figure (§6.7), from the same run as the tiles.
  const figure = useMemo(() => (result ? figureFor(result) : null), [result])

  // The session remembers each tool's last good run, for the candidates a
  // cell's stepper offers elsewhere (§6.6); a source sheet is told each result.
  useEffect(() => {
    if (result && !stale) rememberRun(spec.id, result.input)
    onResult?.(stale ? null : result)
  }, [result, stale, spec.id, onResult])

  // An answer recomputed because the reader changed an input: the adding
  // machine's crank, once the change settles (a slider drag is one crank).
  // A run the reader didn't cause (first render, a link arriving) is silent.
  const readerChanged = useRef(false)
  const crank = useSettledSound('addingMachine')
  useEffect(() => {
    if (!readerChanged.current || !result || stale) return
    readerChanged.current = false
    crank()
  }, [result, stale, crank])

  const set = (key: string, value: unknown) => {
    readerChanged.current = true
    setDraft(d => ({ ...d, [key]: value }))
  }
  /** Back to the example's value: the field leaves the draft, so the run reports it as a default. */
  const unset = (key: string) => {
    readerChanged.current = true
    setDraft(d => {
      const next = { ...d }
      delete next[key]
      return next
    })
  }
  const valueOf = (f: ToolSpec['fields'][number]) => draft[f.key] ?? (f as { default: unknown }).default
  /**
   * Whether the reader has changed a field from the example. The draft holds
   * every input that isn't a judgment from the start, so "in the draft" is
   * not the test; "still the example's value" is.
   */
  const touched = (f: ToolSpec['fields'][number]) => {
    const v = draft[f.key]
    if (v === undefined) return false
    const d = (f as { default: unknown }).default
    if (f.kind === 'number') return typeof v !== 'number' && typeof v !== 'string' ? true : Number(v) !== d
    return JSON.stringify(v) !== JSON.stringify(d)
  }

  /** A figure's dragged point sets its input, held to the field's step and bounds as a slider is. */
  const dragTo = (key: string, value: number) => {
    const f = spec.fields.find(x => x.key === key)
    if (!f || f.kind !== 'number') return
    const stepped = f.integer ? Math.round(value) : Math.round(value / f.step) * f.step
    set(key, Math.min(f.max, Math.max(f.min, Number(stepped.toFixed(10)))))
  }

  // A field given a published figure holds a reference to it, not a number
  // (docs/assumptions-bank.md): the card draws the figure's value, and typing
  // or sliding replaces the reference with the reader's own number.
  const drawnFigure = (f: NumberField): BankFigure | null => {
    const ref = assumptionRef(draft[f.key])
    return ref ? bankFigure(ref) ?? null : null
  }
  // The "not fact checked yet" warning of a figure the card already says it
  // of, under its field — said once, where the figure is.
  const shownUnderField = new Set(
    spec.fields.flatMap(f => {
      const fig = f.kind === 'number' ? drawnFigure(f) : null
      return fig && fig.verdict !== 'verified' ? [uncheckedWarning(f.label, fig)] : []
    }),
  )
  const bankValue = (f: NumberField): number | null => {
    if (!assumptionRef(draft[f.key])) return null
    return drawnFigure(f)?.value ?? f.default
  }
  // A field given a filed value holds a reference to the filing's cell: the card
  // draws the value as filed, and an edit replaces it with the reader's own.
  const drawnFiling = (f: NumberField): FiledCell | null => {
    const ref = filedRef(draft[f.key])
    if (!ref || !filingsReady) return null
    try {
      return filedCell(ref)
    } catch {
      return null
    }
  }
  const filedNumber = (f: NumberField): number | null => {
    const cell = drawnFiling(f)
    if (!cell) return filedRef(draft[f.key]) ? f.default : null
    return cell.source.units === '%' && f.unit === 'percent' ? cell.value / 100 : cell.value
  }
  /** A number field's value as drawn: the published figure's, the filed one, or the draft's, or the default. */
  const numberOf = (f: NumberField): number => bankValue(f) ?? filedNumber(f) ?? Number(valueOf(f))

  /** Open the tool a column's values come from, filled from this grid where it can be (§6.6). */
  const fillFrom = (field: TableField, key: string, source: ColumnSource) => {
    const tool = toolById(source.tool)
    if (!tool) return
    const column = field.columns.find(c => c.key === key)
    const rows = valueOf(field) as DraftRow[]
    setSourcing({
      title: `${column?.label ?? key} from ${tool.name}`,
      how: source.how,
      tool,
      initial: source.prefill?.(rows) ?? (lastRun(tool.id) as ToolInput | undefined),
      apply: r => {
        const filled = fillColumn(valueOf(field) as DraftRow[], key, source.take(r, rows))
        set(field.key, filled)
        setOrigins(o => ({ ...o, [`${field.key}.${key}`]: originOf(tool.name, columnValues(filled, key)) }))
      },
    })
  }

  /** The tools a number field can be taken from (§6.6), each opening in the source sheet. */
  const sourcesFor = (f: NumberField): ScalarSourceLink[] =>
    embedded ? [] : scalarSources(spec.id, f.key).map(source => ({
      label: toolById(source.tool)?.name ?? source.tool,
      open: () => {
        const tool = toolById(source.tool)
        if (!tool) return
        setSourcing({
          title: `${f.label} from ${tool.name}`,
          how: source.how,
          tool,
          initial: lastRun(tool.id),
          apply: r => {
            const v = source.take(r)
            if (v != null && Number.isFinite(v)) {
              set(f.key, v)
              setOrigins(o => ({ ...o, [f.key]: originOf(tool.name, v) }))
            }
          },
        })
      },
    }))

  const slug = toolSlug(spec)
  const averages = useMemo(() => (selecting && result ? averageRows(result.input) : []), [selecting, result])
  const selections = useMemo<(Selection | null)[]>(
    () => (selecting && result ? picksToSelections(picks, averages, (result.values.intervals as string[] | undefined)?.length ?? 0) : []),
    [selecting, result, picks, averages],
  )
  const setSelections = (next: (Selection | null)[]) => setPicks(selectionsToPicks(next))
  const picked = selecting && selections.some(Boolean)
  /** What a hand-off would carry from the current result, or null while there is no good one. */
  const buildFor = (next: ToolHandoff): Partial<ToolInput> | null => {
    if (!result || stale) return null
    if (picked && next.tool === DEVELOPMENT_TOOL) {
      return selectionsToFactors(result.values.ages as number[], result.values.averages as (number | null)[], selections)
    }
    return next.build(result.input, result, intoFor(next).into)
  }
  /**
   * What a hand-off lays its column over. Development to Ultimate holds only
   * factors, so while they are still the ones Age-to-Age Factors sent, a method
   * with no rows the reader typed starts from that triangle's origins and
   * latest values (`seeded`), not from its four example rows.
   */
  const intoFor = (next: ToolHandoff): { into: Partial<ToolInput> | undefined; seeded: ToolInput['rows'] | null } => {
    const into = receiverDraft(next.tool)
    const method = toolById(next.tool)
    if (spec.id !== DEVELOPMENT_TOOL || !method || !TRIANGLE_METHODS.includes(next.tool) || into?.rows !== undefined) return { into, seeded: null }
    const link = origins.factors
    if (link?.tool !== TRIANGLE_TOOL || !originHolds(link, draft.factors)) return { into, seeded: null }
    const seeded = triangleRowsFor(method, result?.input.factors)
    return seeded ? { into: { ...(into ?? {}), rows: seeded }, seeded } : { into, seeded: null }
  }
  /** Open the next tool with what this one gives it, naming this one as the sender so the values arrive linked. */
  const sendTo = (n: Neighbour) => {
    const built = buildFor(n.handoff)
    if (!built) return
    // The rows a triangle brought are remembered as such, so the next triangle replaces them.
    if (TRIANGLE_METHODS.includes(n.tool.id)) {
      const { seeded } = intoFor(n.handoff)
      writeStore(`${ARRIVED_STORE}${n.tool.id}`, seeded ? JSON.stringify(seeded) : null)
    }
    navigate(handoffPath(runPath(toolSlug(n.tool), built, n.tool.area), slug))
  }
  const neighbours = useMemo(() => (embedded ? { before: [], after: [] } : { before: takesFrom(spec.id), after: givesTo(spec) }), [embedded, spec])
  // Once a link has been made, Takes from names only the tool it came from.
  const linkedTool = Object.entries(origins).find(([key, o]) => o.tool && originHolds(o, draft[key]))?.[1].tool ?? null
  const sends = neighbours.after.flatMap(n => {
    if (!result || stale) return []
    return [{
      key: `next-${n.tool.id}`,
      label: `Send ${picked && n.tool.id === 'reserving.development_to_ultimate' ? 'selections ' : ''}to ${n.handoff.label}`,
      icon: 'next' as const,
      run: () => sendTo(n),
    }]
  })
  const download = () => { if (result) downloadWorkbook(`${slug}.xlsx`, toolResultSheets(spec, result)) }
  const menu: ToolMenuItem[] = [
    ...(onOpenMethod ? [{ key: 'method', label: 'Read about the method', icon: 'method' as const, run: onOpenMethod }] : []),
    { key: 'link', label: 'Copy link to this run', icon: 'link', run: () => {
      const extra = selecting ? picksFragment(picks) : null
      return `${window.location.origin}${runPath(slug, draft, spec.area)}${extra ? `&${extra}` : ''}`
    } },
    { key: 'ai', label: 'Copy for Claude or ChatGPT', icon: 'ai', run: () => runToolCall(spec, draft) },
    { key: 'json', label: 'Copy result as JSON', icon: 'json', disabled: !result, run: () => JSON.stringify(result, null, 2) },
    { key: 'xlsx', label: 'Download .xlsx', icon: 'download', disabled: !result || stale, run: download },
    ...sends,
  ]

  const grid = spec.grid ? (spec.fields.find(f => f.key === spec.grid) as TableField) : null
  // Every grid-shaped input is drawn: a tool may take two triangles (a ratio) or
  // a table beside its result (rate changes beside the on-level factors).
  const triangles = spec.fields.filter((f): f is TriangleField => f.kind === 'triangle')
  const tables = spec.fields.filter((f): f is TableField => f.kind === 'table' && f.key !== spec.grid)
  const labelled = triangles.length + tables.length + (grid ? 1 : 0) > 1
  const scalars = spec.fields.filter(f => (f.kind === 'number' || f.kind === 'choice' || f.kind === 'date') && fieldVisible(spec, f, draft)) as (NumberField | ChoiceField | DateField)[]
  // An input's problem is said where the input is; one the card draws nowhere is said under the tiles.
  const drawn = new Set([...triangles, ...tables, ...(grid ? [grid] : []), ...scalars].map(f => f.key))
  const errorAt = (key: string) => (outcome.errorField === key ? outcome.error : null)
  const looseError = outcome.error && !drawn.has(outcome.errorField ?? '') ? outcome.error : null

  return {
    spec, slug, draft, set, unset, valueOf, numberOf, touched,
    undo, reset, undoReset,
    outcome, result, stale, figure, dragTo,
    sourcing, setSourcing, origins, unlink, takeFrom, linkedTool,
    neighbours, buildFor, sendTo,
    selecting, selections, setSelections, picked,
    drawnFigure, drawnFiling, shownUnderField, bankValue, filedNumber, fillFrom, sourcesFor,
    menu, sends, download,
    grid, triangles, tables, labelled, scalars, errorAt, looseError,
  }
}

export type ToolCardModel = ReturnType<typeof useToolCard>
