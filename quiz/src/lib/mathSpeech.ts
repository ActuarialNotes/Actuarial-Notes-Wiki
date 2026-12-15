// Convert LaTeX math into natural spoken English so the "Listen" view doesn't
// read equations as symbol soup. This is a pragmatic, actuarial-content-tuned
// translator — a small recursive descent over the constructs that actually
// appear in the notes (fractions, sums, sub/superscripts, function application,
// Greek letters, operators), not a full LaTeX parser.

import { expandAbbreviations, spokenAbbreviation } from './spokenWords'

const GREEK: Record<string, string> = {
  alpha: 'alpha', beta: 'beta', gamma: 'gamma', delta: 'delta',
  epsilon: 'epsilon', varepsilon: 'epsilon', zeta: 'zeta', eta: 'eta',
  theta: 'theta', vartheta: 'theta', iota: 'iota', kappa: 'kappa',
  lambda: 'lambda', mu: 'mu', nu: 'nu', xi: 'xi', pi: 'pi', varpi: 'pi',
  rho: 'rho', varrho: 'rho', sigma: 'sigma', varsigma: 'sigma', tau: 'tau',
  upsilon: 'upsilon', phi: 'phi', varphi: 'phi', chi: 'kai', psi: 'psi', omega: 'omega',
  Gamma: 'capital gamma', Delta: 'delta', Theta: 'theta', Lambda: 'lambda',
  Xi: 'xi', Pi: 'pi', Sigma: 'sigma', Phi: 'phi', Psi: 'psi', Omega: 'omega',
}

// Multi-letter command → spoken words.
const WORDS: Record<string, string> = {
  cdot: 'times', times: 'times', ast: 'times', div: 'divided by',
  pm: 'plus or minus', mp: 'minus or plus',
  le: 'is less than or equal to', leq: 'is less than or equal to',
  ge: 'is greater than or equal to', geq: 'is greater than or equal to',
  ll: 'is much less than', gg: 'is much greater than',
  ne: 'is not equal to', neq: 'is not equal to', equiv: 'is equivalent to',
  approx: 'is approximately', sim: 'is distributed as', simeq: 'is approximately',
  propto: 'is proportional to', cong: 'is congruent to',
  to: 'approaches', rightarrow: 'gives', longrightarrow: 'gives',
  Rightarrow: 'implies', mid: 'given', Leftrightarrow: 'if and only if', mapsto: 'maps to',
  infty: 'infinity', in: 'in', notin: 'is not in', ni: 'contains',
  subset: 'subset of', subseteq: 'subset of', supset: 'superset of',
  cup: 'union', cap: 'intersection', emptyset: 'the empty set', varnothing: 'the empty set',
  ldots: 'and so on', cdots: 'and so on', dots: 'and so on', vdots: 'and so on', ddots: 'and so on',
  forall: 'for all', exists: 'there exists', partial: 'partial', nabla: 'gradient',
  log: 'log', ln: 'natural log', lg: 'log', exp: 'exp', det: 'determinant',
  sin: 'sine', cos: 'cosine', tan: 'tangent', sec: 'secant', csc: 'cosecant', cot: 'cotangent',
  sinh: 'hyperbolic sine', cosh: 'hyperbolic cosine', tanh: 'hyperbolic tangent',
  arcsin: 'arc sine', arccos: 'arc cosine', arctan: 'arc tangent',
  max: 'max', min: 'min', sup: 'supremum', inf: 'infimum', deg: 'degrees',
  Pr: 'probability', angle: 'angle', perp: 'perpendicular to', parallel: 'parallel to',
  // X ∧ u is the loss limited to u (min of the two); ∨ the larger.
  wedge: 'limited to', vee: 'or the larger of', land: 'and', lor: 'or', neg: 'not',
  setminus: 'minus', ell: 'l', top: 'transpose', prime: 'prime',
  leftarrow: 'comes from', gets: 'comes from', implies: 'implies', iff: 'if and only if',
  ...GREEK,
}

// Names that take an argument: "the natural log of x", "the max over m of …".
// A subscript on log is its base; on max / min / sup / inf / arg, what it ranges over.
const FUNCTIONS = new Set([
  'log', 'ln', 'lg', 'exp', 'det', 'Pr',
  'sin', 'cos', 'tan', 'sec', 'csc', 'cot', 'sinh', 'cosh', 'tanh', 'arcsin', 'arccos', 'arctan',
  'max', 'min', 'sup', 'inf', 'arg', 'argmax', 'argmin',
])
const RANGED = new Set(['max', 'min', 'sup', 'inf', 'arg', 'argmax', 'argmin'])

// What follows an expression without continuing it: after one of these, a
// compound exponent or group needs no "end exponent" or pause to close it.
const RELATIONS = new Set([
  'le', 'leq', 'ge', 'geq', 'll', 'gg', 'ne', 'neq', 'equiv', 'approx', 'sim', 'simeq', 'propto',
  'cong', 'to', 'rightarrow', 'longrightarrow', 'Rightarrow', 'Leftrightarrow', 'mapsto', 'in',
  'notin', 'subset', 'subseteq', 'supset', 'implies', 'iff', 'quad', 'qquad', 'text', 'end',
])

// A text-mode abbreviation that is a word aloud: Var( X ) is "the variance of X".
const TEXT_WORDS: Record<string, string> = {
  Var: 'variance', var: 'variance', Cov: 'covariance', cov: 'covariance',
  Corr: 'correlation', Cor: 'correlation', corr: 'correlation', Std: 'standard deviation',
  sd: 'standard deviation', se: 'standard error', Bias: 'bias', bias: 'bias',
  Bin: 'binomial', Binom: 'binomial', Pois: 'Poisson', Poi: 'Poisson', Unif: 'uniform',
  Geom: 'geometric', Geo: 'geometric', Ber: 'Bernoulli', Bern: 'Bernoulli', NB: 'negative binomial',
  Exp: 'exponential', Gam: 'gamma', Ga: 'gamma', Normal: 'normal', Lognormal: 'lognormal',
  logit: 'logit', sgn: 'sign', sign: 'sign', diag: 'diagonal', tr: 'trace', rank: 'rank',
}
const TEXT_FUNCTIONS = new Set(['variance', 'covariance', 'correlation', 'standard deviation', 'standard error', 'bias', 'logit', 'sign', 'diagonal', 'trace', 'rank'])

// Single-character escaped commands → spoken words (e.g. "\%", "\{").
const SYMBOLS: Record<string, string> = {
  '%': 'percent', '$': 'dollars', '&': 'and', '#': 'number', '_': 'underscore',
  '{': '', '}': '', '|': '', ' ': '',
}

// Operator / punctuation characters → spoken words.
const OPERATORS: Record<string, string> = {
  '=': 'equals', '+': 'plus', '-': 'minus', '*': 'times', '/': 'over',
  '<': 'is less than', '>': 'is greater than', '!': 'factorial', "'": 'prime',
  '%': 'percent', '|': '', ':': '', ';': ';', ',': ',', '.': '',
}

/** Whether a raw fragment is a sum or difference at its top level: `1 + i`, not `-x` or `(a+b)c`. */
function compound(raw: string): boolean {
  const t = raw.trim()
  let depth = 0
  for (let i = 0; i < t.length; i++) {
    const c = t[i]
    if (c === '{' || c === '(' || c === '[') depth++
    else if (c === '}' || c === ')' || c === ']') depth--
    else if (c === '\\') {
      const m = /^\\(pm|mp)(?![A-Za-z])/.exec(t.slice(i))
      if (m && depth === 0) return true
      i++
    } else if (depth === 0 && (c === '+' || c === '-') && i > 0 && !/[\^_({,=]$/.test(t.slice(0, i).trimEnd())) return true
  }
  return false
}

// How a subscript or superscript of letters is said. A word-like label (Mac,
// Mod, start, ret) is one word; an index (ij, kj) or capitals (AY) are letters.
function labelOrLetters(t: string): string {
  if (/^[A-Z][a-z]+$/.test(t) || (/^[a-z]{3,}$/.test(t) && /[aeiou]/.test(t))) return t
  return t.split('').join(' ')
}

interface ParserOptions {
  /** What a lone `|` (and `\\mid`) is called here — "given" inside P(A | B), "such that" in a set. */
  bar?: string
}

class Parser {
  private out: string[] = []
  private i = 0
  private funcCand = false
  // True right after a closed ( … ) — a function call or a group — so that
  // whatever follows with no operator between is a product: (0.4)(0.2), P(A)P(B).
  private groupEnd = false
  // True right after a subscript: f_X(x) is a function, MV_{t-1}(1+i) a product.
  private afterSub = false

  constructor(private readonly s: string, private readonly opts: ParserOptions = {}) {}

  parse(): string {
    while (this.i < this.s.length) this.step()
    return this.out.join(' ')
  }

  // Convert a raw LaTeX fragment in a nested context (sub/superscripts, args).
  private sub(raw: string, opts: ParserOptions = this.opts): string {
    return new Parser(raw, opts).parse()
  }

  // Like sub(), but a purely-alphabetic multi-letter group is a label
  // (e.g. the "Mac" in D_{Mac}) and is spoken as one word, not letter-by-letter.
  private speakArg(raw: string): string {
    const t = raw.trim()
    if (/^[A-Za-z]{2,}$/.test(t)) return labelOrLetters(t)
    // A subscript is its own context: the bar in a_{\overline{n}|j} is not "given".
    return this.sub(raw, {})
  }

  // Whether what comes next carries the expression on (an operator, another
  // factor), so a compound exponent or group before it needs closing.
  private continues(): boolean {
    let j = this.i
    while (j < this.s.length && /\s/.test(this.s[j])) j++
    const c = this.s[j]
    if (c === undefined || '=<>,;)]}&|_^'.includes(c)) return false
    if (c === '\\') {
      const m = /^\\([A-Za-z]+)/.exec(this.s.slice(j))
      if (!m) return this.s[j + 1] !== '\\' && this.s[j + 1] !== '}' && this.s[j + 1] !== '|'
      return !RELATIONS.has(m[1])
    }
    return true
  }

  private push(word: string): void {
    if (word) { this.out.push(word); this.groupEnd = false; this.afterSub = false }
  }

  private skipSpaces(): void {
    while (this.i < this.s.length && /\s/.test(this.s[this.i])) this.i++
  }

  private peek(): string {
    return this.s[this.i] ?? ''
  }

  private step(): void {
    const c = this.s[this.i]
    if (/\s/.test(c)) { this.i++; this.funcCand = false; return }
    if (c === '\\') { this.command(); return }
    if (c === '&') { this.i++; return }
    if (c === "'") { this.prime(); return }
    if (c === '{') {
      // {}_n P_k, {}_t p_x: a prescript, said before the symbol it sits on.
      if (/^\{\s*\}\s*[_^]/.test(this.s.slice(this.i))) { this.readBraced(); this.skipSpaces(); this.i++; this.prescript(); return }
      this.push(this.sub(this.readBraced())); this.funcCand = false; return
    }
    if (c === '}') { this.i++; return }
    if (c === '(') { this.paren(); return }
    if (c === '[' && this.funcCand) { this.square(); return }
    if (c === '[') { this.bracketGroup(); return }
    if (c === ')' || c === '[' || c === ']') { this.i++; return }
    if (c === '|') { this.bar(); return }
    if (c === '_') {
      this.i++
      // A subscript with nothing before it (_t p_x) is a prescript too.
      if (this.out.length === 0 || /[=+\-(,]\s*$/.test(this.s.slice(0, this.i - 1))) { this.prescript(); return }
      this.push('sub'); this.push(this.speakArg(this.readArg()))
      this.funcCand = false; this.afterSub = true
      return
    }
    if (c === '^') { this.i++; this.power(); return }
    if (/[0-9]/.test(c) || (c === '.' && /[0-9]/.test(this.s[this.i + 1] ?? ''))) { this.number(); return }
    if (/[A-Za-z]/.test(c)) { this.letter(); return }
    this.i++
    this.push(OPERATORS[c] ?? '')
    this.funcCand = false
  }

  private command(): void {
    this.i++ // consume backslash
    let name = ''
    if (/[A-Za-z]/.test(this.peek())) {
      while (/[A-Za-z]/.test(this.peek())) name += this.s[this.i++]
    } else {
      name = this.s[this.i++] ?? ''
      if (name === '{') { this.set(); return }
      if (name === '|') { this.bar(); return }
      if (name === '\\') {
        // A row break (with its optional spacing, \\[6pt]) is a pause.
        if (/^\s*\[[0-9.]+\s*(pt|em|ex|mm|cm)\]/.test(this.s.slice(this.i))) this.readBracket()
        this.push(','); this.funcCand = false; return
      }
      if (name === '$') {
        // \$4{,}600 is said as people say money: "4,600 dollars".
        this.skipSpaces()
        if (/[0-9.]/.test(this.peek())) { const n = this.readNumber(); this.push(`${n} dollars`) }
        else this.push('dollars')
        this.funcCand = false
        return
      }
      this.push(SYMBOLS[name] ?? '')
      this.funcCand = false
      return
    }

    switch (name) {
      case 'frac': case 'dfrac': case 'tfrac': case 'cfrac': {
        // A sum on either side is said so its end can be heard: "the quantity
        // 1 plus i, all over the quantity 1 plus j," — the comma a pause.
        const ra = this.readArg()
        const rb = this.readArg()
        const a = this.sub(ra)
        const b = this.sub(rb)
        if (compound(ra)) { this.push('the quantity'); this.push(a); this.push(', all over') }
        else { this.push(a); this.push('over') }
        if (compound(rb)) { this.push('the quantity'); this.push(b); if (this.continues()) this.push(',') }
        else this.push(b)
        this.funcCand = false
        return
      }
      case 'binom': case 'dbinom': case 'tbinom': case 'choose': {
        const a = this.sub(this.readArg())
        const b = this.sub(this.readArg())
        this.push(a); this.push('choose'); this.push(b)
        this.funcCand = false
        return
      }
      case 'sqrt': {
        this.skipSpaces()
        let root = ''
        if (this.peek() === '[') {
          const r = this.readBracket()
          root = this.sub(r)
        }
        const a = this.sub(this.readArg())
        if (root) this.push(`the ${root} root of ${a}`)
        else this.push(`the square root of ${a}`)
        this.funcCand = false
        return
      }
      case 'begin': case 'end': {
        // An environment's name is not spoken ("cases", "aligned"); an array's
        // column spec — \begin{array}{cc} — isn't either.
        const env = this.readArg().trim()
        if (name === 'begin' && env === 'cases') { this.cases(); return }
        if (name === 'begin' && env === 'array') { this.skipSpaces(); if (this.peek() === '{') this.readBraced() }
        this.funcCand = false
        return
      }
      case 'lvert': case 'lVert': { this.pair(/\\r[vV]ert/); return }
      case 'vert': case 'Vert': this.bar(); return
      case 'mid': this.push(this.opts.bar ?? 'given'); this.funcCand = false; return
      case 'sum': this.bigOp('the sum'); return
      case 'prod': this.bigOp('the product'); return
      case 'int': this.bigOp('the integral'); return
      case 'iint': this.bigOp('the double integral'); return
      case 'oint': this.bigOp('the contour integral'); return
      case 'bigcup': this.bigOp('the union'); return
      case 'bigcap': this.bigOp('the intersection'); return
      case 'lim': this.limit(); return
      case 'text': case 'textrm': case 'textbf': case 'textit':
      case 'mathrm': case 'mathbf': case 'mathit': case 'mathsf':
      case 'mathcal': case 'mathbb': case 'mathfrak': case 'operatorname': {
        const raw = this.readArg()
        const said = textual(raw)
        this.push(said)
        this.funcCand = /[A-Za-z]/.test(raw.trim())
        if (TEXT_FUNCTIONS.has(said)) this.funcArg(said)
        return
      }
      case 'overline': case 'bar': this.decorated('bar'); return
      case 'hat': case 'widehat': this.decorated('hat'); return
      case 'tilde': case 'widetilde': this.decorated('tilde'); return
      case 'vec': { this.push(`${this.sub(this.readArg())} vector`); this.funcCand = false; return }
      case 'dot': { this.push(`${this.sub(this.readArg())} dot`); this.funcCand = false; return }
      case 'ddot': { this.push(`${this.sub(this.readArg())} double dot`); this.funcCand = false; return }
      case 'boxed': case 'boldsymbol': case 'bm': case 'mathring': case 'pmb': {
        this.push(this.sub(this.readArg())); this.funcCand = false; return
      }
      // An underbrace's label is a note to the eye; the voice reads what is under it.
      case 'underbrace': case 'overbrace': {
        this.push(this.sub(this.readArg()))
        this.skipSpaces()
        if (this.peek() === '_' || this.peek() === '^') { this.i++; this.readArg() }
        this.funcCand = false
        return
      }
      case 'phantom': case 'hphantom': case 'vphantom': case 'label': case 'tag': { this.readArg(); return }
      case 'xrightarrow': case 'xleftarrow': {
        this.skipSpaces()
        if (this.peek() === '[') this.readBracket()
        this.readArg()
        this.push(name === 'xrightarrow' ? 'gives' : 'comes from'); this.funcCand = false; return
      }
      case 'lfloor': this.push('the floor of'); this.funcCand = false; return
      case 'lceil': this.push('the ceiling of'); this.funcCand = false; return
      case 'rfloor': case 'rceil': case 'rvert': case 'rVert': this.groupEnd = true; return
      default: {
        if (name === 'arg') {
          // \arg\max_x f(x) is one name: "the arg max over x of f of x".
          const m = /^\s*\\(max|min)(?![A-Za-z])/.exec(this.s.slice(this.i))
          if (m) { this.i += m[0].length; this.push(`arg ${m[1]}`); this.funcArg(m[1]); return }
        }
        if (FUNCTIONS.has(name)) { this.push(WORDS[name] ?? name); this.funcArg(name); return }
        if (name in WORDS) {
          this.push(WORDS[name])
          this.funcCand = name in GREEK || name === 'ell'
          return
        }
        // Unknown command — skip rather than read the raw control word.
        this.funcCand = false
        return
      }
    }
  }

  // After a function's name: its base or range, then "of" before an argument
  // that isn't in brackets (\ln Y → "natural log of Y"); a bracketed one gets
  // its "of" from paren() / square().
  private funcArg(name: string): void {
    this.skipSpaces()
    if (this.peek() === '_') {
      this.i++
      const arg = this.sub(this.readArg())
      this.push(RANGED.has(name) ? `over ${arg}` : `base ${arg}`)
      this.skipSpaces()
    }
    this.funcCand = false
    const c = this.peek()
    if (c === '(' || c === '[') { this.funcCand = true; return }
    if (c === '|') { this.push('of'); return }
    if (c === '^' || c === '' || /[=<>,;)\]}&+-]/.test(c)) return
    if (c === '\\' && !this.continues()) return
    this.push('of')
  }

  // A letter or name with a mark over it; a single letter so marked can still
  // be a function: \hat{f}(x) → "f hat of x".
  private decorated(mark: string): void {
    const raw = this.readArg()
    this.push(`${this.sub(raw)} ${mark}`)
    const t = raw.trim()
    this.funcCand = /^[A-Za-z]$/.test(t) || /^\\(text|mathrm|operatorname)\{[A-Za-z]+\}$/.test(t)
  }

  // f', l'': a derivative's prime is said, and the name keeps its argument.
  private prime(): void {
    let n = 0
    while (this.s[this.i] === "'") { n++; this.i++ }
    this.push(n === 1 ? 'prime' : n === 2 ? 'double prime' : `${n} primes`)
    this.funcCand = true
  }

  // A prescript, the point after `_` — said before the symbol it sits on:
  // {}_t p_x → "t p sub x", {}_{65-x}p_x → "65 minus x, p sub x".
  private prescript(): void {
    // p\,{}_tV: a prescript straight after a factor starts a new one.
    const last = this.out[this.out.length - 1] ?? ''
    if (this.groupEnd || /^([A-Za-z]|\d[\d.,]*|.* (hat|bar|tilde|prime|star))$/.test(last)) this.push('times')
    const raw = this.readArg()
    const said = this.sub(raw)
    this.push(said.includes(' ') ? `${said},` : said)
    this.funcCand = false
  }

  // \begin{cases} … \end{cases}: each row "value if condition", "otherwise" alone.
  private cases(): void {
    const end = this.s.indexOf('\\end{cases}', this.i)
    const body = this.s.slice(this.i, end < 0 ? undefined : end)
    this.i = end < 0 ? this.s.length : end + '\\end{cases}'.length
    const rows = body.split(/\\\\(?:\s*\[[0-9.]+\s*(?:pt|em|ex|mm|cm)\])?/).map(r => r.trim()).filter(Boolean)
    const said = rows.map(row => {
      const amp = row.indexOf('&')
      const value = this.sub(amp < 0 ? row : row.slice(0, amp)).trim().replace(/,$/, '')
      if (amp < 0) return value
      let cond = this.sub(row.slice(amp + 1)).trim().replace(/,$/, '')
      if (!cond) return value
      if (/^(otherwise|else)\b/i.test(cond) || /^\(/.test(cond)) return `${value} ${cond}`
      cond = cond.replace(/^(if|for|when)\s+/i, '')
      return `${value} if ${cond}`
    })
    this.push(said.join(', '))
    if (this.continues()) this.push(',')
    this.funcCand = false
  }

  // E[X] — square brackets straight after a function name are its argument, "E of X".
  private square(): void {
    this.i++ // skip '['
    let depth = 1
    const start = this.i
    while (this.i < this.s.length && depth > 0) {
      const c = this.s[this.i]
      if (c === '[') depth++
      else if (c === ']') { depth--; if (depth === 0) break }
      this.i++
    }
    const inner = this.s.slice(start, this.i)
    if (this.s[this.i] === ']') this.i++
    this.push('of')
    this.push(this.sub(inner, { bar: 'given' }))
    this.groupEnd = true
    this.funcCand = false
  }

  // `\\{ … \\}` is a set: "the set 1, 2, 3", and a bar inside it is "such that".
  private set(): void {
    const start = this.i
    let depth = 0
    let end = -1
    for (let j = this.i; j < this.s.length; j++) {
      if (this.s[j] === '\\' && this.s[j + 1] === '{') { depth++; j++ }
      else if (this.s[j] === '\\' && this.s[j + 1] === '}') {
        if (depth === 0) { end = j; break }
        depth--; j++
      }
    }
    const inner = end < 0 ? this.s.slice(start) : this.s.slice(start, end)
    this.i = end < 0 ? this.s.length : end + 2
    this.push('the set')
    this.push(this.sub(inner, { bar: 'such that' }))
    this.funcCand = false
  }

  // A bar is one of a pair — |E| the size of a set, |x| an absolute value — or,
  // alone, the conditioning bar. Without a partner it is "given" where the
  // caller says so (inside P( )), and silent otherwise (n̅| in annuity notation).
  private bar(): void {
    if (this.s[this.i] === '|') this.i++
    const close = this.s.indexOf('|', this.i)
    if (close < 0) {
      this.push(this.opts.bar ?? '')
      this.funcCand = false
      return
    }
    const inner = this.s.slice(this.i, close)
    this.i = close + 1
    this.speakBars(inner)
  }

  private pair(close: RegExp): void {
    const rest = this.s.slice(this.i)
    const m = close.exec(rest)
    const inner = m ? rest.slice(0, m.index) : rest
    this.i += m ? m.index + m[0].length : rest.length
    this.speakBars(inner)
  }

  private speakBars(inner: string): void {
    // A set's size is its cardinality; anything else between bars is a magnitude.
    const isSet = /[A-Z]|\\(cup|cap|setminus|mathcal)\b/.test(inner)
    this.push(isSet ? 'the size of' : 'the absolute value of')
    this.push(this.sub(inner))
    this.funcCand = false
  }

  // Sum / product / integral with optional lower (_) and upper (^) bounds.
  private bigOp(base: string): void {
    let lower = ''
    let upper = ''
    this.skipSpaces()
    while (this.peek() === '_' || this.peek() === '^') {
      const mark = this.s[this.i++]
      const arg = this.sub(this.readArg())
      if (mark === '_') lower = arg
      else upper = arg
      this.skipSpaces()
    }
    if (lower && upper) this.push(`${base} from ${lower} to ${upper} of`)
    else if (lower) this.push(`${base} over ${lower} of`)
    else this.push(`${base} of`)
    this.funcCand = false
  }

  private limit(): void {
    let lower = ''
    this.skipSpaces()
    while (this.peek() === '_' || this.peek() === '^') {
      const mark = this.s[this.i++]
      const arg = this.sub(this.readArg())
      if (mark === '_') lower = arg
      this.skipSpaces()
    }
    this.push(lower ? `the limit as ${lower} of` : 'the limit of')
    this.funcCand = false
  }

  private power(): void {
    const raw = this.readArg().trim()
    // A star or prime up there is a mark, not a power: S^* "S star", f^{*0} "f star 0".
    // X^T on a capital (a matrix) is its transpose; e^T is a power.
    const last = this.out[this.out.length - 1] ?? ''
    const mark = /^(\*|\\ast\b|\\star\b|\\prime\b|\\top\b)/.exec(raw) ?? (raw === 'T' && /^[A-Z]$/.test(last) ? ['T', 'T'] : null)
    // A superscript that labels rather than raises: Y^L and Y^P (Loss Models' per-loss
    // and per-payment variables), B^{\text{vest}}, i^{(m)}, p_x^{(\tau)}, the states of
    // {}_tp_x^{01}, and the 1 of A^1_{x:n}.
    const wrapped = /^\(/.test(raw) && this.closesAtEnd(raw)
    const label =
      (/^[A-Z]$/.test(raw) && /^[A-Z]$/.test(last)) ||
      /^\\(text|textrm|mathrm|operatorname)\{[^}]*\}$/.test(raw) ||
      wrapped ||
      (this.afterSub && /^[0-9]{2}$/.test(raw)) ||
      (raw === '1' && /^\s*_/.test(this.s.slice(this.i)))
    if (!mark && label) {
      const said = /^[0-9]{2}$/.test(raw) ? raw.split('').join(' ') : this.sub(wrapped ? raw.slice(1, -1) : raw).trim()
      this.push(`super ${said}`)
      this.funcCand = true
      return
    }
    const chi = last === 'kai'
    if (mark) {
      const word = mark[1] === '\\prime' ? 'prime' : mark[1] === '\\top' || mark[1] === 'T' ? 'transpose' : 'star'
      const rest = this.sub(raw.slice(mark[1].length))
      this.push(rest ? `${word} ${rest}` : word)
      this.funcCand = true
      return
    }
    const t = this.sub(raw).trim()
    if (t === '2') this.push('squared')
    else if (t === '3') this.push('cubed')
    else {
      this.push(`to the power of ${t}`)
      // Where the power ends, when more follows: a pause for one word
      // ("e to the power of 0.262, minus 1"), "end exponent" for more.
      if (this.continues()) this.push(t.includes(' ') ? ', end exponent,' : ',')
    }
    this.funcCand = false
    // What follows a power with no operator multiplies it: e^{-rh} p → "… times p".
    // But \chi^2(r) is a distribution of r.
    if (chi) this.funcCand = true
    else this.groupEnd = true
  }

  /** Whether a fragment's opening '(' closes at its very end: (j), (\tau), not (r-\delta)h. */
  private closesAtEnd(raw: string): boolean {
    let depth = 0
    for (let j = 0; j < raw.length; j++) {
      if (raw[j] === '(') depth++
      else if (raw[j] === ')') { depth--; if (depth === 0) return j === raw.length - 1 }
    }
    return false
  }

  // [ … ] that isn't a function's argument: a group, "the quantity …" when a sum.
  private bracketGroup(): void {
    this.i++ // skip '['
    let depth = 1
    const start = this.i
    while (this.i < this.s.length && depth > 0) {
      const c = this.s[this.i]
      if (c === '[') depth++
      else if (c === ']') { depth--; if (depth === 0) break }
      this.i++
    }
    const content = this.s.slice(start, this.i)
    if (this.s[this.i] === ']') this.i++
    const last = this.out[this.out.length - 1] ?? ''
    if (this.groupEnd || this.afterSub || /^\d[\d.,]*( dollars)?$/.test(last) || /^[A-Za-z]$/.test(last)) this.push('times')
    if (compound(content)) {
      this.push('the quantity')
      this.push(this.sub(content))
      if (this.continues()) this.push(',')
    } else this.push(this.sub(content))
    this.groupEnd = true
    this.funcCand = false
  }

  private paren(): void {
    const content0 = this.s.slice(this.i)
    // After a subscript, (x) is an argument (f_X(x)) but (1 + i) a factor (MV_{t-1}(1+i)).
    const afterSub = this.afterSub
    let wasFunc = this.funcCand
    const close = this.matchParen()
    const inner0 = content0.slice(1, close)
    if (afterSub && compound(inner0)) wasFunc = false
    else if (afterSub) wasFunc = true
    // 0.4(0.2) and (a)(b): a group with no operator before it multiplies.
    const last = this.out[this.out.length - 1] ?? ''
    if (!wasFunc && (this.groupEnd || afterSub || /^\d[\d.,]*( dollars)?$/.test(last) || /^[A-Za-z]$/.test(last))) this.push('times')
    const content = this.readParen()
    this.skipSpaces()
    if (this.peek() === '^') {
      // A power applies to the whole group → "the quantity … to the power of …".
      // Juxtaposition like P(1+i)^t means multiplication, so say "times".
      if (wasFunc) this.push('times')
      this.push('the quantity')
      this.push(this.sub(content))
      this.i++ // consume ^
      this.power()
    } else if (wasFunc) {
      this.push('of')
      this.push(this.sub(content, { bar: 'given' }))
      if (compound(content) && this.continues()) this.push(',')
    } else if (compound(content) && (this.out.length > 0 || this.continues())) {
      // A sum in brackets inside a longer expression: "the quantity a plus b,".
      this.push('the quantity')
      this.push(this.sub(content))
      if (this.continues()) this.push(',')
    } else {
      this.push(this.sub(content))
    }
    this.groupEnd = true
    this.funcCand = false
  }

  /** The offset (from this.i, at a '(') of its matching ')'. */
  private matchParen(): number {
    let depth = 0
    for (let j = this.i; j < this.s.length; j++) {
      if (this.s[j] === '(') depth++
      else if (this.s[j] === ')') { depth--; if (depth === 0) return j - this.i }
    }
    return this.s.length - this.i
  }

  private number(): void {
    const n = this.readNumber()
    const last = this.out[this.out.length - 1] ?? ''
    // \log_{10} 100, (1+i) 2: a number straight after a factor multiplies.
    if (this.groupEnd) this.push('times')
    else if (/^\d[\d.,]*$/.test(last)) this.push('times')
    this.push(n)
    this.funcCand = false
  }

  // A number, its separators kept: 1,000 · 4{,}600{,}000 · 0.5 · 1\,000 → 1,000.
  // A comma belongs to it only with a digit after (the commas in {1, 2, 3} are punctuation).
  private readNumber(): string {
    let n = ''
    while (this.i < this.s.length) {
      const ch = this.s[this.i]
      const after = this.s[this.i + 1] ?? ''
      if (/[0-9]/.test(ch) || (ch === '.' && /[0-9]/.test(after)) || (ch === ',' && /[0-9]/.test(after) && n)) { n += ch; this.i++; continue }
      if (this.s.startsWith('{,}', this.i) && /[0-9]/.test(this.s[this.i + 3] ?? '') && n) { n += ','; this.i += 3; continue }
      break
    }
    return n
  }

  private letter(): void {
    // Read single letters so each variable is spoken as a letter ("x y", not "ksy").
    const ch = this.s[this.i]
    const differential = ch === 'd' && /[A-Za-z]/.test(this.s[this.i + 1] ?? '')
    if (this.groupEnd && !differential) this.push('times')
    this.push(ch)
    this.i++
    this.funcCand = true
  }

  // --- raw substring readers (return un-converted LaTeX) ---

  private readArg(): string {
    this.skipSpaces()
    const c = this.peek()
    if (c === '{') return this.readBraced()
    if (c === '\\') {
      const start = this.i
      this.i++
      if (/[A-Za-z]/.test(this.peek())) while (/[A-Za-z]/.test(this.peek())) this.i++
      else this.i++
      return this.s.slice(start, this.i)
    }
    if (this.i < this.s.length) return this.s[this.i++]
    return ''
  }

  private readBraced(): string {
    // assumes current char is '{'
    this.i++ // skip '{'
    let depth = 1
    const start = this.i
    while (this.i < this.s.length && depth > 0) {
      const c = this.s[this.i]
      if (c === '{') depth++
      else if (c === '}') { depth--; if (depth === 0) break }
      this.i++
    }
    const inner = this.s.slice(start, this.i)
    if (this.s[this.i] === '}') this.i++
    return inner
  }

  private readBracket(): string {
    this.i++ // skip '['
    const start = this.i
    while (this.i < this.s.length && this.s[this.i] !== ']') this.i++
    const inner = this.s.slice(start, this.i)
    if (this.s[this.i] === ']') this.i++
    return inner
  }

  private readParen(): string {
    this.i++ // skip '('
    let depth = 1
    const start = this.i
    while (this.i < this.s.length && depth > 0) {
      const c = this.s[this.i]
      if (c === '(') depth++
      else if (c === ')') { depth--; if (depth === 0) break }
      this.i++
    }
    const inner = this.s.slice(start, this.i)
    if (this.s[this.i] === ')') this.i++
    return inner
  }
}

// Text-mode content (\text{…}): read literally, but spell short all-caps tokens
// like "PV" as letters so they aren't mispronounced.
function textual(raw: string): string {
  const t = raw.trim()
  if (TEXT_WORDS[t]) return TEXT_WORDS[t]
  const full = spokenAbbreviation(t)
  if (full) return full
  if (/^[A-Z]{2,5}$/.test(t)) return t.split('').join(' ')
  // \text{-} styling and nested math inside text: read what a voice can.
  return expandAbbreviations(t
    .replace(/\$([^$]*)\$/g, (_, m: string) => latexToSpeech(m))
    .replace(/\\&/g, 'and').replace(/\\%/g, ' percent').replace(/\\\$/g, 'dollars').replace(/\\#/g, 'number')
    .replace(/\\[A-Za-z]+\s*/g, '').replace(/\\(.)/g, '$1').replace(/[{}]/g, ''))
}

// Strip spacing / styling cruft that carries no spoken meaning.
function preclean(s: string): string {
  return s
    .replace(/\\left(?![A-Za-z])\.?/g, '')
    .replace(/\\right(?![A-Za-z])\.?/g, '')
    .replace(/\\(displaystyle|textstyle|scriptstyle|scriptscriptstyle|limits|nolimits)(?![A-Za-z])/g, '')
    .replace(/\\(biggl|biggr|bigl|bigr|Biggl|Biggr|Bigl|Bigr|bigg|big|Bigg|Big)(?![A-Za-z])/g, '')
    .replace(/(\d)\\[,!]\s?(\d{3})\b/g, '$1,$2') // 1\,000 — a thin space inside a number
    .replace(/(?<!\\)((?:\\\\)*)\\[,;:!> ]/g, '$1 ') // a spacing command (\\,), not the end of a row break
    .replace(/\\(?:hspace|vspace)\*?\{[^}]*\}/g, ' ')
    .replace(/\\(quad|qquad)(?![A-Za-z])/g, ' ')
    .replace(/~/g, ' ')
}

const NORMALIZE_RE = /\s+/g

function normalize(s: string): string {
  return s
    .replace(NORMALIZE_RE, ' ')
    .replace(/\s+([,.;])/g, '$1')
    .replace(/([,;])(?=[,;])/g, '')
    .replace(/,(\s*,)+/g, ',')
    .replace(/^[,;\s]+|[,;\s]+$/g, '')
    .trim()
}

/**
 * Translate a LaTeX math fragment (no surrounding `$` delimiters) into a
 * spoken-English phrase suitable for text-to-speech.
 */
export function latexToSpeech(input: string): string {
  if (!input || !input.trim()) return ''
  const cleaned = preclean(input)
  const spoken = new Parser(cleaned).parse()
  return normalize(spoken)
}
