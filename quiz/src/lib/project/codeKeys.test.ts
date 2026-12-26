import { describe, expect, it } from 'vitest'
import {
  applyEdit,
  csvColumns,
  expandTemplate,
  moveEdit,
  nameKeys,
  newlineEdit,
  phraseKeys,
  skipOutEdit,
  straightenPunctuation,
  symbolKeys,
  templateEdit,
  type TextState,
} from './codeKeys'

const at = (value: string, start = value.length, end = start): TextState => ({ value, start, end })
const run = (state: TextState, template: string) => applyEdit(state, templateEdit(state, template))
const shown = (s: TextState) => `${s.value.slice(0, s.start)}[${s.value.slice(s.start, s.end)}]${s.value.slice(s.end)}`

describe('expandTemplate', () => {
  it('selects the first field', () => {
    expect(expandTemplate('head(«df»)')).toEqual({ text: 'head(df)', from: 5, to: 7 })
  })
  it('puts an empty field as the cursor', () => {
    expect(expandTemplate('(«»)')).toEqual({ text: '()', from: 1, to: 1 })
  })
  it('puts the selection in the first field and moves to the second', () => {
    expect(expandTemplate('mean(«x», na.rm = «TRUE»)', 'claims')).toEqual({ text: 'mean(claims, na.rm = TRUE)', from: 21, to: 25 })
  })
  it('wraps a selection and leaves the cursor after it', () => {
    expect(expandTemplate('(«»)', 'x')).toEqual({ text: '(x)', from: 3, to: 3 })
  })
  it('places the cursor marker and indents later lines', () => {
    const { text, from } = expandTemplate('if (a) {\n  ‸\n}', '', '  ')
    expect(text).toBe('if (a) {\n    \n  }')
    expect(from).toBe(text.indexOf('\n    ') + 5)
  })
  it('goes to the end with no field', () => {
    expect(expandTemplate(' <- ')).toEqual({ text: ' <- ', from: 4, to: 4 })
  })
})

describe('edits on text', () => {
  it('types a key at the cursor', () => {
    expect(shown(run(at('x'), ' <- '))).toBe('x <- []')
  })
  it('wraps selected text in quotes', () => {
    expect(shown(run(at('read.csv(data)', 9, 13), '"«»"'))).toBe('read.csv("data"[])')
  })
  it('steps out of brackets and quotes', () => {
    const s = at('head(df)', 7)
    expect(shown(applyEdit(s, skipOutEdit(s)))).toBe('head(df)[]')
    const q = at('f("a", b)\nnext', 4)
    expect(shown(applyEdit(q, skipOutEdit(q)))).toBe('f("a"[], b)\nnext')
    const none = at('abc\nd', 1)
    expect(shown(applyEdit(none, skipOutEdit(none)))).toBe('abc[]\nd')
  })
  it('moves the cursor and collapses a selection', () => {
    expect(shown(applyEdit(at('ab', 1), moveEdit(at('ab', 1), 1)))).toBe('ab[]')
    expect(shown(applyEdit(at('ab', 0), moveEdit(at('ab', 0), -1)))).toBe('[]ab')
    expect(shown(applyEdit(at('abc', 1, 2), moveEdit(at('abc', 1, 2), -1)))).toBe('a[]bc')
  })
  it('indents a new line after an opener', () => {
    const r = at('  f <- function(x) {')
    expect(applyEdit(r, newlineEdit(r, 'r')).value).toBe('  f <- function(x) {\n    ')
    const py = at('for i in x:')
    expect(applyEdit(py, newlineEdit(py, 'python')).value).toBe('for i in x:\n    ')
    const plain = at('  x = 1')
    expect(applyEdit(plain, newlineEdit(plain, 'python')).value).toBe('  x = 1\n  ')
  })
})

describe('straightenPunctuation', () => {
  it('undoes smart quotes, dashes and ellipses', () => {
    expect(straightenPunctuation('print(“hi”, ‘a’) — x – y…')).toBe(`print("hi", 'a') -- x - y...`)
  })
})

describe('keys', () => {
  it('leads R with assignment and Python with brackets', () => {
    expect(symbolKeys('r')[0].label).toBe('<-')
    expect(symbolKeys('python')[0].label).toBe('( )')
  })
  it('every phrase has one well-formed template', () => {
    for (const lang of ['r', 'python'] as const) {
      for (const p of phraseKeys(lang)) {
        expect((p.insert.match(/«/g) ?? []).length).toBe((p.insert.match(/»/g) ?? []).length)
        expect((p.insert.match(/‸/g) ?? []).length).toBeLessThanOrEqual(1)
      }
    }
  })
  it('reads CSV headers, quoted or not', () => {
    expect(csvColumns('a,"b, c", d\n1,2,3')).toEqual(['a', 'b, c', 'd'])
    expect(csvColumns('')).toEqual([])
  })
  it('offers variables, columns and files, columns quoted for Python', () => {
    const sources = { variables: ['df'], files: [{ path: 'data/train.csv', text: 'claims,exposure years\n1,2' }, { path: 'model.R', text: 'x' }] }
    expect(nameKeys('r', sources).map(k => k.insert)).toEqual(['df', 'claims', '`exposure years`', '"data/train.csv"'])
    expect(nameKeys('python', sources).map(k => k.insert)).toEqual(['df', '"claims"', '"exposure years"', '"data/train.csv"'])
  })
})
