import { describe, it, expect, vi } from 'vitest'
import { renderToStaticMarkup } from 'react-dom/server'
import { ResourceReferenceCard } from './ResourceReferenceCard'
import { ResourceCopyAction } from './ResourceMetaCard'
import { extractSyllabusAssignments, parseResourceMeta, resourceFacts } from '@/lib/resourceMeta'

vi.mock('@/lib/supabase', () => ({ supabase: {} }))

const ROSS = `---
Title: "A First Course in Probability"
Authors: "Sheldon Ross"
Publisher: "Pearson"
Year: "2019"
Edition: "10th"
Type: "Textbook"
ISBN: "978-0-13-475311-9"
---
![[A First Course in Probability (Ross - 2019) - Cover.jpg]]

An elementary introduction to the theory of probability.

> [!info] On the syllabus
> - [[Exam P-1 (SOA)|Exam P]] — a suggested text (the syllabus requires none); Chapters 1, 2 and 3.

## 1 Combinatorial Analysis
- 1.1 Introduction
`

const ASOP = `---
Title: "ASOP No. 43"
Author: Actuarial Standards Board
Year: "2007"
Publisher: Actuarial Standards Board
Type: Actuarial Standard of Practice
Code: ASOP No. 43
Available from: "[actuarialstandardsboard.org](https://www.actuarialstandardsboard.org/x.pdf)"
---
The standard governing unpaid claims.
`

function render(raw: string, name: string): string {
  return renderToStaticMarkup(
    <ResourceReferenceCard
      meta={parseResourceMeta(raw)}
      assignments={extractSyllabusAssignments(raw).assignments}
      contentName={name}
      onOpen={() => {}}
    />,
  )
}

describe('resourceFacts', () => {
  it('lists the facts in citation order, the edition with its year', () => {
    expect(resourceFacts(parseResourceMeta(ROSS))).toEqual([
      { label: 'Edition', value: '10th, 2019' },
      { label: 'Publisher', value: 'Pearson' },
      { label: 'ISBN', value: '978-0-13-475311-9' },
    ])
  })

  it('names a standard’s body once and keeps its code', () => {
    expect(resourceFacts(parseResourceMeta(ASOP))).toEqual([
      { label: 'Year', value: '2007' },
      { label: 'Code', value: 'ASOP No. 43' },
    ])
  })

  it('does not print a year twice when the edition already carries it', () => {
    expect(resourceFacts({ edition: '2016 revision', year: '2016' })).toEqual([{ label: 'Edition', value: '2016 revision' }])
  })
})

describe('ResourceReferenceCard', () => {
  it('leads with the document’s own title, not the file name', () => {
    const html = render(ROSS, 'A First Course in Probability (Ross - 2019)')
    expect(html).toContain('A First Course in Probability</h2>')
    expect(html).not.toContain('(Ross - 2019)</h2>')
    expect(html).toContain('Sheldon Ross')
    expect(html).toContain('Textbook')
  })

  it('lists the facts and each exam on the syllabus', () => {
    const html = render(ROSS, 'A First Course in Probability (Ross - 2019)')
    expect(html).toContain('10th, 2019')
    expect(html).toContain('978-0-13-475311-9')
    expect(html).toContain('Exam P')
    // The pills are gone: no "10th ed." chip.
    expect(html).not.toContain('10th ed.')
  })

  // The way to get the document is the page's foot, where a concept has
  // Practice: the card itself draws no button for it.
  it('leaves the way to get the document to the foot', () => {
    expect(render(ASOP, 'ASOP No. 43')).not.toContain('Read PDF')
    expect(render(ROSS, 'Ross')).not.toContain('Get a copy')
  })

  it('draws the foot’s action: a PDF is read, a book has a menu', () => {
    const foot = (raw: string) => renderToStaticMarkup(<ResourceCopyAction meta={parseResourceMeta(raw)} main />)
    expect(foot(ASOP)).toContain('Read PDF')
    expect(foot(ROSS)).toContain('Get a copy')
  })

  it('keeps a web link’s label on one line', () => {
    const page = ASOP.replace(/Available from: ".*"/, 'Available from: "https://www.ccir-ccrra.org/report"')
    const html = renderToStaticMarkup(<ResourceCopyAction meta={parseResourceMeta(page)} main />)
    expect(html).toContain('View on ccir-ccrra.org')
    expect(html).toContain('whitespace-nowrap')
    expect(html).toContain('truncate')
  })

  it('groups the exams under On the syllabus and the facts in one strip', () => {
    const html = render(ROSS, 'Ross')
    expect(html).toContain('On the syllabus')
    expect(html).toContain('data-testid="resource-facts"')
    expect(render(ASOP, 'ASOP No. 43')).not.toContain('On the syllabus')
  })

  // Fact Check is a row of the page's More menu (docs/redesign-spec.md §7.2),
  // as it is in the reader, so the card itself carries no verdict.
  it('carries no Fact Check pill', () => {
    const checked = ROSS.replace('ISBN: "978-0-13-475311-9"\n', `ISBN: "978-0-13-475311-9"
verification:
  status: verified
  confidence: medium
  last_checked: 2026-10-09
  last_checked_by: agent:validate-v1
  content_hash: sha256:00
  sources:
    - "Ross, front matter — https://example.org/ross.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/Resources/Books/Ross.md
`)
    expect(render(checked, 'Ross')).not.toContain('Fact checked')
  })
})
