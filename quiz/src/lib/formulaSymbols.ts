// What each symbol of a magnified formula means (docs/formula-symbols.md),
// read off the concept page the formula is on. Nothing is authored here but
// the few notations in `STANDARD`: a concept page already defines its symbols,
// in the bullets under a formula and in the sentence that leads into it, and
// this module finds those words. A symbol the page never explains is left out
// rather than guessed at.
//
// Pure and tested; `formulaSymbolsVault.test.ts` runs it over the vault.

import { normalizeVaultMath } from './vaultMath'
import { cleanWikiLinks, stripFrontmatter } from './wikiParser'

export interface SymbolNote {
  /** The symbol, as LaTeX with no delimiters; more than one when the page explains them together. */
  symbols: string[]
  /** What it is, in the page's words: markdown, inline math kept, links reduced to their words. */
  text: string
  /** How it was read off the page. */
  via: SymbolSource
}

/**
 * How a row was read. `bullet`, `stated` and `lead-in` are sentences the page
 * wrote about the symbol; `named` and `counted` are the words beside it in a
 * sentence about something else, the readings `rowProblem` exists to hold.
 */
export type SymbolSource = 'bullet' | 'stated' | 'lead-in' | 'counted' | 'named' | 'standard'

// ── LaTeX as tokens ───────────────────────────────────────────────────────────

const TOKEN_RE = /\\(?:text|mathrm|operatorname|textbf|mathbf|mathit|textit)\*?\s*\{([^{}]*)\}|\\[a-zA-Z]+\*?|\\.|[^\s]/g
/** Layout, not meaning: two spellings of a symbol differ only in these. */
const LAYOUT_RE = /^(?:[{}&~]|\\[,;:! ]|\\\\|\\q?quad|\\displaystyle|\\textstyle|\\left|\\right|\\[bB]igg?[lrm]?|\\limits|\\nolimits)$/

/** `\begin{aligned}` lays rows out; it says nothing. */
const ENV_RE = /\\(?:begin|end)\{(?:aligned|align|split|gathered|gather)\*?\}/g

/** A LaTeX body as comparable tokens: `x^{n}` and `x^n` read alike, and `\text{…}` is one token. */
export function texTokens(tex: string): string[] {
  const out: string[] = []
  for (const m of tex.replace(ENV_RE, ' ').matchAll(TOKEN_RE)) {
    if (m[1] !== undefined) out.push(`"${m[1].replace(/\\(.)/g, '$1').replace(/\s+/g, ' ').trim().toLowerCase()}"`)
    else if (!LAYOUT_RE.test(m[0])) out.push(m[0].replace(/^\\(?:tfrac|dfrac)$/, '\\frac').replace(/^\\(?:lvert|rvert|vert|mid)$/, '|'))
  }
  return out
}

/** Two spellings of one formula have one key. */
export function texKey(tex: string): string {
  return texTokens(tex).join(' ')
}

const ACCENT_RE = /^\\(?:bar|hat|tilde|dot|ddot|widehat|widetilde|vec|overline)$/

/**
 * Where `symbol` is written in `formula`, or -1. A symbol is not itself when
 * it carries a mark the definition didn't: the page's $a$ is not the $a$ of
 * $a_{\overline{n}|i}$, nor its $x$ the $x$ of $\bar{x}$.
 */
export function symbolIndex(formula: readonly string[], symbol: readonly string[]): number {
  if (symbol.length === 0) return -1
  for (let i = 0; i + symbol.length <= formula.length; i++) {
    if (!symbol.every((t, k) => formula[i + k] === t)) continue
    const before = formula[i - 1] ?? ''
    const after = formula[i + symbol.length] ?? ''
    if (after === '_' || after === "'") continue
    // `\overline{n}|` is the angle of an annuity symbol: its n is n.
    if (ACCENT_RE.test(before) && !(before === '\\overline' && after === '|')) continue
    return i
  }
  return -1
}

// ── The page, in pieces ───────────────────────────────────────────────────────

interface Block {
  kind: 'heading' | 'formula' | 'bullet' | 'prose'
  text: string
}

/** The page's own blocks, in order. Callouts are left out: a worked example's letters are that example's. */
function pageBlocks(markdown: string): Block[] {
  const lines = normalizeVaultMath(stripFrontmatter(markdown)).split('\n')
  const out: Block[] = []
  let open: Block | null = null
  for (let i = 0; i < lines.length; i++) {
    const line = lines[i]!
    if (line.startsWith('>')) {
      open = null
      const quote: string[] = []
      while (i < lines.length && lines[i]!.startsWith('>')) quote.push(lines[i++]!.replace(/^>\s?/, ''))
      i--
      const body = quote.join('\n').trim()
      if (/^\$\$[\s\S]+\$\$$/.test(body)) {
        for (const m of body.matchAll(/\$\$([\s\S]+?)\$\$/g)) out.push({ kind: 'formula', text: m[1]!.trim() })
      }
      continue
    }
    if (!line.trim() || line.startsWith('|') || line.startsWith('![[') || line.startsWith('%%')) { open = null; continue }
    if (/^#{1,6}\s/.test(line)) { out.push({ kind: 'heading', text: line }); open = null; continue }
    const bullet = /^\s*(?:[-*]|\d+\.)\s+(.*)$/.exec(line)
    if (bullet) { open = { kind: 'bullet', text: bullet[1]! }; out.push(open); continue }
    if (open) open.text += ` ${line.trim()}`
    else { open = { kind: 'prose', text: line.trim() }; out.push(open) }
  }
  return out
}

// ── A definition, read off a piece of it ──────────────────────────────────────

interface Definition {
  tex: string
  text: string
  tokens: string[]
  via: SymbolSource
}

const MATH_RE = /(?<![\\$])\$(?!\$)((?:\\\$|[^$])+?)\$/g
/** Stands for the n-th piece of math while a sentence is cut, so no cut falls inside one. */
const hold = (n: number) => `\uE000${n}\uE001`
const HELD_RE = /\uE000(\d+)\uE001/g

interface Held {
  text: string
  math: string[]
}

function holdMath(source: string): Held {
  const math: string[] = []
  const text = plain(source).replace(MATH_RE, (_, body: string) => hold(math.push(body) - 1))
  return { text, math }
}

const release = (text: string, math: readonly string[]) => text.replace(HELD_RE, (_, n: string) => `$${math[Number(n)]}$`)

function plain(source: string): string {
  return cleanWikiLinks(source).replace(/\*\*|__/g, '').replace(/\s+/g, ' ').trim()
}

/** The first letter up, and one full stop off the end: a row is a phrase. */
function phrase(text: string): string {
  const t = text.trim().replace(/[.,;:]+$/, '')
  return /^[a-z]/.test(t) ? t[0]!.toUpperCase() + t.slice(1) : t
}

/** The side of `$v = \frac{1}{1+i}$` that is being named, and whether there was another side. */
function named(source: string): { tex: string; equated: boolean } {
  const tex = source.replace(ENV_RE, ' ')
  let depth = 0
  for (let i = 0; i < tex.length; i++) {
    const c = tex[i]
    if (c === '\\') { i++; continue }
    if (c === '{' || c === '(' || c === '[') depth++
    else if (c === '}' || c === ')' || c === ']') depth--
    else if (c === '=' && depth === 0) return { tex: tex.slice(0, i).replace(/&\s*$/, '').trim(), equated: true }
  }
  return { tex: tex.trim(), equated: false }
}

/** A verb where a row should open on a noun: the cut fell inside a clause. */
const VERB_RE = /^(?:finds|gives|produces|shows|makes|takes|uses|pays|has|have|is|are|equals|means|splits|turns|sets|applies|leaves|holds|adds|moves|becomes|follows|depends) (?:the|an?|two|three|its|their|each|every|all|on|to|x)\b/i
const DANGLING_RE = / (?:is|are|the|an?|of|and|or|with|then|that|which|whose|satisfies|than|if|when|where|so|but|because|true|usual|following)$/i
const PRONOUN_RE = /^(?:it|they|them|this|these|those|he|she|we|here|there)\b/i
/** A word that could stand beside any symbol at all. */
const EMPTY_RE = /^(?:the |an? )?(?:terms?|values?|factors?|amounts?|numbers?|functions?|variables?|parameters?|quantit(?:y|ies)|symbols?|results?|cases?|sums?|products?|constants?)$/i

/**
 * What is wrong with a row's words, or null. A row is a noun phrase that says
 * what one symbol is, so half a sentence, a phrase that leans on the sentence
 * before it, or a word true of anything is a misread. Nothing with a problem
 * is shown, and `formulaSymbolsVault.test.ts` holds every row of the vault to it.
 */
export function rowProblem(text: string): string | null {
  const words = text.replace(/\\\$/g, '').replace(/\$[^$]*\$/g, 'x')
  if (words.includes('$')) return 'half a formula'
  if (/\[\[|\]\]|[\uE000\uE001]|\*\*/.test(text)) return 'markup left in'
  if (VERB_RE.test(words)) return 'opens on a verb'
  if (PRONOUN_RE.test(words)) return 'leans on another sentence'
  if (DANGLING_RE.test(words)) return 'stops mid-sentence'
  if (EMPTY_RE.test(words)) return 'true of any symbol'
  return null
}

/** Only an operation, or a number: `n - 1` and `0.05` are not symbols to explain. */
function isSymbol(tokens: readonly string[]): boolean {
  if (tokens.length === 0 || tokens.length > 24) return false
  return tokens.some(t => /^[A-Za-z]$|^"|^\\[A-Za-z]/.test(t)) && !tokens.some(t => /^(?:<|>|\\(?:leq?|geq?|neq?|in|to|sim|approx|ldots|dots|cdots))$/.test(t))
}

const bare = (x: string) => x.toLowerCase().replace(/^(?:the|an?|its) /, '').trim()

function definition(tex: string, text: string, via: SymbolSource): Definition[] {
  const tokens = texTokens(tex)
  // "The indicated rate" says nothing about \text{Indicated Rate}.
  if (tokens.length === 1 && tokens[0] === `"${bare(text)}"`) return []
  return isSymbol(tokens) && text && !rowProblem(text) ? [{ tex, text, tokens, via }] : []
}

/** A predicate that says something about a symbol without saying what it is. */
const REMARK_RE = /^(?:as|not|also|always|at|between|known|given|usually|independent|positive|negative|constant|called|often|set|any|only|treated|in|on|from|for|then|still|now|already|non\S*|small|large|larger|smaller|greater|less|more|most|equal|zero|one|taken|found|used|defined|measured|estimated|chosen|unknown|likely|equally|both|increasing|decreasing|written|so|which|integer\S*|monoton\S*|where|if|when|\d\S*)\b/i
const SUBJECT_RE = /^((?:\uE000\d+\uE001(?:,? and |, )?)+)(,|:|\s+(?:is|are|=|denotes?|means|measures|counts|represents?)\b)\s*(.*)$/

const firstSentence = (text: string) => text.split(/\.\s+(?=[A-Z\uE000])/)[0]!

/**
 * `$n$ is the number of trials.` The bullets under a formula: the symbols the
 * bullet opens on, and what it says they are.
 */
function fromBullet(source: string): Definition[] {
  const held = holdMath(source)
  const { math } = held
  const text = firstSentence(held.text).replace(/\.$/, '')
  if (text.startsWith('\uE000')) {
    // "$V$ is the variable expense provision and $Q_T$ the target profit
    // provision": one definition for each symbol.
    return text
      .split(/(?:, and|,| and|;) (?=\uE000\d+\uE001 (?:is )?(?:the|an?) )/)
      .flatMap((part, i) => fromClause(i === 0 ? part : part.replace(/^(\uE000\d+\uE001) (?:is )?/, '$1 is '), math, 'bullet'))
  }
  // "[[Frequency]] is the number of claims per exposure": a formula in words
  // names its terms with \text{…}.
  const out: Definition[] = []
  for (const clause of text.split(/, and |; /)) {
    const m = /^(?:the )?([a-z][a-z\- ]{1,50}?) (?:is|are) (.+)$/i.exec(clause)
    if (m && /^(?:the|an?|its|each|how|what)\b/i.test(m[2]!)) out.push(...definition(`\\text{${m[1]}}`, phrase(release(m[2]!, math)), 'bullet'))
  }
  return out
}

function fromClause(text: string, math: readonly string[], via: SymbolSource): Definition[] {
  const subject = SUBJECT_RE.exec(text)
  if (!subject || REMARK_RE.test(subject[3]!)) return []
  const ids = [...subject[1]!.matchAll(HELD_RE)].map(m => Number(m[1]))
  // "$r = i$: it sells at par" is a case, not a definition.
  if (subject[2] === ':' && ids.some(id => named(math[id]!).equated)) return []
  const lone = ids.length === 1 && !named(math[ids[0]!]!).equated && /^(?:,|:|\s+(?:is|are|=)$)/.test(subject[2]!)
  // More than the symbol's name in front of the verb: the sentence itself says
  // it best ("$v = \frac{1}{1+i}$ is the discount factor").
  const words = lone ? phrase(release(subject[3]!, math)) : release(text, math)
  return ids.flatMap(id => definition(named(math[id]!).tex, words, via))
}

/** Words that end the noun phrase in front of a symbol. */
const BREAK_RE = /(?:^|\s)(?:and|or|with|at|for|if|when|where|let|then|that|which|is|are|be|by|has|have|on|in|from|to|as|whose|than|because|so|given|equals|each|under|using|into|over|between|per|gives|within|after|before|until|every|any|all|both|follows|takes|exceeds|satisfies|contains|times|plus|minus|about|but|only|not|its|pays?|earns?|does|through|against|above|below|beyond|across|among|during|without|exceed|reach|reaches|become|becomes|once|also|needs?|causes?|gives?|takes?)(?=\s)/gi
/** What a sentence can put in front of a symbol and mean that the symbol is one. */
const QUANTITY_RE = /\b(?:amount|rate|value|price|probability|number|count|time|date|age|loss|limit|deductible|premium|mean|variance|deviation|parameter|event|space|factor|period|level|index|year|force|intensity|yield|coupon|coinsurance|percentage|proportion|share|weight|correlation|coefficient|covariance|matrix|vector|payment|cost|expense|provision|ratio|margin|frequency|severity|exposure|volatility|return|strike|maturity|duration|sample size|size|term|balance|reserve|benefit|salary|discount|spread|threshold|quantile|percentile|function|variable|statistic|estimator|estimate|hypothesis|capital|surplus|class|state|group|vehicle|category|policy|layer|retention|attachment point|expiry|horizon|target|budget|outcome|trend|relativity|modification|credibility|shape|scale|radius|degrees of freedom)s?$/i
const TAIL_RE = /^ per [a-z]+(?: [a-z]+)?(?=$|[,.;:()]| (?:and|is|are|has|have|with|at|for|when|if|that|which|to|in|on)\b| \uE000)/
/** "$n$ coupon periods left": a letter in front of things counted. */
const COUNTED_RE = /^ ((?:[a-z-]+ ){0,2}?(?:periods|years|months|days|trials|claims|payments|observations|policies|risks|units|exposures|parameters|successes|failures|deposits|coupons|groups|classes|lives|events|outcomes|objects|items|steps|vehicles|insureds)(?: left| remaining)?)(?=$|[,.;:()]| )/

/** Opens a clause: what comes next is its subject. */
const CLAUSE_RE = /(?:^|[.;:(]\s*|\b(?:where|if|when|let|here|while|then|since|because|suppose|so)\s+|(?<!\uE001 )\band\s+)$/i
/** "The sample standard deviation" in front of $S$: a name and nothing else, so $S$ is still the subject. */
const TITLE_RE = /(?:^|[.;:(]\s*|\b(?:where|and|if|when|here|while|then|since|because|so)\s+)(?:the|an?) (?:[a-z][a-z'’-]* ){1,5}$/i
const NOT_A_NAME_RE = /\b(?:of|at|in|on|for|with|over|from|to|by|per|under|between|than|is|are|has|have|that|which|whose|given|above|below|after|before|and|or)\b/i

/** Whether the symbol that follows `before` is what the sentence is about. */
function isSubject(before: string): boolean {
  if (CLAUSE_RE.test(before)) return true
  // "With $C = F$, $g$ is the coupon rate": one phrase, then the clause.
  const sentence = before.slice(before.search(/[^.;:]*$/))
  if (/, $/.test(before) && sentence.split(', ').length === 2) return true
  const title = TITLE_RE.exec(before)?.[0].replace(/^.*?\b(?=(?:the|an?) )/i, '')
  return title !== undefined && !NOT_A_NAME_RE.test(title.replace(/^(?:the|an?) /i, ''))
}

/**
 * "a bond with face amount $F$, coupon rate $r$ per coupon period": the noun
 * phrase a sentence puts in front of a symbol is what the symbol is. Read only
 * where that phrase ends in the name of a quantity, so a clause that merely
 * runs up to a symbol is never taken for its meaning.
 */
function fromProse(source: string): Definition[] {
  const { text, math } = holdMath(source)
  const out: Definition[] = []
  // "where $X$ is the loss and …": the sentence says it outright.
  for (const m of text.matchAll(/(\uE000(\d+)\uE001) (?:is|be|denotes|represents) ((?:the|an?) [^.;:]+)/g)) {
    // "$k = 1$ is a single-factor model" is a case, and "the excess ratio at a
    // limit $L$ is the expected loss …" is about the ratio.
    if (named(math[Number(m[2])]!).equated || !isSubject(text.slice(0, m.index))) continue
    // Up to the comma where the next clause starts; "the true, unknown parameter" is one phrase.
    const words = m[3]!.split(/, (?!(?!the |with |then |and |so |which |where |including |such |used |as )[a-z-]+ [a-z-]+$)| and (?=\uE000| the | their | its )/)[0]!
    if (words.split(' ').length > 1) out.push(...fromClause(`${m[1]} is ${words}`, math, 'stated'))
  }
  for (const m of text.matchAll(HELD_RE)) {
    const { tex, equated } = named(math[Number(m[1])]!)
    if (equated) continue
    const before = text.slice(0, m.index)
    const after = text.slice(m.index! + m[0].length)
    // `$X + Y$`: only a plain symbol is named by the word before it.
    const tokens = texTokens(tex)
    if (tokens[0] === '(' || tokens.some(t => /^(?:[+\-/!,]|\\(?:frac|sqrt|cdot|times|sum|prod|int|cap|cup))$/.test(t))) continue
    if (/^[-'’\w]/.test(after)) continue
    const letter = tokens.length === 1 && /^[A-Za-z]$/.test(tokens[0]!)
    const counted = letter ? COUNTED_RE.exec(after) : null
    if (counted && /(?:^|[\s,(])(?:and|with|for|after|of|in|the|over|by|has|are|than|,)? ?$/i.test(before) && !/^(?:.* )?(?:has|have|had|is|are|more|other|does|of|to|in|at|and|or|the)\b/.test(counted[1]!)) {
      out.push(...definition(tex, `The number of ${counted[1]}`, 'counted'))
      continue
    }
    let head = before.slice(Math.max(...[',', '.', ';', ':', '(', ')', '\uE001'].map(c => before.lastIndexOf(c))) + 1)
    let cut = 0
    for (const b of head.matchAll(BREAK_RE)) cut = b.index! + b[0].length
    head = head.slice(cut).trim().replace(/^of /, '').replace(/^(?:some|any|each|this|that|one|new|high|low) /i, '')
    // "the premium of level $i$" names a level; "the number of trials $n$", a number.
    const of = head.lastIndexOf(' of ')
    if (of >= 0 && !/\b(?:number|degrees|force|rate|amount|probability) of /i.test(head)) head = head.slice(of + 4)
    // "the probability of an event $E$" names an event, "the probability of a
    // claim $p$" a probability: the words can't say which.
    else if (/ of (?:the|an?|each|every|its|their) /i.test(head)) continue
    // "expresses the value $x$", "carries a weight $w$": the noun, not its verb.
    const inner = Math.max(...[' the ', ' a ', ' an '].map(a => (head.includes(' of ') ? -1 : head.lastIndexOf(a))))
    if (inner >= 0) head = head.slice(inner + 1)
    if (/^-?th\b|^\w+ing (?:the|an?)\b|\b(?:of|to|estimates)$/i.test(head)) continue
    if (/^the same\b/i.test(head) || !QUANTITY_RE.test(head) || head.split(' ').length > 6) continue
    // "two events $E_1$ and $E_2$", "parameters $\alpha$ and $\beta$": several things, and $E_1$ is one.
    if (/\b(?:two|three|four|five|several|both|many|all|other)\b/i.test(head) || /(?<![sui])s$/i.test(head)) continue
    // "each term $P(E \mid F_i)\,P(F_i)$": a product is not named by the word before it.
    const close = tokens.indexOf(')')
    if (close >= 0 && close < tokens.length - 1 && !/^[_^']$/.test(tokens[close + 1]!)) continue
    if (/^(?:value|function|variable|parameter|number|this|that|these|same|other|such|another)\b(?: \w+)?$/i.test(head.replace(/^(?:the|an?) /i, ''))) continue
    const tail = TAIL_RE.exec(after)?.[0] ?? ''
    out.push(...definition(tex, phrase(head.replace(/^its |^an? /i, '') + tail), 'named'))
  }
  return out
}

/**
 * "…, the price at a yield rate $i$ per coupon period is" and then the
 * formula: what the sentence was about to give is the formula's left side.
 */
function fromLeadIn(source: string, formula: string): Definition[] {
  const side = named(formula)
  const left = side.tex.replace(/&/g, '').trim()
  if (!side.equated || /\\\\|\\begin/.test(left)) return []
  const { text, math } = holdMath(source)
  const sentence = /(?:^|[.;:] )([^.;:]*)$/.exec(text.replace(/[:,]\s*$/, ''))?.[1] ?? ''
  const m = /^(.*?)\s+is(?: (?:then|therefore|also|given by|defined as|defined by|equal to))?$/.exec(sentence)
  if (!m) return []
  const subject = m[1]!.slice(m[1]!.lastIndexOf(', ') + 1).trim().replace(/^(?:then|so|and|thus|hence) /i, '').replace(/^its /i, 'the ')
  if (!/^(?:the|an?|their|[A-Z])\b/i.test(subject) || /^(?:it|this|that|there|they|each)\b/i.test(subject)) return []
  // A verb left in the phrase means the cut fell inside a clause.
  if (/\b(?:is|are|if|when|where|gives|has|have|same|result|formula|equation|condition|recursion|identity|rule|relationship|definition|calculation|model|approximation|system|them|it|they|this|these|that|one)\b/i.test(subject)) return []
  return definition(left, phrase(release(subject, math)), 'lead-in')
}

// ── Notation no page defines each time ────────────────────────────────────────

/** `raw` holds the spelling where tokens fold it: \text{CoV} is not a covariance. */
const STANDARD: readonly { find: string[]; raw?: RegExp; tex: string; text: string }[] = [
  { find: ['E', '['], tex: 'E[\\,\\cdot\\,]', text: 'Expected value' },
  { find: ['"var"'], raw: /\{Var\}/, tex: '\\text{Var}', text: 'Variance' },
  { find: ['"cov"'], raw: /\{Cov\}/, tex: '\\text{Cov}', text: 'Covariance' },
  { find: ['\\ln'], tex: '\\ln', text: 'Natural logarithm' },
  { find: ['e', '^'], tex: 'e', text: 'The base of the natural logarithm, about 2.718' },
  { find: ['\\cap'], tex: '\\cap', text: 'And: both events happen' },
  { find: ['\\cup'], tex: '\\cup', text: 'Or: at least one of the events happens' },
]

// ── One formula ───────────────────────────────────────────────────────────────

/** The definitions of a page, the ones nearest `formula` first. Empty when the formula isn't on the page. */
function definitionsFor(blocks: readonly Block[], key: string): Definition[] | null {
  const at = blocks.findIndex(b => b.kind === 'formula' && texKey(b.text) === key)
  if (at < 0) return null
  const sectionOf: number[] = []
  let section = 0
  for (const b of blocks) sectionOf.push(b.kind === 'heading' ? ++section : section)

  const ranked: { rank: number; order: number; defs: Definition[] }[] = []
  // A run of formulas shares the sentence before it and the bullets after it.
  let first = at
  while (first > 0 && blocks[first - 1]!.kind === 'formula') first--
  let last = at
  while (blocks[last + 1]?.kind === 'formula') last++
  blocks.forEach((b, i) => {
    if (sectionOf[i]! > sectionOf[at]!) return
    if (b.kind === 'heading' || b.kind === 'formula') return
    const same = sectionOf[i] === sectionOf[at]
    const own = i > last && blocks.slice(last + 1, i + 1).every(x => x.kind === 'bullet')
    const lead = i === first - 1
    // Its own bullets, its own sentence, then its section, then the page's
    // opening, then the sections between. Never a later section, which may
    // use the letter for something else. Bullets are definitions; prose names.
    const place = own ? 0 : lead ? 2 : same ? 4 : sectionOf[i] === 0 ? 6 : 8
    const distance = Math.abs(i - at)
    if (b.kind === 'bullet') ranked.push({ rank: place, order: distance, defs: fromBullet(b.text) })
    ranked.push({ rank: place + 1, order: distance, defs: fromProse(b.text) })
    if (lead) ranked.push({ rank: 1, order: 0, defs: fromLeadIn(b.text, blocks[first]!.text) })
  })
  return ranked.sort((a, b) => a.rank - b.rank || a.order - b.order).flatMap(r => r.defs)
}

/**
 * The symbols of `formula` and what each is, in the order the formula writes
 * them (a group before its parts: $Fr$, then $F$ and $r$). `pages` are the
 * pages that may explain it, the one being read first: a later page that
 * writes the same formula fills in what an earlier one leaves out.
 */
export function formulaSymbols(formula: string, pages: Iterable<string>): SymbolNote[] {
  const tokens = texTokens(formula)
  const key = tokens.join(' ')
  const found = new Map<string, { tex: string; text: string; at: number; size: number; via: SymbolSource }>()
  const take = (d: Definition, symbol: readonly string[]) => {
    const id = symbol.join(' ')
    if (found.has(id) || id === key) return
    const at = symbolIndex(tokens, symbol)
    if (at < 0) return
    // A name in words is shown as the formula writes it, capitals and all.
    const words = symbol.length === 1 && symbol[0]!.startsWith('"') ? symbol[0]!.slice(1, -1) : null
    const start = words === null ? -1 : formula.toLowerCase().indexOf(`{${words}}`)
    const tex = start >= 0 ? `\\text${formula.slice(start, start + words!.length + 2)}` : d.tex
    found.set(id, { tex, text: d.text, at, size: symbol.length, via: d.via })
  }
  for (const page of pages) {
    for (const d of definitionsFor(pageBlocks(page), key) ?? []) take(d, d.tokens)
  }
  if (found.size === 0) return []
  for (const s of STANDARD) {
    const at = tokens.findIndex((_, i) => s.find.every((t, k) => tokens[i + k] === t))
    if (at < 0 || (s.raw && !s.raw.test(formula))) continue
    // The page has said what this one is: "$E[X]$ is the mean".
    if ([...found.values()].some(f => f.at === at)) continue
    found.set(`standard ${s.tex}`, { tex: s.tex, text: s.text, at, size: 1, via: 'standard' })
  }
  const notes: SymbolNote[] = []
  for (const { tex, text, via } of [...found.values()].sort((a, b) => a.at - b.at || b.size - a.size)) {
    // "$A_0$ and $L_0$ are the assets and liabilities": one row for the pair.
    const together = notes.find(n => n.text === text && text.includes('$'))
    if (together) together.symbols.push(tex)
    else notes.push({ symbols: [tex], text, via })
  }
  return notes
}

/** The formulas written on more than one page, by key, and those pages. Run by the build (`virtual:formula-pages`). */
export function sharedFormulaPages(pages: Iterable<readonly [name: string, formulas: readonly string[]]>): Record<string, string[]> {
  const on = new Map<string, string[]>()
  for (const [name, formulas] of pages) {
    for (const key of new Set(formulas.map(texKey))) on.set(key, [...(on.get(key) ?? []), name])
  }
  return Object.fromEntries([...on].filter(([, names]) => names.length > 1))
}

/** The letters and words of a formula no note covers: what the vault test counts. */
export function unexplained(formula: string, notes: readonly SymbolNote[]): string[] {
  const tokens = texTokens(formula)
  const covered = new Set<number>()
  for (const tex of notes.flatMap(n => n.symbols)) {
    const s = texTokens(tex)
    tokens.forEach((_, i) => { if (s.every((t, k) => tokens[i + k] === t)) s.forEach((_, k) => covered.add(i + k)) })
  }
  return [...new Set(tokens.filter((t, i) => !covered.has(i) && /^[A-Za-z]$|^"|^\\(?:alpha|beta|gamma|delta|theta|lambda|mu|sigma|rho|phi|tau|kappa|omega|pi|eta|epsilon|varepsilon|Phi|Gamma|Lambda|Sigma|Delta)$/.test(t)))]
}
