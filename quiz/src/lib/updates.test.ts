import { existsSync, readdirSync, readFileSync } from 'fs'
import path from 'path'
import { fileURLToPath } from 'url'
import { describe, expect, it } from 'vitest'
import { deskPlace } from './viewTransition'
import { drawsOwnTopRow, placeOf, showsPlaceBar } from './places'
import {
  addedByExam, correctionWhere, readTile, readUpdate, tallyLine, updateFigures, updateMarkdown, updateNotes, weekLabel,
  type PageLookup, type UpdateCounts,
} from './updates'
import { updatePath } from './updatesPath'

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../../..')

const COUNTS: UpdateCounts = {
  week: '2026-12-21',
  through: '2026-12-27',
  corrected: [
    { path: 'Concepts/Mode.md', severity: 'major', exams: ['Exam P-1 (SOA)'] },
    { path: 'Exam 5 (CAS).md', severity: 'minor', exams: ['Exam 5 (CAS)'] },
    { path: 'questions/exam-5/cas5-2019s-q1.md', severity: 'minor', exams: ['Exam 5 (CAS)'] },
  ],
  added: { questions: 1200, readings: 1 },
  checked: { concepts: 1 },
  checkedNew: 0,
  exams: {
    'Exam 5 (CAS)': { added: { questions: 8 }, checked: {} },
    'Exam P-1 (SOA)': { added: { questions: 9, readings: 1 }, checked: { concepts: 1 } },
    'Exam FM-2 (SOA)': { added: {}, checked: { concepts: 1 } },
  },
}
const PAGES: PageLookup = {
  exists: () => true,
  question: () => ({ name: 'CAS Exam 5 Spring 2019, Question 1', to: '/wiki/question/cas5-2019s-q1' }),
}
const post = (introduction = 'Hello.') => readUpdate(`---
title: "More: exams"
summary: "One line."
tiles: FSA-CP311, CAS-6=6I
---

## Introduction

<!-- Yours. -->
${introduction}

## Lead

The lead.

## In the app

### Partly right {Pro}

Words.

\`\`\`marks
7/8 1 point
\`\`\`

## Corrected

### Exam 5 (CAS).md
- Before: B2 listed Friedland.
- Now: B2 lists ASOP 43.

### Concepts/Not Counted.md
- Before: x
- Now: y
`, COUNTS, PAGES)

describe('reading a post', () => {
  it('reads the words, the picture and the marks', () => {
    const p = post()
    expect(p).toMatchObject({ title: 'More: exams', summary: 'One line.', introduction: 'Hello.', lead: 'The lead.', draft: false })
    expect(p.tiles).toEqual([{ examKey: 'FSA-CP311', lines: ['CP', '311'] }, { examKey: 'CAS-6', lines: ['6I'] }])
    expect(p.items).toEqual([{ title: 'Partly right', pro: true, body: 'Words.', marks: [{ got: 7, of: 8, label: '1 point' }] }])
  })

  it('is a draft until the introduction is written', () => {
    expect(post('').draft).toBe(true)
  })

  it('puts the explained corrections first and leaves out one that wasn’t counted', () => {
    expect(post().corrected.map(c => [c.name, c.to, !!c.now])).toEqual([
      ['Exam 5 syllabus', '/wiki/exam/Exam+5+(CAS)', true],
      ['Mode', '/wiki/concept/Mode', false],
      ['CAS Exam 5 Spring 2019, Question 1', '/wiki/question/cas5-2019s-q1', false],
    ])
  })

  it('doesn’t link a page that is gone', () => {
    const gone = readUpdate('', COUNTS, { exists: () => false, question: () => null })
    expect(gone.corrected.map(c => c.to)).toEqual([undefined, undefined, undefined])
  })
})

describe('what the pages say', () => {
  it('writes the week, across months and years', () => {
    expect(weekLabel('2026-12-21')).toBe('Dec 21 – 27, 2026')
    expect(weekLabel('2026-11-30')).toBe('Nov 30 – Dec 6, 2026')
    expect(weekLabel('2026-12-28')).toBe('Dec 28, 2026 – Jan 3, 2027')
  })

  it('writes the figures and leaves out a zero', () => {
    expect(updateFigures(post())).toBe('3 corrected · 1,201 added · 1 fact checked')
    expect(updateFigures({ ...post(), corrected: [], checked: {} })).toBe('1,201 added')
    expect(tallyLine({ questions: 147, concepts: 5, readings: 1 })).toBe('147 questions, 5 concepts, 1 reading')
  })

  it('says which exams a concept is on, three at most', () => {
    const exams = ['Exam 6I (CAS)', 'Exam 6U (CAS)', 'Exam GI-302 (SOA)', 'Exam F2FIE (CIA)']
    expect(correctionWhere({ kind: 'concepts', exams })).toBe('Concept · Exams 6I, 6U, GI-302 and others')
    expect(correctionWhere({ kind: 'concepts', exams: exams.slice(0, 1) })).toBe('Concept · Exam 6I')
    expect(correctionWhere({ kind: 'concepts', exams: ['Exam ACIA-CAPSTONE (CIA)'] })).toBe('Concept · Exam ACIA Capstone')
    expect(correctionWhere({ kind: 'questions', exams })).toBe('Question')
  })

  it('narrows the notes to one exam', () => {
    expect(addedByExam(post()).map(e => e.name)).toEqual(['Exam P-1', 'Exam 5'])
    const five = updateNotes(post(), 'Exam 5 (CAS)')
    expect(five.corrected).toHaveLength(2)
    expect(five.exams.map(e => e.name)).toEqual(['Exam 5'])
    expect(updateNotes(post(), 'Exam 9 (CAS)')).toMatchObject({ corrected: [], added: {}, checked: {}, exams: [] })
  })

  it('writes the page a crawler reads', () => {
    const md = updateMarkdown(post())
    expect(md).toContain('Hello.')
    expect(md).toContain('[Mode](/wiki/concept/Mode)')
    expect(readTile('CIA-F1PC').lines).toEqual(['F1PC'])
  })
})

describe('where it is', () => {
  it('is a sheet over You, with a top row of its own', () => {
    for (const route of ['/updates', updatePath('2026-12-21')]) {
      expect(placeOf(route)).toBeNull()
      expect(showsPlaceBar(route)).toBe(false)
      expect(drawsOwnTopRow(route)).toBe(true)
      expect(deskPlace(route).tab).toBe(deskPlace('/you').tab)
    }
  })
})

describe('the vault’s posts', () => {
  const dir = path.join(ROOT, 'Updates')
  const weeks = readdirSync(dir).filter(f => f.endsWith('.md')).map(f => f.slice(0, -3))
  it.each(weeks)('%s reads whole', week => {
    const counts = JSON.parse(readFileSync(path.join(dir, `${week}.json`), 'utf8')) as UpdateCounts
    const markdown = readFileSync(path.join(dir, `${week}.md`), 'utf8')
    const p = readUpdate(markdown, counts, { exists: f => existsSync(path.join(ROOT, f)), question: () => null })
    expect(p.corrected).toHaveLength(counts.corrected.length)
    // Every correction written up was counted, and has both its lines.
    expect(p.corrected.filter(c => c.before && c.now)).toHaveLength((markdown.match(/^- Now: /gm) ?? []).length)
    for (const item of p.items) expect(item.body, item.title).not.toBe('')
  })
})
