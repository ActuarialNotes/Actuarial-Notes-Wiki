import { describe, expect, it } from 'vitest'
import { formulaSymbols, sharedFormulaPages, symbolIndex, texKey, texTokens, unexplained } from './formulaSymbols'

const BOND = String.raw`---
verification: x
---
For a [[Bonds|bond]] with face amount $F$, coupon rate $r$ per coupon period, redemption value $C$ and $n$ coupon periods left, the price at a yield rate $i$ per coupon period is

> $$P = Fr\,a_{\overline{n}|i} + C\,v^n$$

- $Fr$ is the [[Coupon|coupon]] paid at the end of each period.
- $a_{\overline{n}|i} = \frac{1 - v^n}{i}$ is the present value of an annuity-immediate of 1 for $n$ periods.
- $v = \frac{1}{1+i}$ is the discount factor.

> [!example]- What is it? {Example}
> - The number of claims is $n$.

## Another

- $v$ is the volatility.
`
const BOND_TEX = String.raw`\displaystyle P = Fr\,a_{\overline{n}|i} + C\,v^n`
const rows = (tex: string, ...pages: string[]) => Object.fromEntries(formulaSymbols(tex, pages).map(n => [n.symbols.join(' & '), n.text]))

describe('formulaSymbols', () => {
  it('explains every symbol of the bond price, in the page’s words and the formula’s order', () => {
    const notes = formulaSymbols(BOND_TEX, [BOND])
    expect(notes.map(n => n.symbols.join())).toEqual(['P', 'Fr', 'F', 'r', String.raw`a_{\overline{n}|i}`, 'n', 'i', 'C', 'v'])
    expect(unexplained(BOND_TEX, notes)).toEqual([])
    expect(rows(BOND_TEX, BOND)).toMatchObject({
      P: 'The price at a yield rate $i$ per coupon period',
      Fr: 'The coupon paid at the end of each period',
      F: 'Face amount',
      r: 'Coupon rate per coupon period',
      C: 'Redemption value',
      v: String.raw`$v = \frac{1}{1+i}$ is the discount factor`,
    })
  })

  it('has nothing for a formula the pages don’t write', () => {
    expect(formulaSymbols('x = y', [BOND])).toEqual([])
    expect(formulaSymbols('', [BOND, ''])).toEqual([])
  })

  it('fills a gap from another page with the same formula, never overriding the first', () => {
    const terse = `The price is\n\n> $$P = Fr\\,a_{\\overline{n}|i} + C\\,v^n$$\n\n- $C$ is the amount repaid.\n`
    expect(rows(BOND_TEX, terse, BOND)).toMatchObject({ C: 'The amount repaid', F: 'Face amount' })
  })

  it('gives each symbol of a shared bullet its own definition, or one row where the page says them together', () => {
    expect(rows('R = V + Q_T', '> $$R = V + Q_T$$\n\n- $V$ is the variable provision and $Q_T$ the profit provision.\n'))
      .toEqual({ V: 'The variable provision', Q_T: 'The profit provision' })
    expect(rows('S = A - L', '> $$S = A - L$$\n\n- $A$ and $L$ are the assets and the liabilities.\n'))
      .toEqual({ 'A & L': '$A$ and $L$ are the assets and the liabilities' })
  })

  it('names the terms of a formula in words, and leaves out one that only repeats its name', () => {
    const page = String.raw`The pure premium is

> $$\text{Pure Premium} = \text{Frequency} \times \text{Severity}$$

- [[Frequency]] is the number of claims per exposure, and [[Severity]] is the average loss per claim.
`
    expect(rows(String.raw`\text{Pure Premium} = \text{Frequency} \times \text{Severity}`, page)).toEqual({
      '\\text{Frequency}': 'The number of claims per exposure',
      '\\text{Severity}': 'The average loss per claim',
    })
  })

  it('leaves out a remark, a case and a clause that only runs up to a symbol', () => {
    expect(rows('g = r / C', '> $$g = r / C$$\n\n- $r = i$: it sells at par.\n- $C$ is positive.\n- The slope estimates $g$.\n')).toEqual({})
  })

  it('takes a symbol’s meaning from its own section before the page’s opening, never from a later one', () => {
    const page = 'With loss $x$.\n\n> $$a = x$$\n\n## B\n\n> $$b = x$$\n\n- $x$ is the age.\n\n## C\n\n- $b$ is the benefit.\n'
    expect(rows('a = x', page)).toEqual({ x: 'Loss' })
    expect(rows('b = x', page)).toEqual({ x: 'The age' })
  })

  it('adds the standard notation, but not for a CoV', () => {
    const page = String.raw`> $$\text{Var}(X) = d$$

> $$\text{CoV} = d$$

- $d$ is the spread.
`
    expect(rows(String.raw`\text{Var}(X) = d`, page)).toMatchObject({ '\\text{Var}': 'Variance' })
    expect(rows(String.raw`\text{CoV} = d`, page)).toEqual({ d: 'The spread' })
  })
})

describe('texTokens', () => {
  it('reads two spellings of a formula alike', () => {
    expect(texKey(String.raw`\displaystyle x^{n}\,y`)).toBe(texKey('x^n y'))
    expect(texTokens(String.raw`\text{Pure  Premium}_i`)).toEqual(['"pure premium"', '_', 'i'])
  })

  it('knows a symbol from the same letter carrying another mark', () => {
    const at = (f: string, s: string) => symbolIndex(texTokens(f), texTokens(s))
    expect(at('a_n + b', 'a')).toBe(-1)
    expect(at(String.raw`\bar{x} + y`, 'x')).toBe(-1)
    expect(at(String.raw`a_{\overline{n}|}`, 'n')).toBeGreaterThan(0)
    expect(at('v^n', 'v')).toBe(0)
  })
})

it('lists only the formulas on more than one page', () => {
  expect(sharedFormulaPages([['A', ['x = 1', 'y']], ['B', ['x=1']]])).toEqual({ [texKey('x = 1')]: ['A', 'B'] })
})
