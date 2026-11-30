import { describe, it, expect } from 'vitest'
import { latexToSpeech } from './mathSpeech'

describe('latexToSpeech', () => {
  it('reads simple equalities and operators', () => {
    expect(latexToSpeech('a + b = c')).toBe('a plus b equals c')
    expect(latexToSpeech('x - y')).toBe('x minus y')
    expect(latexToSpeech('a \\cdot b')).toBe('a times b')
  })

  it('reads function application as "of"', () => {
    expect(latexToSpeech('f(k)')).toBe('f of k')
    expect(latexToSpeech('a(t)')).toBe('a of t')
    expect(latexToSpeech('P(X = k) = f(k)')).toBe('P of X equals k equals f of k')
  })

  it('reads subscripts and superscripts', () => {
    expect(latexToSpeech('x_1')).toBe('x sub 1')
    expect(latexToSpeech('C_t')).toBe('C sub t')
    expect(latexToSpeech('D_{Mac}')).toBe('D sub Mac')
    expect(latexToSpeech('x^2')).toBe('x squared')
    expect(latexToSpeech('x^3')).toBe('x cubed')
    expect(latexToSpeech('v^t')).toBe('v to the power of t')
  })

  it('reads fractions', () => {
    expect(latexToSpeech('\\frac{a}{b}')).toBe('a over b')
    expect(latexToSpeech('\\frac{1}{1+i}')).toBe('1 over the quantity 1 plus i')
  })

  it('reads the accumulation function', () => {
    expect(latexToSpeech('a(t) = (1+i)^t')).toBe('a of t equals the quantity 1 plus i to the power of t')
    expect(latexToSpeech('A(t) = P(1+i)^t')).toBe('A of t equals P times the quantity 1 plus i to the power of t')
  })

  it('reads sums with bounds', () => {
    expect(latexToSpeech('\\sum_{t=1}^{n} C_t')).toBe('the sum from t equals 1 to n of C sub t')
    expect(latexToSpeech('\\sum_{t} x_t')).toBe('the sum over t of x sub t')
    expect(latexToSpeech('\\sum\\limits_{i=1}^{n} x_i')).toBe('the sum from i equals 1 to n of x sub i')
  })

  it('reads the Macaulay duration formula sensibly', () => {
    const out = latexToSpeech(
      '\\frac{\\displaystyle\\sum_{t=1}^{n} t \\cdot C_t \\cdot v^t}{\\displaystyle\\sum_{t=1}^{n} C_t \\cdot v^t}',
    )
    expect(out).toBe(
      'the sum from t equals 1 to n of t times C sub t times v to the power of t over the sum from t equals 1 to n of C sub t times v to the power of t',
    )
  })

  it('handles Greek letters and relations', () => {
    expect(latexToSpeech('\\sigma^2')).toBe('sigma squared')
    expect(latexToSpeech('\\mu = E[X]')).toBe('mu equals E of X')
    expect(latexToSpeech('x \\le y')).toBe('x is less than or equal to y')
    expect(latexToSpeech('n \\to \\infty')).toBe('n approaches infinity')
  })

  it('reads square roots and text', () => {
    expect(latexToSpeech('\\sqrt{x}')).toBe('the square root of x')
    expect(latexToSpeech('\\text{PV}(C_t)')).toBe('P V of C sub t')
  })

  it('returns empty string for empty input', () => {
    expect(latexToSpeech('')).toBe('')
    expect(latexToSpeech('   ')).toBe('')
  })
})

describe('latexToSpeech — probability notation', () => {
  it('reads |E| as the size of a set and |x| as an absolute value', () => {
    expect(latexToSpeech('P(E) = \\frac{|E|}{|S|}')).toBe('P of E equals the size of E over the size of S')
    expect(latexToSpeech('|A \\cup B|')).toBe('the size of A union B')
    expect(latexToSpeech('|x - 1|')).toBe('the absolute value of x minus 1')
  })

  it('reads the conditioning bar as "given"', () => {
    expect(latexToSpeech('P(A \\mid B)')).toBe('P of A given B')
    expect(latexToSpeech('P(A | B) = \\frac{P(A \\cap B)}{P(B)}')).toBe(
      'P of A given B equals P of A intersection B over P of B',
    )
  })

  it('reads a braced set as "the set" and keeps its commas', () => {
    expect(latexToSpeech('\\{1, 2, 3\\}')).toBe('the set 1, 2, 3')
    expect(latexToSpeech('\\{x \\mid x > 0\\}')).toBe('the set x such that x is greater than 0')
  })

  it('reads a right arrow as "gives", not as a limit', () => {
    expect(latexToSpeech('E \\rightarrow \\{2, 4, 6\\}')).toBe('E gives the set 2, 4, 6')
  })

  it('keeps thousands separators and decimals inside a number', () => {
    expect(latexToSpeech('1,000 + 0.5')).toBe('1,000 plus 0.5')
  })
})

describe('latexToSpeech — brackets, groups and environments', () => {
  it('reads square brackets after a function name as its argument', () => {
    expect(latexToSpeech('E[X]')).toBe('E of X')
    expect(latexToSpeech('E[(X-\\mu)^n]')).toBe('E of the quantity X minus mu to the power of n')
    expect(latexToSpeech('E[X \\mid Y]')).toBe('E of X given Y')
  })

  it('says "times" between factors that have no operator between them', () => {
    expect(latexToSpeech('(0.40)(0.20)')).toBe('0.40 times 0.20')
    expect(latexToSpeech('0(0.5) + 100(0.3)')).toBe('0 times 0.5 plus 100 times 0.3')
    expect(latexToSpeech('P(E \\mid H)\\,P(H)')).toBe('P of E given H times P of H')
  })

  it('does not put a "times" before a differential', () => {
    expect(latexToSpeech('\\int x\\, f(x)\\, dx')).toBe('the integral of x f of x d x')
  })

  it('does not spell out an environment, nor its row spacing', () => {
    expect(latexToSpeech('\\begin{cases} a & \\text{(first)} \\\\[6pt] b & \\text{(second)} \\end{cases}')).toBe(
      'a (first), b (second)',
    )
    expect(latexToSpeech('\\begin{array}{cc} a & b \\end{array}')).toBe('a b')
  })
})

describe('latexToSpeech — saying where things end', () => {
  it('closes a fraction with a sum in it', () => {
    expect(latexToSpeech('\\frac{B - A}{B}')).toBe('the quantity B minus A, all over B')
    expect(latexToSpeech('\\frac{1+i_0}{1+i} - 1')).toBe(
      'the quantity 1 plus i sub 0, all over the quantity 1 plus i, minus 1',
    )
  })

  it('closes an exponent that more follows', () => {
    expect(latexToSpeech('e^{0.262} - 1')).toBe('e to the power of 0.262, minus 1')
    expect(latexToSpeech('e^{(r-\\delta)h} - d')).toBe('e to the power of the quantity r minus delta, times h, end exponent, minus d')
    expect(latexToSpeech('e^{-rT} = 0.9')).toBe('e to the power of minus r T equals 0.9')
    expect(latexToSpeech('C = e^{-rh}\\left[p^* C_u + (1 - p^*) C_d\\right]')).toBe(
      'C equals e to the power of minus r h, end exponent, times the quantity p star C sub u plus the quantity 1 minus p star, times C sub d',
    )
  })

  it('says a bracketed sum as a quantity inside a product', () => {
    expect(latexToSpeech('A_{t+1} = (A_t + P_t)(1 + i_t)')).toBe(
      'A sub t plus 1 equals the quantity A sub t plus P sub t, times the quantity 1 plus i sub t',
    )
    expect(latexToSpeech('MV_{t-1}(1+i)')).toBe('M V sub t minus 1 times the quantity 1 plus i')
    expect(latexToSpeech('f_X(x)')).toBe('f sub X of x')
  })

  it('reads cases as conditions', () => {
    expect(latexToSpeech('\\begin{cases} 0 & L \\leq D \\\\ L - D & L > D \\end{cases}')).toBe(
      '0 if L is less than or equal to D, L minus D if L is greater than D',
    )
    expect(latexToSpeech('\\begin{cases} x & x > 0 \\\\ 0 & \\text{otherwise} \\end{cases}')).toBe(
      'x if x is greater than 0, 0 otherwise',
    )
  })
})

describe('latexToSpeech — what used to be misread', () => {
  it('says money and big numbers as people do', () => {
    expect(latexToSpeech('\\$4{,}600{,}000')).toBe('4,600,000 dollars')
    expect(latexToSpeech('0.5 \\times 1{,}000 = \\$500')).toBe('0.5 times 1,000 equals 500 dollars')
    expect(latexToSpeech('1\\,000')).toBe('1,000')
  })

  it('spells index subscripts and keeps word labels whole', () => {
    expect(latexToSpeech('w_{kj}')).toBe('w sub k j')
    expect(latexToSpeech('L_{AY}')).toBe('L sub A Y')
    expect(latexToSpeech('p_{\\text{start}}')).toBe('p sub start')
    expect(latexToSpeech('D_{Mod}')).toBe('D sub Mod')
  })

  it('says statistical abbreviations as words, with their argument', () => {
    expect(latexToSpeech('\\text{Var}(X)')).toBe('variance of X')
    expect(latexToSpeech('\\mathrm{Cov}[X, Y]')).toBe('covariance of X, Y')
    expect(latexToSpeech('\\widehat{\\text{Var}}(\\hat\\theta)')).toBe('variance hat of theta hat')
  })

  it('reads a star, a prime and a transpose as marks', () => {
    expect(latexToSpeech('L^{*} = R \\times L')).toBe('L star equals R times L')
    expect(latexToSpeech("f'(x)")).toBe('f prime of x')
    expect(latexToSpeech("-l''(\\hat\\theta)")).toBe('minus l double prime of theta hat')
    expect(latexToSpeech('X^T X')).toBe('X transpose X')
  })

  it('reads the limited loss and other dropped symbols', () => {
    expect(latexToSpeech('E[X \\wedge d]')).toBe('E of X limited to d')
    expect(latexToSpeech('\\ell(\\theta)')).toBe('l of theta')
    expect(latexToSpeech('\\lfloor x \\rfloor')).toBe('the floor of x')
  })

  it('gives a function its "of"', () => {
    expect(latexToSpeech('\\delta = \\ln(1+i)')).toBe('delta equals natural log of 1 plus i')
    expect(latexToSpeech('\\ln Y')).toBe('natural log of Y')
    expect(latexToSpeech('\\log_{10} 100 = 2')).toBe('log base 10 of 100 equals 2')
    expect(latexToSpeech('\\max_m x_m')).toBe('max over m of x sub m')
    expect(latexToSpeech('\\arg\\max_x f(x)')).toBe('arg max over x of f of x')
    expect(latexToSpeech('\\ln|V|')).toBe('natural log of the size of V')
    expect(latexToSpeech('\\min_m(a_{\\overline{m}|j})')).toBe('min over m of a sub m bar j')
    expect(latexToSpeech('\\hat{f}(x_0)')).toBe('f hat of x sub 0')
  })

  it('says a prescript before its symbol', () => {
    expect(latexToSpeech('{}_tp_x')).toBe('t p sub x')
    expect(latexToSpeech('{}_{t-1}V + P')).toBe('t minus 1, V plus P')
    expect(latexToSpeech('{}_nP_k')).toBe('n P sub k')
    expect(latexToSpeech('q\\,S - p\\,{}_tV')).toBe('q S minus p times t V')
    expect(latexToSpeech('E[Y^L]')).toBe('E of Y super L')
    expect(latexToSpeech('B^{\\text{vest}}(s)')).toBe('B super vest of s')
    expect(latexToSpeech('\\ddot{a}^{(m)}_x')).toBe('a double dot super m sub x')
    expect(latexToSpeech('{}_tp_x^{01}')).toBe('t p sub x super 0 1')
    expect(latexToSpeech('A^{1}_{x:\\overline{n}|}')).toBe('A super 1 sub x n bar')
    expect(latexToSpeech('{}^2A_x')).toBe('2 A sub x')
    expect(latexToSpeech('x^{10}')).toBe('x to the power of 10')
    expect(latexToSpeech('\\chi^2(r)')).toBe('kai squared of r')
    expect(latexToSpeech('x^{a}(1-x)^{b}')).toBe('x to the power of a, times the quantity 1 minus x to the power of b')
    expect(latexToSpeech('X \\wedge u = \\begin{cases} X, & X < u \\\\ u, & X \\geq u \\end{cases}')).toBe(
      'X limited to u equals X if X is less than u, u if X is greater than or equal to u',
    )
    expect(latexToSpeech("p'^{(j)}_x")).toBe('p prime super j sub x')
    expect(latexToSpeech('\\text{Loss \\& LAE}')).toBe('Loss and LAE')
  })
})
