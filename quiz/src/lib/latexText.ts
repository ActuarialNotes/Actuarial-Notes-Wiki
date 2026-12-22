/**
 * **Math read as plain text**, for the places it can't be typeset: a page's
 * meta description (`seo.ts`) and a spreadsheet's cells (`questionSheet.ts`).
 * Pure, with no imports, so a lazy chunk can take it without the YAML reader.
 */

const GREEK: Record<string, string> = {
  alpha: 'α', beta: 'β', gamma: 'γ', delta: 'δ', epsilon: 'ε', varepsilon: 'ε', zeta: 'ζ',
  eta: 'η', theta: 'θ', vartheta: 'θ', iota: 'ι', kappa: 'κ', lambda: 'λ', mu: 'μ', nu: 'ν',
  xi: 'ξ', pi: 'π', rho: 'ρ', sigma: 'σ', tau: 'τ', upsilon: 'υ', phi: 'φ', varphi: 'φ',
  chi: 'χ', psi: 'ψ', omega: 'ω', Gamma: 'Γ', Delta: 'Δ', Theta: 'Θ', Lambda: 'Λ', Xi: 'Ξ',
  Pi: 'Π', Sigma: 'Σ', Phi: 'Φ', Psi: 'Ψ', Omega: 'Ω',
}

const SYMBOLS: Record<string, string> = {
  times: '×', cdot: '·', div: '÷', pm: '±', mp: '∓', le: '≤', leq: '≤', ge: '≥', geq: '≥',
  ne: '≠', neq: '≠', approx: '≈', sim: '~', simeq: '≃', equiv: '≡', propto: '∝', infty: '∞',
  sum: 'Σ', prod: 'Π', int: '∫', partial: '∂', nabla: '∇', to: '→', rightarrow: '→',
  leftarrow: '←', Rightarrow: '⇒', Leftarrow: '⇐', Leftrightarrow: '⇔', iff: '⇔',
  implies: '⇒', mapsto: '↦', in: '∈', notin: '∉', ni: '∋', subset: '⊂', subseteq: '⊆',
  supset: '⊃', cup: '∪', cap: '∩', setminus: '∖', emptyset: '∅', varnothing: '∅',
  forall: '∀', exists: '∃', neg: '¬', lnot: '¬', land: '∧', lor: '∨', ell: 'ℓ', ldots: '…',
  dots: '…', cdots: '⋯', mid: '|', vert: '|', lvert: '|', rvert: '|', Vert: '‖', lVert: '‖',
  rVert: '‖', langle: '⟨', rangle: '⟩', lfloor: '⌊', rfloor: '⌋', lceil: '⌈', rceil: '⌉',
  circ: '∘', ast: '*', star: '⋆', prime: '′', perp: '⊥', parallel: '∥', angle: '∠',
  max: 'max', min: 'min', log: 'log', ln: 'ln', exp: 'exp', lim: 'lim', sup: 'sup',
  inf: 'inf', det: 'det', sin: 'sin', cos: 'cos', tan: 'tan', Pr: 'Pr', arg: 'arg',
  quad: ' ', qquad: ' ', bullet: '•', vdots: '⋮', backslash: '\\',
}

/** Commands that only restyle their argument — the argument is the text. */
const UNWRAP = new Set([
  'text', 'textrm', 'textbf', 'textit', 'textsf', 'texttt', 'textnormal', 'mathrm', 'mathbf',
  'mathit', 'mathsf', 'mathtt', 'mathcal', 'mathscr', 'mathfrak', 'operatorname', 'boldsymbol',
  'bm', 'emph', 'mbox', 'hbox', 'underline', 'underbrace', 'overbrace', 'boxed', 'color',
])

/** Commands that are pure layout and say nothing. */
const DROP = new Set([
  'left', 'right', 'big', 'Big', 'bigg', 'Bigg', 'bigl', 'bigr', 'Bigl', 'Bigr', 'biggl',
  'biggr', 'displaystyle', 'textstyle', 'scriptstyle', 'limits', 'nolimits', 'nonumber',
  'notag', 'begin', 'end', 'hline', 'label', 'tag', 'phantom', 'vphantom', 'hphantom',
])

const BLACKBOARD: Record<string, string> = { R: 'ℝ', N: 'ℕ', Z: 'ℤ', Q: 'ℚ', C: 'ℂ', E: '𝔼', P: 'ℙ' }

const ACCENTS: Record<string, string> = {
  bar: '̄', overline: '̅', hat: '̂', widehat: '̂', tilde: '̃',
  widetilde: '̃', dot: '̇', ddot: '̈', vec: '⃗', check: '̌',
}

const SUPERSCRIPT: Record<string, string> = {
  '0': '⁰', '1': '¹', '2': '²', '3': '³', '4': '⁴', '5': '⁵', '6': '⁶', '7': '⁷', '8': '⁸',
  '9': '⁹', '+': '⁺', '-': '⁻', '=': '⁼', '(': '⁽', ')': '⁾', '′': '′', T: 'ᵀ',
  a: 'ᵃ', b: 'ᵇ', c: 'ᶜ', d: 'ᵈ', e: 'ᵉ', f: 'ᶠ', g: 'ᵍ', h: 'ʰ', i: 'ⁱ', j: 'ʲ', k: 'ᵏ',
  l: 'ˡ', m: 'ᵐ', n: 'ⁿ', o: 'ᵒ', p: 'ᵖ', r: 'ʳ', s: 'ˢ', t: 'ᵗ', u: 'ᵘ', v: 'ᵛ', w: 'ʷ',
  x: 'ˣ', y: 'ʸ', z: 'ᶻ',
}

const SUBSCRIPT: Record<string, string> = {
  '0': '₀', '1': '₁', '2': '₂', '3': '₃', '4': '₄', '5': '₅', '6': '₆', '7': '₇', '8': '₈',
  '9': '₉', '+': '₊', '-': '₋', '=': '₌', '(': '₍', ')': '₎', a: 'ₐ', e: 'ₑ', h: 'ₕ',
  i: 'ᵢ', j: 'ⱼ', k: 'ₖ', l: 'ₗ', m: 'ₘ', n: 'ₙ', o: 'ₒ', p: 'ₚ', r: 'ᵣ', s: 'ₛ', t: 'ₜ',
  u: 'ᵤ', v: 'ᵥ', x: 'ₓ', '.': '.',
}

function script(body: string, table: Record<string, string>, marker: string): string {
  const chars = [...body.replace(/\s+/g, '')]
  if (chars.length > 0 && chars.every(c => c in table)) return chars.map(c => table[c]).join('')
  const plain = body.trim()
  // One symbol, or a script the notation already brackets, `l_x^{(τ)}`.
  return /^(?:[\p{L}\p{N}.′•*]+|\([^()]*\))$/u.test(plain) ? marker + plain : `${marker}(${plain})`
}

/**
 * Read a TeX fragment as plain text — `$E[X^2]$` as "E[X²]", `$\frac{a}{b}$` as
 * "a/b", `$\mu$` as "μ" — for the places math has to be *read* rather than
 * typeset: a meta description, a snippet. It covers what the vault's inline
 * math actually uses and drops, rather than prints, whatever it doesn't know.
 */
export function latexToText(tex: string): string {
  let i = 0

  function group(): string {
    // At a `{`: return its balanced contents and step past the `}`.
    let depth = 0
    const start = i + 1
    for (; i < tex.length; i++) {
      if (tex[i] === '\\') { i++; continue }
      if (tex[i] === '{') depth++
      else if (tex[i] === '}' && --depth === 0) break
    }
    const body = tex.slice(start, i)
    i++
    return body
  }

  function arg(): string {
    while (tex[i] === ' ') i++
    if (tex[i] === '{') return group()
    if (tex[i] === '\\') {
      const m = /^\\([A-Za-z]+|.)/.exec(tex.slice(i))
      if (m) { i += m[0].length; return m[0] }
    }
    return tex[i++] ?? ''
  }

  function optional(): void {
    while (tex[i] === ' ') i++
    if (tex[i] !== '[') return
    const close = tex.indexOf(']', i)
    i = close === -1 ? tex.length : close + 1
  }

  function wrap(s: string): string {
    const t = s.trim()
    return /[\s+\-−×·/]/.test(t) && t.length > 1 ? `(${t})` : t
  }

  function run(): string {
    let out = ''
    while (i < tex.length) {
      const ch = tex[i]!
      if (ch === '\\') {
        const m = /^\\([A-Za-z]+|.)/.exec(tex.slice(i))
        if (!m) { i++; continue }
        i += m[0].length
        const name = m[1]!
        if (name.length === 1 && !/[A-Za-z]/.test(name)) {
          // `\,` `\;` `\!` `\ ` are spacing; `\%` `\$` `\{` … are the character.
          out += /[,;:! ]/.test(name) ? ' ' : name === '\\' ? ' ' : name
        } else if (GREEK[name]) out += GREEK[name]
        else if (SYMBOLS[name]) out += (/^[a-z]{2,}$/i.test(SYMBOLS[name]!) ? SYMBOLS[name] : ` ${SYMBOLS[name]} `)
        else if (name === 'frac' || name === 'dfrac' || name === 'tfrac' || name === 'cfrac') {
          const num = sub(arg())
          const den = sub(arg())
          const fraction = `${wrap(num)}/${wrap(den)}`
          // Written on one line, `10/121θ²` would put the θ² under the bar and
          // `65\frac{1}{12}` would run into 651/12.
          const next = /^\s*(?:\\([A-Za-z]+)|[A-Za-z])/.exec(tex.slice(i))
          const multiplied = next && (next[1] === undefined || next[1] in GREEK)
          out += `${/\d$/.test(out) ? ' ' : ''}${multiplied ? `(${fraction})` : fraction}`
        } else if (name === 'sqrt') {
          optional()
          out += `√${wrap(sub(arg()))}`
        } else if (name === 'binom' || name === 'dbinom' || name === 'tbinom') {
          const n = sub(arg())
          const k = sub(arg())
          out += `C(${n.trim()}, ${k.trim()})`
        } else if (name === 'mathbb') {
          const a = arg().trim()
          out += BLACKBOARD[a] ?? a
        } else if (ACCENTS[name]) {
          const a = sub(arg()).trim()
          out += [...a].length === 1 ? a + ACCENTS[name] : a
        } else if (name === 'color' || name === 'textcolor') {
          arg()
          if (name === 'textcolor') out += sub(arg())
        } else if (UNWRAP.has(name)) out += sub(arg())
        else if (DROP.has(name)) {
          if (name === 'begin' || name === 'end' || name === 'label' || name === 'tag') arg()
        }
        // Anything else is a command this reader doesn't know: say nothing.
      } else if (ch === '^' || ch === '_') {
        i++
        const a = arg()
        out += script(sub(a), ch === '^' ? SUPERSCRIPT : SUBSCRIPT, ch)
      } else if (ch === '{') {
        out += sub(group())
      } else if (ch === '}') {
        i++
      } else if (ch === '~' || ch === '&') {
        out += ' '
        i++
      } else {
        out += ch
        i++
      }
    }
    return out
  }

  function sub(fragment: string): string {
    return latexToText(fragment)
  }

  return run()
    .replace(/\s+/g, ' ')
    .replace(/\(\s+/g, '(')
    .replace(/\s+([),.;:])/g, '$1')
    .trim()
}
