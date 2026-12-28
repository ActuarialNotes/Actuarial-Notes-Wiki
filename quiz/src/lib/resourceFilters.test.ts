import { describe, expect, it } from 'vitest'
import type { WikiIndexItem } from './wikiIndex'
import {
  searchResources,
  resourceQueryFromParams,
  resourceQueryToParams,
  ALL_EXAMS,
  shelfExams,
  emptyResourceFacets,
  filterResources,
  hasResourceFilters,
  resourceFacetOptions,
  resourceFacetValues,
  resourceFacetsFromParams,
  resourceFacetsToParams,
  toggleResourceFacet,
  type ResourceFacetSelection,
} from './resourceFilters'

function doc(name: string, extra: Partial<WikiIndexItem> = {}): WikiIndexItem {
  return { category: 'document', name, path: `Resources/Books/${name}.md`, ...extra }
}

const SHELF: WikiIndexItem[] = [
  doc('Ross', { exams: ['Exam P-1'], publisher: 'Pearson', year: 2019 }),
  doc('Werner', { exams: ['Exam 5'], publisher: 'Casualty Actuarial Society', year: 2016 }),
  doc('Friedland', { exams: ['Exam 5', 'Exam 7'], publisher: 'Casualty Actuarial Society', year: 2010 }),
  doc('Marshall', { exams: ['Exam 7'], publisher: 'Institute of Actuaries of Australia', year: 2008 }),
  doc('MCT Guideline', { exams: ['Exam 6C'], publisher: 'Office of the Superintendent of Financial Institutions', year: 2023 }),
  // A page that names no publisher, no year and no exam.
  doc('Reference sheet'),
]

function select(partial: Partial<Record<keyof ResourceFacetSelection, string[]>>): ResourceFacetSelection {
  return {
    exam: new Set(partial.exam ?? []),
    publisher: new Set(partial.publisher ?? []),
    year: new Set(partial.year ?? []),
    topic: new Set(partial.topic ?? []),
  }
}

const names = (items: WikiIndexItem[]) => items.map(i => i.name)

describe('resourceFacetValues', () => {
  it('reads the exams, the publisher and the year off the index item', () => {
    expect(resourceFacetValues(SHELF[2], 'exam')).toEqual(['Exam 5', 'Exam 7'])
    expect(resourceFacetValues(SHELF[2], 'publisher')).toEqual(['Casualty Actuarial Society'])
    expect(resourceFacetValues(SHELF[2], 'year')).toEqual(['2010'])
  })

  it('files a page that says nothing under nothing', () => {
    for (const facet of ['exam', 'publisher', 'year'] as const) {
      expect(resourceFacetValues(SHELF[5], facet)).toEqual([])
    }
    expect(resourceFacetValues(doc('Blank publisher', { publisher: '  ' }), 'publisher')).toEqual([])
  })
})

describe('filterResources', () => {
  it('keeps the whole shelf when nothing is chosen', () => {
    expect(filterResources(SHELF, emptyResourceFacets())).toEqual(SHELF)
  })

  it('ORs the choices within a facet', () => {
    expect(names(filterResources(SHELF, select({ exam: ['Exam P-1', 'Exam 7'] })))).toEqual(['Ross', 'Friedland', 'Marshall'])
  })

  it('ANDs the facets together', () => {
    const chosen = select({ exam: ['Exam 5'], publisher: ['Casualty Actuarial Society'], year: ['2016'] })
    expect(names(filterResources(SHELF, chosen))).toEqual(['Werner'])
  })

  it('leaves out a resource that names nothing once its facet is filtered', () => {
    expect(names(filterResources(SHELF, select({ year: ['2019'] })))).toEqual(['Ross'])
  })
})

describe('resourceFacetOptions', () => {
  it('lists exams in ladder order, publishers by name and years newest first', () => {
    const none = emptyResourceFacets()
    expect(resourceFacetOptions(SHELF, 'exam', none).map(o => o.value)).toEqual(['Exam P-1', 'Exam 5', 'Exam 6C', 'Exam 7'])
    expect(resourceFacetOptions(SHELF, 'publisher', none).map(o => o.value)).toEqual([
      'Casualty Actuarial Society',
      'Institute of Actuaries of Australia',
      'Office of the Superintendent of Financial Institutions',
      'Pearson',
    ])
    expect(resourceFacetOptions(SHELF, 'year', none).map(o => o.value)).toEqual(['2023', '2019', '2016', '2010', '2008'])
  })

  it('counts each option with the other facets applied, not its own', () => {
    const chosen = select({ exam: ['Exam 5'] })
    // Exam's own options are still counted over the whole shelf, so a second exam can be added.
    expect(resourceFacetOptions(SHELF, 'exam', chosen).find(o => o.value === 'Exam 7')?.count).toBe(2)
    // Publisher's are counted over Exam 5's readings alone.
    expect(resourceFacetOptions(SHELF, 'publisher', chosen)).toEqual([
      { value: 'Casualty Actuarial Society', label: 'Casualty Actuarial Society', count: 2 },
    ])
  })

  it('keeps a chosen value listed when the other facets leave nothing under it', () => {
    const chosen = select({ publisher: ['Pearson'], year: ['2008'] })
    expect(resourceFacetOptions(SHELF, 'publisher', chosen)).toEqual([
      { value: 'Institute of Actuaries of Australia', label: 'Institute of Actuaries of Australia', count: 1 },
      { value: 'Pearson', label: 'Pearson', count: 0 },
    ])
  })
})

describe('the selection', () => {
  it('toggles a value in and out of one facet only', () => {
    const once = toggleResourceFacet(emptyResourceFacets(), 'year', '2019')
    expect([...once.year]).toEqual(['2019'])
    expect(hasResourceFilters(once)).toBe(true)
    const twice = toggleResourceFacet(once, 'year', '2019')
    expect(twice.year.size).toBe(0)
    expect(hasResourceFilters(twice)).toBe(false)
  })

  it('round-trips through the URL, keeping parameters that are not its own', () => {
    const chosen = select({ exam: ['Exam 6C', 'Exam 7'], publisher: ["O'Reilly Media"], year: ['2023'] })
    const params = resourceFacetsToParams(chosen, new URLSearchParams('q=keep&year=1999'))
    expect(params.get('q')).toBe('keep')
    expect(params.getAll('year')).toEqual(['2023'])
    const back = resourceFacetsFromParams(new URLSearchParams(params.toString()))
    expect(back).toEqual(chosen)
  })

  it('reads an empty or unknown query as no filter', () => {
    expect(resourceFacetsFromParams(new URLSearchParams('exam=&sort=year'))).toEqual(emptyResourceFacets())
  })
})

describe('the exams the shelf shows', () => {
  it('are the address\'s, then the exam in focus, then every exam', () => {
    expect(shelfExams(new Set(['Exam 7']), 'Exam P-1')).toEqual({ exams: new Set(['Exam 7']), all: false, fromFocus: false })
    expect(shelfExams(new Set(), 'Exam P-1')).toEqual({ exams: new Set(['Exam P-1']), all: false, fromFocus: true })
    expect(shelfExams(new Set(), null)).toEqual({ exams: new Set(), all: true, fromFocus: false })
  })

  it('are every exam when the address says all, whatever is in focus', () => {
    expect(shelfExams(new Set([ALL_EXAMS]), 'Exam P-1')).toEqual({ exams: new Set(), all: true, fromFocus: false })
  })

  it('keep an exam\'s regions together', () => {
    expect(shelfExams(new Set(['Exam 6C', 'Exam 6U']), null).exams).toEqual(new Set(['Exam 6C', 'Exam 6U']))
  })
})

describe('searchResources', () => {
  const shelf = [
    { name: 'Financial Mathematics for Actuaries', author: 'Wai-Sum Chan, Yiu-Kuen Tse', publisher: 'World Scientific', year: 2022 },
    { name: 'Financial Mathematics: Theory and Practice', author: 'Robert L. Brown, Steve Kopp', publisher: 'ACTEX Learning', year: 2024 },
    { name: 'Interest Theory', author: 'James W. Daniel', publisher: 'SOA', year: 2008 },
  ]
  const id = <T,>(x: T) => x

  it('keeps the shelf as it is for a blank query', () => {
    expect(searchResources(shelf, '  ', id)).toEqual(shelf)
  })

  it('matches on the title, the authors and the publisher', () => {
    expect(searchResources(shelf, 'interest', id).map(r => r.name)).toEqual(['Interest Theory'])
    expect(searchResources(shelf, 'kopp', id).map(r => r.name)).toEqual(['Financial Mathematics: Theory and Practice'])
    expect(searchResources(shelf, 'world scientific', id).map(r => r.name)).toEqual(['Financial Mathematics for Actuaries'])
    expect(searchResources(shelf, 'nothing like it', id)).toEqual([])
  })

  it('rides the address as q', () => {
    const params = resourceQueryToParams(' kopp ', new URLSearchParams('exam=Exam+FM-2'))
    expect(params.toString()).toBe('exam=Exam+FM-2&q=kopp')
    expect(resourceQueryFromParams(params)).toBe('kopp')
    expect(resourceQueryToParams('', params).toString()).toBe('exam=Exam+FM-2')
  })
})

describe('the Topic filter', () => {
  const LIBRARY: WikiIndexItem[] = [
    doc('Flood market', { publisher: 'Insurance Bureau of Canada', year: 2026, topics: ['Climate change'] }),
    doc('AI survey', { publisher: 'EIOPA', year: 2026, topics: ['Artificial intelligence'] }),
    doc('Both', { year: 2025, topics: ['Climate change', 'Artificial intelligence'] }),
    doc('Werner', { exams: ['Exam 5'], year: 2016 }),
  ]

  it('keeps the pages filed under any chosen topic, and files an unfiled page under none', () => {
    expect(names(filterResources(LIBRARY, select({ topic: ['Climate change'] })))).toEqual(['Flood market', 'Both'])
    expect(names(filterResources(LIBRARY, select({ topic: ['Climate change', 'Artificial intelligence'] })))).toEqual(['Flood market', 'AI survey', 'Both'])
    expect(resourceFacetValues(LIBRARY[3], 'topic')).toEqual([])
  })

  it('offers the topics in the list’s order, counted with the other filters applied', () => {
    expect(resourceFacetOptions(LIBRARY, 'topic', select({ year: ['2026'] }))).toEqual([
      { value: 'Climate change', label: 'Climate change', count: 1 },
      { value: 'Artificial intelligence', label: 'Artificial intelligence', count: 1 },
    ])
  })

  it('rides the address as ?topic=', () => {
    const params = resourceFacetsToParams(select({ topic: ['Climate change'] }))
    expect(params.toString()).toBe('topic=Climate+change')
    expect([...resourceFacetsFromParams(params).topic]).toEqual(['Climate change'])
    expect(hasResourceFilters(select({ topic: ['Climate change'] }))).toBe(true)
  })
})
