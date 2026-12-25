// Every key sequence in the vault, pressed (docs/calculator.md §3). Keys are
// shown only where the calculators here end on the figure the example prints,
// so a wrong sequence, or a figure the page no longer prints, fails the build.

import { existsSync, readFileSync, readdirSync } from 'node:fs'
import { join, resolve } from 'node:path'
import { describe, expect, it } from 'vitest'
import { articleSource } from '@/lib/articleSource'
import { BA_READY } from './ba2plus'
import {
  createCalculator, keyCaps, matchExamples, pageExamples, parseKeystrokes, screenMatches, settingProblem,
  type CalculatorModel, type ExampleKeys,
} from './keySequence'

const ROOT = resolve(__dirname, '../../../..')
const files = readdirSync(join(ROOT, 'Keystrokes')).filter(f => f.endsWith('.md'))
const MODELS: CalculatorModel[] = ['ba', 'xs']

/** An example's own text, as plain figures: the math's braces and backslashes gone. */
function printed(markdown: string, offset: number): string {
  const lines = markdown.slice(offset).split('\n')
  const end = lines.findIndex(l => !l.startsWith('>'))
  return lines.slice(0, end === -1 ? undefined : end).join('\n').replace(/\{,\}/g, ',').replace(/\\/g, '')
}

function prints(text: string, figure: string): boolean {
  return new RegExp(`(^|[^\\d.,])${figure.replace(/[.%]/g, '\\$&')}(?![\\d%]|[.,]\\d)`).test(text)
}

/** Presses an example's keys on a calculator set up as the app sets it up, and says what went wrong. */
function problems(example: ExampleKeys, model: CalculatorModel): string[] {
  const { steps, text } = example[model]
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
    if (step.expect && !screenMatches(calculator.text(), step.expect)) {
      out.push(`${step.label}: ${step.keys} shows ${calculator.text()}, not ${step.expect}`)
    }
  }
  if (!steps.some(s => s.expect)) out.push('no step says what the screen should show')
  // The next example starts from the same settings, so a sequence puts back what it changes.
  if (calculator.model === 'ba' && JSON.stringify(calculator.settings) !== JSON.stringify(BA_READY)) out.push('leaves a setting changed')
  if (settingProblem(BA_READY, steps)) out.push('needs a setting the app does not start with')
  return out
}

describe('the keys beside the worked examples', () => {
  it('has files', () => expect(files.length).toBeGreaterThan(50))

  it.each(files)('%s', file => {
    const page = join(ROOT, 'Concepts', file)
    expect(existsSync(page)).toBe(true)
    // The markdown the article is drawn from, since that is what the app looks the example up in.
    const markdown = articleSource(readFileSync(page, 'utf8'))
    const examples = pageExamples(markdown)
    const keys = parseKeystrokes(readFileSync(join(ROOT, 'Keystrokes', file), 'utf8'))
    const matched = matchExamples(examples, keys)
    expect(matched.filter(Boolean)).toHaveLength(keys.length)

    const wrong: string[] = []
    matched.forEach((example, i) => {
      if (!example) return
      const text = printed(markdown, examples[i].offset)
      for (const model of MODELS) {
        wrong.push(...problems(example, model).map(p => `${example.title} [${model}] ${p}`))
        for (const step of example[model].steps) {
          if (step.expect && !prints(text, step.expect)) wrong.push(`${example.title} [${model}] the example doesn't print ${step.expect}`)
        }
      }
    })
    expect(wrong).toEqual([])
  })
})
