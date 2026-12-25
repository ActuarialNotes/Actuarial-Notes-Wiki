// Every key sequence in the vault, pressed (docs/calculator.md §3). Keys are
// shown only where the calculators here end on the figure the example prints,
// so a wrong sequence, or a figure the page no longer prints, fails the build.

import { existsSync, readFileSync, readdirSync } from 'node:fs'
import { join, resolve } from 'node:path'
import { describe, expect, it } from 'vitest'
import { articleSource } from '@/lib/articleSource'
import { MODELS, plainFigures, prints, problems } from './keyChecks'
import { matchExamples, pageExamples, parseKeystrokes, screenMatches } from './keySequence'

const ROOT = resolve(__dirname, '../../../..')
const files = readdirSync(join(ROOT, 'Keystrokes')).filter(f => f.endsWith('.md'))

/** An example's own text, as plain figures. */
function printed(markdown: string, offset: number): string {
  const lines = markdown.slice(offset).split('\n')
  const end = lines.findIndex(l => !l.startsWith('>'))
  return plainFigures(lines.slice(0, end === -1 ? undefined : end).join('\n'))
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
        wrong.push(...problems(example[model], model, (screen, step) => screenMatches(screen, step.expect ?? '')).map(p => `${example.title} [${model}] ${p}`))
        for (const step of example[model].steps) {
          if (step.expect && !prints(text, step.expect)) wrong.push(`${example.title} [${model}] the example doesn't print ${step.expect}`)
        }
      }
    })
    expect(wrong).toEqual([])
  })
})
