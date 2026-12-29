/**
 * The shape every Actuarial Tool takes (docs/actuarial-tools.md §5).
 *
 * A tool answers one question with one method (R9). Its spec is plain data
 * plus one pure `compute`: the card (`components/tools/ToolCard.tsx`), the
 * MCP connector (`run_tool`) and the JSON schema an agent reads are all drawn
 * from it, so the three can't disagree about what a tool takes or gives.
 *
 * Imports in `lib/tools/` are relative only — the engine is bundled for the
 * serverless functions (`npm run tools:bundle`), outside the app's `@/` alias.
 */

import type { AssumptionSource } from './bank'
import type { FiledSource } from './filings'

export type PracticeArea = 'data' | 'reserving' | 'ratemaking' | 'distributions' | 'credibility' | 'finance' | 'capital' | 'general'

/** How a number is read and shown. A `percent` is stored as a decimal (0.05) and shown as 5%. */
export type NumberUnit = 'percent' | 'money' | 'factor' | 'count' | 'years' | 'plain'

interface FieldBase {
  key: string
  label: string
  /** The symbol the notation uses for it (i, n, V…). */
  symbol?: string
  /** A field that is a matter of judgment (R3): left at its default, the result says so. */
  judgment?: boolean
  /** What it is, for an agent reading the schema. */
  description: string
  /** Drawn only while another field holds one of these values (a CV only matters for severity). */
  showWhen?: { field: string; in: string[] }
}

export interface NumberField extends FieldBase {
  kind: 'number'
  unit: NumberUnit
  min: number
  max: number
  /** The slider's step, in stored units. */
  step: number
  /** The slider's ends, where `min` and `max` are only the validation bounds (an amount can be any size). */
  sliderMin?: number
  sliderMax?: number
  /** What the card prints for 0, where 0 means something other than nothing ("All" years). */
  zeroLabel?: string
  default: number
  integer?: boolean
  /**
   * The Assumptions Bank kinds this field takes a published figure of
   * (docs/assumptions-bank.md §4.2): its input may then be a reference,
   * `{ "assumption": "<id>" }`, read in by `normalizeInput` with its source.
   */
  bank?: string[]
  /**
   * The OSFI filing lines this field takes a filed value of (their addresses,
   * `P100005001`): its input may then be `{ "filed": "osfi-pc:<quarter>:<id>:<address>" }`,
   * read in by `normalizeInput` with where it was filed (`filings.ts`).
   */
  filed?: string[]
}

/** A date, held as 'YYYY-MM-DD' (an effective date, a valuation date). */
export interface DateField extends FieldBase {
  kind: 'date'
  default: string
}

export interface ChoiceField extends FieldBase {
  kind: 'choice'
  /** An option's `group` is the value of the field named by `within` that it belongs under. */
  options: { value: string; label: string; group?: string }[]
  default: string
  /**
   * The choice field this one's options depend on (a return's lines depend on
   * its page): a card lists only the options whose `group` is that field's
   * value (`choiceOptions`), and goes back to this field's default when that
   * field changes.
   */
  within?: string
  /**
   * Options that arrive with data loaded on demand, so the list is never whole:
   * a value not among them is passed to the tool, which checks it, and the
   * schema names no enum.
   */
  open?: boolean
}

export interface TableColumn {
  key: string
  label: string
  kind: 'text' | 'number'
  unit?: NumberUnit
  /** A column that may be left blank (a text one reads as '', a number one as null). */
  optional?: boolean
  /** A column whose values are a matter of judgment (R3), marked ◆ in its header. */
  judgment?: boolean
  /** What an empty cell of it shows, faintly: the words it takes ("exclude…"). */
  placeholder?: string
  /**
   * A computed column's formula in terms of the table's other columns, each
   * written `{key}` — the card prints it with the exhibit's column numbers,
   * `(4) = (1) + (5)` (docs/actuarial-tools.md §19).
   */
  formula?: string
}

/** Rows of named columns: origins with their figures, cash flows with their times. */
export interface TableField extends FieldBase {
  kind: 'table'
  columns: TableColumn[]
  minRows: number
  maxRows: number
  default: TableRow[]
}

/** A development triangle: origins down, ages across, blanks below the diagonal. */
export interface TriangleField extends FieldBase {
  kind: 'triangle'
  default: Triangle
}

export type ToolField = NumberField | ChoiceField | DateField | TableField | TriangleField

export type TableRow = Record<string, string | number | null>

export interface Triangle {
  origins: string[]
  ages: number[]
  /** values[origin][age]; null where the origin hasn't reached the age. */
  values: (number | null)[][]
}

export type FieldValue = number | string | TableRow[] | Triangle
export type ToolInput = Record<string, FieldValue>

/** A headline result, led by its symbol, as the simulator's μ and σ are. */
export interface Tile {
  symbol: string
  label: string
  value: number
  unit: NumberUnit
}

/** A table the card draws and the export writes. Computed columns are flagged so the card shades them. */
export interface ResultTable {
  columns: (TableColumn & { computed?: boolean })[]
  rows: TableRow[]
  /** A last row set apart (a total, the averages). */
  footer?: TableRow
  /** The row the run is about (the line an insurer was asked for), marked where the table is drawn. */
  highlight?: number
}

export interface TraceStep {
  label: string
  /** The formula with values in place, as plain text. */
  formula: string
  result: number
  unit: NumberUnit
}

export interface Judgment {
  field: string
  label: string
  value: FieldValue
  default: boolean
  /** The published figure the value was taken from, when it came from the Assumptions Bank. */
  source?: AssumptionSource
  /** The filing the value was read from, when it came from OSFI's returns. */
  filed?: FiledSource
}

export interface ToolOutput {
  tiles: Tile[]
  /**
   * Set when the tiles are the terms of one result (a factor for each interval),
   * to that result's name: none of them leads, and they are read as one row.
   */
  series?: string
  table?: ResultTable
  trace: TraceStep[]
  warnings: string[]
  /** The typed values, for an agent and for the next tool in a chain. */
  values: Record<string, unknown>
  /** One line saying what came out, for agents; built from the tiles when absent. */
  summary?: string
}

/** Where a result can go next (§6.5): the next tool, already filled in. */
export interface ToolHandoff {
  tool: string
  label: string
  /**
   * What the next tool receives. `into` is that tool's own input where there
   * is one (its draft on this device, a workflow step's own values): a hand-off
   * carrying one column of a table (the CDFs) lays it over the reader's rows
   * rather than replacing them, and falls back to the next tool's example.
   */
  build: (input: ToolInput, output: ToolOutput, into?: Partial<ToolInput>) => Partial<ToolInput>
}

export interface ToolSpec {
  /** Public API (R8): `area.name`, never renamed. */
  id: string
  version: string
  name: string
  area: PracticeArea
  /** The one question it answers (R9). */
  answers: string
  /**
   * The short names a reader or an agent types for it ("BF", "LDF", "CDF"):
   * matched by the Tools search and `list_tools`, never shown on the card.
   */
  aka?: string[]
  fields: ToolField[]
  /**
   * The choice field that picks which quantity is the answer (Bond Price's
   * `solve`: price, yield, coupon or term). The template draws it on the
   * answer card as a "Solve for" strip, not as an input (docs/tool-template-v3.md §3).
   */
  solveFor?: string
  /** The formula with live values, under the title. */
  notation: (input: ToolInput) => string
  compute: (input: ToolInput) => ToolOutput
  /** `table` draws the result table as the view; `none` leaves the tiles alone. */
  view: 'table' | 'none'
  /** The result table's name, where it is drawn under the grids it is computed from ("Ratios, A / B"). */
  resultLabel?: string
  /**
   * For a table tool: the input field the result table extends. The card
   * draws that field's columns as editable and the computed ones beside them,
   * so the grid is the input and the output at once (§6.3).
   */
  grid?: string
  /**
   * For a tool that works a row out of a triangle: the triangle field the
   * result table's footer is drawn under, its first figure under the first age
   * (Age-to-Age Factors' averages, each under the age it develops from).
   */
  foot?: string
  method: {
    /** Vault concept page names (Concepts/<name>.md). */
    concepts: string[]
    readings: { resource: string; locator: string }[]
  }
  next?: ToolHandoff[]
  /**
   * The values a batch run lays side by side, one row per run (`runBatch`):
   * keys of the output's `values` (a `text` one a date or a label). Absent,
   * the comparison takes the tiles.
   */
  compare?: { key: string; label: string; unit: NumberUnit | 'text' }[]
  /**
   * The filed line a tool's answer recomputes (MCT Ratio's line 140). When
   * every filed input comes from one filing, the run reads that filing's own
   * figure beside its answer: in `values.filed_answer`, the working, and a
   * warning when the two differ by more than `tolerance` allows.
   */
  filedAnswer?: {
    /** Which tile the filed figure is the counterpart of. */
    tile: number
    address: string
    /** From the filed unit to the tile's (a ratio filed in % is 0.01). */
    scale: number
    /** How far apart the two may be, in the tile's unit, given the filed inputs' precision. */
    tolerance: (input: ToolInput, filed: number) => number
  }
}

/** The result of one run, as every surface receives it (§5). */
export interface ToolResult {
  tool: string
  version: string
  engine: string
  inputHash: string
  input: ToolInput
  summary: string
  tiles: Tile[]
  /** The tiles' name, when they are the terms of one result. */
  series?: string
  table?: ResultTable
  values: Record<string, unknown>
  judgments: Judgment[]
  warnings: string[]
  trace: TraceStep[]
  method: ToolSpec['method']
}

/** A bad input: named, explained, and correctable (§5, "errors are instructions"). */
export class ToolInputError extends Error {
  constructor(public field: string, message: string) {
    super(message)
    this.name = 'ToolInputError'
  }
}
