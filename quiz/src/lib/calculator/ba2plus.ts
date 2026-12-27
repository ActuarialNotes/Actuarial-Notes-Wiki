// The BA II Plus as a state machine: `press(key)` changes it, `text()` reads
// its one-line display. Behaviour follows TI's guidebook and the SOA's study
// note FM-23-05; `calculator.test.ts` holds it to the screens they print. A
// key it doesn't model says so rather than doing something close.

import {
  BINARY, CalculatorError, factorial, oneVariable, tenDigits, withCommas,
  type BinaryOp, type CalculatorScreen, type KeyFace,
} from './shared'

export const BA_KEYS: readonly KeyFace[] = ([
  ['CPT', 'CPT', 'QUIT'], ['ENTER', 'ENTER', 'SET'], ['UP', '↑', 'DEL'], ['DN', '↓', 'INS'], ['ON', 'ON|OFF', ''],
  ['2nd', '2ND', ''], ['CF', 'CF', ''], ['NPV', 'NPV', ''], ['IRR', 'IRR', ''], ['BS', '→', ''],
  ['N', 'N', 'xP/Y'], ['IY', 'I/Y', 'P/Y'], ['PV', 'PV', 'AMORT'], ['PMT', 'PMT', 'BGN'], ['FV', 'FV', 'CLR TVM'],
  ['pct', '%', 'K'], ['sqrt', '√x', ''], ['sq', 'x²', ''], ['recip', '1/x', ''], ['/', '÷', 'RAND'],
  ['INV', 'INV', 'HYP'], ['(', '(', 'SIN'], [')', ')', 'COS'], ['yx', 'yˣ', 'TAN'], ['*', '×', 'x!'],
  ['LN', 'LN', 'eˣ'], ['7', '7', 'DATA'], ['8', '8', 'STAT'], ['9', '9', 'BOND'], ['-', '−', 'nPr'],
  ['STO', 'STO', 'ROUND'], ['4', '4', 'DEPR'], ['5', '5', 'Δ%'], ['6', '6', 'BRKEVN'], ['+', '+', 'nCr'],
  ['RCL', 'RCL', ''], ['1', '1', 'DATE'], ['2', '2', 'ICONV'], ['3', '3', 'PROFIT'], ['=', '=', 'ANS'],
  ['C', 'CE|C', 'CLR WORK'], ['0', '0', 'MEM'], ['.', '.', 'FORMAT'], ['+/-', '+|−', 'RESET'],
] as const).map(([id, label, second]) => ({ id, label, second }))

/** What a real one keeps between problems, and what a reset changes. */
export interface BaSettings {
  /** Payments a year. */
  py: number
  /** Compounding periods a year. */
  cy: number
  /** Payments at the start of each period. */
  bgn: boolean
  /** Decimals shown; 9 is floating. */
  dec: number
  /** Algebraic order of operations, rather than chain. */
  aos: boolean
}

/** As the keys in the notes expect it. */
export const BA_READY: BaSettings = { py: 1, cy: 1, bgn: false, dec: 9, aos: false }
/** As it is after a reset. */
export const BA_RESET: BaSettings = { py: 12, cy: 12, bgn: false, dec: 2, aos: false }

type TvmKey = 'N' | 'IY' | 'PV' | 'PMT' | 'FV'
const TVM_KEYS: readonly string[] = ['N', 'IY', 'PV', 'PMT', 'FV']
const PRECEDENCE: Record<BinaryOp, number> = { '+': 1, '-': 1, '*': 2, '/': 2, nCr: 3, nPr: 3, yx: 4 }
const NOT_MODELLED = 'This calculator doesn’t have that function yet.'

type Worksheet = 'PY' | 'BGN' | 'FORMAT' | 'AMORT' | 'ICONV' | 'CF' | 'NPV' | 'IRR' | 'DATA' | 'STAT'

/** One line of a worksheet: a value, or a word that 2ND SET changes. */
type Cell =
  | { label: string; get: () => number; set?: (v: number) => void; compute?: () => number }
  | { word: () => string; toggle: () => void }

type Pending = { op: '(' } | { op: BinaryOp; left: number }

const STAT_METHODS = ['LIN', 'Ln', 'EXP', 'PWR', '1-V']

const pad = (n: number) => String(n).padStart(2, '0')

export class Ba2Plus {
  readonly model = 'ba' as const
  settings: BaSettings
  /** A message about the last key, when it isn't modelled. */
  note = ''

  private second = false
  private computing = false
  private error = false
  private mode: 'STO' | 'RCL' | 'RESET' | null = null
  /** The digits being typed, or null once they have been used. */
  private entry: string | null = null
  private value = 0
  private label = ''
  private word: string | null = null
  private pending: Pending[] = []
  private memory: number[] = Array(10).fill(0)
  private answer = 0
  private tvm: Record<TvmKey, number> = { N: 0, IY: 0, PV: 0, PMT: 0, FV: 0 }
  private sheet: Worksheet | null = null
  private row = 0
  private flows: number[] = [0]
  private npvRate = 0
  private result = 0
  private range = [1, 1]
  private rates = { nom: 0, eff: 0, cy: 1 }
  private x: number[] = []
  private y: number[] = []
  private method = 0

  constructor(settings: BaSettings = BA_RESET) {
    this.settings = { ...settings }
  }

  press(key: string): this {
    this.note = ''
    try {
      this.run(key)
    } catch (e) {
      if (!(e instanceof CalculatorError)) throw e
      this.error = true
      this.second = false
      this.computing = false
    }
    return this
  }

  text(): string {
    if (this.error) return 'Error'
    if (this.word !== null) return this.word
    if (this.entry !== null) return withCommas(this.entry === '' || this.entry === '-' ? `${this.entry}0` : this.entry)
    return (this.label ? `${this.label}= ` : '') + this.format(this.value)
  }

  screen(): CalculatorScreen {
    const flags = [
      this.second && '2nd', this.computing && 'COMPUTE', this.settings.bgn && 'BGN',
      this.mode === 'STO' && 'STO', this.mode === 'RCL' && 'RCL',
    ].filter((f): f is string => !!f)
    return { flags, lines: [{ align: 'right', parts: [{ text: this.text() }] }] }
  }

  // ── The display ──

  private format(v: number): string {
    const { dec } = this.settings
    if (dec === 9) return tenDigits(v, true)
    const s = v.toFixed(dec)
    return s.replace(/\D/g, '').length > 10 ? tenDigits(v, true) : withCommas(s)
  }

  private current(): number {
    return this.entry !== null ? parseFloat(this.entry) || 0 : this.value
  }

  private put(v: number, label = '') {
    if (!Number.isFinite(v)) throw new CalculatorError('Error')
    this.value = v
    this.entry = null
    this.label = label
  }

  // ── Time value of money ──

  /** The rate per payment period. */
  private periodRate(): number {
    const { py, cy } = this.settings
    return (1 + this.tvm.IY / 100 / cy) ** (cy / py) - 1
  }

  private solve(key: TvmKey): number {
    const { N, PV, PMT, FV } = this.tvm
    const { py, cy } = this.settings
    const due = this.settings.bgn ? 1 : 0
    const i = this.periodRate()
    const v = (1 + i) ** -N
    const annuity = i === 0 ? N : ((1 + i * due) * (1 - v)) / i
    switch (key) {
      case 'PV': return -(PMT * annuity + FV * v)
      case 'FV': return -(PV + PMT * annuity) / v
      case 'PMT': return -(PV + FV * v) / annuity
      case 'N': {
        if (i === 0) return -(PV + FV) / PMT
        const level = (PMT * (1 + i * due)) / i
        return Math.log((level - FV) / (level + PV)) / Math.log(1 + i)
      }
      case 'IY': {
        const balance = (r: number) => {
          if (r === 0) return PV + PMT * N + FV
          const w = (1 + r) ** -N
          return PV + (PMT * (1 + r * due) * (1 - w)) / r + FV * w
        }
        const root = findRoot(balance)
        return ((1 + root) ** (py / cy) - 1) * 100 * cy
      }
    }
  }

  /** The payment is rounded to the decimals shown, as the guidebook says it is. */
  private amortize() {
    const { dec } = this.settings
    const round = (v: number) => (dec === 9 ? v : Number(v.toFixed(dec)))
    const payment = round(this.tvm.PMT)
    const i = this.periodRate()
    const [first, last] = this.range
    let balance = round(this.tvm.PV)
    let before = balance
    for (let t = 1; t <= last; t++) {
      if (t === first) before = balance
      balance = balance + round(balance * i) + payment
    }
    const principal = balance - before
    return { balance, principal, interest: payment * (last - first + 1) - principal }
  }

  // ── Worksheets ──

  private netPresentValue(i: number): number {
    let t = 0
    let total = this.flows[0]
    for (let a = 1; a < this.flows.length; a += 2) {
      for (let j = 0; j < (this.flows[a + 1] ?? 1); j++) total += this.flows[a] * (1 + i) ** -++t
    }
    return total
  }

  private cells(): Cell[] {
    const s = this.settings
    switch (this.sheet) {
      case 'PY': return [
        { label: 'P/Y', get: () => s.py, set: v => { s.py = v; s.cy = v } },
        { label: 'C/Y', get: () => s.cy, set: v => { s.cy = v } },
      ]
      case 'BGN': return [{ word: () => (s.bgn ? 'BGN' : 'END'), toggle: () => { s.bgn = !s.bgn } }]
      case 'FORMAT': return [
        { label: 'DEC', get: () => s.dec, set: v => { s.dec = Math.max(0, Math.min(9, Math.round(v))) } },
        { word: () => (s.aos ? 'AOS' : 'Chn'), toggle: () => { s.aos = !s.aos } },
      ]
      case 'AMORT': return [
        { label: 'P1', get: () => this.range[0], set: v => { this.range[0] = v } },
        { label: 'P2', get: () => this.range[1], set: v => { this.range[1] = v } },
        { label: 'BAL', get: () => this.amortize().balance },
        { label: 'PRN', get: () => this.amortize().principal },
        { label: 'INT', get: () => this.amortize().interest },
      ]
      case 'ICONV': {
        const r = this.rates
        return [
          { label: 'NOM', get: () => r.nom, set: v => { r.nom = v }, compute: () => (r.nom = ((1 + r.eff / 100) ** (1 / r.cy) - 1) * 100 * r.cy) },
          { label: 'EFF', get: () => r.eff, set: v => { r.eff = v }, compute: () => (r.eff = ((1 + r.nom / 100 / r.cy) ** r.cy - 1) * 100) },
          { label: 'C/Y', get: () => r.cy, set: v => { r.cy = v } },
        ]
      }
      case 'CF': {
        const f = this.flows
        const cells: Cell[] = [{ label: 'CFo', get: () => f[0], set: v => { f[0] = v } }]
        const groups = Math.min(24, Math.floor((f.length - 1) / 2) + 1)
        for (let j = 0; j < groups; j++) {
          const a = 1 + 2 * j
          cells.push(
            { label: `C${pad(j + 1)}`, get: () => f[a] ?? 0, set: v => { f[a] = v; f[a + 1] ??= 1 } },
            { label: `F${pad(j + 1)}`, get: () => f[a + 1] ?? 0, set: v => { f[a] ??= 0; f[a + 1] = v } },
          )
        }
        return cells
      }
      case 'NPV': return [
        { label: 'I', get: () => this.npvRate, set: v => { this.npvRate = v } },
        { label: 'NPV', get: () => this.result, compute: () => (this.result = this.netPresentValue(this.npvRate / 100)) },
      ]
      case 'IRR': return [
        { label: 'IRR', get: () => this.result, compute: () => (this.result = findRoot(r => this.netPresentValue(r)) * 100) },
      ]
      case 'DATA': {
        const cells: Cell[] = []
        for (let j = 0; j < Math.min(50, this.x.length + 1); j++) {
          cells.push(
            { label: `X${pad(j + 1)}`, get: () => this.x[j] ?? 0, set: v => { this.x[j] = v; this.y[j] ??= 1 } },
            { label: `Y${pad(j + 1)}`, get: () => this.y[j] ?? 0, set: v => { this.y[j] = v } },
          )
        }
        return cells
      }
      case 'STAT': {
        const method: Cell = { word: () => STAT_METHODS[this.method], toggle: () => { this.method = (this.method + 1) % STAT_METHODS.length } }
        // Only one-variable statistics are modelled: the regressions show their name and no figures.
        if (STAT_METHODS[this.method] !== '1-V') return [method]
        const stats = () => oneVariable(this.x, this.y)
        return [
          method,
          { label: 'n', get: () => stats().n },
          { label: 'x̄', get: () => stats().mean },
          { label: 'Sx', get: () => stats().sampleSd },
          { label: 'σx', get: () => stats().populationSd },
          { label: 'Σx', get: () => stats().sum },
          { label: 'Σx²', get: () => stats().sumSquares },
        ]
      }
      default: return []
    }
  }

  private open(sheet: Worksheet) {
    this.sheet = sheet
    this.row = 0
    this.pending = []
    this.result = 0
    this.showCell()
  }

  private showCell() {
    const cell = this.cells()[this.row]
    if ('word' in cell) {
      this.put(0)
      this.word = cell.word()
    } else {
      this.word = null
      this.put(cell.get(), cell.label)
    }
  }

  private cell(): Cell | undefined {
    return this.sheet ? this.cells()[this.row] : undefined
  }

  // ── Arithmetic ──

  /** Carries out what is waiting, back to an open parenthesis. In AOS, only what binds at least as tightly. */
  private reduce(precedence: number) {
    for (;;) {
      const top = this.pending[this.pending.length - 1]
      if (!top || top.op === '(' || !('left' in top)) return
      if (this.settings.aos && PRECEDENCE[top.op] < precedence) return
      this.pending.pop()
      this.put(BINARY[top.op](top.left, this.current()))
    }
  }

  private binary(op: BinaryOp) {
    this.word = null
    this.reduce(PRECEDENCE[op])
    this.pending.push({ op, left: this.current() })
    this.put(this.current())
  }

  // ── Keys ──

  private run(key: string) {
    if (this.error) {
      if (key === 'C') {
        this.error = false
        this.entry = null
        this.value = 0
        this.label = ''
        this.word = null
        this.pending = []
        this.sheet = null
      }
      return
    }
    if (key === '2nd') { this.second = !this.second; return }
    if (this.mode === 'RESET') {
      this.mode = null
      this.word = null
      if (key === 'ENTER') Object.assign(this, new Ba2Plus())
      else this.put(0)
      return
    }
    if (this.second) { this.second = false; this.runSecond(key); return }

    if (/^[\d.]$/.test(key)) { this.digit(key); return }
    if (TVM_KEYS.includes(key)) { this.tvmKey(key as TvmKey); return }
    switch (key) {
      case '+/-':
        if (this.entry !== null) this.entry = this.entry.startsWith('-') ? this.entry.slice(1) : `-${this.entry}`
        else this.value = -this.value
        return
      case 'BS':
        if (this.entry) this.entry = this.entry.slice(0, -1) || '0'
        return
      case 'STO': case 'RCL': this.mode = key; return
      case 'CPT': {
        const cell = this.cell()
        if (!this.sheet) this.computing = true
        else if (cell && 'compute' in cell && cell.compute) {
          this.put(cell.compute(), cell.label)
          this.answer = this.value
        }
        return
      }
      case 'ENTER': {
        const cell = this.cell()
        if (cell && 'set' in cell && cell.set) { cell.set(this.current()); this.showCell() }
        return
      }
      case 'DN': case 'UP': {
        if (!this.sheet) return
        const rows = this.cells().length
        this.row = (this.row + (key === 'DN' ? 1 : rows - 1)) % rows
        this.showCell()
        return
      }
      case 'CF': case 'NPV': case 'IRR': this.open(key); return
      case 'C':
        if (this.entry === null) { this.pending = []; this.sheet = null }
        this.computing = false
        this.entry = null
        this.word = null
        if (this.sheet) this.showCell()
        else this.put(0)
        return
      case '(':
        this.word = null
        this.pending.push({ op: '(' })
        this.put(0)
        return
      case ')':
        this.reduce(0)
        if (this.pending[this.pending.length - 1]?.op === '(') this.pending.pop()
        this.put(this.current())
        return
      case '=':
        this.word = null
        while (this.pending.length > 0) {
          this.reduce(0)
          if (this.pending[this.pending.length - 1]?.op === '(') this.pending.pop()
        }
        this.put(this.current())
        this.answer = this.value
        return
      case 'sq': this.put(this.current() ** 2); return
      case 'sqrt':
        if (this.current() < 0) throw new CalculatorError('Error')
        this.put(Math.sqrt(this.current()))
        return
      case 'recip': this.put(1 / this.current()); return
      case 'LN':
        if (this.current() <= 0) throw new CalculatorError('Error')
        this.put(Math.log(this.current()))
        return
      case 'pct': {
        const top = this.pending[this.pending.length - 1]
        const base = top && 'left' in top && (top.op === '+' || top.op === '-') ? top.left : 1
        this.put((this.current() / 100) * base)
        return
      }
      case '+': case '-': case '*': case '/': case 'yx': this.binary(key); return
    }
    this.note = NOT_MODELLED
  }

  private digit(key: string) {
    if (this.mode === 'STO') { this.mode = null; if (key !== '.') this.memory[Number(key)] = this.current(); return }
    if (this.mode === 'RCL') { this.mode = null; if (key !== '.') this.put(this.memory[Number(key)]); return }
    this.word = null
    const typed = this.entry ?? ''
    if (key === '.' && typed.includes('.')) return
    if (typed.replace(/\D/g, '').length >= 10) { this.entry = typed; return }
    this.entry = (typed === '0' && key !== '.' ? '' : typed) + key
  }

  private tvmKey(key: TvmKey) {
    const label = key === 'IY' ? 'I/Y' : key
    if (this.mode === 'RCL') { this.mode = null; this.put(this.tvm[key], label); return }
    // In a worksheet a TVM value can be entered but not computed, and the
    // worksheet stays open: 2ND QUIT leaves it (guidebook, "Enter-or-Compute").
    if (this.sheet) {
      this.word = null
      this.tvm[key] = this.current()
      this.put(this.tvm[key], this.label)
      return
    }
    this.word = null
    if (this.computing) {
      this.computing = false
      this.tvm[key] = this.solve(key)
    } else {
      this.tvm[key] = this.current()
    }
    this.pending = []
    this.answer = this.tvm[key]
    this.put(this.tvm[key], label)
  }

  private runSecond(key: string) {
    switch (key) {
      case 'CPT':
        this.sheet = null
        this.pending = []
        this.word = null
        this.computing = false
        this.put(0)
        return
      case 'ENTER': {
        const cell = this.cell()
        if (cell && 'toggle' in cell) { cell.toggle(); this.showCell() }
        return
      }
      case 'N': this.put(this.current() * this.settings.py); return
      case 'IY': this.open('PY'); return
      case 'PV': this.open('AMORT'); return
      case 'PMT': this.open('BGN'); return
      case 'FV':
        // The TVM values are cleared only from outside the other worksheets.
        if (this.sheet) return
        this.tvm = { N: 0, IY: 0, PV: 0, PMT: 0, FV: 0 }
        this.put(0)
        return
      case '*': this.put(factorial(this.current())); return
      case '+': this.binary('nCr'); return
      case '-': this.binary('nPr'); return
      case 'LN': this.put(Math.exp(this.current())); return
      case 'STO': this.put(this.settings.dec === 9 ? this.current() : Number(this.current().toFixed(this.settings.dec))); return
      case '=': this.put(this.answer); return
      case '7': this.open('DATA'); return
      case '8': this.open('STAT'); return
      case '2': this.open('ICONV'); return
      case '.': this.open('FORMAT'); return
      case '+/-':
        this.mode = 'RESET'
        this.word = 'RST ?'
        this.entry = null
        return
      case 'C': this.clearWork(); return
    }
    this.note = NOT_MODELLED
  }

  private clearWork() {
    switch (this.sheet) {
      case null: return
      case 'CF': this.flows = [0]; break
      case 'NPV': this.npvRate = 0; this.result = 0; break
      case 'DATA': this.x = []; this.y = []; break
      case 'STAT': this.method = 0; this.x = []; this.y = []; break
      case 'AMORT': this.range = [1, 1]; break
      case 'ICONV': this.rates = { nom: 0, eff: 0, cy: 1 }; break
      case 'PY': this.settings.py = 12; this.settings.cy = 12; break
    }
    this.row = 0
    this.showCell()
  }
}

/** The rate nearest nothing at which `f` crosses zero, walked out from 0 in small steps, then halved in on. */
function findRoot(f: (rate: number) => number): number {
  const at0 = f(0)
  if (at0 === 0) return 0
  const search = (limit: number, sign: 1 | -1): number | null => {
    let from = 0
    let atFrom = at0
    while (Math.abs(from) < limit) {
      const to = sign * Math.min(limit, Math.abs(from) + (Math.abs(from) < 1 ? 0.001 : 0.05))
      const atTo = f(to)
      if (Number.isFinite(atTo) && atFrom * atTo <= 0) {
        let lo = from
        let hi = to
        for (let n = 0; n < 100; n++) {
          const mid = (lo + hi) / 2
          if (atFrom * f(mid) <= 0) hi = mid
          else lo = mid
        }
        return (lo + hi) / 2
      }
      from = to
      atFrom = atTo
    }
    return null
  }
  const root = search(10, 1) ?? search(0.99, -1)
  if (root === null) throw new CalculatorError('Error')
  return root
}
