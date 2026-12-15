import { describe, expect, it } from 'vitest'
import media from 'virtual:team-media'
import {
  buildTeamMedia, conceptFigurePath, deliverableIcon, figureFileName, firstPicture, iconFor, projectFigure,
} from './teamMedia'

describe('figures', () => {
  it('names a figure as the generator does', () => {
    expect(figureFileName('Flood Insurance')).toBe('Flood_Insurance.svg')
  })
  it('finds a figure only when the vault draws one', () => {
    const figures = new Set(['Deductible.svg'])
    expect(conceptFigurePath('Deductible', figures)).toBe('Media/Figures/Deductible.svg')
    expect(conceptFigurePath('Nothing Here', figures)).toBeNull()
  })
  it("takes the project's picture from the first concept that has one", () => {
    const figures = new Set(['Severity.svg', 'Deductible.svg'])
    expect(projectFigure(['Frequency', 'Severity', 'Deductible'], figures)).toEqual({ concept: 'Severity', path: 'Media/Figures/Severity.svg' })
    expect(projectFigure(['Frequency'], figures)).toBeNull()
    expect(projectFigure(['Severity', 'Deductible'], figures, 'Deductible study')?.concept).toBe('Deductible')
  })
})

describe('covers', () => {
  it("reads a page's first picture", () => {
    expect(firstPicture('Text\n![[X (NRCan - 2022) - Cover.svg]]\n![[Y.png]]')).toBe('Media/Attachments/X (NRCan - 2022) - Cover.svg')
    expect(firstPicture('![[Media/Figures/A.svg|340]]')).toBe('Media/Figures/A.svg')
    expect(firstPicture('![[Some Page]]')).toBeNull()
    expect(firstPicture('![[../secret.svg]]')).toBeNull()
    expect(firstPicture('no pictures')).toBeNull()
  })
  it('lists only svg figures and pages with a picture', () => {
    const m = buildTeamMedia(['B.svg', 'A.svg', 'notes.txt'], [
      { path: 'Resources/Data/P.md', markdown: '![[P - Cover.svg]]' },
      { path: 'Resources/Data/Q.md', markdown: 'none' },
    ])
    expect(m.figures).toEqual(['A.svg', 'B.svg'])
    expect(m.covers).toEqual({ 'Resources/Data/P.md': 'Media/Attachments/P - Cover.svg' })
  })
  it('carries the vault: figures, and covers for the data pages', () => {
    expect(media.figures).toContain('Flood_Insurance.svg')
    expect(media.covers['Resources/Data/Flood Susceptibility Index (NRCan - 2022).md'])
      .toBe('Media/Attachments/Flood Susceptibility Index (NRCan - 2022) - Cover.svg')
  })
})

describe('icons', () => {
  it("reads an objective's icon off its words", () => {
    expect(iconFor("Today's premium")).toBe('premium')
    expect(iconFor('Premiums as storms intensify')).toBe('storm')
    expect(iconFor('Affordability and coverage gaps')).toBe('wallet')
    expect(iconFor('Who bears the loss')).toBe('scale')
    expect(iconFor('Backwater valve and the fourth home')).toBe('home')
    expect(iconFor('Something else')).toBe('objective')
  })
  it("names a deliverable's kind", () => {
    expect(deliverableIcon('Final presentation')).toBe('slides')
    expect(deliverableIcon('Code repository')).toBe('code')
    expect(deliverableIcon('Technical report')).toBe('report')
  })
})
