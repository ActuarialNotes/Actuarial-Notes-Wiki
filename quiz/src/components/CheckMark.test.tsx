import { describe, it, expect } from 'vitest'
import { renderToStaticMarkup } from 'react-dom/server'
import { CheckMark, CompletionCornerBadge, checkMaskImage } from './CheckMark'

describe('CheckMark', () => {
  it('cuts the tick out of the disc rather than painting it on top', () => {
    const html = renderToStaticMarkup(<CheckMark />)
    // The one painted shape is a disc taking its colour from the surface…
    expect(html).toMatch(/<circle[^>]*fill="currentColor"/)
    // …masked by a picture of the disc with the tick cut out. Nothing paints a
    // tick on top, which is what would stop the void showing the surface.
    expect(html).toContain('mask-image:url(&quot;data:image/svg+xml,')
    expect(html).not.toContain('<path')
    const mask = decodeURIComponent(checkMaskImage('check', 2.75))
    expect(mask).toContain("stroke='black'")
  })

  it('needs no id in the page, so no mark can lose its cut-out to another', () => {
    // An SVG <mask> referenced by id vanished in Safari under an animation.
    const html = renderToStaticMarkup(<CheckMark />)
    expect(html).not.toContain('<mask')
    expect(html).not.toMatch(/url\(#/)
  })

  it('is the text colour by default, with no exam colour or green', () => {
    const html = renderToStaticMarkup(<CheckMark />)
    expect(html).toContain('text-foreground')
    expect(html).not.toContain('exam-accent')
    expect(html).not.toContain('green')
    const custom = renderToStaticMarkup(<CheckMark className="text-orange-500" />)
    expect(custom).toContain('text-orange-500')
    // A surface's own colour replaces the default rather than fighting it.
    expect(custom).not.toContain('--exam-accent-vivid')
  })

  it('is decorative without a label and named with one', () => {
    expect(renderToStaticMarkup(<CheckMark />)).toContain('aria-hidden="true"')
    const named = renderToStaticMarkup(<CheckMark label="Done" />)
    expect(named).toContain('aria-label="Done"')
    expect(named).not.toContain('aria-hidden')
  })
})

describe('CompletionCornerBadge', () => {
  it('rings the disc from the wrapper, so the ring never fills the tick back in', () => {
    const html = renderToStaticMarkup(<CompletionCornerBadge label="Done" />)
    expect(html).toContain('ring-2 ring-background')
    expect(html).not.toContain('bg-green')
  })
})
