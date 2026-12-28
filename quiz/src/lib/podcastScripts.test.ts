import { describe, expect, it } from 'vitest'
import { buildFormulaSlugs, openingUnits } from './podcastScripts'
import { podcastSlug } from './podcast'

describe('the concepts with a formula', () => {
  it('lists a page whose brief reads a formula box, and not one without', () => {
    const withFormula = 'A **Thing** is a number.\n\n> $$x = y + z$$\n\n- $y$ is one part.'
    const without = 'A **Word** is a word.'
    expect(buildFormulaSlugs([{ name: 'Thing', markdown: withFormula }, { name: 'Word', markdown: without }])).toEqual([podcastSlug('Thing')])
  })
})

describe('the opening of a page', () => {
  it('starts at the definition, past a figure and the card saying what it is for', () => {
    const page = '![[Media/Figures/Thing.svg|340]]\n\n> [!why] What it is for\n> A price.\n\nA **Thing** is a number.\n\n> $$x = y$$'
    expect(openingUnits(page).map(u => u.markdown)).toEqual(['A **Thing** is a number.', '> $$x = y$$'])
  })
})
