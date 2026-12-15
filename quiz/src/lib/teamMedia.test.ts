import { describe, expect, it } from 'vitest'
import media from 'virtual:team-media'
import {
  availableLinks, buildTeamMedia, conceptFigurePath, deliverableIcon, figureFileName, firstPicture, iconFor, linkKey, projectFigure, sourcePagePath,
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

describe("a public source's page", () => {
  const page = (link: string) => `---\nTitle: "T"\nAvailable from: "[site](${link})"\n---\nBody https://elsewhere.example/x`
  it('reads one address two ways as one key', () => {
    expect(linkKey('https://WWW.Example.ca/a/b/#top')).toBe('example.ca/a/b')
    expect(linkKey('https://example.ca/a/b')).toBe('example.ca/a/b')
    expect(linkKey('https://example.ca/a/?x=1')).toBe('example.ca/a?x=1')
    expect(linkKey('http://example.ca/a')).toBeNull()
  })
  it("reads only the front matter's Available from line", () => {
    expect(availableLinks(page('https://example.ca/doc.pdf'))).toEqual(['https://example.ca/doc.pdf'])
    expect(availableLinks('Available from: https://example.ca/doc.pdf')).toEqual([])
  })
  it('finds the page by the link, the page the brief names first, and none for a shared link', () => {
    const m = buildTeamMedia([], [
      { path: 'Resources/Data/A.md', markdown: page('https://example.ca/a/') },
      { path: 'Resources/Data/B.md', markdown: page('https://example.ca/hub') },
      { path: 'Resources/Data/C.md', markdown: page('https://example.ca/hub') },
    ])
    expect(m.links).toEqual({ 'example.ca/a': 'Resources/Data/A.md' })
    expect(sourcePagePath({ url: 'https://www.example.ca/a' }, m.links)).toBe('Resources/Data/A.md')
    expect(sourcePagePath({ url: 'https://example.ca/a', page: 'Resources/Data/Z.md' }, m.links)).toBe('Resources/Data/Z.md')
    expect(sourcePagePath({ url: 'https://example.ca/hub' }, m.links)).toBeUndefined()
    expect(sourcePagePath({ url: 'https://example.ca/constructor' }, m.links)).toBeUndefined()
    expect(sourcePagePath({}, m.links)).toBeUndefined()
  })
  it('carries the vault: a source linked to a document opens its resource page', () => {
    expect(sourcePagePath({ url: 'https://climatedata.ca/resource/idf-data-and-climate-change/' }, media.links))
      .toBe('Resources/Books/IDF Data and Climate Change (ClimateData.ca - 2025).md')
    expect(sourcePagePath({ url: 'https://onlinelibrary.wiley.com/doi/10.1111/risa.70305' }, media.links))
      .toBe('Resources/Papers/Designing Flood Insurance to Maximize Public Benefits in High-Risk Areas (Bourdeau-Brien et al. - 2026).md')
  })
})
