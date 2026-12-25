// Every practice question's key sequence, pressed (docs/calculator.md §3). The
// last screen has to land on the question's own answer, so wrong keys, or an
// answer key that has changed, fail the build.
//
// While writing keys, check a few: KEYS=fm-187,fm-188 npx vitest run questionKeys

import { existsSync, readFileSync, readdirSync } from 'node:fs'
import { join, resolve } from 'node:path'
import { describe, expect, it } from 'vitest'
import { parseQuestion } from '@/lib/questionParser'
import { MODELS, plainFigures, prints, problems } from './keyChecks'
import { screenMatches, type KeyStep } from './keySequence'
import { choiceOnScreen, choiceValue, isChoice, parseQuestionKeys } from './questionKeys'

const ROOT = resolve(__dirname, '../../../..')
const FOLDER = join(ROOT, 'Keystrokes/questions')
const only = process.env.KEYS?.split(',')
const files = (existsSync(FOLDER) ? readdirSync(FOLDER) : []).flatMap(bank =>
  readdirSync(join(FOLDER, bank)).map(name => ({ bank, name, id: name.replace(/\.md$/, '') })),
).filter(f => !only || only.includes(f.id))

describe('an answer choice', () => {
  it('is read when it is one number', () => {
    expect(choiceValue('$\\$17{,}700$')).toEqual({ value: 17700, isPercent: false })
    expect(choiceValue('4.5%')).toEqual({ value: 4.5, isPercent: true })
    expect(choiceValue('Less than 5%')).toBeNull()
    expect(choiceValue('$X = 3$')).toBeNull()
  })

  it('is the nearest to the screen, a rate as a decimal or a percentage', () => {
    expect(choiceOnScreen('PV= -17,704.21', ['17,600', '17,700', '17,800'])).toBe(1)
    expect(choiceOnScreen('0.0453', ['4.4%', '4.5%', '4.6%'])).toBe(1)
    expect(choiceOnScreen('I/Y= 4.53', ['4.4%', '4.5%', '4.6%'])).toBe(1)
    expect(choiceOnScreen('9', ['17,600', '17,700'])).toBeNull()
  })
})

describe('the keys in the practice questions’ solutions', () => {
  it.each(files)('$id', ({ bank, name, id }) => {
    const raw = readFileSync(join(ROOT, 'questions', bank, name), 'utf8')
    const question = parseQuestion(raw)
    if (!question) throw new Error(`${id} has no question`)
    const file = readFileSync(join(FOLDER, bank, name), 'utf8')
    expect(file).toContain(`question: "${id}"`)
    const keys = parseQuestionKeys(file)
    const choices = question.options.map(o => o.text)
    const text = plainFigures(raw.replace(/^---\n[\s\S]*?\n---\n/, ''))

    const reached = (screen: string, { expect = '' }: KeyStep) =>
      isChoice(expect) ? question.options[choiceOnScreen(screen, choices) ?? -1]?.key === expect : screenMatches(screen, expect)
    const wrong: string[] = []
    // Keys are there because one of the two has a shortcut.
    if (!MODELS.some(m => keys[m].steps.length > 0)) wrong.push('no keys for either calculator')
    for (const model of MODELS) {
      const { steps } = keys[model]
      wrong.push(...problems(keys[model], model, reached).map(p => `[${model}] ${p}`))
      steps.forEach((step, i) => {
        if (!step.expect) return
        if (!isChoice(step.expect)) {
          if (!prints(text, step.expect)) wrong.push(`[${model}] the question doesn't print ${step.expect}`)
        } else if (i !== steps.length - 1 || step.expect !== question.answer) {
          wrong.push(`[${model}] only the last step ends on a choice, and the answer is ${question.answer}`)
        }
      })
      if (steps.length > 0 && !steps[steps.length - 1].expect) wrong.push(`[${model}] the last step doesn't say what it ends on`)
    }
    expect(wrong).toEqual([])
  })
})
