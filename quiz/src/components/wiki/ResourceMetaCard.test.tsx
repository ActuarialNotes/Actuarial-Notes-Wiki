import { describe, it, expect } from 'vitest'
import { renderToStaticMarkup } from 'react-dom/server'
import { ResourceMetaCard } from './ResourceMetaCard'
import { extractImages } from '@/lib/wikiMarkdown'
import { parseResourceMeta, preprocessResourceMarkdown } from '@/lib/resourceMeta'

const HOGG = `---
Title: Introduction to Mathematical Statistics
Authors: "Hogg, R.V., McKean, J.W., and Craig, A.T."
Year: "2018"
Edition: 8e
Publisher: Pearson
ISBN: 978-0134686998
---
![[Introduction to Mathematical Statistics (Hogg et al. - 2018) - Cover.svg]]

The statistics reference on the MAS-I syllabus.
`

// A page with nothing to get hold of: no ISBN to search on and no source link.
const LANDMARK = `---
Title: Landmark Legal Decisions
Author: Various
Year: "2019"
---
Case law summarised for Exam 6C.
`

const ASOP = `---
Title: "ASOP No. 43 — Property/Casualty Unpaid Claim Estimates"
Author: Actuarial Standards Board
Year: "2007"
Publisher: Actuarial Standards Board
Type: Actuarial Standard of Practice
Code: ASOP No. 43
Available from: "[actuarialstandardsboard.org](https://www.actuarialstandardsboard.org/x.pdf)"
---
![[ASOP 43 - Cover.svg]]

The standard governing unpaid claims.
`

const GELMAN = `---
Title: "Infovis and Statistical Graphics: Different Goals, Different Looks"
Authors: "Andrew Gelman and Antony Unwin"
Year: "2012"
Type: "Paper"
Available from: "[sites.stat.columbia.edu](https://sites.stat.columbia.edu/gelman/research/published/vis14.pdf)"
---
An article on the goals of statistical graphics and Infovis.
`

function render(raw: string, compact = false): string {
  return renderToStaticMarkup(<ResourceMetaCard meta={parseResourceMeta(raw)} compact={compact} />)
}

describe('ResourceMetaCard', () => {
  // The popup header shows the vault's filename ("… (Hogg et al. - 2018)"), which
  // is not the authored title — the card carries the title on both surfaces.
  it('names the resource on the page and in the popup alike', () => {
    expect(render(HOGG)).toContain('Introduction to Mathematical Statistics')
    expect(render(HOGG, true)).toContain('Introduction to Mathematical Statistics')
  })

  it('prints the author and the bibliographic facts', () => {
    const html = render(HOGG)
    expect(html).toContain('Hogg, R.V., McKean, J.W., and Craig, A.T.')
    expect(html).toContain('8e ed.')
    expect(html).toContain('2018')
    expect(html).toContain('Pearson')
    expect(html).toContain('ISBN 978-0134686998')
  })

  it('leads a standard with its kind and carries its code as a fact', () => {
    const html = render(ASOP)
    expect(html).toContain('Actuarial Standard of Practice')
    expect(html).toContain('ASOP No. 43')
  })

  // A standard names the same body as author and publisher — say it once.
  it('does not repeat the publisher when it is also the author', () => {
    const html = render(ASOP)
    expect(html.match(/Actuarial Standards Board/g)).toHaveLength(1)
  })

  it('offers the source document as a control, not a bare link', () => {
    expect(render(ASOP)).toContain('Read PDF')
    // Once, not "Read PDF PDF" — the label already names the file type.
    expect(render(ASOP).match(/PDF</g)).toHaveLength(1)
    // Nothing to get hold of → no action at all.
    expect(render(LANDMARK)).not.toContain('Get a copy')
  })

  // A textbook names no place to fetch it from, so the card offers the places
  // to look — a menu of ISBN searches (lib/resourceMeta.test.ts pins the URLs),
  // closed until the reader opens it.
  it('offers a textbook as a popup of places to get a copy', () => {
    const html = render(HOGG)
    expect(html).toContain('Get a copy')
    expect(html).toContain('aria-haspopup="dialog"')
    expect(html).not.toContain('worldcat.org')
  })

  // A paper on its author's site is read like an ASOP on the standards
  // board's: a PDF is always "Read PDF", never "Download PDF".
  it('reads a PDF from any publisher the vault links, not only the examining bodies', () => {
    const html = render(GELMAN)
    expect(html).toContain('Read PDF')
    expect(html).not.toContain('Download')
  })

  // A standard links to its own PDF — no menu of searches in front of it.
  it('keeps an authored source link as a single control', () => {
    expect(render(ASOP)).not.toContain('aria-haspopup')
  })
})

describe('a resource cover is not one of the page figures', () => {
  // The jacket is already the card's cover image, so counting it as a figure gave
  // the concept popup a "Show figure" strip that revealed the cover a second time.
  it('leaves a cover-only page with no figures', () => {
    expect(extractImages(HOGG)).toHaveLength(1)
    expect(extractImages(preprocessResourceMarkdown(HOGG))).toEqual([])
  })

  it('still counts the figures a page carries below its cover', () => {
    const withFigure = `${HOGG}\n![[Media/Binomial_distribution_pmf.svg|500]]\n`
    const figures = extractImages(preprocessResourceMarkdown(withFigure))
    expect(figures).toHaveLength(1)
    expect(figures[0].src).toContain('Binomial_distribution_pmf.svg')
  })
})
