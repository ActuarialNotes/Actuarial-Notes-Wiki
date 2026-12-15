import { describe, it, expect } from 'vitest'
import { existsSync, readdirSync, readFileSync } from 'fs'
import path from 'path'
import { fileURLToPath } from 'url'
import {
  copySiteName,
  copySources,
  extractSyllabusAssignments,
  OUTLINE_ITEM_CLASS,
  OUTLINE_LIST_CLASS,
  librarySearchUrl,
  parseResourceMeta,
  preprocessResourceMarkdown,
  rehypeOutlineItems,
} from './resourceMeta'
import type { Element, Root } from 'hast'
import { unified } from 'unified'
import remarkParse from 'remark-parse'
import remarkRehype from 'remark-rehype'

const OUTLINE = `## 1 Interest Rate Measurement

- 1.1 Interest Accumulation and [[Effective Rate|Effective Rates of Interest]]
  - 1.1.1 [[Effective Rate|Effective Rates of Interest]]
  - 1.1.2 [[Compound Interest]]
- 1.2 [[Present Value]]
- 1.3 [[Equation of Value]]
`

const PROSE = `## Scope

- Applies whenever an actuary designs a risk classification system
- Does not apply where classes are prescribed by law
- Trending here means adjusting historical data for changes over time
`

/** The markdown rendered to hast and run through the plugin. */
function outline(md: string): Root {
  const processor = unified().use(remarkParse).use(remarkRehype)
  const tree = processor.runSync(processor.parse(md)) as Root
  rehypeOutlineItems()(tree)
  return tree
}

/** A row's own words, without the lists under it. */
function rowText(el: Element): string {
  return el.children
    .map(c => (c.type === 'text' ? c.value : c.type === 'element' && c.tagName !== 'ul' ? rowText(c) : ''))
    .join('')
    .trim()
}

function classed(tree: Root, tagName: string, cls: string): string[] {
  const out: string[] = []
  const walk = (node: Root | Element) => {
    for (const child of node.children) {
      if (child.type !== 'element') continue
      const list = child.properties.className
      if (child.tagName === tagName && Array.isArray(list) && list.includes(cls)) {
        out.push(rowText(child))
      }
      walk(child)
    }
  }
  walk(tree)
  return out
}

describe('rehypeOutlineItems', () => {
  it('marks every self-numbered row of a table of contents, and its lists', () => {
    const tree = outline(OUTLINE)
    expect(classed(tree, 'li', OUTLINE_ITEM_CLASS)).toHaveLength(5)
    expect(classed(tree, 'ul', OUTLINE_LIST_CLASS)).toHaveLength(2)
  })

  it('leaves prose bullet lists alone', () => {
    const tree = outline(PROSE)
    expect(classed(tree, 'li', OUTLINE_ITEM_CLASS)).toEqual([])
    expect(classed(tree, 'ul', OUTLINE_LIST_CLASS)).toEqual([])
  })

  it('accepts lettered and zero-based section labels', () => {
    const tree = outline('- 0.1 Basic Operations\n- 0.2 Time Value\n- A.1 Tables\n')
    expect(classed(tree, 'li', OUTLINE_ITEM_CLASS)).toHaveLength(3)
  })

  it('reads a lone letter or a year as a word, not a label', () => {
    const tree = outline('- A trending procedure is not development\n- 2009 revision adopted in June\n')
    expect(classed(tree, 'li', OUTLINE_ITEM_CLASS)).toEqual([])
  })

  it('decides row by row: numbered sections keep descriptions as bullets', () => {
    const tree = outline(`- 1.1 Purpose
- 1.2 Scope
    - Applies to all property/casualty coverages.
    - Does not encompass development.
- 1.3 Cross References
`)
    expect(classed(tree, 'li', OUTLINE_ITEM_CLASS)).toEqual(['1.1 Purpose', '1.2 Scope', '1.3 Cross References'])
    // The outer list is flush; the descriptions under 1.2 are a bulleted list.
    expect(classed(tree, 'ul', OUTLINE_LIST_CLASS)).toHaveLength(1)
  })

  it('marks no list flush when an unnumbered entry sits in it', () => {
    const tree = outline('- 1.1 Introduction\n- 1.2 Counting\n- Appendix: tables\n')
    expect(classed(tree, 'li', OUTLINE_ITEM_CLASS)).toHaveLength(2)
    expect(classed(tree, 'ul', OUTLINE_LIST_CLASS)).toEqual([])
  })
})

describe('preprocessResourceMarkdown', () => {
  it('drops the cover embed and keeps bullets as bullets', () => {
    const md = `---
Title: Mathematics of Investment and Credit
---
![[Cover.png]]
${OUTLINE}`
    const out = preprocessResourceMarkdown(md)
    expect(out).not.toContain('Cover.png')
    expect(out).toContain('- 1.1 Interest Accumulation')
    expect(out).not.toMatch(/^\s*1\. 1\.1 /m)
  })
})

describe('extractSyllabusAssignments', () => {
  const PAGE = `Lead paragraph.

> [!info] On the syllabus
> - [[Exam MAS-I (CAS)|Exam MAS-I]] — objectives B1–B4; Sections 1.1 and 2.2.
> - [[Exam MAS-II (CAS)]]

## Preface`

  it('lifts the callout out as one assignment per exam', () => {
    const { markdown, assignments } = extractSyllabusAssignments(PAGE)
    expect(assignments).toEqual([
      { exam: 'Exam MAS-I (CAS)', label: 'Exam MAS-I', detail: 'Objectives B1–B4; Sections 1.1 and 2.2.' },
      { exam: 'Exam MAS-II (CAS)', label: 'Exam MAS-II (CAS)' },
    ])
    expect(markdown).toBe('Lead paragraph.\n\n## Preface')
  })

  it('leaves a callout it cannot read on the page', () => {
    const odd = PAGE.replace('> - [[Exam MAS-II (CAS)]]', '> Some prose.')
    expect(extractSyllabusAssignments(odd)).toEqual({ markdown: odd, assignments: [] })
  })

  it('reads every resource page in the vault', () => {
    const dir = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../../../Resources/Books')
    for (const file of readdirSync(dir).filter(f => f.endsWith('.md'))) {
      const raw = readFileSync(path.join(dir, file), 'utf8')
      if (!raw.includes('[!info] On the syllabus')) continue
      const { markdown, assignments } = extractSyllabusAssignments(raw)
      expect(assignments.length, file).toBeGreaterThan(0)
      expect(markdown, file).not.toContain('On the syllabus')
    }
  })
})

describe('parseResourceMeta', () => {
  it('reads bibliographic fields and the get-a-copy link', () => {
    const md = `---
Title: Basic Ratemaking
Author: Geoff Werner
Year: "2016"
Edition: 5th
Publisher: Casualty Actuarial Society
Available from: "[casact.org](https://www.casact.org/ratemaking.pdf)"
---
Body`
    const meta = parseResourceMeta(md)
    expect(meta.title).toBe('Basic Ratemaking')
    expect(meta.author).toBe('Geoff Werner')
    expect(meta.edition).toBe('5th')
    expect(meta.getCopyUrl).toBe('https://www.casact.org/ratemaking.pdf')
  })

  // A textbook that is simply for sale names no place to fetch it from, so the
  // card's one action has to be built from the ISBN. Before this, those pages
  // carried a hand-written WorldCat /title/<slug> link — a guess at a URL that
  // only takes OCLC control numbers, so every one of them 404'd.
  it('falls back to a library search built from the ISBN', () => {
    const md = `---
Title: Mathematics of Investment and Credit
Author: Samuel A. Broverman
Year: "2024"
Edition: 8th
Publisher: ACTEX Learning
ISBN: 979-8-8901-6016-4
---
Body`
    const meta = parseResourceMeta(md)
    expect(meta.isbn).toBe('979-8-8901-6016-4')
    expect(meta.getCopyUrl).toBe('https://search.worldcat.org/search?q=bn%3A9798890160164')
  })

  // An authored link is the real location of the source; the ISBN search is
  // only the fallback, so it must never displace one.
  it('prefers an authored source link over the ISBN search', () => {
    const md = `---
Title: Basic Ratemaking
ISBN: 978-0134753119
Available from: "[casact.org](https://www.casact.org/ratemaking.pdf)"
---
Body`
    const meta = parseResourceMeta(md)
    expect(meta.getCopyUrl).toBe('https://www.casact.org/ratemaking.pdf')
    expect(meta.copySources).toBeUndefined()
  })

  it('lists every ISBN search for a book with no authored link', () => {
    const meta = parseResourceMeta('---\nTitle: A First Course in Probability\nISBN: 978-0134753119\n---\nBody')
    expect(meta.copySources?.map(s => s.label)).toEqual(['WorldCat', 'Amazon', 'Google Books', 'AbeBooks', 'BookFinder'])
    expect(meta.getCopyUrl).toBe(meta.copySources?.[0].url)
  })

  it('offers no link for a page with neither a source nor an ISBN', () => {
    expect(parseResourceMeta('---\nTitle: Landmark Legal\n---\nBody').getCopyUrl).toBeUndefined()
  })
})

describe('librarySearchUrl', () => {
  it('strips the hyphens an ISBN is printed with', () => {
    expect(librarySearchUrl('978-0-9829174-7-3')).toBe(
      'https://search.worldcat.org/search?q=bn%3A9780982917473',
    )
  })

  it('accepts a 10-digit ISBN, check digit X included', () => {
    expect(librarySearchUrl('0-387-31073-X')).toBe(
      'https://search.worldcat.org/search?q=bn%3A038731073X',
    )
  })

  // A button onto an empty result page is worse than no button: the card drops
  // its one control rather than promise a copy it cannot lead to.
  it('returns nothing for anything that is not a well-formed ISBN', () => {
    expect(librarySearchUrl(undefined)).toBeUndefined()
    expect(librarySearchUrl('')).toBeUndefined()
    expect(librarySearchUrl('CAS Study Kit')).toBeUndefined()
    expect(librarySearchUrl('978-01347531')).toBeUndefined()
    expect(librarySearchUrl('97801347531199')).toBeUndefined()
  })

  // The generated covers (scripts/generate_resource_covers.py) are SVG, and a
  // bare filename is resolved against Media/Attachments the way Obsidian does.
  it('resolves a generated SVG cover embed to its attachment', () => {
    const md = `---
Title: Basic Ratemaking
---
![[Basic Ratemaking (Werner - 2016) - Cover.svg]]

Body`
    const meta = parseResourceMeta(md)
    expect(meta.coverImageUrl).toContain(
      'Media/Attachments/Basic%20Ratemaking%20(Werner%20-%202016)%20-%20Cover.svg',
    )
  })

  // A page may open with its cover and still embed sized figures further down;
  // only the cover is lifted out of the body.
  it('takes the cover from the first unsized embed, not a sized figure', () => {
    const md = `---
Title: Probability Distributions
---
![[Probability Distributions Reference - Cover.svg]]

![[Media/Binomial_distribution_pmf.svg|500]]`
    expect(parseResourceMeta(md).coverImageUrl).toContain(
      'Probability%20Distributions%20Reference%20-%20Cover.svg',
    )
    const body = preprocessResourceMarkdown(md)
    expect(body).not.toContain('Reference - Cover.svg')
    expect(body).toContain('![[Media/Binomial_distribution_pmf.svg|500]]')
  })
})

describe('copySources', () => {
  it('searches each place on the bare ISBN', () => {
    expect(copySources('978-0134753119').map(({ id, label, url }) => ({ id, label, url }))).toEqual([
      { id: 'worldcat', label: 'WorldCat', url: 'https://search.worldcat.org/search?q=bn%3A9780134753119' },
      { id: 'amazon', label: 'Amazon', url: 'https://www.amazon.com/s?k=9780134753119&i=stripbooks' },
      { id: 'google-books', label: 'Google Books', url: 'https://books.google.com/books?vid=ISBN9780134753119' },
      { id: 'abebooks', label: 'AbeBooks', url: 'https://www.abebooks.com/servlet/SearchResults?isbn=9780134753119' },
      { id: 'bookfinder', label: 'BookFinder', url: 'https://www.bookfinder.com/search/?isbn=9780134753119&mode=isbn&st=sr&ac=qr' },
    ])
  })

  // The logos are served from quiz/public, not hotlinked — a path that names
  // no file there would put a broken image in every row of the menu.
  it('leads each place with a logo the app itself serves', () => {
    const publicDir = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../../public')
    const sources = [...copySources('978-1-64756-316-5'), ...copySources('978-1-64756-316-5', 'CA'), ...copySources('978-1-64756-316-5', 'JP')]
    for (const { label, logo } of sources) {
      expect(logo, label).toMatch(/^\/copy-sources\/[a-z-]+\.png$/)
      expect(existsSync(path.join(publicDir, logo)), `${label}: ${logo}`).toBe(true)
    }
  })

  // The bookstore has no search address, so its row is a product page — and
  // only for a book it is known to stock.
  it("adds The Actuarial Bookstore's page for a book it stocks, and never for one it doesn't", () => {
    const stocked = copySources('978-1-64756-316-5')
    expect(stocked.map(s => s.id)).toEqual(['worldcat', 'actuarial-bookstore', 'amazon', 'google-books', 'abebooks', 'bookfinder'])
    expect(stocked[1].url).toBe('https://www.actuarialbookstore.com/order_selection.aspx?id=453151265')
    expect(copySources('978-0134753119').map(s => s.id)).not.toContain('actuarial-bookstore')
  })

  it('shows no shadow-library row', () => {
    for (const isbn of ['978-0134753119', '978-1-64756-316-5']) {
      expect(copySources(isbn).some(s => /libgen|genesis/i.test(s.id + s.label + s.url))).toBe(false)
    }
  })

  it('offers nothing for a malformed or missing ISBN', () => {
    expect(copySources('12345')).toEqual([])
    expect(copySources(undefined)).toEqual([])
  })
})

describe('copySiteName', () => {
  it("names a web page's site by its publisher when that is the address", () => {
    const meta = parseResourceMeta('---\nTitle: IDF\nPublisher: "ClimateData.ca"\nAvailable from: "[climatedata.ca](https://climatedata.ca/resource/idf/)"\n---\nBody')
    expect(copySiteName(meta)).toBe('ClimateData.ca')
  })

  it('names it by the address otherwise, without www', () => {
    const meta = parseResourceMeta('---\nTitle: Report\nPublisher: "OSFI"\nAvailable from: "[OSFI](https://www.osfi-bsif.gc.ca/en/report)"\n---\nBody')
    expect(copySiteName(meta)).toBe('osfi-bsif.gc.ca')
  })
})
