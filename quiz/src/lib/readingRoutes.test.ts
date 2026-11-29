import { describe, expect, it } from 'vitest'
import routes from 'virtual:reading-routes'
import examPages from 'virtual:exam-pages'
import {
  buildReadingRoutes,
  citationNames,
  citedChapters,
  dayReadings,
  learnConcepts,
  linkedNames,
  pageDivisions,
  readLogFromStored,
  routedConcepts,
  sectionsLine,
  unitKey,
  withRowRead,
  type ExamReading,
} from './readingRoutes'
import { extractSourceMaterial } from './sourceMaterial'
import { headingSlug } from './wikiRoutes'

const EXAM = `# Exam X

> [!example]- A. Pricing {50%}
> 1. Compute a [[Pure Premium]] from [[Frequency]] and [[Concepts/Severity|severity]], and a [[Loss Ratio#Trend|loss ratio]].
> 2. Describe [[Orphan]].

## Source Material
> [!answer]- Source Material
>
> - [[Ratemaking (Werner - 2016)]]
>      - Chapters 1-6
> - [[Old Paper]]
>      - A1
> - [[Reserving (Friedland - 2010)]]
>      - all chapters
> - [[Unwritten Reading]]
`

const WERNER = `---
Title: "Basic Ratemaking"
---
Lead with [[Pure Premium]], which is not in a division.

## 1 Introduction
- [[Pure Premium]], [[Frequency|frequency]] and [[Not On Syllabus]]

## 6 Losses and LAE
- [[Loss Ratio]] and [[Pure Premium]] again

## 16 Claims-Made
- nothing linked

## Related readings
- [[Severity]]

## Sources
- [[Frequency]]
`

const FRIEDLAND = `## 3 Data
- [[Severity]]
`

const resources = [
  { name: 'Ratemaking (Werner - 2016)', path: 'Resources/Books/Ratemaking (Werner - 2016).md', title: 'Basic Ratemaking', markdown: WERNER },
  { name: 'Reserving (Friedland - 2010)', path: 'Resources/Books/Reserving (Friedland - 2010).md', markdown: FRIEDLAND },
  { name: 'Old Paper', path: 'Resources/Papers/Old Paper.md', markdown: '## Summary\n- [[Orphan]]\n' },
]
const concepts = [
  { name: 'Pure Premium', sources: [] },
  { name: 'Frequency', sources: [] },
  { name: 'Severity', sources: ['Werner & Modlin, Ratemaking (CAS, 2016), Ch. 16 pp. 300-301, sha256:ab — https://x.org/w.pdf', 'Some Other Book, Ch. 1'] },
  { name: 'Loss Ratio', sources: ['Werner, Ratemaking, Ch. 1 p. 7 and Chapter 9 p. 150'] },
  { name: 'Orphan', sources: [] },
]

describe('reading a page', () => {
  it('lists link targets as bare page names', () => {
    expect(linkedNames('[[A]] [[Concepts/B c|x]] [[D#Heading|y]] [[E#H]]')).toEqual(['A', 'B c', 'D', 'E'])
  })

  it('cuts a resource page into its own divisions', () => {
    expect(pageDivisions(WERNER).map(d => d.heading)).toEqual(['1 Introduction', '6 Losses and LAE', '16 Claims-Made'])
  })

  it('matches a citation to a reading by every word of its title', () => {
    expect(citationNames('Werner & Modlin, Basic Ratemaking (CAS, 5th ed.), Ch. 6', 'Basic Ratemaking (Werner - 2016)')).toBe(true)
    expect(citationNames('Friedland, Estimating Unpaid Claims, Ch. 6', 'Basic Ratemaking (Werner - 2016)')).toBe(false)
    expect(citationNames('the CFAI study', 'CFAI')).toBe(false)
  })

  it('reads the chapters a citation names', () => {
    expect(citedChapters('Ch. 6 p. 94 (PDF p. 106), Chapter 12, Chs. 3-4, Ch. 6 again')).toEqual([6, 12, 3])
    expect(citedChapters('§4.1, pp. 145-146')).toEqual([])
  })
})

describe('buildReadingRoutes', () => {
  const built = buildReadingRoutes([{ name: 'Exam X', markdown: EXAM, dropped: ['Old Paper'] }], resources, concepts)
  const readings = built['Exam X']

  it('keeps the current readings that have a page and a concept, in Source Material order', () => {
    expect(readings.map(r => r.name)).toEqual(['Ratemaking (Werner - 2016)', 'Reserving (Friedland - 2010)'])
    expect(readings[0].title).toBe('Basic Ratemaking')
    expect(readings[1].title).toBe('Reserving (Friedland - 2010)')
  })

  it('ties a concept to the divisions that link it and the chapters its fact check cites', () => {
    expect(readings[0].sections).toEqual([
      { heading: '1 Introduction', concepts: ['Pure Premium', 'Frequency', 'Loss Ratio'] },
      { heading: '6 Losses and LAE', concepts: ['Loss Ratio', 'Pure Premium'] },
      { heading: '16 Claims-Made', concepts: ['Severity'] },
    ])
    expect(readings[1].sections).toEqual([{ heading: '3 Data', concepts: ['Severity'] }])
  })

  it('gives a concept no reading names no route', () => {
    expect(routedConcepts(readings).has('orphan')).toBe(false)
  })

  it('leaves out an exam with nothing routed', () => {
    expect(buildReadingRoutes([{ name: 'Exam Y', markdown: '[[Orphan]]' }], resources, concepts)).toEqual({})
  })
})

const A: ExamReading = {
  name: 'A', title: 'Book A', path: 'Resources/Books/A.md',
  sections: [
    { heading: '1 One', concepts: ['c1', 'c2'] },
    { heading: '2 Two', concepts: ['c2', 'c3'] },
  ],
}
const B: ExamReading = {
  name: 'B', title: 'Book B', path: 'Resources/Books/B.md',
  sections: [{ heading: 'Summary', concepts: ['c3', 'c4', 'c5', 'c6'] }],
}
const C: ExamReading = {
  name: 'C', title: 'Paper C', path: 'Resources/Papers/C.md',
  sections: [{ heading: 'Summary', concepts: ['c1', 'c2'] }],
}

describe('dayReadings', () => {
  it('covers the day with the fewest readings, a concept under its first division', () => {
    const rows = dayReadings([A, B, C], ['c1', 'c2', 'c3', 'C4', 'nowhere'], {}, '2026-12-01')
    expect(rows.map(r => r.reading)).toEqual(['A', 'B'])
    expect(rows[0].sections).toEqual([
      { heading: '1 One', concepts: ['c1', 'c2'] },
      { heading: '2 Two', concepts: ['c3'] },
    ])
    expect(rows[1].concepts).toEqual(['c4'])
    expect(rows.every(r => !r.read)).toBe(true)
  })

  it('asks for nothing a division ticked on an earlier day covers', () => {
    const log = { [unitKey('A', '1 One')]: '2026-11-30' }
    const rows = dayReadings([A, B, C], ['c1', 'c2', 'c3'], log, '2026-12-01')
    // c1 and c2 are read; c3 is in A's second division and in B: A is in use.
    expect(rows).toHaveLength(1)
    expect(rows[0].reading).toBe('A')
    expect(sectionsLine(rows[0])).toBe('2 Two')
  })

  it('keeps a row ticked today in place, as read', () => {
    const before = dayReadings([A, B, C], ['c1', 'c3', 'c4'], {}, '2026-12-01')
    const log = withRowRead({}, before[0], '2026-12-01', true)
    const after = dayReadings([A, B, C], ['c1', 'c3', 'c4'], log, '2026-12-01')
    expect(after.map(r => r.reading)).toEqual(before.map(r => r.reading))
    expect(after[0].read).toBe(true)
    expect(after[1].read).toBe(false)
    expect(withRowRead(log, after[0], '2026-12-01', false)).toEqual({})
  })

  it('breaks a tie towards the reading in use, then the one covering more', () => {
    expect(dayReadings([C, A], ['c1', 'c2'], {}, '2026-12-01')[0].reading).toBe('A')
    const log = { [unitKey('C', 'Other')]: '2026-11-01' }
    const inUse: ExamReading = { ...C, sections: [...C.sections, { heading: 'Other', concepts: ['c9'] }] }
    expect(dayReadings([A, inUse], ['c1', 'c2'], log, '2026-12-01')[0].reading).toBe('C')
  })

  it('has no rows for a day with no routed concept', () => {
    expect(dayReadings([A], ['nowhere'], {}, '2026-12-01')).toEqual([])
    expect(dayReadings([], ['c1'], {}, '2026-12-01')).toEqual([])
  })
})

describe('the stored log and the view', () => {
  it('keeps only day-stamped keys', () => {
    expect(readLogFromStored({ 'A#1': '2026-12-01', 'B#2': 4, 'C#3': 'soon' })).toEqual({ 'A#1': '2026-12-01' })
    expect(readLogFromStored(null)).toEqual({})
    expect(readLogFromStored(['x'])).toEqual({})
  })

  it('reads the Learn concepts off a session view', () => {
    expect(learnConcepts({ steps: [{ kind: 'fix', items: [{ key: 'q1' }] }, { kind: 'learn', items: [{ key: 'c1' }, { key: 'c2' }] }] })).toEqual(['c1', 'c2'])
    expect(learnConcepts(null)).toEqual([])
  })
})

describe('virtual:reading-routes', () => {
  it('names only readings on the exam page, real divisions and syllabus concepts', () => {
    expect(Object.keys(routes).length).toBeGreaterThan(10)
    for (const [exam, readings] of Object.entries(routes)) {
      const page = examPages[`${exam}.md`]
      expect(page, exam).toBeDefined()
      const { markdown, entries } = extractSourceMaterial(page)
      const onShelf = new Set(entries.map(e => e.name.toLowerCase()))
      const linked = new Set(linkedNames(markdown).map(n => n.toLowerCase()))
      for (const r of readings) {
        expect(onShelf.has(r.name.toLowerCase()), `${exam}: ${r.name}`).toBe(true)
        expect(r.path.startsWith('Resources/'), r.path).toBe(true)
        for (const s of r.sections) {
          expect(headingSlug(s.heading), `${r.name}: ${s.heading}`).not.toBe('')
          expect(s.concepts.length).toBeGreaterThan(0)
          for (const c of s.concepts) expect(linked.has(c.toLowerCase()), `${exam}: ${c}`).toBe(true)
        }
      }
    }
  })

  it('leaves a reading the newest syllabus dropped out of Exam 6C', () => {
    const names = routes['Exam 6C (CAS)'].map(r => r.name)
    expect(names).toContain('CFAI')
    expect(names).not.toContain('Alberta Auto Reform')
  })

  it('routes most of the ready exams’ concepts', () => {
    // How many of each exam's concepts some reading covers. A floor, so a
    // change that loses routes fails; raise it as resource pages link more.
    // READING_ROUTES_MEASURE=1 prints every exam's count.
    const floors: Record<string, number> = {
      'Exam 5 (CAS)': 110,
      'Exam P-1 (SOA)': 55,
      'Exam FM-2 (SOA)': 50,
      'Exam 6C (CAS)': 110,
    }
    const report: string[] = []
    for (const [exam, readings] of Object.entries(routes)) {
      const { markdown } = extractSourceMaterial(examPages[`${exam}.md`])
      const routed = routedConcepts(readings)
      const all = new Set(linkedNames(markdown).map(n => n.toLowerCase()))
      report.push(`${exam}: ${routed.size} concepts routed of ${all.size} links, in ${readings.length} readings`)
      const floor = floors[exam]
      if (floor !== undefined) expect(routed.size, exam).toBeGreaterThanOrEqual(floor)
    }
    if (process.env.READING_ROUTES_MEASURE) console.log(report.join('\n'))
    expect(report.length).toBeGreaterThan(10)
  })
})
