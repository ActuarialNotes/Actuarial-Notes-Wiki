import { describe, it, expect, vi } from 'vitest'
import { renderToStaticMarkup } from 'react-dom/server'

vi.mock('@/hooks/useTheme', () => ({ useTheme: () => ({ resolved: 'light', theme: 'light' }) }))

import { MarkdownText } from './MarkdownText'

describe('MarkdownText', () => {
  // A question's explanation carries callouts too: a warning that the paper
  // predates a change in the rules (questions/exam-6u/cas6u-2017s-q21.md).
  it('draws a callout in a question explanation as the wiki does', () => {
    const html = renderToStaticMarkup(
      <MarkdownText>{'> [!trap] Written before the 2017 tax act\n> The election was repealed.'}</MarkdownText>,
    )
    expect(html).not.toContain('[!trap]')
    expect(html).toContain('Written before the 2017 tax act')
    expect(html).toContain('The election was repealed.')
  })
})
