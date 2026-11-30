import { readFileSync } from 'node:fs'
import { resolve } from 'node:path'
import { describe, expect, it } from 'vitest'
import { canvasAt, canvasCues, isWorking, pageFigure, type CanvasStep } from './classCanvas'
import { clipPieces, readAlong } from './podcastReadAlong'

const page = readFileSync(resolve(__dirname, '../../../Concepts/Pure Premium.md'), 'utf8')

function step(kind: 'brief' | 'example', start: number, seconds: number): CanvasStep {
  const pieces = clipPieces(kind, 'Pure Premium', page)!
  return { kind, concept: 'Pure Premium', start, seconds, along: readAlong(pieces, seconds) }
}

describe("Ami's canvas", () => {
  it("finds the concept's own figure", () => {
    expect(pageFigure(page)).toBe('Media/Figures/Pure_Premium.svg')
    expect(pageFigure('No figure here.')).toBeNull()
  })

  it('builds the figure, the formulas, the question and the working, in the order they are said', () => {
    const cues = canvasCues([step('brief', 0, 60), step('example', 70, 50)], { 'Pure Premium': page }).get('Pure Premium')!
    const kinds = cues.map(c => c.kind)
    expect(kinds[0]).toBe('figure')
    expect(kinds).toContain('formula')
    expect(kinds).toContain('given')
    expect(cues.filter(c => c.kind === 'step').length).toBeGreaterThanOrEqual(3)
    const times = cues.map(c => (c.kind === 'figure' ? c.from : c.at))
    expect([...times].sort((a, b) => a - b)).toEqual(times)
    // Every step's LaTeX is on the page as written.
    for (const c of cues) if (c.kind === 'step' || c.kind === 'formula') for (const part of c.latex.split(' \\qquad ')) expect(page).toContain(part)
    // The example's pieces start after the brief has ended.
    expect(cues.filter(c => c.kind === 'given' || c.kind === 'step').every(c => (c as { at: number }).at >= 70)).toBe(true)
  })

  it('shows only what has been said, and draws the figure in', () => {
    const cues = canvasCues([step('brief', 0, 60)], { 'Pure Premium': page }).get('Pure Premium')!
    const fig = cues[0] as { from: number; to: number }
    expect(canvasAt(cues, -1).shown).toEqual([])
    const half = canvasAt(cues, (fig.from + fig.to) / 2)
    expect(half.drawn).toBeCloseTo(0.5, 1)
    expect(canvasAt(cues, 59).shown.length).toBe(cues.length)
    expect(canvasAt(cues, 59).drawn).toBe(1)
  })

  it('counts only equations with numbers as working', () => {
    expect(isWorking('960/12{,}000 = 0.080')).toBe(true)
    expect(isWorking('\\text{PP} = F \\times S')).toBe(false)
    expect(isWorking('12{,}000')).toBe(false)
  })
})
