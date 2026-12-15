import { describe, expect, it } from 'vitest'
import { expandAbbreviations, spokenAbbreviation, SPOKEN_ABBREVIATIONS } from './spokenWords'
import { latexToSpeech } from './mathSpeech'
import { buildListenContent } from './listenTokens'

describe('spoken abbreviations', () => {
  it('says a listed short word in full, by whole word and case', () => {
    expect(expandAbbreviations('UW Expenses')).toBe('underwriting Expenses')
    expect(expandAbbreviations('(UW),')).toBe('(underwriting),')
    expect(expandAbbreviations('UWX uw LAE')).toBe('UWX uw LAE')
    expect(spokenAbbreviation('UW')).toBe('underwriting')
    expect(spokenAbbreviation('toString')).toBeUndefined()
  })

  it('reads a formula\'s \\text{} in full', () => {
    expect(latexToSpeech('\\text{Premium} = \\text{Losses and LAE} + \\text{UW Expenses} + \\text{UW Profit}'))
      .toBe('Premium equals Losses and LAE plus underwriting Expenses plus underwriting Profit')
    expect(latexToSpeech('\\text{UW}')).toBe('underwriting')
  })

  it('speaks prose in full but shows the short form', () => {
    const { tokens } = buildListenContent('UW Expenses are costs.')
    expect(tokens[0]).toMatchObject({ text: 'UW', speech: 'underwriting' })
  })

  it('lists only short words that are whole words', () => {
    for (const [short, full] of Object.entries(SPOKEN_ABBREVIATIONS)) {
      expect(short).toMatch(/^[A-Za-z]+$/)
      expect(full.trim()).toBe(full)
    }
  })
})
