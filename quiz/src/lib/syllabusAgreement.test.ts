// The app's syllabus and the publication gate count the same concepts.
//
// `parseExamSyllabus` is what the study plan books and readiness scores;
// `scripts/publication_readiness.py`'s `syllabus_concepts` is what G6 holds to
// a question. When they disagreed (the gate read numbered lines only), Exam 5's
// G6 passed while its plan booked *Insurer*, which no question can ask, every
// day for 80 days (docs/study-plan-exam5-journey.md §4.2).
import { describe, expect, it } from 'vitest'
import { execFileSync } from 'node:child_process'
import { readdirSync, readFileSync } from 'node:fs'
import { join } from 'node:path'
import { parseExamMetadata, parseExamSyllabus } from './wikiParser'

const root = join(__dirname, '../../..')
/** Per exam page: the name each syllabus concept is linked under → the concept page G6 reads. */
const gate = JSON.parse(execFileSync(
  'python3', [join(root, 'scripts/publication_readiness.py'), '--syllabus-concepts'],
  { encoding: 'utf8', maxBuffer: 16 * 1024 * 1024 },
)) as Record<string, Record<string, string>>

/** The concepts the app plans for a page, by the name each is linked under. */
function appConcepts(file: string): Set<string> {
  const md = readFileSync(join(root, file), 'utf8')
  const meta = parseExamMetadata(md)
  const syllabus = parseExamSyllabus(md, meta?.examId ?? '', meta?.examLabel ?? '', meta?.examTopic ?? '', file)
  const out = new Set<string>()
  for (const t of syllabus.topics) for (const c of t.concepts) out.add(c.name.split('#')[0]!.trim().toLowerCase())
  return out
}

/** A link with no concept page behind it is G2's ("no page"), not G6's. */
const conceptPages = new Set(readdirSync(join(root, 'Concepts')).map(f => f.replace(/\.md$/i, '').toLowerCase()))
const hasPage = (name: string) => conceptPages.has(name)

describe('the app and G6 read the same syllabus concepts', () => {
  it('reads every exam page in the catalogue', () => {
    expect(Object.keys(gate).length).toBeGreaterThan(50)
  })

  it.each(Object.keys(gate))('%s', file => {
    const app = appConcepts(file)
    const g6 = new Set(Object.keys(gate[file]!).map(n => n.toLowerCase()))
    expect([...app].filter(n => !g6.has(n) && hasPage(n)).sort(), 'counted by the app, not by G6').toEqual([])
    expect([...g6].filter(n => !app.has(n)).sort(), 'counted by G6, not by the app').toEqual([])
  })
})
