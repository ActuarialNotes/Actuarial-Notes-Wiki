import { existsSync } from 'node:fs'
import path from 'node:path'
import { describe, expect, it } from 'vitest'
import figures from 'virtual:concept-figures'
import { buildConceptFigureIndex, conceptFigureSrc, hoverFigureSize } from './conceptFigureIndex'

describe('buildConceptFigureIndex', () => {
  it('takes the first generated figure of each page, and leaves out a page with none', () => {
    expect(buildConceptFigureIndex([
      ['Expected Value', 'Text\n![[Media/Figures/Expected_Value.svg|340]]\n![[Media/Figures/Other.svg]]'],
      ['Beta Distribution', '![[Media/Beta_distribution_pdf.svg]]'],
      ['Risk', 'No picture.'],
    ])).toEqual({ 'expected value': 'Expected_Value.svg' })
  })
})

describe('conceptFigureSrc', () => {
  it('finds a figure whatever the case, and null where there is none', () => {
    const index = { 'expected value': 'Expected_Value.svg' }
    expect(conceptFigureSrc(index, 'Expected Value')).toBe('/Media/Figures/Expected_Value.svg')
    expect(conceptFigureSrc(index, 'Risk')).toBeNull()
  })

  it('names a file that exists for every concept the vault gives one', () => {
    expect(Object.keys(figures).length).toBeGreaterThan(500)
    const missing = Object.values(figures).filter(f => !existsSync(path.resolve(__dirname, '../../../Media/Figures', f)))
    expect(missing).toEqual([])
  })
})

describe('hoverFigureSize', () => {
  it('is full size with room, shrinks without it, and gives up when too small', () => {
    expect(hoverFigureSize(600)).toBe(200)
    expect(hoverFigureSize(140.6)).toBe(140)
    expect(hoverFigureSize(60)).toBe(0)
    expect(hoverFigureSize(-20)).toBe(0)
  })
})
