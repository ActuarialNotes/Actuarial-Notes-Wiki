import { describe, expect, it } from 'vitest'
import { readFileSync, readdirSync } from 'node:fs'
import { join } from 'node:path'
import { boldLead, markdownBlocks, solutionSteps } from './solutionSteps'

const MSE = `With $n = 2$, the estimator simplifies to $W = \\tfrac{1}{2}(X_1 - X_2)^2$, so $W$ is **unbiased** and $\\text{MSE} = \\operatorname{Var}(W)$.

**Population variance.** $E[X] = 2.1$ and $E[X^2] = 7.8$, so $\\sigma^2 = 3.39$.

**$E[W^2] = \\tfrac{1}{4}E[D^4]$ where $D = X_1 - X_2$.** The distribution of $|D|$ is:

$$E[D^4] = 148.08,$$
$$E[W^2] = \\frac{148.08}{4} = 37.02.$$

$$\\text{MSE} = 37.02 - 11.49 = 25.53.$$

This falls in $[24.0, 32.0)$, so the answer is **D**.`

describe('markdownBlocks', () => {
  it('splits at blank lines but not inside a $$ or code fence', () => {
    const md = 'a\n\n$$\nx = 1\n\ny = 2\n$$\n\n```\nq\n\nr\n```\n\nb'
    expect(markdownBlocks(md)).toEqual(['a', '$$\nx = 1\n\ny = 2\n$$', '```\nq\n\nr\n```', 'b'])
  })
})

describe('boldLead', () => {
  it('takes a bold lead-in ending in a full stop as the title', () => {
    expect(boldLead('**Population variance.** E[X] = 2.1')).toEqual({ title: 'Population variance', rest: 'E[X] = 2.1' })
  })
  it('takes a bold paragraph on its own as the title', () => {
    expect(boldLead('**Why not the others**')).toEqual({ title: 'Why not the others', rest: '' })
  })
  it('leaves bold emphasis inside a sentence alone', () => {
    expect(boldLead('**Unbiased** estimators have zero bias.')).toBeNull()
  })
})

describe('solutionSteps', () => {
  it('cuts the MSE solution into titled steps and a conclusion', () => {
    const s = solutionSteps(MSE)!
    expect(s.steps.map(x => x.title)).toEqual([undefined, 'Population variance', '$E[W^2] = \\tfrac{1}{4}E[D^4]$ where $D = X_1 - X_2$'])
    expect(s.steps[2].body).toContain('148.08')
    expect(s.steps[2].body).toContain('25.53')
    expect(s.conclusion).toBe('This falls in $[24.0, 32.0)$, so the answer is **D**.')
  })

  it('keeps every word of the solution', () => {
    const s = solutionSteps(MSE)!
    const joined = [...s.steps.map(x => x.body), s.conclusion].join(' ')
    for (const w of MSE.replace(/\*\*/g, ' ').split(/\s+/).filter(w => w.length > 3 && !/[.:]$/.test(w))) {
      expect(joined + s.steps.map(x => x.title).join(' ')).toContain(w)
    }
  })

  it('leaves a one-step solution whole', () => {
    expect(solutionSteps('The answer is **A**.')).toBeNull()
    expect(solutionSteps('One paragraph.\n\n$$x$$\n\nSo the answer is **B**.')).toBeNull()
  })

  it('leaves a solution with its own headings whole', () => {
    expect(solutionSteps('a\n\n### Part\n\nb\n\nc')).toBeNull()
  })

  it('never loses a block on the real bank', () => {
    const root = join(__dirname, '../../../questions')
    let stepped = 0
    for (const bank of readdirSync(root)) {
      let files: string[]
      try { files = readdirSync(join(root, bank)).filter(f => f.endsWith('.md')) } catch { continue }
      for (const f of files) {
        const text = readFileSync(join(root, bank, f), 'utf8')
        const m = /^## Explanation\n([\s\S]*?)(?=^## |(?![\s\S]))/m.exec(text)
        if (!m) continue
        const s = solutionSteps(m[1])
        if (!s) continue
        stepped++
        const before = markdownBlocks(m[1]).join('').replace(/\s|\*|[.:]/g, '')
        const after = [...s.steps.flatMap(x => [x.title ?? '', x.body]), s.conclusion ?? ''].join('').replace(/\s|\*|[.:]/g, '')
        expect(after.length, f).toBe(before.length)
      }
    }
    expect(stepped).toBeGreaterThan(500)
  })
})
