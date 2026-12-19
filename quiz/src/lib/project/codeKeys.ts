/**
 * The code keyboard (components/project/CodeKeyboard.tsx): the row of keys
 * that rides above a phone's own keyboard in the PCPA workspace's editor and
 * console. A phone's keyboard hides every bracket, quote and operator a line
 * of R or Python is made of behind one or two layers, and turns `"` into `”`;
 * this module is what each key types, as data, and how a key's text lands.
 *
 * A key's text is a **template**: `«…»` marks a field, `‸` the cursor. A
 * field is selected when it lands, so the reader types straight over it
 * (`head(«df»)` lands as `head(df)` with `df` selected), and text selected
 * before the key is pressed goes into the first field (select `x`, press
 * `( )`, get `(x)` with the cursor after it). Lines after the first take the current line's indent.
 *
 * Pure and tested; the component applies an `Edit` to a textarea or to
 * CodeMirror.
 */
import type { RuntimeLanguage } from './runtimeTypes'

/** What is in a field: its text, and where the reader's selection is. */
export interface TextState {
  value: string
  start: number
  end: number
}

/** One change: replace `from`–`to` with `insert`, then select `anchor`–`head`. */
export interface Edit {
  from: number
  to: number
  insert: string
  anchor: number
  head: number
}

const FIELD = /«([^»]*)»/g
const CURSOR = '‸'

/** The leading whitespace of the line `pos` is on. */
export function lineIndent(value: string, pos: number): string {
  const lineStart = value.lastIndexOf('\n', pos - 1) + 1
  return /^[ \t]*/.exec(value.slice(lineStart))![0]
}

/**
 * A template, expanded: the text to insert and the selection inside it.
 * `selected` goes into the first field (the selection then moves to the
 * second field, or after the text); with nothing selected the first field is
 * selected, or the cursor goes to `‸`, or to the end.
 */
export function expandTemplate(template: string, selected = '', indent = ''): { text: string; from: number; to: number } {
  const source = indent ? template.replace(/\n/g, `\n${indent}`) : template
  const fields: { from: number; to: number }[] = []
  let cursor = -1
  let text = ''
  let last = 0
  let index = 0
  for (const m of source.matchAll(FIELD)) {
    text += source.slice(last, m.index)
    const body = index === 0 && selected ? selected : m[1]
    fields.push({ from: text.length, to: text.length + body.length })
    text += body
    last = m.index! + m[0].length
    index++
  }
  text += source.slice(last)
  const caret = text.indexOf(CURSOR)
  if (caret >= 0) {
    text = text.replace(CURSOR, '')
    cursor = caret
    for (const f of fields) {
      if (f.from > caret) { f.from--; f.to-- }
    }
  }
  const target = selected ? fields[1] : fields[0]
  if (target) return { text, ...target }
  if (selected && fields[0]) return { text, from: text.length, to: text.length }
  if (cursor >= 0) return { text, from: cursor, to: cursor }
  return { text, from: text.length, to: text.length }
}

/** A template typed at the reader's selection. */
export function templateEdit(state: TextState, template: string): Edit {
  const selected = state.value.slice(state.start, state.end)
  const { text, from, to } = expandTemplate(template, selected, lineIndent(state.value, state.start))
  return { from: state.start, to: state.end, insert: text, anchor: state.start + from, head: state.start + to }
}

/** A new line that keeps the current indent, one level deeper after `{`, `(`, `[` or a Python `:`. */
export function newlineEdit(state: TextState, language: RuntimeLanguage): Edit {
  const before = state.value.slice(0, state.start).replace(/[ \t]+$/, '')
  const opens = /[{([]$/.test(before) || (language === 'python' && /:$/.test(before))
  const indent = lineIndent(state.value, state.start) + (opens ? indentUnit(language) : '')
  const insert = `\n${indent}`
  const at = state.start + insert.length
  return { from: state.start, to: state.end, insert, anchor: at, head: at }
}

/** The cursor one character left or right (a selection collapses to its edge first). */
export function moveEdit(state: TextState, delta: -1 | 1): Edit {
  const at = state.start !== state.end
    ? (delta < 0 ? state.start : state.end)
    : Math.max(0, Math.min(state.value.length, state.start + delta))
  return { from: at, to: at, insert: '', anchor: at, head: at }
}

const CLOSERS = new Set([')', ']', '}', '"', "'"])

/**
 * Out of the brackets: the cursor jumps past the next closing bracket or
 * quote on its line, or to the line's end. What `Tab` does after a snippet
 * in a desktop editor, as one key.
 */
export function skipOutEdit(state: TextState): Edit {
  const { value } = state
  const lineEnd = value.indexOf('\n', state.end)
  const stop = lineEnd < 0 ? value.length : lineEnd
  let at = stop
  for (let i = state.end; i < stop; i++) {
    if (CLOSERS.has(value[i])) { at = i + 1; break }
  }
  return { from: at, to: at, insert: '', anchor: at, head: at }
}

/** Applies an edit to plain text. */
export function applyEdit(state: TextState, edit: Edit): TextState {
  const value = state.value.slice(0, edit.from) + edit.insert + state.value.slice(edit.to)
  return { value, start: Math.min(edit.anchor, edit.head), end: Math.max(edit.anchor, edit.head) }
}

/**
 * iOS's *Smart Punctuation* types curly quotes, a long dash for `--` and an
 * ellipsis for `...`, none of which R or Python reads. Typed text is put back.
 */
export function straightenPunctuation(text: string): string {
  return text
    .replace(/[“”„]/g, '"')
    .replace(/[‘’‚]/g, "'")
    .replace(/—/g, '--')
    .replace(/–/g, '-')
    .replace(/…/g, '...')
}

export function indentUnit(language: RuntimeLanguage): string {
  return language === 'python' ? '    ' : '  '
}

/** A key: what it shows, what it types, and the words a screen reader says. */
export interface CodeKey {
  label: string
  insert: string
  title?: string
}

const shared = {
  paren: { label: '( )', insert: '(«»)', title: 'Brackets' },
  quote: { label: '" "', insert: '"«»"', title: 'Quotes' },
  square: { label: '[ ]', insert: '[«»]', title: 'Square brackets' },
  brace: { label: '{ }', insert: '{«»}', title: 'Braces' },
  comma: { label: ',', insert: ', ', title: 'Comma' },
  equals: { label: '=', insert: ' = ', title: 'Equals' },
  same: { label: '==', insert: ' == ', title: 'Is equal to' },
  differs: { label: '!=', insert: ' != ', title: 'Is not equal to' },
  greater: { label: '>', insert: ' > ', title: 'Greater than' },
  less: { label: '<', insert: ' < ', title: 'Less than' },
  plus: { label: '+', insert: ' + ' },
  minus: { label: '-', insert: ' - ' },
  times: { label: '*', insert: ' * ' },
  divide: { label: '/', insert: ' / ' },
  colon: { label: ':', insert: ':' },
  hash: { label: '#', insert: '# ', title: 'Comment' },
  underscore: { label: '_', insert: '_' },
} satisfies Record<string, CodeKey>

/** The first row: the symbols code is made of, the most used first. */
export function symbolKeys(language: RuntimeLanguage): CodeKey[] {
  const s = shared
  if (language === 'r') {
    return [
      { label: '<-', insert: ' <- ', title: 'Assign' },
      s.paren, s.quote, { label: '$', insert: '$', title: 'Column' }, s.comma, s.equals, s.square,
      { label: '~', insert: ' ~ ', title: 'Formula' }, { label: '|>', insert: ' |> ', title: 'Pipe' },
      s.brace, s.colon, s.same, s.differs, s.greater, s.less, s.plus, s.minus, s.times, s.divide,
      { label: '^', insert: '^' }, { label: '&', insert: ' & ', title: 'And' }, { label: '|', insert: ' | ', title: 'Or' },
      { label: '!', insert: '!', title: 'Not' }, { label: '%in%', insert: ' %in% ', title: 'Is in' }, s.hash, s.underscore,
    ]
  }
  return [
    s.paren, s.quote, { label: '.', insert: '.' }, s.equals, s.comma, s.square, s.colon, s.brace,
    s.same, s.differs, s.greater, s.less, s.plus, s.minus, s.times, s.divide,
    { label: '**', insert: ' ** ', title: 'Power' }, { label: 'and', insert: ' and ' }, { label: 'or', insert: ' or ' },
    { label: 'not', insert: 'not ' }, { label: 'in', insert: ' in ' }, s.hash, s.underscore,
  ]
}

/** A phrase: a common job in words, and the code that does it. */
export interface Phrase {
  label: string
  insert: string
}

const R_PHRASES: Phrase[] = [
  { label: 'Read a CSV', insert: 'df <- read.csv("«data/file.csv»")' },
  { label: 'First rows', insert: 'head(«df»)' },
  { label: 'Summary', insert: 'summary(«df»)' },
  { label: 'Structure', insert: 'str(«df»)' },
  { label: 'Column names', insert: 'names(«df»)' },
  { label: 'Count rows', insert: 'nrow(«df»)' },
  { label: 'A column', insert: '«df»$«column»' },
  { label: 'Keep rows', insert: '«df»[«df»$«column» > «0», ]' },
  { label: 'Count values', insert: 'table(«df»$«column»)' },
  { label: 'Mean', insert: 'mean(«x», na.rm = TRUE)' },
  { label: 'New column', insert: '«df»$«new» <- «df»$«a» / «df»$«b»' },
  { label: 'Fit a GLM', insert: 'fit <- glm(«y» ~ «x1» + «x2», family = «poisson(link = "log")», data = «df»)' },
  { label: 'Model summary', insert: 'summary(«fit»)' },
  { label: 'Predict', insert: 'predict(«fit», newdata = «df», type = "response")' },
  { label: 'Plot', insert: 'plot(«x», «y»)' },
  { label: 'Histogram', insert: 'hist(«x»)' },
  { label: 'Function', insert: '«name» <- function(«x») {\n  «x»\n}' },
  { label: 'If', insert: 'if («condition») {\n  ‸\n}' },
  { label: 'If else', insert: 'if («condition») {\n  ‸\n} else {\n  \n}' },
  { label: 'Loop', insert: 'for («i» in «1:10») {\n  ‸\n}' },
  { label: 'Load a package', insert: 'library(«dplyr»)' },
  { label: 'Save a CSV', insert: 'write.csv(«df», "output/«result».csv", row.names = FALSE)' },
  { label: 'Print', insert: 'print(«x»)' },
  { label: 'Help', insert: '?«mean»' },
]

const PY_PHRASES: Phrase[] = [
  { label: 'Import pandas', insert: 'import pandas as pd' },
  { label: 'Read a CSV', insert: 'df = pd.read_csv("«data/file.csv»")' },
  { label: 'First rows', insert: '«df».head()' },
  { label: 'Summary', insert: '«df».describe()' },
  { label: 'Structure', insert: '«df».info()' },
  { label: 'Column names', insert: 'list(«df».columns)' },
  { label: 'Count rows', insert: 'len(«df»)' },
  { label: 'A column', insert: '«df»["«column»"]' },
  { label: 'Keep rows', insert: '«df»[«df»["«column»"] > «0»]' },
  { label: 'Count values', insert: '«df»["«column»"].value_counts()' },
  { label: 'Mean', insert: '«df»["«column»"].mean()' },
  { label: 'New column', insert: '«df»["«new»"] = «df»["«a»"] / «df»["«b»"]' },
  { label: 'Fit a GLM', insert: 'import statsmodels.formula.api as smf\nimport statsmodels.api as sm\nfit = smf.glm("«y ~ x1 + x2»", data=«df», family=sm.families.«Poisson()»).fit()' },
  { label: 'Model summary', insert: 'print(«fit».summary())' },
  { label: 'Predict', insert: '«fit».predict(«df»)' },
  { label: 'Plot', insert: 'import matplotlib.pyplot as plt\nplt.plot(«x», «y»)\nplt.show()' },
  { label: 'Histogram', insert: 'import matplotlib.pyplot as plt\nplt.hist(«x»)\nplt.show()' },
  { label: 'Function', insert: 'def «name»(«x»):\n    return «x»' },
  { label: 'If', insert: 'if «condition»:\n    ‸' },
  { label: 'If else', insert: 'if «condition»:\n    ‸\nelse:\n    ' },
  { label: 'Loop', insert: 'for «i» in «range(10)»:\n    ‸' },
  { label: 'Import numpy', insert: 'import numpy as np' },
  { label: 'Save a CSV', insert: '«df».to_csv("output/«result».csv", index=False)' },
  { label: 'Print', insert: 'print(«x»)' },
  { label: 'Help', insert: 'help(«len»)' },
]

/** The second row: jobs named in words, for a reader who doesn't know the syntax yet. */
export function phraseKeys(language: RuntimeLanguage): Phrase[] {
  return language === 'r' ? R_PHRASES : PY_PHRASES
}

/** A CSV's column names, read off its first line. */
export function csvColumns(text: string): string[] {
  const header = text.slice(0, text.search(/\r?\n|$/))
  if (!header) return []
  const cells: string[] = []
  let cell = ''
  let quoted = false
  for (const ch of header) {
    if (ch === '"') quoted = !quoted
    else if (ch === ',' && !quoted) { cells.push(cell); cell = '' } else cell += ch
  }
  cells.push(cell)
  return cells.map(c => c.trim()).filter(Boolean)
}

/** A name R can write bare; anything else goes in backticks. */
function rName(name: string): string {
  return /^[A-Za-z.][A-Za-z0-9._]*$/.test(name) ? name : `\`${name}\``
}

export interface NameSources {
  /** The session's variables, from the Variables pane. */
  variables: string[]
  /** The project's files, by path, with their text where they have one. */
  files: { path: string; text?: string }[]
}

/**
 * The third row: the names this project already has — the session's
 * variables, the columns of its CSV files and the files' paths — so a
 * column is tapped rather than spelled. A column is typed bare in R
 * (`df$claims`) and quoted in Python (`df["claims"]`).
 */
export function nameKeys(language: RuntimeLanguage, sources: NameSources, limit = 80): CodeKey[] {
  const keys: CodeKey[] = []
  const seen = new Set<string>()
  const add = (key: CodeKey) => {
    if (seen.has(key.insert) || keys.length >= limit) return
    seen.add(key.insert)
    keys.push(key)
  }
  for (const v of sources.variables) add({ label: v, insert: v, title: `Variable ${v}` })
  const csvs = sources.files.filter(f => /\.csv$/i.test(f.path)).sort((a, b) => a.path.localeCompare(b.path))
  for (const f of csvs) {
    for (const column of csvColumns(f.text ?? '')) {
      add({ label: column, insert: language === 'r' ? rName(column) : `"${column}"`, title: `Column ${column} of ${f.path}` })
    }
  }
  for (const f of csvs) add({ label: f.path, insert: `"${f.path}"`, title: `File ${f.path}` })
  return keys
}
