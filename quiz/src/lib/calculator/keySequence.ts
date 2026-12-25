// Key sequences: how they are written, labelled, counted and pressed, and the
// `Keystrokes/<Concept>.md` files they are kept in (docs/calculator.md §4).
//
// A sequence is keys with spaces between them: `20 N 3 IY CPT PV`. A number
// is its digits; every other key goes by its name in `BA_KEYS` / `XS_KEYS`;
// `2nd` takes the key after it (`2nd FV` is CLR TVM). Pure and tested. Read by
// the build as well as the app, so its imports are relative.

import { BA_KEYS, BA_READY, Ba2Plus, type BaSettings } from './ba2plus'
import { XS_ARROWS, XS_KEYS, Ti30xs } from './ti30xs'
import type { KeyFace } from './shared'

export type CalculatorModel = 'ba' | 'xs'
export type Calculator = Ba2Plus | Ti30xs

export const MODEL_NAMES: Record<CalculatorModel, string> = { ba: 'BA II Plus', xs: 'TI-30XS' }

export interface KeyStep {
  label: string
  keys: string
  /** A figure the example prints, which the screen has to read once the step is done. */
  expect?: string
  note?: string
}

export interface ModelKeys {
  /** Said in place of keys, or before them. */
  text?: string
  steps: KeyStep[]
}

export interface ExampleKeys {
  /** The example's question, as the concept page has it. */
  title: string
  ba: ModelKeys
  xs: ModelKeys
}

/** One cap of a step: a number typed digit by digit, or a key. */
export interface KeyCap {
  label: string
  isNumber: boolean
  presses: string[]
}

export function createCalculator(model: CalculatorModel, settings: BaSettings = BA_READY): Calculator {
  return model === 'ba' ? new Ba2Plus(settings) : new Ti30xs()
}

const FACES: Record<CalculatorModel, Map<string, KeyFace>> = {
  ba: new Map(BA_KEYS.map(k => [k.id, k])),
  xs: new Map([...XS_KEYS, ...XS_ARROWS].filter(k => k.id !== 'PAD').map(k => [k.id, k])),
}

/** What a key is called, by the word above it when it follows 2nd. */
export function keyLabel(model: CalculatorModel, key: string, second = false): string {
  const face = FACES[model].get(key)
  if (!face) throw new Error(`No key "${key}" on the ${MODEL_NAMES[model]}`)
  return second && face.second ? face.second : face.label
}

const caps = new Map<string, KeyCap[]>()

/** A sequence as caps. Throws on a key the calculator doesn't have. */
export function keyCaps(model: CalculatorModel, sequence: string): KeyCap[] {
  const cacheKey = `${model} ${sequence}`
  const cached = caps.get(cacheKey)
  if (cached) return cached
  let second = false
  const out = sequence.trim().split(/\s+/).map((token): KeyCap => {
    const isNumber = !second && /^[\d.]+$/.test(token)
    const cap = isNumber
      ? { label: token, isNumber, presses: [...token] }
      : { label: keyLabel(model, token, second), isNumber, presses: [token] }
    second = token === '2nd' && !second
    return cap
  })
  caps.set(cacheKey, out)
  return out
}

export function pressAll(calculator: Calculator, model: CalculatorModel, sequence: string): Calculator {
  for (const cap of keyCaps(model, sequence)) for (const key of cap.presses) calculator.press(key)
  return calculator
}

export function countKeys(model: CalculatorModel, steps: readonly KeyStep[]): number {
  return steps.reduce((n, s) => n + keyCaps(model, s.keys).reduce((m, c) => m + c.presses.length, 0), 0)
}

/** Whether the keys use the payment settings (P/Y, C/Y, END), which a reset changes. */
export function usesTvm(steps: readonly KeyStep[]): boolean {
  return steps.some(s => /(^|\s)CPT (N|IY|PV|PMT|FV)(\s|$)/.test(s.keys))
}

/** Why a BA II Plus set this way would give these keys a wrong answer, or null. */
export function settingProblem(settings: BaSettings, steps: readonly KeyStep[]): string | null {
  if (settings.aos) return 'It is set to AOS. These keys are written for Chn.'
  if (!usesTvm(steps)) return null
  if (settings.py !== 1) return `P/Y is ${settings.py}. These keys need P/Y to be 1.`
  if (settings.cy !== 1) return `C/Y is ${settings.cy}. These keys need C/Y to be 1.`
  if (settings.bgn) return 'It is set to BGN. These keys need END.'
  return null
}

/** The figure on a screen: the number after its label's `=`, if it has one. */
export function screenValue(text: string): number {
  const m = /(-?[\d,.]+(?:ᴇ-?\d+)?)\s*$/.exec(text.replace(/^.*=\s*/, ''))
  return m ? Number(m[1].replace(/,/g, '').replace('ᴇ', 'e')) : NaN
}

/**
 * Whether a screen shows a printed figure, rounded as the figure is. The sign
 * is left out (on the BA II Plus it says which way money moves), and a
 * percentage may be on the screen as a decimal.
 */
export function screenMatches(text: string, printed: string): boolean {
  const value = Math.abs(screenValue(text))
  const isPercent = printed.endsWith('%')
  const digits = printed.replace(/[,%]/g, '')
  const decimals = digits.split('.')[1]?.length ?? 0
  const target = Number(digits).toFixed(decimals)
  // The nudge keeps a value printed as half a unit from rounding down in binary.
  const rounds = (v: number) => (v * (1 + 1e-12)).toFixed(decimals) === target
  return Number.isFinite(value) && (rounds(value) || (isPercent && rounds(value * 100)))
}

// ── The files ──

const STEP_RE = /^- (.+?): `([^`]+)`(?: = ([\d,.]+%?|[A-E]))?(?: \((.+)\))?$/

/** A `Keystrokes/` file as its examples. Throws, naming the line, on anything it can't read. */
export function parseKeystrokes(markdown: string): ExampleKeys[] {
  const examples: ExampleKeys[] = []
  let model: CalculatorModel | null = null
  const body = markdown.replace(/^---\n[\s\S]*?\n---\n/, '')
  for (const line of body.split('\n')) {
    if (!line.trim()) continue
    const example = examples[examples.length - 1]
    if (line.startsWith('## ')) {
      examples.push({ title: line.slice(3).trim(), ba: { steps: [] }, xs: { steps: [] } })
      model = null
    } else if (line === '### BA II Plus') model = 'ba'
    else if (line === '### TI-30XS') model = 'xs'
    else if (example && model) {
      const m = STEP_RE.exec(line)
      if (m) {
        const [, label, keys, expect, note] = m
        keyCaps(model, keys)
        example[model].steps.push({ label, keys, ...(expect ? { expect } : {}), ...(note ? { note } : {}) })
      } else if (!line.startsWith('- ') && example[model].steps.length === 0 && !example[model].text) {
        example[model].text = line.trim()
      } else throw new Error(`Can't read this line of keys: ${line}`)
    } else throw new Error(`A line of keys outside an example: ${line}`)
  }
  return examples
}

// ── Which example ──

/** An example's question as letters and digits, so its markdown can be written either way. */
export function exampleKey(title: string): string {
  return title.replace(/\{Example\}/, '').replace(/\[\[(?:[^\]|]*\|)?([^\]]*)\]\]/g, '$1').replace(/\]\([^)]*\)/g, '').toLowerCase().replace(/[^a-z0-9]/g, '')
}

const EXAMPLE_LINE_RE = /^> \[!example\][-+]?\s*(.*\{Example\})\s*$/gm

export interface PageExample {
  key: string
  /** Where its callout starts in the page's markdown. */
  offset: number
  title: string
}

/** A page's worked examples, in order. */
export function pageExamples(markdown: string): PageExample[] {
  return [...markdown.matchAll(EXAMPLE_LINE_RE)].map(m => ({ key: exampleKey(m[1]), offset: m.index ?? 0, title: m[1].replace(/\s*\{Example\}$/, '') }))
}

/**
 * The keys of each of a page's examples, in the page's order. Two examples
 * that ask the same words take the file's sections of that name in turn.
 */
export function matchExamples(examples: readonly PageExample[], keys: readonly ExampleKeys[]): (ExampleKeys | null)[] {
  const waiting = new Map<string, ExampleKeys[]>()
  for (const k of keys) {
    const key = exampleKey(k.title)
    waiting.set(key, [...(waiting.get(key) ?? []), k])
  }
  return examples.map(e => waiting.get(e.key)?.shift() ?? null)
}
