import { describe, expect, it } from 'vitest'
import { fillDirection, filledFormulas, shiftFormula } from './formulaFill'

describe('shiftFormula', () => {
  it('moves relative references and holds the ones $ fixes', () => {
    expect(shiftFormula('=B8/B9', 1, 0)).toBe('=B9/B10')
    expect(shiftFormula('=B8/B9', 0, 1)).toBe('=C8/C9')
    expect(shiftFormula('=$B8*B$3+$C$1', 2, 2)).toBe('=$B10*D$3+$C$1')
    expect(shiftFormula('=SUM(B3:$E3)', 1, 1)).toBe('=SUM(C4:$E4)')
    expect(shiftFormula('=Z1+AZ1', 0, 1)).toBe('=AA1+BA1')
  })
  it('moves whole columns and rows, and references on another sheet', () => {
    expect(shiftFormula('=SUM(B:C)+SUM(3:$4)', 1, 1)).toBe('=SUM(C:D)+SUM(4:$4)')
    expect(shiftFormula("=Sheet2!A1+'A1 b'!B2", 1, 0)).toBe("=Sheet2!A2+'A1 b'!B3")
  })
  it('leaves text, function names and numbers alone', () => {
    expect(shiftFormula('=LOG10(A1)&"A1"&1.5', 1, 0)).toBe('=LOG10(A2)&"A1"&1.5')
  })
  it('says #REF! for a reference moved off the sheet', () => {
    expect(shiftFormula('=XFD1+A1', 0, 1)).toBe('=#REF!+B1')
  })
})

describe('fillDirection', () => {
  it('offers down for a column and across for a row', () => {
    expect(fillDirection([['=B8/B9'], [''], ['']])).toBe('down')
    expect(fillDirection([['=B8/B9', '', '']])).toBe('across')
  })
  it('reads a block by the edge that holds the formulas', () => {
    expect(fillDirection([['=A1', '=B1'], ['', '']])).toBe('down')
    expect(fillDirection([['=A1', ''], ['=A2', '']])).toBe('across')
    expect(fillDirection([['=A1', ''], ['', '']])).toBe('all')
  })
  it('offers again when the first formula has changed, not once copied', () => {
    expect(fillDirection([['=A1*2'], ['=A2']])).toBe('down')
    expect(fillDirection([['=A1*2'], ['=a2 * 2']])).toBe(null)
  })
  it('offers nothing over figures, with no formula first, or for one cell', () => {
    expect(fillDirection([['=A1'], ['145']])).toBe(null)
    expect(fillDirection([['145'], ['']])).toBe(null)
    expect(fillDirection([[''], ['=A1']])).toBe(null)
    expect(fillDirection([['=A1']])).toBe(null)
  })
})

it('filledFormulas writes the whole range', () => {
  expect(filledFormulas([['=A1', ''], ['', '']], 'all')).toEqual([['=A1', '=B1'], ['=A2', '=B2']])
  expect(filledFormulas([['=A1', ''], ['=$A$9', '']], 'across')).toEqual([['=A1', '=B1'], ['=$A$9', '=$A$9']])
})
