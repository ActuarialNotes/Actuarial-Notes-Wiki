import { describe, it, expect } from 'vitest'
import { readdirSync } from 'node:fs'
import { resolve } from 'node:path'
import { isSyllabusPage } from './wikiParser'
import { examDisplayName, fromSlug, headingSlug, hrefToEntryRef, isNonExamRequirement, pathToEntryRef, renamedSyllabusPage, requirementDisplayName, studyGuidesSection, toSlug, RESOURCES_ROUTE, FROM_SEARCH, remembersWikiPlace } from './wikiRoutes'

describe('syllabus page names', () => {
  it('reads an exam page and a non-exam requirement\'s page as syllabus pages', () => {
    for (const name of ['Exam P-1 (SOA).md', 'Exam ACIA-CAPSTONE (CIA)', 'VEE-MS (SOA).md', 'PC-M1 (CIA)', 'DISC-DA (CAS)']) {
      expect(isSyllabusPage(name)).toBe(true)
      expect(pathToEntryRef(name)?.kind).toBe('exam')
    }
    for (const name of ['Canadian Institute of Actuaries (CIA).md', 'README.md', 'Concepts/Probability.md']) {
      expect(isSyllabusPage(name)).toBe(false)
    }
  })

  it('files only an exam under "Exam"', () => {
    const root = resolve(__dirname, '../../..')
    const pages = readdirSync(root).filter(f => f.endsWith('.md') && isSyllabusPage(f))
    for (const page of pages) {
      const id = page.replace(/^Exam /, '').replace(/ \((?:SOA|CAS|CIA)\)\.md$/, '')
      expect(page.startsWith('Exam '), page).toBe(!isNonExamRequirement(id))
    }
  })

  it('sends an old file name to the page it was renamed to', () => {
    expect(renamedSyllabusPage('Exam VEE-MS (SOA)')).toBe('VEE-MS (SOA)')
    expect(renamedSyllabusPage('Exam PC-M1 (CIA).md')).toBe('PC-M1 (CIA)')
    expect(renamedSyllabusPage('Exam P-1 (SOA)')).toBeNull()
    expect(renamedSyllabusPage('VEE-MS (SOA)')).toBeNull()
  })
})

describe('requirementDisplayName', () => {
  it('titles a non-exam requirement without "Exam"', () => {
    expect(requirementDisplayName('VEE-MS (SOA).md')).toBe('VEE-MS')
    expect(requirementDisplayName('COP (CAS).md')).toBe('COP')
    expect(requirementDisplayName('DISC-DA (CAS)')).toBe('DISC-DA')
    expect(requirementDisplayName('ATPA (SOA).md')).toBe('ATPA')
    expect(requirementDisplayName('DMAC (SOA).md')).toBe('DMAC')
  })

  it('names a CIA module the way the CIA does', () => {
    expect(requirementDisplayName('PC-M1 (CIA).md')).toBe('PC Module 1')
    expect(requirementDisplayName('ACIA-M2 (CIA).md')).toBe('ACIA Module 2')
    expect(requirementDisplayName('Exam F1PC (CIA).md')).toBe('Exam F1PC')
    expect(requirementDisplayName('Exam ACIA-CAPSTONE (CIA).md')).toBe('ACIA Capstone Exam')
  })

  it('leaves an exam its "Exam"', () => {
    expect(requirementDisplayName('Exam MAS-I (CAS).md')).toBe('Exam MAS-I')
    expect(requirementDisplayName('Exam PA (SOA).md')).toBe('Exam PA')
    expect(requirementDisplayName('Exam PCPA (CAS).md')).toBe('Exam PCPA')
    expect(requirementDisplayName('Exam 6I (CAS).md')).toBe('Exam 6I')
  })

  it('knows a requirement by its exact id, not a prefix', () => {
    expect(isNonExamRequirement('APC')).toBe(true)
    expect(isNonExamRequirement('PA')).toBe(false)
    expect(isNonExamRequirement('FAM')).toBe(false)
  })
})

describe('examDisplayName', () => {
  it('drops the examining-body suffix', () => {
    expect(examDisplayName('Exam P-1 (SOA)')).toBe('Exam P-1')
    expect(examDisplayName('Exam FM-2 (SOA)')).toBe('Exam FM-2')
    expect(examDisplayName('Exam MAS-I (CAS)')).toBe('Exam MAS-I')
    expect(examDisplayName('Exam 5 (CAS)')).toBe('Exam 5')
  })

  it('drops a .md extension too', () => {
    expect(examDisplayName('Exam MAS-II (CAS).md')).toBe('Exam MAS-II')
  })

  // The exam pages' own `# ` headings go through this too, and they aren't all
  // spelled like the file name — "MAS-I (CAS)" carried no "Exam " prefix.
  it('drops the suffix off a heading that omits the Exam prefix', () => {
    expect(examDisplayName('MAS-I (CAS)')).toBe('MAS-I')
    expect(examDisplayName('P-1 (SOA)')).toBe('P-1')
  })

  it('leaves a name without the suffix alone', () => {
    expect(examDisplayName('Exam 5')).toBe('Exam 5')
    expect(examDisplayName('Exam GI 101')).toBe('Exam GI 101')
  })

  it('keeps parenthetical text that is not an examining body', () => {
    expect(examDisplayName('Exam PA (Predictive Analytics)')).toBe('Exam PA (Predictive Analytics)')
  })
})

describe('studyGuidesSection', () => {
  it('puts the exam ladder and the pages read from it under Exams', () => {
    expect(studyGuidesSection('/wiki')).toBe('exams')
    expect(studyGuidesSection('/wiki/')).toBe('exams')
    expect(studyGuidesSection('/wiki/exam/Exam+P-1+(SOA)')).toBe('exams')
    expect(studyGuidesSection('/wiki/concept/Expected+Value')).toBe('exams')
  })

  it('puts the shelf and a resource page under Resources', () => {
    expect(studyGuidesSection(RESOURCES_ROUTE)).toBe('resources')
    expect(studyGuidesSection('/wiki/resources/')).toBe('resources')
    expect(studyGuidesSection('/wiki/resource/Basic+Ratemaking+(Werner+-+2016)')).toBe('resources')
  })

  it('is null outside the tab', () => {
    expect(studyGuidesSection('/')).toBeNull()
    expect(studyGuidesSection('/wikipedia')).toBeNull()
    expect(studyGuidesSection('/project')).toBeNull()
  })
})

describe('slugs', () => {
  it('closes the bracket an app cut off the end of a pasted link', () => {
    for (const slug of ['Exam+P-1+(SOA', 'Exam+P-1+%28SOA', 'Exam+P-1+(SOA)', 'Exam+P-1+%28SOA%29']) {
      expect(fromSlug(slug)).toBe('Exam P-1 (SOA)')
    }
  })

  it('leaves every page name in the vault as it is', () => {
    const root = resolve(__dirname, '../../..')
    const names = ['', 'Concepts', 'Resources', 'Guides']
      .flatMap(dir => readdirSync(resolve(root, dir), { recursive: dir !== '', encoding: 'utf8' }))
      .filter(f => f.endsWith('.md'))
      .map(f => f.split('/').pop()!.slice(0, -3))
    expect(names.length).toBeGreaterThan(500)
    for (const name of names) expect(fromSlug(toSlug(name))).toBe(name)
  })
})

describe('heading links', () => {
  it('slugs a heading, dropping its math', () => {
    expect(headingSlug('The multiplication principle')).toBe('the-multiplication-principle')
    expect(headingSlug('Arranging all $n$ objects')).toBe('arranging-all-objects')
  })

  it('keeps a [[Page#Heading]] target as the page plus its heading', () => {
    expect(hrefToEntryRef('Combinatorics#The multiplication principle')).toEqual({
      kind: 'concept',
      name: 'Combinatorics',
      heading: 'the-multiplication-principle',
    })
    expect(hrefToEntryRef('/wiki/concept/Combinatorics#the-multiplication-principle')).toEqual({
      kind: 'concept',
      name: 'Combinatorics',
      heading: 'the-multiplication-principle',
    })
  })

  it('reads #repeat as no heading', () => {
    expect(hrefToEntryRef('/wiki/concept/Event#repeat')).toEqual({ kind: 'concept', name: 'Event' })
  })
})

describe('the page Learn remembers', () => {
  it('does not remember a question\'s page or a page opened as a search result', () => {
    expect(remembersWikiPlace('/wiki/question/p-006', null)).toBe(false)
    expect(remembersWikiPlace('/wiki/resource/Basic+Ratemaking', FROM_SEARCH)).toBe(false)
    expect(remembersWikiPlace('/wiki/resource/Basic+Ratemaking', null)).toBe(true)
    expect(remembersWikiPlace('/wiki/exam/Exam+P-1+(SOA)', { restoreScroll: true })).toBe(true)
  })
})
