import { describe, expect, it } from 'vitest'
import { buildFormulaSlugs } from './podcastScripts'
import { podcastSlug } from './podcast'

describe('the concepts with a formula', () => {
  it('lists a page whose brief reads a formula box, and not one without', () => {
    const withFormula = 'A **Thing** is a number.\n\n> $$x = y + z$$\n\n- $y$ is one part.'
    const without = 'A **Word** is a word.'
    expect(buildFormulaSlugs([{ name: 'Thing', markdown: withFormula }, { name: 'Word', markdown: without }])).toEqual([podcastSlug('Thing')])
  })
})
