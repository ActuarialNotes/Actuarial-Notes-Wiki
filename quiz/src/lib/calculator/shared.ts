// What both calculators share: how a number is shown on ten digits, the
// counting functions, and the shape of a screen. Pure.

/** A piece of a screen line: plain, raised into an exponent, or shown inverted (the cursor's place). */
export interface ScreenPart {
  text: string
  sup?: boolean
  inverted?: boolean
  /** The blinking cursor. */
  caret?: boolean
}

export type ScreenLine =
  | { align: 'left' | 'right'; parts: ScreenPart[] }
  /** A row of the TI-30XS's three-column data editor. */
  | { cells: ScreenPart[] }

export interface CalculatorScreen {
  /** The small words along the top: 2nd, BGN, COMPUTE. */
  flags: string[]
  lines: ScreenLine[]
}

/** A key as it is drawn: its name in a key sequence, its label, and the label printed above it. */
export interface KeyFace {
  id: string
  label: string
  second: string
}

/** A mistake the calculator itself would report, never a fault in this code. */
export class CalculatorError extends Error {}

/** 1234567.5 as 1,234,567.5. */
export function withCommas(s: string): string {
  const m = /^(-?)(\d+)(.*)$/.exec(s)
  return m ? m[1] + m[2].replace(/\B(?=(\d{3})+$)/g, ',') + m[3] : s
}

/** A value on ten significant digits, its trailing zeros dropped. */
export function tenDigits(v: number, commas = false): string {
  if (!Number.isFinite(v)) return 'Error'
  if (v === 0) return '0'
  const size = Math.abs(v)
  if (size >= 1e10 || size < 1e-9) {
    const [mantissa, power] = v.toExponential(5).split('e')
    return `${mantissa.replace(/\.?0+$/, '')}ᴇ${Number(power)}`
  }
  const decimals = Math.max(0, Math.min(9, 9 - Math.max(0, Math.floor(Math.log10(size)))))
  let s = v.toFixed(decimals)
  if (s.includes('.')) s = s.replace(/\.?0+$/, '')
  if (s === '-0') s = '0'
  return commas ? withCommas(s) : s
}

export function factorial(n: number): number {
  if (n < 0 || n > 69 || n % 1 !== 0) throw new CalculatorError('Error')
  let r = 1
  for (let i = 2; i <= n; i++) r *= i
  return r
}

export function permutations(n: number, r: number): number {
  if (n < 0 || r < 0 || n % 1 !== 0 || r % 1 !== 0) throw new CalculatorError('Error')
  let p = 1
  for (let i = 0; i < r; i++) p *= n - i
  return p
}

export function combinations(n: number, r: number): number {
  return Math.round(permutations(n, r) / factorial(r))
}

export type BinaryOp = '+' | '-' | '*' | '/' | 'yx' | 'nCr' | 'nPr'

export const BINARY: Record<BinaryOp, (a: number, b: number) => number> = {
  '+': (a, b) => a + b,
  '-': (a, b) => a - b,
  '*': (a, b) => a * b,
  '/': (a, b) => {
    if (b === 0) throw new CalculatorError('Error')
    return a / b
  },
  yx: (a, b) => a ** b,
  nCr: combinations,
  nPr: permutations,
}

export interface OneVariable {
  n: number
  mean: number
  sampleSd: number
  populationSd: number
  sum: number
  sumSquares: number
}

/** One-variable statistics: `counts[i]` is how many times `values[i]` occurs. */
export function oneVariable(values: readonly number[], counts: readonly number[] = []): OneVariable {
  let n = 0
  let sum = 0
  let sumSquares = 0
  values.forEach((x, i) => {
    const count = counts[i] ?? 1
    n += count
    sum += x * count
    sumSquares += x * x * count
  })
  if (n <= 0) throw new CalculatorError('Error')
  const mean = sum / n
  const spread = values.reduce((t, x, i) => t + (counts[i] ?? 1) * (x - mean) ** 2, 0)
  return { n, mean, sampleSd: Math.sqrt(spread / (n - 1)), populationSd: Math.sqrt(spread / n), sum, sumSquares }
}
