import { describe, it, expect } from 'vitest'
import { renderToStaticMarkup } from 'react-dom/server'
import { CheckMark, CompletionCornerBadge, checkPath } from './CheckMark'

describe('CheckMark', () => {
  it('cuts the tick out of the disc rather than painting it on top', () => {
    const html = renderToStaticMarkup(<CheckMark />)
    // One painted shape, the disc with the tick's outline as an even-odd hole,
    // taking its colour from the surface. Nothing paints a tick on top.
    expect(html.match(/<path/g)).toHaveLength(1)
    expect(html).toMatch(/<path[^>]*fill="currentColor"/)
    expect(html).toContain('fill-rule="evenodd"')
    expect(html).not.toContain('<circle')
    // Vector all the way: no mask image for Safari to rasterise small and blur.
    expect(html).not.toContain('mask')
  })

  it('draws every glyph as the disc and one closed hole per stroke', () => {
    const subpaths = (d: string) => d.split('M').length - 1
    expect(subpaths(checkPath('check', 2.75))).toBe(2) // the disc, then the tick
    expect(subpaths(checkPath('cross', 2.75))).toBe(2)
    expect(subpaths(checkPath('dash', 2.75))).toBe(2)
    expect(subpaths(checkPath('question', 2.75))).toBe(3) // hook and dot
    for (const g of ['check', 'cross', 'dash', 'question'] as const) {
      const nums = checkPath(g, 2.75).match(/-?\d+(\.\d+)?/g)!.map(Number)
      expect(nums.every(n => Number.isFinite(n) && n >= 0 && n <= 24)).toBe(true)
    }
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
