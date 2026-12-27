// The TI-30XS MultiView as a state machine: an entry line read with the
// calculator's own order of operations, its menus, its data editor and
// one-variable statistics. Behaviour follows TI's guidebook, and
// `calculator.test.ts` holds it to the answers the guidebook prints. A key it
// doesn't model says so rather than doing something close.

import {
  BINARY, CalculatorError, factorial, oneVariable, tenDigits,
  type CalculatorScreen, type KeyFace, type OneVariable, type ScreenLine, type ScreenPart,
} from './shared'

export const XS_KEYS: readonly KeyFace[] = ([
  ['2nd', '2nd', ''], ['mode', 'mode', 'quit'], ['del', 'delete', 'insert'], ['PAD', '', ''],
  ['log', 'log', '10ˣ'], ['prb', 'prb', 'angle'], ['data', 'data', 'stat'],
  ['ln', 'ln', 'eˣ'], ['frac', 'n/d', 'U n/d'], ['E', '×10ⁿ', ''], ['table', 'table', 'f◂▸d'], ['clear', 'clear', ''],
  ['pi', 'π', 'hyp'], ['sin', 'sin', 'sin⁻¹'], ['cos', 'cos', 'cos⁻¹'], ['tan', 'tan', 'tan⁻¹'], ['/', '÷', 'K'],
  ['^', '^', 'ˣ√'], ['recip', 'x⁻¹', ''], ['(', '(', ''], [')', ')', ''], ['*', '×', ''],
  ['sq', 'x²', '√'], ['7', '7', ''], ['8', '8', ''], ['9', '9', ''], ['-', '−', ''],
  ['var', 'x yzt abc', 'clear var'], ['4', '4', ''], ['5', '5', ''], ['6', '6', ''], ['+', '+', ''],
  ['sto', 'sto▸', 'recall'], ['1', '1', ''], ['2', '2', ''], ['3', '3', ''], ['tog', '◂▸', ''],
  ['on', 'on', 'off'], ['0', '0', 'reset'], ['.', '.', ','], ['neg', '(−)', 'ans'], ['enter', 'enter', ''],
] as const).map(([id, label, second]) => ({ id, label, second }))

/** The four arrows, drawn as one pad. */
export const XS_ARROWS: readonly KeyFace[] = [
  { id: 'UP', label: '▴', second: '' },
  { id: 'LT', label: '◂', second: '' },
  { id: 'RT', label: '▸', second: '' },
  { id: 'DN', label: '▾', second: '' },
]

const VARIABLES = ['x', 'y', 'z', 't', 'a', 'b', 'c']
const NOT_MODELLED = 'This calculator doesn’t have that function yet.'

type Token =
  | { kind: 'digit'; text: string }
  | { kind: 'value'; value: number; text: string }
  | { kind: 'variable'; index: number; text: string }
  | { kind: 'operator'; op: '+' | '-' | '*' | '/' | 'nCr' | 'nPr'; text: string }
  | { kind: 'function'; apply: (x: number) => number; text: string }
  | { kind: 'power'; power: number; text: string }
  | { kind: 'open' | 'close' | 'negative' | 'factorial' | 'times-ten' | 'store' | 'raise' | 'lower'; text: string }

/** Tokens that carry on from the last answer when a line starts with them. */
const CONTINUES = new Set<Token['kind']>(['operator', 'power', 'factorial', 'raise', 'store'])
/** Tokens that can follow a value with no × between them. */
const STARTS_VALUE = new Set<Token['kind']>(['digit', 'value', 'variable', 'open', 'function'])

type Menu = 'prb' | 'stat' | 'clear-data' | 'stat-vars'

const STAT_VARS: { label: string; read: (s: OneVariable) => number }[] = [
  { label: 'n', read: s => s.n },
  { label: 'x̄', read: s => s.mean },
  { label: 'Sx', read: s => s.sampleSd },
  { label: 'σx', read: s => s.populationSd },
  { label: 'Σx', read: s => s.sum },
  { label: 'Σx²', read: s => s.sumSquares },
]

export class Ti30xs {
  readonly model = 'xs' as const
  /** A message about the last key, when it isn't modelled. */
  note = ''

  private second = false
  private line: Token[] = []
  private history: { line: Token[]; value: number }[] = []
  private answer = 0
  private variables: number[] = Array(VARIABLES.length).fill(0)
  /** The last key was the variable key, so the next press of it changes the letter. */
  private cycling = false
  private failure: string | null = null
  private menu: Menu | null = null
  private selected = 0
  private editing = false
  private lists: number[][] = [[], [], []]
  private column = 0
  private row = 0
  private cell = ''
  /** The 1-Var Stats screen: which of its three lines the cursor is on. */
  private setup: number | null = null
  private stats: OneVariable | null = null

  press(key: string): this {
    this.note = ''
    const cycling = this.cycling
    this.cycling = false
    this.run(key, cycling)
    return this
  }

  /** The last result, or the highlighted statistic. */
  text(): string {
    if (this.failure) return `${this.failure} Error`
    if (this.menu === 'stat-vars') return this.menuItems()[this.selected]
    const last = this.history[this.history.length - 1]
    return this.line.length > 0 || !last ? '' : tenDigits(last.value)
  }

  screen(): CalculatorScreen {
    const flags = this.second ? ['2nd', 'DEG'] : ['DEG']
    return { flags, lines: this.lines() }
  }

  // ── The screen ──

  private lines(): ScreenLine[] {
    const left = (...parts: ScreenPart[]): ScreenLine => ({ align: 'left', parts })
    if (this.failure) return [left({ text: `${this.failure} Error` }), left({ text: 'Press clear' })]
    if (this.editing) {
      const cellAt = (c: number, r: number): ScreenPart => {
        const stored = this.lists[c][r]
        const shown = stored === undefined ? '' : tenDigits(stored)
        if (c === this.column && r === this.row) return { text: this.cell || shown || '  ', inverted: true }
        return { text: shown || '–' }
      }
      const top = Math.max(0, this.row - 1)
      return [
        { cells: ['L1', 'L2', 'L3'].map(text => ({ text })) },
        ...[top, top + 1].map(r => ({ cells: [0, 1, 2].map(c => cellAt(c, r)) })),
        left({ text: `L${this.column + 1}(${this.row + 1})=${this.cell}` }),
      ]
    }
    if (this.setup !== null) {
      return [left({ text: '1-Var Stats' }), ...['DATA: L1', 'FRQ: ONE', 'CALC'].map((text, i) => left({ text, inverted: i === this.setup }))]
    }
    if (this.menu) {
      const items = this.menuItems()
      const top = Math.max(0, Math.min(this.selected - 1, items.length - 3))
      const title = { prb: 'PRB', stat: 'STATS', 'clear-data': 'CLEAR', 'stat-vars': '1-Var: L1, 1' }[this.menu]
      return [
        left({ text: title }),
        ...items.slice(top, top + 3).map((text, i) => left({ text: `${i + top + 1}:`, inverted: i + top === this.selected }, { text })),
      ]
    }
    const lines: ScreenLine[] = []
    for (const past of this.history.slice(-2)) {
      lines.push(left(...parts(past.line)), { align: 'right', parts: [{ text: tenDigits(past.value) }] })
    }
    if (this.line.length > 0 || lines.length === 0) {
      lines.push(left(...parts(this.line), { text: ' ', caret: true, sup: this.depth() > 0 }))
    }
    return lines.slice(-4)
  }

  /** How many exponents deep the cursor is. */
  private depth(): number {
    return this.line.reduce((d, t) => d + (t.kind === 'raise' ? 1 : t.kind === 'lower' ? -1 : 0), 0)
  }

  // ── Menus ──

  private menuItems(): string[] {
    switch (this.menu) {
      case 'prb': return ['nPr', 'nCr', '!']
      case 'stat': return ['1-Var Stats', '2-Var Stats', ...(this.stats ? ['StatVars'] : [])]
      case 'clear-data': return ['Clear L1', 'Clear L2', 'Clear L3', 'Clear ALL']
      case 'stat-vars': {
        const stats = this.stats
        return stats ? STAT_VARS.map(v => `${v.label}=${tenDigits(v.read(stats))}`) : []
      }
      default: return []
    }
  }

  private openMenu(menu: Menu) {
    this.menu = menu
    this.selected = 0
  }

  private choose(n: number) {
    const menu = this.menu
    this.menu = null
    if (menu === 'prb') {
      if (n === 2) this.add({ kind: 'factorial', text: '!' })
      else this.add(n === 0 ? { kind: 'operator', op: 'nPr', text: ' nPr ' } : { kind: 'operator', op: 'nCr', text: ' nCr ' })
    } else if (menu === 'stat') {
      if (n === 0) this.setup = 0
      else if (n === 2) this.openMenu('stat-vars')
      else this.note = NOT_MODELLED
    } else if (menu === 'clear-data') {
      if (n === 3) this.lists = [[], [], []]
      else this.lists[n] = []
      this.editing = true
      this.column = 0
      this.row = 0
      this.cell = ''
    } else if (menu === 'stat-vars' && this.stats) {
      this.line = [{ kind: 'value', value: STAT_VARS[n].read(this.stats), text: STAT_VARS[n].label }]
    }
  }

  // ── The data editor ──

  private saveCell() {
    if (this.cell && this.cell !== '-') this.lists[this.column][this.row] = parseFloat(this.cell)
    this.cell = ''
  }

  private editData(key: string) {
    if (/^[\d.]$/.test(key)) { this.cell += key; return }
    switch (key) {
      case 'neg': this.cell = `-${this.cell}`; return
      case 'DN': case 'enter':
        this.saveCell()
        if (this.row < this.lists[this.column].length) this.row++
        return
      case 'UP':
        this.saveCell()
        this.row = Math.max(0, this.row - 1)
        return
      case 'LT': case 'RT':
        this.saveCell()
        this.column = Math.max(0, Math.min(2, this.column + (key === 'RT' ? 1 : -1)))
        this.row = 0
        return
      case 'data':
        this.saveCell()
        this.editing = false
        this.openMenu('clear-data')
        return
      case 'clear': this.cell = ''; return
    }
    this.note = NOT_MODELLED
  }

  private runSetup(key: string) {
    const at = this.setup ?? 0
    if (key === 'DN') this.setup = Math.min(2, at + 1)
    else if (key === 'UP') this.setup = Math.max(0, at - 1)
    else if (key === 'clear') this.setup = null
    else if (key === 'enter') {
      if (at < 2) { this.setup = at + 1; return }
      this.setup = null
      try {
        this.stats = oneVariable(this.lists[0])
        this.openMenu('stat-vars')
      } catch (e) {
        if (!(e instanceof CalculatorError)) throw e
        this.failure = 'STAT'
      }
    }
  }

  // ── Keys ──

  private add(...tokens: Token[]) {
    if (this.line.length === 0 && CONTINUES.has(tokens[0].kind)) {
      this.line.push({ kind: 'value', value: this.answer, text: 'ans' })
    }
    this.line.push(...tokens)
  }

  private run(key: string, cycling: boolean) {
    if (key === '2nd') { this.second = !this.second; return }
    const second = this.second
    this.second = false
    if (this.failure) {
      this.failure = null
      if (key === 'clear') this.line = []
      return
    }
    if (second && key === 'mode') {
      if (this.editing) this.saveCell()
      this.menu = null
      this.setup = null
      this.editing = false
      return
    }
    if (second && key === '0') { Object.assign(this, new Ti30xs()); return }
    if (second && key === 'data') {
      if (this.editing) { this.saveCell(); this.editing = false }
      this.openMenu('stat')
      return
    }
    if (this.editing) { this.editData(key); return }
    if (this.setup !== null) { this.runSetup(key); return }
    if (this.menu) {
      const items = this.menuItems()
      if (/^[1-9]$/.test(key)) { if (Number(key) <= items.length) this.choose(Number(key) - 1) }
      else if (key === 'DN') this.selected = (this.selected + 1) % items.length
      else if (key === 'UP') this.selected = (this.selected + items.length - 1) % items.length
      else if (key === 'enter') this.choose(this.selected)
      else if (key === 'clear') this.menu = null
      return
    }
    if (second) { this.runSecond(key); return }
    if (/^[\d.]$/.test(key)) { this.add({ kind: 'digit', text: key }); return }
    switch (key) {
      case '+': this.add({ kind: 'operator', op: '+', text: '+' }); return
      case '-': this.add({ kind: 'operator', op: '-', text: '−' }); return
      case '*': this.add({ kind: 'operator', op: '*', text: '×' }); return
      case '/': this.add({ kind: 'operator', op: '/', text: '÷' }); return
      case 'neg': this.add({ kind: 'negative', text: '-' }); return
      case '(': this.add({ kind: 'open', text: '(' }); return
      case ')': this.add({ kind: 'close', text: ')' }); return
      case '^': this.add({ kind: 'raise', text: '' }); return
      case 'sq': this.add({ kind: 'power', power: 2, text: '²' }); return
      case 'recip': this.add({ kind: 'power', power: -1, text: '⁻¹' }); return
      case 'E': this.add({ kind: 'times-ten', text: 'ᴇ' }); return
      case 'pi': this.add({ kind: 'value', value: Math.PI, text: 'π' }); return
      case 'ln': this.add({ kind: 'function', apply: Math.log, text: 'ln(' }); return
      case 'log': this.add({ kind: 'function', apply: Math.log10, text: 'log(' }); return
      case 'sto': this.add({ kind: 'store', text: '→' }); return
      case 'var': {
        const last = this.line[this.line.length - 1]
        const index = cycling && last?.kind === 'variable' ? (last.index + 1) % VARIABLES.length : 0
        if (cycling && last?.kind === 'variable') this.line.pop()
        this.line.push({ kind: 'variable', index, text: VARIABLES[index] })
        this.cycling = true
        return
      }
      case 'RT': if (this.depth() > 0) this.line.push({ kind: 'lower', text: '' }); return
      case 'LT': case 'UP': case 'DN': this.note = 'The arrow only leaves an exponent here. Delete takes back the last key.'; return
      case 'del': this.line.pop(); return
      case 'clear':
        if (this.line.length > 0) this.line = []
        else this.history = []
        return
      case 'prb': this.openMenu('prb'); return
      case 'data':
        this.editing = true
        this.column = 0
        this.row = this.lists[0].length
        this.cell = ''
        return
      case 'enter': this.enter(); return
    }
    this.note = NOT_MODELLED
  }

  private runSecond(key: string) {
    switch (key) {
      case 'ln': this.add({ kind: 'value', value: Math.E, text: 'e' }, { kind: 'raise', text: '' }); return
      case 'log': this.add({ kind: 'value', value: 10, text: '10' }, { kind: 'raise', text: '' }); return
      case 'sq': this.add({ kind: 'function', apply: Math.sqrt, text: '√(' }); return
      case 'neg': this.add({ kind: 'value', value: this.answer, text: 'ans' }); return
    }
    this.note = NOT_MODELLED
  }

  private enter() {
    if (this.line.length === 0) return
    let line = this.line
    let target: number | null = null
    const [last, before] = [line[line.length - 1], line[line.length - 2]]
    if (last.kind === 'variable' && before?.kind === 'store') {
      target = last.index
      line = line.slice(0, -2)
    }
    try {
      const value = evaluate(line, this.variables)
      if (!Number.isFinite(value)) throw new CalculatorError('DOMAIN')
      if (target !== null) this.variables[target] = value
      this.history.push({ line: this.line, value })
      this.answer = value
      this.line = []
    } catch (e) {
      if (!(e instanceof CalculatorError)) throw e
      this.failure = e.message === 'Error' ? 'DOMAIN' : e.message
    }
  }
}

/** A line's tokens as it is written on the screen, exponents raised. */
function parts(line: readonly Token[]): ScreenPart[] {
  const out: ScreenPart[] = []
  let depth = 0
  for (const t of line) {
    if (t.kind === 'raise') depth++
    else if (t.kind === 'lower') depth--
    if (!t.text) continue
    const last = out[out.length - 1]
    if (last && !!last.sup === depth > 0) last.text += t.text
    else out.push({ text: t.text, ...(depth > 0 ? { sup: true } : {}) })
  }
  return out
}

/**
 * A line's value, in the order the guidebook gives: parentheses and functions,
 * then powers, negation, nPr and nCr, then × ÷ (a product with no × between
 * its factors among them), then + −.
 */
function evaluate(line: readonly Token[], variables: readonly number[]): number {
  let at = 0
  const kind = () => line[at]?.kind
  const operator = (...ops: string[]) => {
    const t = line[at]
    if (t?.kind !== 'operator' || !ops.includes(t.op)) return null
    at++
    return t.op
  }
  const syntax = () => new CalculatorError('SYNTAX')

  function sum(): number {
    let v = product()
    for (let op = operator('+', '-'); op; op = operator('+', '-')) v = BINARY[op](v, product())
    return v
  }
  function product(): number {
    let v = counting()
    for (;;) {
      const op = operator('*', '/')
      const next = kind()
      if (op) {
        const b = counting()
        if (op === '/' && b === 0) throw new CalculatorError('DIVIDE BY 0')
        v = BINARY[op](v, b)
      } else if (next && STARTS_VALUE.has(next)) v *= counting()
      else return v
    }
  }
  function counting(): number {
    let v = negated()
    for (let op = operator('nCr', 'nPr'); op; op = operator('nCr', 'nPr')) v = BINARY[op](v, negated())
    return v
  }
  function negated(): number {
    if (kind() !== 'negative') return raised()
    at++
    return -negated()
  }
  function raised(): number {
    let v = suffixed(primary())
    while (kind() === 'raise') {
      at++
      const power = sum()
      if (kind() === 'lower') at++
      else if (at < line.length) throw syntax()
      v = suffixed(v ** power)
    }
    return v
  }
  function suffixed(value: number): number {
    let v = value
    for (;;) {
      const t = line[at]
      if (t?.kind === 'power') v = v ** t.power
      else if (t?.kind === 'factorial') v = factorial(v)
      else return v
      at++
    }
  }
  function number(): number {
    let digits = ''
    for (let t = line[at]; t?.kind === 'digit'; t = line[++at]) digits += t.text
    if (!/^(\d+\.?\d*|\.\d+)$/.test(digits)) throw syntax()
    return Number(digits)
  }
  function primary(): number {
    const t = line[at]
    if (!t) throw syntax()
    if (t.kind === 'digit') {
      const v = number()
      if (kind() !== 'times-ten') return v
      at++
      const sign = kind() === 'negative' ? (at++, -1) : 1
      return v * 10 ** (sign * number())
    }
    at++
    if (t.kind === 'value') return t.value
    if (t.kind === 'variable') return variables[t.index]
    if (t.kind === 'open' || t.kind === 'function') {
      const v = sum()
      if (kind() === 'close') at++
      // A parenthesis left open closes itself at the end of the line, or of the exponent it is in.
      else if (at < line.length && kind() !== 'lower') throw syntax()
      return t.kind === 'function' ? t.apply(v) : v
    }
    throw syntax()
  }

  const value = sum()
  if (at < line.length) throw syntax()
  return value
}
