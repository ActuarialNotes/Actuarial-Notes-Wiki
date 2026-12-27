// A practice question's calculator keys: `Keystrokes/questions/<bank>/<id>.md`
// (docs/calculator.md §4). The same steps a worked example has, except that
// the last one usually ends on an answer choice, written as its letter
// (`= C`), since a choice is often the answer rounded further than the
// solution prints it. Pure; read by the build too, so its imports are relative.

import { parseKeystrokes, screenValue, type ExampleKeys } from './keySequence'

/** A question's file. Throws on anything it can't read. */
export function parseQuestionKeys(markdown: string): Omit<ExampleKeys, 'title'> {
  const body = markdown.replace(/^---\n[\s\S]*?\n---\n/, '')
  const [keys, more] = parseKeystrokes(`## question\n${body}`)
  if (!keys || more) throw new Error('A question’s keys are one BA II Plus list and one TI-30XS list')
  return { ba: keys.ba, xs: keys.xs }
}

/** Whether a step ends on an answer choice rather than a printed figure. */
export function isChoice(expect: string): boolean {
  return /^[A-Z]$/.test(expect)
}

/** An answer choice that is one number, and whether it is a percentage. Null for a range, a pair or words. */
export function choiceValue(text: string): { value: number; isPercent: boolean } | null {
  const plain = text.replace(/\{,\}/g, ',').replace(/[\\$\s]/g, '')
  const m = /^([-–−]?)([\d,]*\.?\d+)(%?)$/.exec(plain)
  if (!m) return null
  return { value: Number(m[2].replace(/,/g, '')), isPercent: m[3] === '%' }
}

/**
 * Which choice a screen lands on: the nearest, if it is within 1% of it or
 * within half a unit of its last digit. The sign is left out, and a percentage
 * may be on the screen as a decimal, as in `screenMatches`.
 */
export function choiceOnScreen(screen: string, choices: readonly string[]): number | null {
  const value = Math.abs(screenValue(screen))
  if (!Number.isFinite(value)) return null
  let best: { index: number; off: number } | null = null
  choices.forEach((text, index) => {
    const choice = choiceValue(text)
    if (!choice) return
    const decimals = /\.(\d+)/.exec(text)?.[1].length ?? 0
    const near = Math.max(choice.value * 0.01, 0.5 * 10 ** -decimals)
    for (const v of choice.isPercent ? [value, value * 100] : [value]) {
      const off = Math.abs(v - choice.value)
      if (off <= near * (1 + 1e-9) && (!best || off < best.off)) best = { index, off }
    }
  })
  return (best as { index: number } | null)?.index ?? null
}
