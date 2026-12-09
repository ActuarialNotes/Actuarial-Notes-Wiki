/**
 * The Upgrade page's demos, as data.
 *
 * Each picture on the Upgrade page is a small working model of the surface it
 * stands for, there to be tried before buying (components/ProBenefitArt.tsx):
 * tick the day's concepts and skip a day, switch the plan's order, play the
 * episode, change Analytics' span, open a past quiz, type a formula into the sheet, move a
 * Practice Exam's score along the CAS's scale, write the project's report.
 * The figures are a demonstration, not the reader's: the rules they move by
 * are the app's own (a plan spreads what is left over the days left; a grade
 * is the score's tenths of the pass mark), the numbers are made up and stay
 * on the page. Everything here is pure and tested.
 */

// ── The day's plan ──────────────────────────────────────────────────────────

export interface PlanDemo {
  /** Days to the exam. */
  daysLeft: number
  /** Concepts still to learn, today's included. */
  remaining: number
  /** Concepts already learned before today. */
  studied: number
  /** Today's concepts, in order. */
  today: string[]
  /** The ones ticked today. */
  done: string[]
  /** Where the next new concept is taken from in the pool. */
  next: number
}

/** How many concepts a day takes: what is left spread over the days left. */
export function perDay(remaining: number, daysLeft: number): number {
  if (remaining <= 0) return 0
  return Math.ceil(remaining / Math.max(1, daysLeft))
}

function take(pool: readonly string[], from: number, count: number, skip: readonly string[]): { names: string[]; next: number } {
  const names: string[] = []
  let i = from
  // The pool is cycled, but never past one full turn, so a short pool can't loop forever.
  for (let tries = 0; names.length < count && tries < pool.length; tries++, i++) {
    const name = pool[i % pool.length]
    if (!skip.includes(name) && !names.includes(name)) names.push(name)
  }
  return { names, next: i }
}

/** The demo plan's first day: four concepts a day, 38% of the syllabus behind. */
export function startPlanDemo(pool: readonly string[], daysLeft: number): PlanDemo {
  const days = Math.max(2, daysLeft)
  const remaining = days * 4
  const studied = Math.round((remaining * 38) / 62)
  const { names, next } = take(pool, 0, perDay(remaining, days), [])
  return { daysLeft: days, remaining, studied, today: names, done: names.slice(0, 2), next }
}

export function toggleConcept(state: PlanDemo, name: string): PlanDemo {
  if (!state.today.includes(name)) return state
  const done = state.done.includes(name) ? state.done.filter(n => n !== name) : [...state.done, name]
  return { ...state, done }
}

/**
 * The next morning: what was ticked is learned, what wasn't stays at the top
 * of the list, and what is left is spread over the days left, so a missed day
 * raises every day after it rather than piling onto one.
 */
export function nextDay(state: PlanDemo, pool: readonly string[]): PlanDemo {
  if (state.daysLeft <= 1) return state
  const learned = state.done.length
  const remaining = Math.max(0, state.remaining - learned)
  const daysLeft = state.daysLeft - 1
  const kept = state.today.filter(n => !state.done.includes(n))
  const count = perDay(remaining, daysLeft)
  const fresh = take(pool, state.next, Math.max(0, count - kept.length), kept)
  return {
    daysLeft,
    remaining,
    studied: state.studied + learned,
    today: [...kept, ...fresh.names].slice(0, Math.max(count, 0)),
    done: [],
    next: fresh.next,
  }
}

/** The syllabus bar: what is learned, and the tick where today's plan ends. */
export function planBar(state: PlanDemo): { pct: number; tick: number } {
  const total = state.studied + state.remaining
  if (total <= 0) return { pct: 100, tick: 100 }
  const pct = Math.round(((state.studied + state.done.length) / total) * 100)
  const tick = Math.round(((state.studied + state.today.length) / total) * 100)
  return { pct, tick }
}

// ── The plan's order ────────────────────────────────────────────────────────

export type PlanOrder = 'syllabus' | 'heaviest'

export interface DemoSection { name: string; weight: number }

/** The sections in the order the plan would take them: as printed, or heaviest first (ties keep the syllabus's order). */
export function orderSections<T extends DemoSection>(sections: readonly T[], order: PlanOrder): T[] {
  if (order === 'syllabus') return [...sections]
  return sections.map((s, i) => ({ s, i })).sort((a, b) => b.s.weight - a.s.weight || a.i - b.i).map(x => x.s)
}

// ── The episode ─────────────────────────────────────────────────────────────

/** The parts each concept is read in, as the podcast's script runs (docs/daily-podcast.md). */
export const EPISODE_PARTS = ['Definition', 'Key formulas', 'The trap'] as const

/** Where in the episode a second falls: which concept, and which part of it. */
export function episodeAt(seconds: number, total: number, concepts: readonly string[]): { concept: string; part: string } {
  const n = Math.max(1, concepts.length)
  const t = Math.min(Math.max(0, seconds), Math.max(0, total - 1e-6))
  const each = total / n
  const index = Math.min(n - 1, Math.floor(t / each))
  const within = (t - index * each) / each
  const part = EPISODE_PARTS[Math.min(EPISODE_PARTS.length - 1, Math.floor(within * EPISODE_PARTS.length))]
  return { concept: concepts[index] ?? '', part }
}

/** "4:12". */
export function clock(seconds: number): string {
  const s = Math.max(0, Math.floor(seconds))
  return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`
}

// ── Analytics ───────────────────────────────────────────────────────────────

export const SPANS = [7, 30, 90] as const
export type Span = (typeof SPANS)[number]

export interface DemoColumn { label: string; right: number; missed: number }

/** A small seeded generator, so the demo draws the same columns every time. */
function seeded(seed: number): () => number {
  let x = seed >>> 0 || 1
  return () => {
    x ^= x << 13; x >>>= 0
    x ^= x >>> 17
    x ^= x << 5; x >>>= 0
    return x / 0x100000000
  }
}

/**
 * The demo's answers over a span, as columns: a day each over 7 days, three
 * days each over 30, a week each over 90. Accuracy climbs over the span, as a
 * reader's should.
 */
export function analyticsColumns(span: Span): DemoColumn[] {
  const rand = seeded(span * 7919)
  const count = span === 7 ? 7 : span === 30 ? 10 : 13
  const days = span / count
  return Array.from({ length: count }, (_, i) => {
    const studied = rand() > 0.18 || i === count - 1
    const answered = studied ? Math.round((4 + rand() * 8) * days) : 0
    const share = 0.55 + (0.3 * i) / Math.max(1, count - 1) + (rand() - 0.5) * 0.12
    const right = Math.round(answered * Math.min(0.95, Math.max(0.3, share)))
    const label = span === 7 ? `Day ${i + 1}` : span === 30 ? `Days ${i * 3 + 1}–${i * 3 + 3}` : `Week ${i + 1}`
    return { label, right, missed: answered - right }
  })
}

/** Share right over the columns, as a whole percent. */
export function accuracy(columns: readonly DemoColumn[]): number {
  const right = columns.reduce((s, c) => s + c.right, 0)
  const all = columns.reduce((s, c) => s + c.right + c.missed, 0)
  return all ? Math.round((right / all) * 100) : 0
}

/** The marks each section cost, heaviest section first: a share of the span's misses weighed by the section's weight. */
export function marksLost(sections: readonly string[], span: Span): { name: string; marks: number }[] {
  const scale = span === 7 ? 1 : span === 30 ? 3 : 7
  return sections.slice(0, 4).map((name, i) => ({ name, marks: Math.round(((4.5 - i * 1.1) * scale) * 2) / 2 }))
    .filter(s => s.marks > 0)
}

// ── The spreadsheet ─────────────────────────────────────────────────────────

/** The demo's triangle: row 1 the ages, column A the accident years, A1 to D4. */
export const SHEET: string[][] = [
  ['AY', '12', '24', '36'],
  ['2022', '410', '480', '500'],
  ['2023', '430', '505', ''],
  ['2024', '455', '', ''],
]

const COLS = 'ABCD'

/** "D3" → [2, 3] (row index, column index), or null off the sheet. */
export function cellAt(ref: string): [number, number] | null {
  const m = /^([A-D])([1-4])$/i.exec(ref.trim())
  if (!m) return null
  return [Number(m[2]) - 1, COLS.indexOf(m[1].toUpperCase())]
}

export function cellName(row: number, col: number): string {
  return `${COLS[col]}${row + 1}`
}

/** The chain-ladder formula for an empty cell: the cell to its left, times the development the row above shows. */
export function suggestedFormula(row: number, col: number): string {
  if (row < 1 || col < 2) return '='
  const left = cellName(row, col - 1)
  return `=${left}*${cellName(row - 1, col)}/${cellName(row - 1, col - 1)}`
}

export type SheetResult =
  | { ok: true; value: number }
  | { ok: false; reason: 'blocked'; name: string }
  | { ok: false; reason: 'unknown'; name: string }
  | { ok: false; reason: 'invalid' }

const DEMO_FUNCTIONS: Record<string, (xs: number[]) => number> = {
  SUM: xs => xs.reduce((a, b) => a + b, 0),
  PRODUCT: xs => xs.reduce((a, b) => a * b, 1),
  AVERAGE: xs => (xs.length ? xs.reduce((a, b) => a + b, 0) / xs.length : NaN),
  MIN: xs => Math.min(...xs),
  MAX: xs => Math.max(...xs),
  ROUND: ([x, d = 0]) => Math.round(x * 10 ** d) / 10 ** d,
}

/**
 * Work out a formula over the sheet: numbers, cell references, ranges inside
 * a function, + − × ÷ and brackets, and a few functions. A function in
 * `blocked` (one the exam's spreadsheet doesn't have) is refused by name, as
 * the exam-day rules refuse it; any other function the demo doesn't know is
 * named too.
 */
export function evaluateFormula(
  formula: string,
  values: (row: number, col: number) => number | null,
  blocked: ReadonlySet<string> = new Set(),
): SheetResult {
  const src = formula.trim().replace(/^=/, '').toUpperCase()
  if (!src) return { ok: false, reason: 'invalid' }
  for (const m of src.matchAll(/([A-Z][A-Z0-9.]*)\s*\(/g)) {
    if (blocked.has(m[1])) return { ok: false, reason: 'blocked', name: m[1] }
    if (!(m[1] in DEMO_FUNCTIONS)) return { ok: false, reason: 'unknown', name: m[1] }
  }
  const tokens = src.match(/[A-Z]+[0-9]+:[A-Z]+[0-9]+|[A-Z][A-Z0-9.]*|\d+(?:\.\d+)?|[-+*/(),]/g) ?? []
  if (tokens.join('') !== src.replace(/\s+/g, '')) return { ok: false, reason: 'invalid' }
  let i = 0
  const fail = (): never => { throw new Error('invalid') }
  const ref = (name: string): number => {
    const at = cellAt(name)
    if (!at) fail()
    const v = values(at![0], at![1])
    if (v === null || !Number.isFinite(v)) fail()
    return v as number
  }
  const range = (tok: string): number[] => {
    const [a, b] = tok.split(':').map(cellAt)
    if (!a || !b) fail()
    const out: number[] = []
    for (let r = Math.min(a![0], b![0]); r <= Math.max(a![0], b![0]); r++) {
      for (let c = Math.min(a![1], b![1]); c <= Math.max(a![1], b![1]); c++) {
        const v = values(r, c)
        if (v !== null && Number.isFinite(v)) out.push(v)
      }
    }
    return out
  }
  const args = (): number[] => {
    const out: number[] = []
    if (tokens[i] === ')') { i++; return out }
    for (;;) {
      if (tokens[i]?.includes(':')) out.push(...range(tokens[i++]))
      else out.push(expr())
      if (tokens[i] === ',') { i++; continue }
      if (tokens[i] === ')') { i++; return out }
      fail()
    }
  }
  const atom = (): number => {
    const tok = tokens[i++]
    if (tok === undefined) fail()
    if (tok === '-') return -atom()
    if (tok === '+') return atom()
    if (tok === '(') { const v = expr(); if (tokens[i++] !== ')') fail(); return v }
    if (/^\d/.test(tok)) return Number(tok)
    if (tokens[i] === '(' && tok in DEMO_FUNCTIONS) { i++; return DEMO_FUNCTIONS[tok](args()) }
    if (/^[A-Z]+[0-9]+$/.test(tok)) return ref(tok)
    return fail()
  }
  const term = (): number => {
    let v = atom()
    while (tokens[i] === '*' || tokens[i] === '/') v = tokens[i++] === '*' ? v * atom() : v / atom()
    return v
  }
  const expr = (): number => {
    let v = term()
    while (tokens[i] === '+' || tokens[i] === '-') v = tokens[i++] === '+' ? v + term() : v - term()
    return v
  }
  try {
    const value = expr()
    if (i !== tokens.length || !Number.isFinite(value)) return { ok: false, reason: 'invalid' }
    return { ok: true, value }
  } catch {
    return { ok: false, reason: 'invalid' }
  }
}

/** A figure as the sheet shows it: whole numbers plain, the rest to two places. */
export function sheetFigure(value: number): string {
  return Number.isInteger(value) ? String(value) : value.toFixed(2)
}

// ── The report ──────────────────────────────────────────────────────────────

/** Words a tap on Write adds. */
export const PARAGRAPH_WORDS = 120

/** Where the report stands against its limit. */
export function reportState(words: number, limit: number): 'under' | 'at' | 'over' {
  if (words > limit) return 'over'
  return words === limit ? 'at' : 'under'
}

// ── Quiz history ────────────────────────────────────────────────────────────

export type DemoKind = 'Today’s session' | 'Quiz' | 'Practice Exam'
export const DEMO_KINDS: readonly DemoKind[] = ['Today’s session', 'Quiz', 'Practice Exam']

export interface DemoQuiz {
  day: string
  kind: DemoKind
  /** One mark a question, in the order served: true right, false missed. */
  answers: boolean[]
  /** The concepts of the missed questions, in order. */
  missed: string[]
}

/**
 * The demo's past quizzes, newest first, told with the exam's own concepts.
 * Scores climb towards today, as a reader's should.
 */
export function historyDemo(concepts: readonly string[]): DemoQuiz[] {
  const pool = concepts.length > 0 ? concepts : ['Loss Development', 'Trend', 'Credibility', 'Exposure Base']
  const at = (i: number) => pool[i % pool.length]
  const marks = (pattern: string) => [...pattern].map(c => c === '1')
  const quizzes: Omit<DemoQuiz, 'missed'>[] = [
    { day: 'Today', kind: 'Today’s session', answers: marks('1111011111') },
    { day: 'Yesterday', kind: 'Quiz', answers: marks('11011101') },
    { day: 'Mon', kind: 'Practice Exam', answers: marks('101101110110101101') },
    { day: 'Sun', kind: 'Today’s session', answers: marks('1010111001') },
  ]
  let next = 0
  return quizzes.map(q => ({ ...q, missed: q.answers.filter(a => !a).map(() => at(next++)) }))
}

/** The quizzes of one kind, or all of them. */
export function historyOfKind(quizzes: readonly DemoQuiz[], kind: DemoKind | 'All'): DemoQuiz[] {
  return kind === 'All' ? [...quizzes] : quizzes.filter(q => q.kind === kind)
}

/** "7 of 10" and the share right, as a whole percent. */
export function historyScore(quiz: DemoQuiz): { label: string; pct: number } {
  const right = quiz.answers.filter(Boolean).length
  return { label: `${right} of ${quiz.answers.length}`, pct: Math.round((right / Math.max(1, quiz.answers.length)) * 100) }
}

/** The share right over the quizzes shown, as a whole percent. */
export function historyAccuracy(quizzes: readonly DemoQuiz[]): number {
  const all = quizzes.flatMap(q => q.answers)
  return all.length ? Math.round((all.filter(Boolean).length / all.length) * 100) : 0
}
