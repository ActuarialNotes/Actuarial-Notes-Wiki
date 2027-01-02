// An exam's formula sheet (docs/formula-sheet.md): every formula box of the
// exam's concept pages, in syllabus order. Nothing is authored here and no
// LaTeX is edited: a formula is a `> $$…$$` box of the page, one equation a
// box as the page itself draws it (lib/formulaBoxes.ts), under the `##`
// heading it was written under, since that heading often carries the condition
// the formula holds on ("Probability of a union of mutually exclusive events").
//
// Pure and tested; `formulaSheetVault.test.ts` runs it over the vault.

import { parseExamPage, type ExamObjective } from './examPage'
import { splitFormulaBoxes } from './formulaBoxes'
import type { MasteryState } from './mastery'
import { isSyllabusConcept } from './syllabusChapters'
import { normalizeVaultMath } from './vaultMath'
import { cleanWikiLinks } from './wikiParser'
import { toSlug } from './wikiRoutes'

export interface SheetFormula {
  /** The `##` heading it is under, its links reduced to their words; '' above the first one. */
  section: string
  tex: string
  /** On the Main formulas sheet: see `isMainSection`. */
  main: boolean
}

export interface SheetConcept {
  name: string
  /** Its page is fact checked and unchanged since. */
  checked: boolean
  formulas: SheetFormula[]
}

export interface SheetObjective {
  name: string
  weight: string | null
  concepts: SheetConcept[]
}

export interface FormulaSheet {
  objectives: SheetObjective[]
  /** Concepts left off because their page has a critical issue open (docs/verification.md). */
  leftOff: string[]
}

/** Which concepts' formulas are on it. */
export type SheetShow = 'all' | 'know' | 'learn'
/** Main formulas, or all of them. */
export type SheetLength = 'main' | 'all'

/**
 * Main formulas are the ones a page opens with, and a mean and variance
 * ("Mean and variance of the binomial distribution"). A rule about where a
 * formula sits on its page, so nobody keeps a list.
 */
export function isMainSection(section: string): boolean {
  return section === '' || /^(the )?mean\b.*\bvariance/i.test(section)
}

const BOX_LINE_RE = /^>\s?\$\$(.+)\$\$\s*$/
const FENCE_RE = /^>\s*\$\$\s*$/
const CALLOUT_RE = /^>\s*\[!/

/** The formula boxes of a concept page, in page order. A callout's working (an example, a trap) is not a formula box. */
export function conceptFormulas(markdown: string): SheetFormula[] {
  const body = markdown.replace(/^---\n[\s\S]*?\n---\n?/, '')
  if (!body.includes('$$')) return []
  const lines = splitFormulaBoxes(normalizeVaultMath(body)).split('\n')
  const out: SheetFormula[] = []
  let section = ''
  let main = true
  let callout = false
  const add = (tex: string) => { if (tex.trim()) out.push({ section, tex: tex.trim(), main }) }
  for (let i = 0; i < lines.length; i++) {
    const line = lines[i]!
    const heading = /^#{2,}\s+(.*)$/.exec(line)
    if (heading) {
      section = cleanWikiLinks(heading[1]!).replace(/\*/g, '').trim()
      main = isMainSection(section)
    }
    if (!line.startsWith('>')) { callout = false; continue }
    if (CALLOUT_RE.test(line)) callout = true
    if (callout) continue
    const box = BOX_LINE_RE.exec(line)
    if (box) { add(box[1]!); continue }
    if (!FENCE_RE.test(line)) continue
    // A box written over several lines, its fences on lines of their own.
    const block: string[] = []
    while (++i < lines.length && lines[i]!.startsWith('>') && !FENCE_RE.test(lines[i]!)) block.push(lines[i]!.replace(/^>\s?/, ''))
    add(block.join('\n'))
  }
  return out
}

/**
 * A concept an exam's syllabus names whose page is written for another exam, by
 * the objective that names it, and the page that teaches it for this one. The
 * Inflation page is insurance claims; Exam FM's inflation is on Real Rate of
 * Interest. The sheet and the printed book (lib/printBook.ts) both leave it out.
 */
const ANOTHER_EXAMS: Record<string, Record<string, string>> = {
  'Time Value of Money': { Inflation: 'Real Rate of Interest' },
}

export function isAnotherExams(objective: string, concept: string): boolean {
  return ANOTHER_EXAMS[objective]?.[concept] !== undefined
}

/**
 * Sections of a page on an exam's syllabus that teach another exam's use of the
 * concept, by objective and concept, as headed on the page. The sheet leaves
 * their formulas out and keeps the rest of the page's.
 */
export const ANOTHER_EXAMS_SECTIONS: Record<string, Record<string, readonly string[]>> = {
  'A. Probability Models (Stochastic Processes and Survival Models)': {
    'Limited Expected Value': ['Increased limits factors'],
    Severity: ['Severity development'],
  },
  'B. Statistics': {
    Bias: ["Bias of a model's predictions for a group"],
    'Chi-Square Goodness-of-Fit Test': ['Test for shifting risk parameters'],
    'Parameter Estimation': ['Parameters of an unpaid claim distribution'],
    'Severity Distribution': ['Exposure curves'],
  },
  'C. Extended Linear Models': {
    AIC: ['AIC for a Bayesian model'],
    'Model Output': ['Output of a linear mixed model', 'Output of a stochastic reserving model'],
    'Model Selection': ['Testing a variance component', 'Choosing a copula'],
    Residual: ['Residuals of a linear mixed model', 'Residuals of a time series model'],
    'Residual Plot': ['Residuals of a chain-ladder model'],
  },
  'A. Introduction to Credibility': {
    'Complement of Credibility': ['Excess complements', "Harwayne's method"],
    Credibility: ['Credibility in reserving'],
    'Risk Experience': ['Credibility when risk parameters shift'],
    Severity: ['Severity development'],
  },
  'B. Linear Mixed Models': {
    AIC: ['AIC for a Bayesian model'],
    'Model Output': ['Output of a stochastic reserving model'],
    'Model Selection': ['Choosing a copula'],
  },
  'D. Time Series with Constant Variance': {
    // Exam SRM's textbook, not MAS-II's.
    'Autoregressive Model': ['Fitting an AR(1) by approximate conditional least squares'],
  },
}

/** The one line of the `verification:` block a key is on. Read without the YAML library: this runs over every page of an exam. */
function verificationValue(markdown: string, key: string): string | null {
  if (!markdown.startsWith('---')) return null
  const head = markdown.slice(0, markdown.indexOf('\n---', 3))
  return new RegExp(`^  ${key}:[ \\t]*(\\S+)`, 'm').exec(head)?.[1] ?? null
}

/**
 * The exam's sheet: its objectives in the syllabus's order, each concept once,
 * under the first objective that names it. A concept with no page yet or no
 * formula on it is simply not there.
 */
export function buildFormulaSheet(
  objectives: readonly Pick<ExamObjective, 'name' | 'weight' | 'concepts'>[],
  read: (concept: string) => string | undefined,
): FormulaSheet {
  const seen = new Set<string>()
  const sheet: FormulaSheet = { objectives: [], leftOff: [] }
  for (const o of objectives) {
    const concepts: SheetConcept[] = []
    for (const pill of o.concepts) {
      const key = pill.name.toLowerCase()
      if (seen.has(key) || !isSyllabusConcept(pill.ref)) continue
      seen.add(key)
      if (isAnotherExams(o.name, pill.name)) continue
      const markdown = read(pill.name)
      if (!markdown) continue
      const elsewhere = ANOTHER_EXAMS_SECTIONS[o.name]?.[pill.name] ?? []
      const formulas = conceptFormulas(markdown).filter(f => !elsewhere.includes(f.section))
      if (formulas.length === 0) continue
      const status = verificationValue(markdown, 'status')
      if (status === 'disputed' || Number(verificationValue(markdown, 'open_critical') ?? 0) > 0) {
        sheet.leftOff.push(pill.name)
        continue
      }
      concepts.push({ name: pill.name, checked: status === 'verified', formulas })
    }
    if (concepts.length > 0) sheet.objectives.push({ name: o.name, weight: o.weight, concepts })
  }
  return sheet
}

/** A concept is known from Level 2: Level 1 can be a single right answer (decided 2026-12-25). */
export function knowsConcept(state: MasteryState): boolean {
  return state === 'level2' || state === 'level3'
}

/**
 * What a choice puts on the sheet. A formula written on two pages prints once,
 * under the first of them that is on *this* sheet, so hiding the concepts a
 * reader knows never hides a formula of one they don't. A mean and variance
 * is printed whole: a repeat there stays beside a formula that isn't one, so
 * no distribution is left with a variance and no mean.
 */
export function pickSheet(
  sheet: Pick<FormulaSheet, 'objectives'>,
  show: SheetShow,
  length: SheetLength,
  levelOf: (concept: string) => MasteryState,
): SheetObjective[] {
  const seen = new Set<string>()
  return sheet.objectives
    .map(o => ({
      ...o,
      concepts: o.concepts
        .filter(c => show === 'all' || knowsConcept(levelOf(c.name)) === (show === 'know'))
        .map(c => {
          const formulas = c.formulas.filter(f => length === 'all' || f.main)
          const fresh = new Set(formulas.filter(f => {
            const key = f.tex.replace(/\s/g, '')
            if (seen.has(key)) return false
            seen.add(key)
            return true
          }))
          const whole = new Set([...fresh].map(f => f.section).filter(s => s !== '' && isMainSection(s)))
          return { ...c, formulas: formulas.filter(f => fresh.has(f) || whole.has(f.section)) }
        })
        .filter(c => c.formulas.length > 0),
    }))
    .filter(o => o.concepts.length > 0)
}

export function countFormulas(objectives: readonly SheetObjective[]): number {
  return objectives.reduce((n, o) => n + o.concepts.reduce((m, c) => m + c.formulas.length, 0), 0)
}

/** An exam's whole sheet, from its page: every concept, all formulas. Run by the build. */
export function wholeSheet(examMarkdown: string, read: (concept: string) => string | undefined): FormulaSheet {
  const sheet = buildFormulaSheet(parseExamPage(examMarkdown).objectives, read)
  return { ...sheet, objectives: pickSheet(sheet, 'all', 'all', () => 'new') }
}

/** Every formula of an exam's sheet: what the study guide's button counts (`virtual:formula-counts`). */
export function formulaCount(examMarkdown: string, read: (concept: string) => string | undefined): number {
  return countFormulas(wholeSheet(examMarkdown, read).objectives)
}

/** The whole sheet as vault markdown: the article in the page's static file (docs/seo.md), each concept linked. */
export function sheetMarkdown(sheet: FormulaSheet): string {
  const out: string[] = []
  for (const o of sheet.objectives) {
    out.push(`## ${o.name}${o.weight ? ` (${o.weight})` : ''}`)
    for (const c of o.concepts) {
      out.push(`### [[Concepts/${c.name}|${c.name}]]`)
      c.formulas.forEach((f, i) => {
        if (f.section && f.section !== c.formulas[i - 1]?.section) out.push(f.section)
        out.push(`$$\n${f.tex}\n$$`)
      })
    }
  }
  return out.join('\n\n')
}

// ── The choice, remembered in the browser ────────────────────────────────────

const CHOICE_KEY = 'formula-sheet:choice'

export interface SheetChoice { show: SheetShow; length: SheetLength }

/** It opens on every concept's Main formulas (decided 2026-12-25). */
export const DEFAULT_CHOICE: SheetChoice = { show: 'all', length: 'main' }

export function loadSheetChoice(storage: Pick<Storage, 'getItem'> | undefined): SheetChoice {
  try {
    const raw = JSON.parse(storage?.getItem(CHOICE_KEY) ?? 'null') as Partial<SheetChoice> | null
    return {
      show: raw?.show === 'know' || raw?.show === 'learn' ? raw.show : DEFAULT_CHOICE.show,
      length: raw?.length === 'all' ? 'all' : DEFAULT_CHOICE.length,
    }
  } catch { return DEFAULT_CHOICE }
}

export function saveSheetChoice(storage: Pick<Storage, 'setItem'> | undefined, choice: SheetChoice): void {
  try { storage?.setItem(CHOICE_KEY, JSON.stringify(choice)) } catch { /* private window */ }
}

/** The page's address, from an exam page's file name slug. */
export const FORMULA_SHEET_ROUTE = '/wiki/formulas'

/** The sheet of the exam page `file` ("Exam FM-2 (SOA)"). */
export const formulaSheetRoute = (file: string): string => `${FORMULA_SHEET_ROUTE}/${toSlug(file)}`
