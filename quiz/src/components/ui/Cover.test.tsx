import { describe, it, expect } from 'vitest'
import { renderToStaticMarkup } from 'react-dom/server'
import { COVER_MOTIFS, COVER_MOVES, coverArt } from '@/lib/coverArt'
import { CoverArt } from './Cover'

describe('CoverArt', () => {
  it('draws 22 bands and the lines, still, and is hidden from a screen reader', () => {
    const html = renderToStaticMarkup(<CoverArt seed="P" motif="horizon" hue={221} />)
    expect(html.match(/<path/g)).toHaveLength(23)
    expect(html).toContain('aria-hidden="true"')
    expect(html).not.toContain('cover-draw')
    expect(html).not.toContain('data-draw')
    expect(html).not.toContain('animation-delay')
  })

  it('arrives in the way its design is shaped, about the point the design has', () => {
    for (const motif of COVER_MOTIFS) {
      const art = coverArt('P', motif, 221)
      const html = renderToStaticMarkup(<CoverArt seed="P" motif={motif} hue={221} drawIn />)
      expect(html).toContain('cover-draw')
      expect(html).toContain(`data-draw="${COVER_MOVES[motif]}"`)
      expect(html).toContain(`--cover-origin:${art.origin[0]}px ${art.origin[1]}px`)
      expect(html).toContain(`--cover-turn:${art.turn}`)
      // One band after another: the last of the 22 starts 21 steps in.
      expect(html).toContain('animation-delay:378ms')
    }
  })
})
