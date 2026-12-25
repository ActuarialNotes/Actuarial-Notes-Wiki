// What the tests hold every key sequence in the vault to
// (calculatorKeys.test.ts, questionKeys.test.ts). Not part of the app.

import { BA_READY } from './ba2plus'
import { createCalculator, keyCaps, settingProblem, type CalculatorModel, type KeyStep, type ModelKeys } from './keySequence'

export const MODELS: CalculatorModel[] = ['ba', 'xs']

/** Vault text as plain figures: the math's braces and backslashes gone. */
export function plainFigures(markdown: string): string {
  return markdown.replace(/\{,\}/g, ',').replace(/\\/g, '')
}

export function prints(text: string, figure: string): boolean {
  return new RegExp(`(^|[^\\d.,])${figure.replace(/[.%]/g, '\\$&')}(?![\\d%]|[.,]\\d)`).test(text)
}

/**
 * Presses a list of keys on a calculator set up as the app sets it up, and
 * says what went wrong. `reached` is asked of each step that names what its
 * screen should show.
 */
export function problems({ steps, text }: ModelKeys, model: CalculatorModel, reached: (screen: string, step: KeyStep) => boolean): string[] {
  if (steps.length === 0) return text ? [] : ['no keys and nothing said']
  const out: string[] = []
  const calculator = createCalculator(model)
  for (const step of steps) {
    for (const cap of keyCaps(model, step.keys)) {
      for (const key of cap.presses) {
        calculator.press(key)
        if (calculator.note) out.push(`${step.keys}: ${key} isn't modelled`)
      }
    }
    if (calculator.text().includes('Error')) out.push(`${step.keys}: ${calculator.text()}`)
    if (step.expect && !reached(calculator.text(), step)) {
      out.push(`${step.label}: ${step.keys} shows ${calculator.text()}, not ${step.expect}`)
    }
  }
  if (!steps.some(s => s.expect)) out.push('no step says what the screen should show')
  // The next one starts from the same settings, so a sequence puts back what it changes.
  if (calculator.model === 'ba' && JSON.stringify(calculator.settings) !== JSON.stringify(BA_READY)) out.push('leaves a setting changed')
  if (settingProblem(BA_READY, steps)) out.push('needs a setting the app does not start with')
  return out
}
