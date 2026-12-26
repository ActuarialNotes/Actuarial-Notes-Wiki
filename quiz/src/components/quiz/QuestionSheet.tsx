import { useCallback, useEffect, useMemo, useRef, useState, type PointerEvent as ReactPointerEvent } from 'react'
import { Workbook, type WorkbookInstance } from '@fortune-sheet/react'
import '@fortune-sheet/react/dist/index.css'
import { AlertTriangle, Calculator, ChevronDown, Download, ExternalLink, Maximize2, Minimize2, MoreHorizontal, PanelRight, Redo2, RotateCcw, Undo2, X } from 'lucide-react'
import { MarkdownText } from '@/components/MarkdownText'
import { questionPreview } from '@/lib/questionPreview'
import { applyAppFontToSheets } from '@/lib/sheetFont'
import { cn } from '@/lib/utils'
import { CheckMark } from '@/components/CheckMark'
import { INK_MENU, INK_MENU_DETAIL, INK_MENU_HEADING, INK_MENU_ICON, inkChevron, inkMenuDanger, inkMenuItem, inkTrigger } from '@/components/ui/ink'
import { PANE_SHELL } from '@/components/ui/SheetHandle'
import { useIsMobile } from '@/hooks/useIsMobile'
import { useContainTouches, useSheetTouchScroll } from '@/hooks/useSheetTouchScroll'
import { useQuestionSheetStore } from '@/stores/questionSheetStore'
import { fromFortune, parseSheetFile, toFortune, toXlsxSheets, type FortuneSheet, type SheetFile } from '@/lib/project/sheetFile'
import { downloadWorkbook } from '@/lib/xlsx'
import { cellSelection } from '@/lib/sheetSelection'
import {
  cellAddress, clampDockHeight, columnWidths, clampDockWidth, clampWindowRect, defaultDockWidth, defaultWindowRect,
  formatStat, offListCells, offListFunctions, parseCell, phoneRowCount, questionMarkdown, questionWorkbook, rowHeights,
  selectionStats, shownValue, type SelectionStats, type WindowRect,
} from '@/lib/questionSheet'
import {
  SHEET_RULES, SHEET_RULES_LABEL, isBlockedFunctionKey, loadSheetRules, saveSheetRules, type SheetRules,
} from '@/lib/sheetRules'
import type { SpreadsheetProfile } from '@/data/examSpreadsheets'
import type { Question, QuizMode } from '@/lib/parser'
import pearsonVue from '@/data/pearsonVueFunctions.json'
import {
  KEYPAD_FUNCTIONS, backspace, cellContent, closeBrackets, editEntry, isPointing, pointAt, readyEntry, typeFunction, typeInto,
  valueAsFormula, type Entry, type KeypadFormat, type KeypadKey,
} from '@/lib/sheetKeypad'
import SheetKeypad from './SheetKeypad'
import FormulaRefBoxes from './FormulaRefBoxes'
import SelectionHandle from './SelectionHandle'
import CopyFormulaButton from './CopyFormulaButton'
import { MAX_FILL_CELLS, fillDirection, filledFormulas, type FormulaFill } from '@/lib/formulaFill'
import type { SheetRange } from '@/lib/sheetSelection'
import { formulaRefs } from '@/lib/formulaRefs'

/**
 * **Open in Spreadsheet** — the question's spreadsheet, beside it
 * (docs/question-spreadsheet.md).
 *
 * It opens **docked**: on the right of a wide screen, the question still
 * readable beside it, or as a sheet up from the bottom of a narrow one. **Pop
 * out** lifts it into a window of its own, moved by its title bar and sized by
 * its corner, which is how the test driver's tools sit over the question.
 * **Full screen** (the concept reader's focus toggle) spreads it over the whole
 * screen, docked or popped, until it is pressed again or Esc.
 *
 * The header is the concept reader's: the name, then the exam-day rules as a
 * dropdown ("Exam rules: Warn"), and More (pop out or dock, download, reset),
 * full screen and close as 44px round buttons. In full screen a strip under it
 * keeps the question in reach, one line until it is tapped.
 *
 * On a phone the grid's desktop toolbar is hidden (undo, redo and the number
 * formats are on the keypad and in the footer), the sheet opens with the
 * question's rows and a few spare rather than a hundred, and the footer
 * shows what a selected range adds up to instead of repeating the cell the
 * formula bar already names.
 *
 * The sheet starts with the question's own tables (`questionWorkbook`) and is
 * kept per question with the quiz session. The exam day's rules — Off, Warn,
 * Enforce — check formulas against the test driver's published function list;
 * where the exam's spreadsheet is Excel itself (ALTAM, ASTAM) there is no list,
 * and the rules are Off and Enforce, the keys the exam disables.
 * The cell selected here is what the answer boxes' **Insert** button drops in
 * (`stores/questionSheetStore.ts`).
 *
 * Lazy: Fortune-sheet is the heaviest thing in the quiz, and most questions
 * never open it.
 */

applyAppFontToSheets()

/** Rows the phone's add-rows button adds, and Enter adds past the last row. */
const PHONE_ADD_ROWS = 5

// A profile's published function list, or null where the exam's spreadsheet
// is Excel itself and there is no list to check a formula against.
const FUNCTION_LISTS: Record<SpreadsheetProfile['id'], ReadonlySet<string> | null> = {
  'pearson-vue': new Set(pearsonVue.functions),
  'prometric-excel': null,
}

const DESCRIPTIONS: Record<SheetRules, string> = {
  off: 'The full spreadsheet. Nothing is checked.',
  warn: 'Everything works. A function you won’t have on exam day is pointed out.',
  enforce: 'Only what the exam-day spreadsheet allows. Other functions are refused, and function keys do nothing.',
}

// With no function list there is nothing to warn about: the rules are the keys alone.
const KEY_ONLY_RULES: readonly SheetRules[] = ['off', 'enforce']

function keyDescriptions(blocked: readonly string[]): Record<SheetRules, string> {
  const keys = blocked.length > 1 ? `${blocked.slice(0, -1).join(', ')} and ${blocked[blocked.length - 1]}` : blocked.join('')
  return {
    off: 'Every key works.',
    warn: 'Every key works.',
    enforce: `${keys} do nothing, as on exam day. Every Excel function is allowed, so formulas aren’t checked.`,
  }
}

const DOCK_WIDTH_KEY = 'question-sheet-width'
const DOCK_HEIGHT_KEY = 'question-sheet-height'
const WINDOW_KEY = 'question-sheet-window'

function readNumber(key: string): number | null {
  try {
    const n = Number(localStorage.getItem(key))
    return Number.isFinite(n) && n > 0 ? n : null
  } catch {
    return null
  }
}

function readRect(): WindowRect | null {
  try {
    const raw = JSON.parse(localStorage.getItem(WINDOW_KEY) ?? 'null') as WindowRect | null
    return raw && [raw.x, raw.y, raw.width, raw.height].every(Number.isFinite) ? raw : null
  } catch {
    return null
  }
}

function write(key: string, value: unknown): void {
  try { localStorage.setItem(key, typeof value === 'string' ? value : JSON.stringify(value)) } catch { /* quota */ }
}

function viewport() {
  return { width: window.innerWidth, height: window.innerHeight }
}

/** Drag with the pointer, calling `onMove` with how far it has gone. */
function startDrag(e: ReactPointerEvent, onMove: (dx: number, dy: number) => void, onEnd?: () => void) {
  e.preventDefault()
  const x0 = e.clientX
  const y0 = e.clientY
  const move = (ev: PointerEvent) => onMove(ev.clientX - x0, ev.clientY - y0)
  const up = () => {
    window.removeEventListener('pointermove', move)
    window.removeEventListener('pointerup', up)
    document.body.style.userSelect = ''
    onEnd?.()
  }
  document.body.style.userSelect = 'none'
  window.addEventListener('pointermove', move)
  window.addEventListener('pointerup', up)
}

export interface QuestionSheetProps {
  question: Question
  mode: QuizMode
  profile: SpreadsheetProfile
  /** The question's working so far, or undefined for a sheet not yet opened. */
  workbook: string | undefined
  onWorkbookChange: (questionId: string, workbook: string | null) => void
  onClose: () => void
}

export default function QuestionSheet({ question, mode, profile, workbook, onWorkbookChange, onClose }: QuestionSheetProps) {
  const narrow = useIsMobile(1023)
  const storeView = useQuestionSheetStore(s => s.view)
  const setView = useQuestionSheetStore(s => s.setView)
  const setSelected = useQuestionSheetStore(s => s.setSelected)
  const selected = useQuestionSheetStore(s => s.selected)
  // A window over the question needs room around it; a phone only docks.
  const view = narrow ? 'docked' : storeView

  const choices = profile.functionList ? SHEET_RULES : KEY_ONLY_RULES
  const [storedRules, setRules] = useState<SheetRules>(() => loadSheetRules(mode))
  // A stored Warn means nothing where there is no list: it reads as Off.
  const rules: SheetRules = choices.includes(storedRules) ? storedRules : 'off'
  const descriptions = profile.functionList ? DESCRIPTIONS : keyDescriptions(profile.blockedKeys)
  const [menuOpen, setMenuOpen] = useState(false)
  const [moreOpen, setMoreOpen] = useState(false)
  const [full, setFull] = useState(false)
  const [confirmReset, setConfirmReset] = useState(false)
  const [resetCount, setResetCount] = useState(0)
  const [notice, setNotice] = useState<string | null>(null)
  // The phone's keypad (SheetKeypad): open, and whether the phone's own
  // keyboard is up in its place.
  const [keypad, setKeypad] = useState(false)
  const [typing, setTyping] = useState(false)
  const keypadOn = narrow && keypad
  const allowed = FUNCTION_LISTS[profile.id]

  // The workbook the grid opens with: the reader's working, else the question's tables.
  const opening = useMemo<SheetFile>(
    () => (workbook ? parseSheetFile(workbook) : questionWorkbook(questionMarkdown(question))),
    // Re-read only for a new question or a reset; after that the grid owns it.
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [question.id, resetCount],
  )
  const initialData = useMemo(() => {
    const sheets = toFortune(opening)
    if (sheets[0]) {
      const widths = columnWidths(opening)
      sheets[0].config = { columnlen: widths, rowlen: rowHeights(opening, widths) }
      // A phone shows the question's rows and a few spare, not a hundred.
      if (narrow) sheets[0].row = phoneRowCount(opening)
    }
    return sheets
    // The grid reads its data once, when it mounts.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [opening])
  const [current, setCurrent] = useState<SheetFile>(opening)
  useEffect(() => { setCurrent(opening) }, [opening])

  const flagged = useMemo(() => (rules === 'off' || !allowed ? [] : offListCells(current, allowed)), [current, rules, allowed])
  const [flagIndex, setFlagIndex] = useState(0)

  // The selected range, what it adds up to and the number format its cells share.
  const range = useRef<{ row: [number, number]; column: [number, number] } | null>(null)
  const [stats, setStats] = useState<SelectionStats | null>(null)
  const [rangeFormat, setRangeFormat] = useState<string | null>(null)
  const [shownRange, setShownRange] = useState<SheetRange | null>(null)
  // The formula copy the range offers (CopyFormulaButton).
  const [fill, setFill] = useState<FormulaFill | null>(null)

  // ── Geometry ──────────────────────────────────────────────────────────────
  const [dockWidth, setDockWidth] = useState(() => clampDockWidth(readNumber(DOCK_WIDTH_KEY) ?? defaultDockWidth(viewport()), viewport()))
  const [dockHeight, setDockHeight] = useState(() => clampDockHeight(readNumber(DOCK_HEIGHT_KEY) ?? window.innerHeight * 0.55, viewport()))
  const [rect, setRect] = useState<WindowRect>(() => clampWindowRect(readRect() ?? defaultWindowRect(viewport()), viewport()))

  useEffect(() => {
    function onResize() {
      setDockWidth(w => clampDockWidth(w, viewport()))
      setDockHeight(h => clampDockHeight(h, viewport()))
      setRect(r => clampWindowRect(r, viewport()))
    }
    window.addEventListener('resize', onResize)
    return () => window.removeEventListener('resize', onResize)
  }, [])

  // Tell the page how much room the docked pane takes, so the question moves
  // out from under it (index.css, `.question-sheet-host`).
  useEffect(() => {
    const root = document.documentElement
    if (full) {
      root.dataset.questionSheet = 'full'
    } else if (view === 'docked') {
      root.dataset.questionSheet = 'docked'
      root.style.setProperty('--question-sheet-width', `${dockWidth}px`)
      root.style.setProperty('--question-sheet-height', `${dockHeight}px`)
    } else {
      root.dataset.questionSheet = 'popped'
    }
    return () => {
      delete root.dataset.questionSheet
      root.style.removeProperty('--question-sheet-width')
      root.style.removeProperty('--question-sheet-height')
    }
  }, [full, view, dockWidth, dockHeight])

  // Esc leaves full screen, unless a cell is being typed in (Esc cancels that).
  useEffect(() => {
    if (!full) return
    function onKey(e: KeyboardEvent) {
      if (e.key !== 'Escape' || menuOpen || moreOpen) return
      const t = e.target as HTMLElement | null
      if (t?.closest('input, textarea, [contenteditable="true"]')) return
      setFull(false)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [full, menuOpen, moreOpen])

  // Fortune-sheet measures its box on a window resize only, so a pane dragged
  // wider or a window popped out would keep the old canvas. Tell it.
  const gridRef = useRef<HTMLDivElement>(null)
  useEffect(() => {
    const el = gridRef.current
    if (!el || typeof ResizeObserver === 'undefined') return
    let frame = 0
    const observer = new ResizeObserver(() => {
      cancelAnimationFrame(frame)
      frame = requestAnimationFrame(() => window.dispatchEvent(new Event('resize')))
    })
    observer.observe(el)
    return () => { observer.disconnect(); cancelAnimationFrame(frame) }
  }, [])
  // A finger on the grid scrolls the grid, and nowhere on the pane pans the
  // quiz underneath (Fortune-sheet's own touch scrolling did both badly).
  useSheetTouchScroll(gridRef, () => { tappedOn.current = focus.current })

  // ── The grid ──────────────────────────────────────────────────────────────
  const api = useRef<WorkbookInstance | null>(null)
  const rulesRef = useRef(rules)
  rulesRef.current = rules
  const saveTimer = useRef<ReturnType<typeof setTimeout> | null>(null)
  const pending = useRef<FortuneSheet[] | null>(null)
  const focus = useRef<{ row: number; column: number } | null>(null)

  const say = useCallback((text: string) => setNotice(text), [])
  useEffect(() => {
    if (!notice) return
    const t = setTimeout(() => setNotice(null), 6000)
    return () => clearTimeout(t)
  }, [notice])

  // Fortune-sheet calls onChange again whenever the pane re-renders, so this
  // sets state only when something changed: a new object every time would
  // render, call onChange, and never let the save timer below run out.
  const measured = useRef('')
  const contentOf = useCallback((row: number, column: number) => {
    const a = api.current
    return a ? cellContent(a.getCellValue(row, column, { type: 'f' }), a.getCellValue(row, column, { type: 'v' })) : ''
  }, [])
  /** What each cell of a range holds, row by row. */
  const contentsOf = useCallback((r: SheetRange) => Array.from({ length: r.row[1] - r.row[0] + 1 }, (_, i) =>
    Array.from({ length: r.column[1] - r.column[0] + 1 }, (_, j) => contentOf(r.row[0] + i, r.column[0] + j))), [contentOf])
  const measure = useCallback(() => {
    const a = api.current
    const r = range.current
    let next: { range: SheetRange | null; stats: SelectionStats | null; format: string | null; fill: FormulaFill | null } = { range: null, stats: null, format: null, fill: null }
    // A whole column or row selected is a lot of cells; stop at a sheet's worth.
    if (a && r && (r.row[1] - r.row[0] + 1) * (r.column[1] - r.column[0] + 1) <= 20000) {
      const values: unknown[] = []
      const formats = new Set<string>()
      for (let row = r.row[0]; row <= r.row[1]; row++) {
        for (let column = r.column[0]; column <= r.column[1]; column++) {
          values.push(a.getCellValue(row, column, { type: 'v' }))
          const ct = a.getCellValue(row, column, { type: 'ct' }) as { fa?: string } | null | undefined
          formats.add(ct?.fa ?? 'General')
        }
      }
      const direction = values.length > 1 && values.length <= MAX_FILL_CELLS ? fillDirection(contentsOf(r)) : null
      next = {
        range: { row: r.row, column: r.column },
        stats: selectionStats(values),
        format: formats.size === 1 ? [...formats][0] : null,
        fill: direction && { direction, range: { row: r.row, column: r.column } },
      }
    } else if (r) {
      next = { range: { row: r.row, column: r.column }, stats: null, format: null, fill: null }
    }
    const key = JSON.stringify(next)
    if (key === measured.current) return
    measured.current = key
    setShownRange(next.range)
    setStats(next.stats)
    setRangeFormat(next.format)
    setFill(next.fill)
  }, [contentsOf])
  const measureRef = useRef(measure)
  measureRef.current = measure

  const publishSelection = useCallback((row: number, column: number, cell: { v?: unknown; m?: unknown } | null) => {
    focus.current = { row, column }
    setSelected({ questionId: question.id, address: cellAddress(row, column), value: shownValue(cell) })
  }, [question.id, setSelected])

  const hooks = useMemo(() => ({
    beforeUpdateCell: (_r: number, _c: number, value: unknown) => {
      if (rulesRef.current !== 'enforce' || !allowed || typeof value !== 'string') return true
      const off = offListFunctions(value, allowed)
      if (!off.length) return true
      say(`${off.join(', ')} ${off.length === 1 ? 'isn’t' : 'aren’t'} in the ${profile.name} spreadsheet, so the formula wasn’t entered.`)
      return false
    },
    afterSelectionChange: (_sheetId: string, selection: { row: number[]; column: number[]; row_focus?: number; column_focus?: number }) => {
      const row = selection.row_focus ?? selection.row?.[0]
      const column = selection.column_focus ?? selection.column?.[0]
      if (row === undefined || column === undefined || !api.current) return
      const m = api.current.getCellValue(row, column, { type: 'm' })
      const v = api.current.getCellValue(row, column, { type: 'v' })
      if (onSelect.current(row, column) === 'pointed') return
      publishSelection(row, column, { m, v })
      if (selection.row?.[1] !== undefined && selection.column?.[1] !== undefined) {
        const rows = [...selection.row].sort((x, y) => x - y) as [number, number]
        const columns = [...selection.column].sort((x, y) => x - y) as [number, number]
        range.current = { row: rows, column: columns }
      } else {
        range.current = { row: [row, row], column: [column, column] }
        // Fortune-sheet opens a sheet with half a range selected, which its
        // name box reads as "A1:NaN". Select the cell whole, once it is done.
        setTimeout(() => api.current?.setSelection(cellSelection(row, column)))
      }
      measureRef.current()
    },
  }), [allowed, profile.name, publishSelection, say])

  // ── The keypad ────────────────────────────────────────────────────────────
  // What the entry line holds, and the cell it belongs to. Fortune-sheet's
  // hooks read these, so they are refs as well as state.
  const [entry, setEntryState] = useState<Entry>(() => readyEntry(''))
  const entryRef = useRef(entry)
  const editCell = useRef<{ row: number; column: number } | null>(null)
  const keypadRef = useRef(keypadOn)
  keypadRef.current = keypadOn
  /** The selected cell when a tap began, to tell a tap on it from one elsewhere. */
  const tappedOn = useRef<{ row: number; column: number } | null>(null)

  const setEntry = useCallback((next: Entry) => {
    entryRef.current = next
    setEntryState(next)
  }, [])

  /** Put what the entry line holds into its cell. */
  const enter = useCallback((e: Entry, cell: { row: number; column: number }) => {
    const a = api.current
    if (!a || e.mode !== 'edit') return
    const text = closeBrackets(e.text.trim())
    if (text === cellContent(a.getCellValue(cell.row, cell.column, { type: 'f' }), a.getCellValue(cell.row, cell.column, { type: 'v' }))) return
    if (text === '') { a.clearCell(cell.row, cell.column); return }
    if (text.startsWith('=')) { a.setCellValue(cell.row, cell.column, text); return }
    // A figure typed as the question prints them ($1,200, 15%) is a number
    // in that format, as the question's own tables are.
    const parsed = parseCell(text)
    const value = typeof parsed.value === 'number' && parsed.format ? parsed.value : text
    // A plain value. Fortune-sheet recalculates the formulas that use a cell
    // only when it is entered as a formula, so it goes in as one first.
    a.clearCell(cell.row, cell.column)
    a.setCellValue(cell.row, cell.column, valueAsFormula(String(value)))
    a.clearCell(cell.row, cell.column)
    a.setCellValue(cell.row, cell.column, value)
    if (value !== text && parsed.format) a.setCellFormat(cell.row, cell.column, 'ct', { fa: parsed.format, t: 'n' })
  }, [])

  // A cell selected while the keypad is open: a formula waiting for an
  // argument takes its address; otherwise what was typed is entered and the
  // new cell is ready.
  const onSelect = useRef<(row: number, column: number) => 'pointed' | void>(() => {})
  onSelect.current = (row, column) => {
    if (!keypadRef.current) return
    const cell = editCell.current
    const e = entryRef.current
    const moved = !cell || cell.row !== row || cell.column !== column
    if (!moved) return
    if (cell && isPointing(e)) {
      setEntry(pointAt(e, cellAddress(row, column)))
      // Fortune-sheet is mid-update here; put the selection back after it.
      setTimeout(() => api.current?.setSelection(cellSelection(cell.row, cell.column)))
      return 'pointed'
    }
    if (cell && e.mode === 'edit') setTimeout(() => enter(e, cell))
    editCell.current = { row, column }
    setEntry(readyEntry(contentOf(row, column)))
  }

  /** Open the keypad on the selected cell, editing what is in it. */
  const editSelected = useCallback(() => {
    const cell = focus.current
    if (!cell) return
    editCell.current = { ...cell }
    setEntry(editEntry(contentOf(cell.row, cell.column)))
    setKeypad(true)
  }, [contentOf, setEntry])

  // A second tap on the selected cell edits it — on a phone in the keypad,
  // on a wider touch screen in the grid's own editor.
  useEffect(() => {
    const el = gridRef.current
    if (!el) return
    function onClick(e: MouseEvent) {
      const before = tappedOn.current
      tappedOn.current = null
      const now = focus.current
      if (!before || !now || before.row !== now.row || before.column !== now.column) return
      if (!(e.target as Element).closest('.fortune-cell-area')) return
      if (narrow) {
        const cell = editCell.current
        const editingHere = keypadRef.current && entryRef.current.mode === 'edit' && cell?.row === now.row && cell?.column === now.column
        if (!editingHere) editSelected()
      } else {
        e.target?.dispatchEvent(new MouseEvent('dblclick', { bubbles: true, clientX: e.clientX, clientY: e.clientY, screenX: e.screenX, screenY: e.screenY }))
      }
    }
    el.addEventListener('click', onClick)
    return () => el.removeEventListener('click', onClick)
  }, [narrow, editSelected])

  function keypadType(text: string) {
    if (!editCell.current) editCell.current = focus.current && { ...focus.current }
    if (!editCell.current) return
    setEntry(typeInto(entryRef.current, text))
  }

  function keypadFunction(name: string) {
    if (!editCell.current) editCell.current = focus.current && { ...focus.current }
    if (!editCell.current) return
    setEntry(typeFunction(entryRef.current, name))
  }

  function keypadKey(action: NonNullable<KeypadKey['action']>) {
    const cell = editCell.current ?? focus.current
    if (!cell) return
    if (action === 'backspace') {
      editCell.current = { ...cell }
      setEntry(backspace(entryRef.current))
      return
    }
    enter(entryRef.current, cell)
    // Ready before the move, so the move enters nothing twice.
    setEntry(readyEntry(''))
    const next = action === 'down' ? { row: cell.row + 1, column: cell.column } : { row: cell.row, column: cell.column + 1 }
    // Enter on the last row adds rows, as the button under it does.
    const rowCount = api.current?.getSheet().data?.length ?? 0
    if (rowCount && next.row >= rowCount) api.current?.insertRowOrColumn('row', rowCount - 1, PHONE_ADD_ROWS, 'rightbottom')
    api.current?.setSelection(cellSelection(next.row, next.column))
  }

  /** A number format from the keypad, on the selected cells. */
  function applyFormat(format: KeypadFormat) {
    const a = api.current
    const r = range.current
    if (!a || !r) return
    // What is being typed goes in first, so the format lands on it.
    const cell = editCell.current
    if (cell && entryRef.current.mode === 'edit') {
      enter(entryRef.current, cell)
      setEntry(readyEntry(contentOf(cell.row, cell.column)))
    }
    a.setCellFormatByRange('ct', { fa: format.fa, t: format.t }, { row: r.row, column: r.column })
    measure()
  }

  /**
   * Copy the highlighted formulas over the rest of the range. The number
   * formats go on first, because Fortune-sheet writes a figure in the format its
   * cell already has; then every formula in one call, so one Undo empties the cells.
   */
  function copyFormula({ direction, range: r }: FormulaFill) {
    const a = api.current
    if (!a) return
    const formulas = filledFormulas(contentsOf(r), direction)
    const formatOf = (row: number, column: number) => a.getCellValue(row, column, { type: 'ct' }) as { fa?: string; t?: string } | null | undefined
    const carry = (row: number, column: number, to: SheetRange) => {
      const ct = formatOf(row, column)
      const fa = ct?.fa ?? 'General'
      for (let i = to.row[0]; i <= to.row[1]; i++) {
        for (let j = to.column[0]; j <= to.column[1]; j++) {
          if ((formatOf(i, j)?.fa ?? 'General') === fa) continue
          a.setCellFormatByRange('ct', { fa, t: fa === 'General' ? 'g' : ct?.t ?? 'n' }, { row: [...to.row], column: [...to.column] })
          return
        }
      }
    }
    if (direction === 'all') carry(r.row[0], r.column[0], r)
    else if (direction === 'down') for (let c = r.column[0]; c <= r.column[1]; c++) carry(r.row[0], c, { row: r.row, column: [c, c] })
    else for (let i = r.row[0]; i <= r.row[1]; i++) carry(i, r.column[0], { row: [i, i], column: r.column })
    a.setCellValuesByRange(formulas, { row: [...r.row], column: [...r.column] })
    setTimeout(measure)
  }

  const undo = () => { api.current?.handleUndo(); setTimeout(measure) }
  const redo = () => { api.current?.handleRedo(); setTimeout(measure) }

  function hideKeypad() {
    const cell = editCell.current
    if (cell) enter(entryRef.current, cell)
    setEntry(readyEntry(''))
    editCell.current = null
    setTyping(false)
    setKeypad(false)
  }

  // The keypad trades the grid's toolbar and formula bar for its entry line
  // (index.css — hidden, not unmounted: toggling Workbook's showToolbar or
  // showFormulaBar hangs Fortune-sheet). It re-measures only on a resize.
  useEffect(() => {
    const frame = requestAnimationFrame(() => window.dispatchEvent(new Event('resize')))
    return () => cancelAnimationFrame(frame)
  }, [keypadOn, typing])

  // With the phone's keyboard up, sit the pane on top of it rather than under it.
  const [keyboardInset, setKeyboardInset] = useState(0)
  useEffect(() => {
    const vv = window.visualViewport
    if (!keypadOn || !typing || !vv) { setKeyboardInset(0); return }
    const measure = () => setKeyboardInset(Math.max(0, window.innerHeight - vv.height - vv.offsetTop))
    measure()
    vv.addEventListener('resize', measure)
    vv.addEventListener('scroll', measure)
    return () => { vv.removeEventListener('resize', measure); vv.removeEventListener('scroll', measure) }
  }, [keypadOn, typing])

  // Flush the last edit when the question changes or the pane closes.
  useEffect(() => () => {
    if (saveTimer.current) clearTimeout(saveTimer.current)
    if (pending.current) onWorkbookChange(question.id, JSON.stringify(fromFortune(pending.current)))
  }, [question.id, onWorkbookChange])

  // A new question's grid starts with nothing selected.
  useEffect(() => {
    setSelected(null)
    focus.current = null
    range.current = null
    measured.current = ''
    setStats(null)
    setShownRange(null)
    setFill(null)
    editCell.current = null
    setEntry(readyEntry(''))
  }, [question.id, resetCount, setSelected, setEntry])

  function onChange(sheets: unknown) {
    pending.current = sheets as FortuneSheet[]
    // Keep the selected cell's value current as formulas recalculate.
    const f = focus.current
    // The sheet on screen: a workbook (Excel at Prometric) can have more than one.
    const list = sheets as FortuneSheet[]
    const data = (list.find(s => s.status === 1) ?? list[0])?.data
    if (f && data) publishSelection(f.row, f.column, data[f.row]?.[f.column] ?? null)
    measure()
    if (saveTimer.current) clearTimeout(saveTimer.current)
    saveTimer.current = setTimeout(() => {
      if (!pending.current) return
      const file = fromFortune(pending.current)
      pending.current = null
      setCurrent(file)
      onWorkbookChange(question.id, JSON.stringify(file))
    }, 400)
  }

  // Enforce: the function keys do nothing, as on exam day.
  const paneRef = useRef<HTMLDivElement>(null)
  useContainTouches(paneRef)
  useEffect(() => {
    if (rules !== 'enforce' || !profile.blockedKeys.length) return
    function onKey(e: KeyboardEvent) {
      if (e.shiftKey || e.ctrlKey || e.altKey || e.metaKey) return
      if (!isBlockedFunctionKey(e.key, profile.blockedKeys)) return
      if (!paneRef.current?.contains(document.activeElement)) return
      e.preventDefault()
      e.stopPropagation()
      say(`${e.key} doesn’t work in the exam-day spreadsheet.`)
    }
    window.addEventListener('keydown', onKey, true)
    return () => window.removeEventListener('keydown', onKey, true)
  }, [rules, profile.blockedKeys, say])

  function chooseRules(next: SheetRules) {
    setRules(next)
    saveSheetRules(mode, next)
    setMenuOpen(false)
  }

  function showFlagged() {
    if (!flagged.length || !api.current) return
    const cell = flagged[flagIndex % flagged.length]
    api.current.setSelection(cellSelection(cell.row, cell.column))
    setFlagIndex(i => i + 1)
  }

  function reset() {
    if (saveTimer.current) clearTimeout(saveTimer.current)
    pending.current = null
    onWorkbookChange(question.id, null)
    setConfirmReset(false)
    setMoreOpen(false)
    setResetCount(n => n + 1)
  }

  function download() {
    const file = pending.current ? fromFortune(pending.current) : current
    downloadWorkbook(`${question.id}.xlsx`, toXlsxSheets(file))
  }

  // Close a menu on an outside press, or on Esc.
  const menuRef = useRef<HTMLDivElement>(null)
  const moreRef = useRef<HTMLDivElement>(null)
  useEffect(() => {
    if (!menuOpen && !moreOpen) return
    function onDown(e: PointerEvent) {
      const target = e.target as Node
      if (menuOpen && !menuRef.current?.contains(target)) setMenuOpen(false)
      if (moreOpen && !moreRef.current?.contains(target)) { setMoreOpen(false); setConfirmReset(false) }
    }
    function onKey(e: KeyboardEvent) {
      if (e.key !== 'Escape') return
      e.stopPropagation()
      setMenuOpen(false)
      setMoreOpen(false)
      setConfirmReset(false)
    }
    document.addEventListener('pointerdown', onDown)
    window.addEventListener('keydown', onKey, true)
    return () => {
      document.removeEventListener('pointerdown', onDown)
      window.removeEventListener('keydown', onKey, true)
    }
  }, [menuOpen, moreOpen])

  // ── Frame ─────────────────────────────────────────────────────────────────
  const frameStyle = full
    ? { bottom: keyboardInset || undefined }
    : view === 'popped'
    ? { left: rect.x, top: rect.y, width: rect.width, height: rect.height }
    : narrow
      ? {
          // The keypad needs room above it for the grid.
          height: keypadOn ? Math.max(dockHeight, Math.min(Math.round(window.innerHeight * 0.75), 580)) : dockHeight,
          bottom: keyboardInset || undefined,
        }
      : { width: dockWidth }

  function dragWindow(e: ReactPointerEvent) {
    if ((e.target as HTMLElement).closest('button, a, [role="menu"]')) return
    const start = rect
    let last = start
    startDrag(e, (dx, dy) => {
      last = clampWindowRect({ ...start, x: start.x + dx, y: start.y + dy }, viewport())
      setRect(last)
    }, () => write(WINDOW_KEY, last))
  }

  function resizeWindow(e: ReactPointerEvent) {
    const start = rect
    let last = start
    startDrag(e, (dx, dy) => {
      last = clampWindowRect({ ...start, width: start.width + dx, height: start.height + dy }, viewport())
      setRect(last)
    }, () => write(WINDOW_KEY, last))
  }

  function resizeDock(e: ReactPointerEvent) {
    if (narrow) {
      const start = dockHeight
      let last = start
      startDrag(e, (_dx, dy) => { last = clampDockHeight(start - dy, viewport()); setDockHeight(last) }, () => write(DOCK_HEIGHT_KEY, String(last)))
    } else {
      const start = dockWidth
      let last = start
      startDrag(e, dx => { last = clampDockWidth(start - dx, viewport()); setDockWidth(last) }, () => write(DOCK_WIDTH_KEY, String(last)))
    }
  }

  const mine = selected?.questionId === question.id ? selected : null
  const popped = view === 'popped' && !full
  const docked = view === 'docked' && !full

  return (
    <div
      ref={paneRef}
      role="dialog"
      aria-label="Spreadsheet for this question"
      data-math-magnify="none"
      data-image-zoom="none"
      data-own-keys
      data-full={full || undefined}
      className={cn(
        'fixed flex flex-col overscroll-contain bg-ground text-foreground',
        full
          ? 'inset-0 z-[60]'
          : popped
            ? 'z-40 rounded-[22px] border-[1.5px] border-foreground shadow-2xl'
            : narrow
              ? cn('inset-x-0 bottom-0 z-40', PANE_SHELL)
              : 'inset-y-0 right-0 z-40 border-l-[1.5px] border-foreground',
      )}
      style={frameStyle}
    >
      {/* Resize handle: the left edge docked on the right, the top edge docked below. */}
      {docked && (
        <div
          role="separator"
          aria-orientation={narrow ? 'horizontal' : 'vertical'}
          aria-label="Resize the spreadsheet"
          onPointerDown={resizeDock}
          className={cn(
            'z-10 flex touch-none items-center justify-center',
            narrow ? 'shrink-0 cursor-ns-resize pb-1 pt-2.5' : 'absolute inset-y-0 -left-1.5 w-3 cursor-ew-resize',
          )}
        >
          <span className={cn('rounded-full', narrow ? 'h-1 w-10 bg-foreground' : 'h-10 w-1.5 bg-border')} />
        </div>
      )}

      <header
        onPointerDown={popped ? dragWindow : undefined}
        className={cn(
          'relative z-30 flex h-14 shrink-0 items-center gap-1 border-b border-border pl-4 pr-2 sm:h-16 sm:pl-5',
          popped && 'cursor-move touch-none',
          full && 'pt-[env(safe-area-inset-top)] box-content',
        )}
      >
        <h2 className="mr-1 min-w-0 truncate text-lg font-bold max-[399px]:sr-only sm:text-xl">Spreadsheet</h2>

        <div ref={menuRef} className="relative min-w-0">
          <button
            type="button"
            onClick={() => { setMenuOpen(o => !o); setMoreOpen(false) }}
            aria-haspopup="menu"
            aria-expanded={menuOpen}
            title={`Exam-day rules · ${profile.name}`}
            className={inkTrigger(menuOpen, 'max-w-full')}
          >
            <span className="truncate font-normal">Exam rules:</span>
            <span>{SHEET_RULES_LABEL[rules]}</span>
            <span className="sr-only">, {profile.name}</span>
            <ChevronDown className={inkChevron(menuOpen)} aria-hidden="true" />
          </button>
          {menuOpen && (
            <div role="menu" data-overlay-sound="menu" className={cn(INK_MENU, 'absolute left-0 top-full z-20 mt-1.5 w-80 max-w-[calc(100vw-2rem)]')}>
              <p className={INK_MENU_HEADING}>Exam-day rules · {profile.name}</p>
              {choices.map(r => (
                <button
                  key={r}
                  type="button"
                  role="menuitemradio"
                  aria-checked={r === rules}
                  onClick={() => chooseRules(r)}
                  className={inkMenuItem(r === rules, 'items-start')}
                >
                  <span className="flex min-w-0 flex-1 flex-col gap-0.5">
                    <span>{SHEET_RULES_LABEL[r]}</span>
                    <span className={INK_MENU_DETAIL}>{descriptions[r]}</span>
                  </span>
                  {r === rules ? <CheckMark className="mt-0.5 h-5 w-5 text-foreground" /> : <span className="h-5 w-5 shrink-0" aria-hidden />}
                </button>
              ))}
              <a
                href={profile.rulesPage}
                target="_blank"
                rel="noreferrer"
                className={inkMenuItem(false, 'justify-between text-[15px] font-normal')}
              >
                <span>{allowed ? `${allowed.size} functions on ${profile.name}’s list` : 'What the exam’s Excel allows'}</span>
                <ExternalLink className="h-4 w-4 shrink-0" aria-hidden="true" />
              </a>
            </div>
          )}
        </div>

        <div className="flex-1" />

        <div ref={moreRef}>
          <HeaderButton
            label="More for this spreadsheet"
            title="More"
            onClick={() => { setMoreOpen(o => !o); setMenuOpen(false); setConfirmReset(false) }}
            expanded={moreOpen}
          >
            <MoreHorizontal className="h-[22px] w-[22px]" />
          </HeaderButton>
          {moreOpen && (
            <div role="menu" data-overlay-sound="menu" className={cn(INK_MENU, 'absolute right-2 top-full z-20 mt-1.5 w-72 max-w-[calc(100%-1rem)]')}>
              {confirmReset ? (
                <>
                  <p className={INK_MENU_HEADING}>Reset to the question’s tables? Your working on this sheet goes.</p>
                  <button type="button" role="menuitem" onClick={reset} className={inkMenuDanger()}>
                    <span className={INK_MENU_ICON}><RotateCcw /></span>
                    Reset
                  </button>
                  <button type="button" role="menuitem" onClick={() => setConfirmReset(false)} className={inkMenuItem()}>
                    <span className={INK_MENU_ICON} aria-hidden />
                    Cancel
                  </button>
                </>
              ) : (
                <>
                  {!narrow && !full && (
                    view === 'docked'
                      ? (
                        <button type="button" role="menuitem" onClick={() => { setView('popped'); setMoreOpen(false) }} className={inkMenuItem()}>
                          <span className={INK_MENU_ICON}><ExternalLink /></span>
                          Pop out
                        </button>
                      ) : (
                        <button type="button" role="menuitem" onClick={() => { setView('docked'); setMoreOpen(false) }} className={inkMenuItem()}>
                          <span className={INK_MENU_ICON}><PanelRight /></span>
                          Dock beside the question
                        </button>
                      )
                  )}
                  <button type="button" role="menuitem" onClick={() => { download(); setMoreOpen(false) }} className={inkMenuItem()}>
                    <span className={INK_MENU_ICON}><Download /></span>
                    Download as .xlsx
                  </button>
                  <button type="button" role="menuitem" onClick={() => setConfirmReset(true)} className={inkMenuItem()}>
                    <span className={INK_MENU_ICON}><RotateCcw /></span>
                    Reset sheet
                  </button>
                </>
              )}
            </div>
          )}
        </div>
        <HeaderButton
          label={full ? 'Exit full screen' : 'Full screen'}
          title={full ? 'Exit full screen (Esc)' : 'Full screen'}
          pressed={full}
          onClick={() => { setFull(v => !v); setMoreOpen(false); setMenuOpen(false) }}
        >
          {full ? <Minimize2 className="h-5 w-5" /> : <Maximize2 className="h-5 w-5" />}
        </HeaderButton>
        <HeaderButton label="Close spreadsheet" onClick={onClose}>
          <X className="h-5 w-5" strokeWidth={2.5} />
        </HeaderButton>
      </header>

      {full && <QuestionStrip question={question} />}

      <div
        ref={gridRef}
        className={cn('question-sheet-grid relative min-h-0 flex-1 overflow-hidden', keypadOn && 'question-sheet-keypad', narrow && 'question-sheet-phone')}
        // The grid is light in either theme, so its labels can't take the page's white.
        style={{ colorScheme: 'light', color: '#000' }}
      >
        <Workbook
          key={`${question.id}:${resetCount}`}
          ref={api}
          data={initialData as never}
          lang="en"
          showFormulaBar
          showSheetTabs={!profile.singleSheet}
          addRows={narrow ? PHONE_ADD_ROWS : 50}
          hooks={hooks as never}
          onChange={onChange}
        />
        {keypadOn && entry.mode === 'edit' && (
          <FormulaRefBoxes refs={formulaRefs(entry.text)} grid={gridRef} api={api} />
        )}
        {narrow && shownRange && !(keypadOn && entry.mode === 'edit' && entry.text.startsWith('=')) && (
          <SelectionHandle range={shownRange} grid={gridRef} api={api} />
        )}
        {fill && !(keypadOn && entry.mode === 'edit') && (
          <CopyFormulaButton fill={fill} grid={gridRef} api={api} onCopy={copyFormula} />
        )}
      </div>

      {keypadOn && !notice && stats && (
        <p className="shrink-0 border-t border-border px-3 py-1.5 text-sm" aria-live="polite">
          <StatsLine stats={stats} />
        </p>
      )}

      {keypadOn && notice && (
        <p className="flex shrink-0 items-center gap-1.5 border-t border-border px-3 py-1.5 text-xs" aria-live="polite">
          <AlertTriangle className="h-4 w-4 shrink-0 text-amber-500" aria-hidden="true" />
          <span className="truncate">{notice}</span>
        </p>
      )}

      {keypadOn ? (
        <SheetKeypad
          address={editCell.current ? cellAddress(editCell.current.row, editCell.current.column) : mine?.address ?? null}
          entry={entry}
          functions={KEYPAD_FUNCTIONS.filter(name => rules === 'off' || !allowed || allowed.has(name))}
          typing={typing}
          onType={keypadType}
          onFunction={keypadFunction}
          onKey={keypadKey}
          onEntry={(text, caret) => {
            if (!editCell.current) editCell.current = focus.current && { ...focus.current }
            setEntry({ text, caret, mode: 'edit', pointedAt: null })
          }}
          onTyping={setTyping}
          onHide={hideKeypad}
          format={rangeFormat}
          onFormat={applyFormat}
          onUndo={undo}
          onRedo={redo}
        />
      ) : (
      <footer className={cn('flex min-h-12 shrink-0 items-center justify-between gap-3 border-t border-border pl-4 pr-2 text-sm', (full || narrow) && 'pb-[env(safe-area-inset-bottom)]')}>
        <span className="min-w-0 truncate text-muted-foreground">
          {stats
            ? <StatsLine stats={stats} compact={narrow} />
            // On a phone the formula bar already names the cell: no second copy here.
            : narrow
              ? (mine ? 'Tap again to edit' : 'Tap a cell')
              : mine ? <><span className="font-semibold text-foreground">{mine.address}</span>{mine.value && <> · {mine.value}</>}</> : 'Select a cell to insert it into your answer'}
        </span>
        <span className="flex min-w-0 shrink-0 items-center gap-2" aria-live="polite">
          {notice ? (
            <span className="flex items-center gap-1.5 truncate text-foreground">
              <AlertTriangle className="h-4 w-4 shrink-0 text-amber-500" aria-hidden="true" />
              <span className="truncate">{notice}</span>
            </span>
          ) : flagged.length > 0 ? (
            <>
              <span className="flex items-center gap-1.5 truncate text-amber-700 dark:text-amber-300">
                <AlertTriangle className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span className="truncate">
                  {flagged.length === 1
                    ? `${flagged[0].address} uses ${flagged[0].functions.join(', ')}, which ${profile.name} doesn’t have`
                    : `${flagged.length} cells use functions ${profile.name} doesn’t have`}
                </span>
              </span>
              <button type="button" onClick={showFlagged} className="shrink-0 font-semibold underline-offset-2 hover:underline">Show</button>
            </>
          ) : rules === 'off' ? (
            <span className="text-muted-foreground">Exam-day checks off</span>
          ) : null}
          {narrow && (
            <>
              <button type="button" aria-label="Undo" title="Undo" onClick={undo} className="flex h-11 w-10 shrink-0 items-center justify-center rounded-full hover:bg-foreground/10">
                <Undo2 className="h-5 w-5" aria-hidden="true" />
              </button>
              <button type="button" aria-label="Redo" title="Redo" onClick={redo} className="flex h-11 w-10 shrink-0 items-center justify-center rounded-full hover:bg-foreground/10">
                <Redo2 className="h-5 w-5" aria-hidden="true" />
              </button>
            </>
          )}
          {narrow && (
            <button
              type="button"
              onClick={() => { editCell.current = focus.current && { ...focus.current }; setEntry(readyEntry(editCell.current ? contentOf(editCell.current.row, editCell.current.column) : '')); setKeypad(true) }}
              className="flex h-11 shrink-0 items-center gap-1.5 rounded-full px-3 text-base font-semibold hover:bg-foreground/10"
            >
              <Calculator className="h-4 w-4" aria-hidden="true" />
              Keypad
            </button>
          )}
        </span>
      </footer>
      )}

      {popped && (
        <div
          role="separator"
          aria-label="Resize the window"
          onPointerDown={resizeWindow}
          className="absolute bottom-0 right-0 h-5 w-5 cursor-nwse-resize touch-none"
        >
          <svg viewBox="0 0 20 20" className="h-full w-full text-muted-foreground" aria-hidden="true">
            <path d="M18 8 8 18M18 13l-5 5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
          </svg>
        </div>
      )}
    </div>
  )
}

/** A header button: the concept reader's 44px round one. */
function HeaderButton({ label, title, onClick, expanded, pressed, children }: {
  label: string
  title?: string
  onClick: () => void
  /** For a button that opens a menu. */
  expanded?: boolean
  pressed?: boolean
  children: React.ReactNode
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={label}
      title={title ?? label}
      aria-haspopup={expanded === undefined ? undefined : 'menu'}
      aria-expanded={expanded}
      aria-pressed={pressed}
      className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full text-foreground transition-colors hover:bg-foreground/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
    >
      {children}
    </button>
  )
}

/** Sum, Average and Count of the selected range, as a desktop spreadsheet's status bar shows them. */
function StatsLine({ stats, compact }: { stats: SelectionStats; compact?: boolean }) {
  return (
    <span className={cn('flex min-w-0 overflow-hidden whitespace-nowrap tabular-nums text-muted-foreground', compact ? 'gap-2' : 'gap-3')}>
      {stats.numbers > 0 && (
        <>
          <span>Sum <b className="font-semibold text-foreground">{formatStat(stats.sum)}</b></span>
          <span>{compact ? <abbr title="Average" className="no-underline">Avg</abbr> : 'Average'} <b className="font-semibold text-foreground">{formatStat(stats.average)}</b></span>
        </>
      )}
      <span>Count <b className="font-semibold text-foreground">{stats.count}</b></span>
    </span>
  )
}

/**
 * The question, kept in reach while the sheet covers the screen: one line (its
 * points and its opening words) until it is tapped, then the whole question,
 * scrolling within a part of the screen.
 */
function QuestionStrip({ question }: { question: Question }) {
  const [open, setOpen] = useState(false)
  const points = question.points ? `${question.points} ${question.points === 1 ? 'pt' : 'pts'}` : null
  return (
    <div className="shrink-0 border-b border-border">
      <button
        type="button"
        aria-expanded={open}
        onClick={() => setOpen(o => !o)}
        className="flex min-h-11 w-full items-center gap-2 px-4 py-2 text-left text-sm sm:px-5"
      >
        <span className="shrink-0 font-semibold">Question{points && ` · ${points}`}</span>
        {!open && <span className="min-w-0 flex-1 truncate text-muted-foreground">{questionPreview(question)}</span>}
        {open && <span className="flex-1" />}
        <ChevronDown className={inkChevron(open)} aria-hidden="true" />
      </button>
      {open && (
        <div className="max-h-[40vh] overflow-y-auto overscroll-contain px-4 pb-3 text-[15px] sm:px-5">
          <MarkdownText>{question.stem}</MarkdownText>
          {question.parts?.filter(part => part.stem.trim()).map(part => (
            <div key={part.label} className="mt-2">
              <MarkdownText>{`**${part.label.toUpperCase()}.** ${part.stem}`}</MarkdownText>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
