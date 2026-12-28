/**
 * **Where a value can come from** (docs/workflows-redesign.md §5.1) — one
 * registry of which tool can fill which input of another, read off the two
 * lists that already say so:
 *
 * - `COLUMN_SOURCES` and `SCALAR_SOURCES` (`lib/toolColumns.ts`), keyed by the
 *   input, each with the sentence that says how its values are matched;
 * - the engine's hand-offs (`ToolSpec.next`), each an opaque `build()`. Which
 *   inputs one fills is found by running it once on the two tools' own
 *   examples; the values it carries are then taken out of it input by input.
 *
 * An input is named by its field's key, or `field.column` for one column of a
 * table. A source's id is the input it fills and the tool it comes from
 * (`reserving.chain_ladder:rows.cdf<reserving.development_to_ultimate`), which
 * is what a workflow's link stores.
 *
 * New sources go in `toolColumns.ts`, where they say which input they fill.
 * `workflowSources.test.ts` holds every hand-off to having a source here for
 * everything it carries. Pure.
 */

import { columnSources, scalarSources } from './toolColumns'
import { TOOLS, defaultInput, runTool, toolById, type FieldValue, type TableField, type TableRow, type ToolHandoff, type ToolInput, type ToolResult, type ToolSpec } from './tools'

interface SourceBase {
  /** `<receiving tool>:<input>< <giving tool>`, without the space. */
  id: string
  /** The tool the value comes from. */
  tool: string
  /** The input it fills: a field's key, or `field.column`. */
  input: string
  /** How its values are found or matched, in one line. */
  how: string
  /**
   * The same figure fills more than one input of the tool (a Trend Fit is a
   * frequency trend or a severity trend, never both at once), so which one it
   * is has to be the reader's choice.
   */
  shared?: boolean
}

export type WorkflowSource = SourceBase & (
  | { fills: 'field'; take: (result: ToolResult) => FieldValue | undefined }
  /** One value per row of the table it lands in; null for a row it has nothing for. */
  | { fills: 'column'; take: (result: ToolResult, rows: TableRow[]) => (string | number | null)[] }
)

/** An input's key taken apart: the field, and the column of a table. */
export function inputKey(input: string): { field: string; column?: string } {
  const dot = input.indexOf('.')
  return dot < 0 ? { field: input } : { field: input.slice(0, dot), column: input.slice(dot + 1) }
}

export const sourceId = (toolId: string, input: string, from: string) => `${toolId}:${input}<${from}`

/**
 * What a hand-off fills where its giving tool can't be run on its example to
 * find out: Insurer Return needs OSFI's filings, which arrive after the page.
 */
const HANDOFF_FIELDS: Readonly<Record<string, readonly string[]>> = {
  'data.insurer_return>capital.mct_ratio': ['test', 'capital', 'insurance', 'market', 'credit', 'operational'],
}

const UNTOUCHED = '\u0000untouched'

/** A table's rows with every cell marked, so what a hand-off leaves alone can be told from what it writes. */
function markedRows(field: TableField): TableRow[] {
  return field.default.map(() => Object.fromEntries(field.columns.map(c => [c.key, UNTOUCHED])))
}

/**
 * The inputs a hand-off fills. One that lays a column over the receiving
 * tool's own rows (`into`) fills that column; any other field it returns is
 * filled whole.
 */
export function handoffInputs(giver: ToolSpec, handoff: ToolHandoff, from?: ToolInput): string[] {
  const target = toolById(handoff.tool)
  if (!target) return []
  const known = HANDOFF_FIELDS[`${giver.id}>${target.id}`]
  if (known && !from) return [...known]
  let built: Partial<ToolInput>
  try {
    const result = runTool(giver, from ?? {})
    const into = Object.fromEntries(target.fields.flatMap(f => (f.kind === 'table' ? [[f.key, markedRows(f)]] : []))) as Partial<ToolInput>
    built = handoff.build(result.input, result, into)
  } catch {
    return []
  }
  return Object.keys(built).flatMap(key => {
    const field = target.fields.find(f => f.key === key)
    if (!field || built[key] === undefined) return []
    if (field.kind !== 'table') return [key]
    const rows = built[key] as TableRow[]
    const kept = (column: string) => rows.length > 0 && rows.every(r => r[column] === UNTOUCHED)
    return field.columns.some(c => kept(c.key)) ? field.columns.filter(c => !kept(c.key)).map(c => `${key}.${c.key}`) : [key]
  })
}

function fromHandoff(target: ToolSpec, giver: ToolSpec, handoff: ToolHandoff, input: string): WorkflowSource {
  const { field, column } = inputKey(input)
  const base = { id: sourceId(target.id, input, giver.id), tool: giver.id, input, how: `From ${giver.name}` }
  if (column === undefined) return { ...base, fills: 'field', take: result => handoff.build(result.input, result)[field] }
  return {
    ...base,
    fills: 'column',
    take: (result, rows) => {
      const built = handoff.build(result.input, result, { [field]: rows } as Partial<ToolInput>)[field] as TableRow[]
      return rows.map((_, i) => built[i]?.[column] ?? null)
    },
  }
}

function explicitSources(spec: ToolSpec): WorkflowSource[] {
  const out: WorkflowSource[] = []
  const uses = new Map<unknown, number>()
  const listed = spec.fields.flatMap(f => scalarSources(spec.id, f.key).map(s => ({ key: f.key, s })))
  for (const { s } of listed) uses.set(s, (uses.get(s) ?? 0) + 1)
  for (const { key, s } of listed) {
    out.push({
      id: sourceId(spec.id, key, s.tool),
      tool: s.tool,
      input: key,
      how: s.how,
      ...(uses.get(s)! > 1 ? { shared: true } : {}),
      fills: 'field',
      take: result => {
        const v = s.take(result)
        return v === null || !Number.isFinite(v) ? undefined : v
      },
    })
  }
  // One column source on several columns (Column Arithmetic's answers, into its own A or B) is a choice too.
  const columns = spec.fields.flatMap(f => (f.kind === 'table' ? f.columns.flatMap(c => columnSources(spec.id, c.key).map(s => ({ input: `${f.key}.${c.key}`, s }))) : []))
  for (const { s } of columns) uses.set(s, (uses.get(s) ?? 0) + 1)
  for (const { input, s } of columns) {
    out.push({ id: sourceId(spec.id, input, s.tool), tool: s.tool, input, how: s.how, ...(uses.get(s)! > 1 ? { shared: true } : {}), fills: 'column', take: s.take })
  }
  return out
}

const registry = new Map<string, WorkflowSource[]>()

/** Every source of a tool's inputs, in the order of its fields. */
export function sourcesFor(toolId: string): WorkflowSource[] {
  const known = registry.get(toolId)
  if (known) return known
  const spec = toolById(toolId)
  if (!spec) return []
  const out = explicitSources(spec)
  for (const giver of TOOLS) {
    for (const handoff of giver.next ?? []) {
      if (handoff.tool !== toolId) continue
      for (const input of handoffInputs(giver, handoff)) {
        const id = sourceId(toolId, input, giver.id)
        const listed = out.findIndex(s => s.id === id)
        // Both lists have it: the one that says how the values are matched is kept,
        // and it isn't in doubt which input the figure is for, since the hand-off says.
        if (listed >= 0) {
          const { shared: _shared, ...kept } = out[listed]
          out[listed] = kept as WorkflowSource
        } else out.push(fromHandoff(spec, giver, handoff, input))
      }
    }
  }
  // A tool that fills a whole table fills its columns: offer the table, not both.
  const whole = new Set(out.filter(s => s.fills === 'field').map(s => `${s.input}<${s.tool}`))
  const kept = out.filter(s => s.fills === 'field' || !whole.has(`${inputKey(s.input).field}<${s.tool}`))
  const place = new Map(Object.keys(defaultInput(spec)).map((key, i) => [key, i]))
  kept.sort((a, b) => place.get(inputKey(a.input).field)! - place.get(inputKey(b.input).field)!)
  registry.set(toolId, kept)
  return kept
}

/** A stored source, found again; undefined for one that is no longer there. */
export function sourceById(toolId: string, id: string): WorkflowSource | undefined {
  return sourcesFor(toolId).find(s => s.id === id)
}
