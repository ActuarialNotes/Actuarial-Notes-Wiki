import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { readdirSync, readFileSync } from 'fs'
import path from 'path'
import { fileURLToPath } from 'url'
import {
  creditedLinks,
  creditedLinksFor,
  conceptCredits,
  FULL_CREDIT,
  HALF_CREDIT,
  MIN_MAIN_QUESTIONS,
  laterAnswer,
  pointsEarned,
  linkKey,
  localAnsweredAt,
  mainConceptLink,
  mainConceptsByExam,
  noteLocalAnswered,
  practisedConcepts,
  practiseQuery,
  pruneSeen,
  withCreditedLinks,
  pointsForConcepts,
  practisedSet,
  creditShort,
  creditWords,
} from './masteryCredit'
import { parseAllQuestions } from './questionParser'

const DAY = 24 * 60 * 60 * 1000

function q(id: string, topic: string, links: string[], extra: { exam?: string; off_syllabus?: boolean } = {}) {
  return { id, exam: extra.exam ?? 'Exam 5', topic, wiki_link: links.map(l => `Concepts/${l.replace(/ /g, '+')}`), off_syllabus: extra.off_syllabus }
}

describe('linkKey', () => {
  it('reads a vault link, a bare name and a wiki link alike', () => {
    expect(linkKey('Concepts/Bayes+Theorem')).toBe('bayes theorem')
    expect(linkKey('Bayes Theorem.md')).toBe('bayes theorem')
    expect(linkKey('[[Bayes Theorem|Bayes]]')).toBe('bayes theorem')
  })
})

describe('mainConceptLink', () => {
  it('is the link its topic names, wherever it is listed', () => {
    expect(mainConceptLink(q('a', 'Severity', ['Frequency', 'Severity']))).toBe('Concepts/Severity')
  })

  it('is the first link when the topic names none', () => {
    expect(mainConceptLink(q('a', 'Risk Management', ['Reinsurance', 'Business Risk']))).toBe('Concepts/Reinsurance')
  })

  it('is nothing for an untagged question', () => {
    expect(mainConceptLink(q('a', 'x', []))).toBeNull()
  })
})

describe('creditedLinksFor', () => {
  const bank = [
    q('a', 'Pure Premium', ['Pure Premium', 'Frequency', 'Exposure Base']),
    q('b', 'Frequency', ['Frequency', 'Severity']),
    q('c', 'Off', ['Exposure Base'], { off_syllabus: true }),
  ]
  const mains = mainConceptsByExam(bank)

  it('credits the main concept and the tagged concepts few questions mainly test', () => {
    // Frequency is the main concept of b alone, fewer than MIN_MAIN_QUESTIONS,
    // so a's answer credits it too; Exposure Base is the main concept only of a
    // question kept off the syllabus.
    expect(creditedLinksFor(bank[0], mains)).toEqual(['Concepts/Pure+Premium', 'Concepts/Frequency', 'Concepts/Exposure+Base'])
    expect(creditedLinksFor(bank[1], mains)).toEqual(['Concepts/Frequency', 'Concepts/Severity'])
  })

  it('leaves alone a tagged concept enough questions mainly test', () => {
    const many = Array.from({ length: MIN_MAIN_QUESTIONS }, (_, i) => q(`f${i}`, 'Frequency', ['Frequency']))
    const withMany = [...bank, ...many]
    expect(creditedLinksFor(bank[0], mainConceptsByExam(withMany))).toEqual(['Concepts/Pure+Premium', 'Concepts/Exposure+Base'])
  })

  it('reads each bank on its own', () => {
    const other = q('d', 'Severity', ['Severity', 'Frequency'], { exam: 'Exam P' })
    const both = mainConceptsByExam([...bank, other])
    // On Exam P nothing mainly tests Frequency.
    expect(creditedLinksFor(other, both)).toEqual(['Concepts/Severity', 'Concepts/Frequency'])
  })

  it('falls back to every link for a question the bank did not annotate', () => {
    expect(creditedLinks({ wiki_link: ['x', 'y'] })).toEqual(['x', 'y'])
    expect(creditedLinks({ wiki_link: ['x', 'y'], credited: ['x'] })).toEqual(['x'])
  })
})

describe('conceptCredits', () => {
  const question = { wiki_link: ['Concepts/Bayes+Theorem', 'Concepts/Conditional+Probability', 'Concepts/Bayes+Theorem'], credited: ['Concepts/Bayes+Theorem'] }

  it('gives a full point to the credited links and half to the rest, each once', () => {
    expect(conceptCredits(question)).toEqual([
      { link: 'Concepts/Bayes+Theorem', credit: FULL_CREDIT },
      { link: 'Concepts/Conditional+Probability', credit: HALF_CREDIT },
    ])
  })

  it('gives a full point to a practised concept', () => {
    const credits = conceptCredits(question, practisedConcepts('?practise=Conditional%20Probability'))
    expect(credits.every(c => c.credit === FULL_CREDIT)).toBe(true)
  })
})

describe('pointsEarned', () => {
  it('gives the share of the credit the answer earned, to the nearest half', () => {
    const at = (credit: number) => [1, 7 / 8, 0.75, 0.5, 0.25, 0.24, 0].map(score => pointsEarned(credit, score))
    expect(at(1)).toEqual([1, 1, 1, 0.5, 0.5, 0, 0])
    expect(at(0.5)).toEqual([0.5, 0.5, 0.5, 0.5, 0, 0, 0])
  })

  it('keeps a sum of parts a hair under a half on it', () => {
    expect(pointsEarned(1, 0.75 - 1e-12)).toBe(1)
  })
})

describe('practisedConcepts', () => {
  it('reads every practise and concept param, and round-trips practiseQuery', () => {
    const query = `?topic=P${practiseQuery(['Bayes Theorem', 'Concepts/Conditional+Probability'])}&concept=Expected%20Value`
    const keys = practisedConcepts(query)
    expect(keys.has(linkKey('Bayes Theorem'))).toBe(true)
    expect(keys.has(linkKey('Concepts/Conditional+Probability'))).toBe(true)
    expect(keys.has(linkKey('Expected Value'))).toBe(true)
    expect(keys.size).toBe(3)
  })

  it('practises nothing on an address with none', () => {
    expect(practisedConcepts('?topic=P').size).toBe(0)
  })
})

describe("this browser's record", () => {
  beforeEach(() => {
    const store = new Map<string, string>()
    vi.stubGlobal('localStorage', {
      getItem: (k: string) => store.get(k) ?? null,
      setItem: (k: string, v: string) => { store.set(k, v) },
      removeItem: (k: string) => { store.delete(k) },
      clear: () => store.clear(),
    })
  })
  afterEach(() => vi.unstubAllGlobals())

  it('keeps each owner apart and forgets answers outside the window', () => {
    const now = new Date('2026-12-01T12:00:00Z')
    noteLocalAnswered('u1', ['q1'], new Date(now.getTime() - 30 * DAY))
    noteLocalAnswered('u1', ['q2'], now)
    noteLocalAnswered('', ['q3'], now)
    expect([...localAnsweredAt('u1').keys()]).toEqual(['q2'])
    expect([...localAnsweredAt('').keys()]).toEqual(['q3'])
  })

  it('prunes and compares answer times', () => {
    const now = new Date('2026-12-01T12:00:00Z')
    expect(pruneSeen({ a: '2026-11-30T00:00:00.000Z', b: '2026-10-01T00:00:00.000Z' }, now)).toEqual({ a: '2026-11-30T00:00:00.000Z' })
    expect(laterAnswer('2026-11-01', '2026-11-02')).toBe('2026-11-02')
    expect(laterAnswer(undefined, '2026-11-02')).toBe('2026-11-02')
  })
})

// The bank itself: every served question credits something, and every concept
// a bank tags can be moved by some question in it — the rule must not strand a
// concept at New the way the hard-question gate on Level 3 once did.
describe('the question bank', () => {
  const root = path.join(path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../../..'), 'questions')
  const raw: string[] = []
  for (const dir of readdirSync(root, { withFileTypes: true })) {
    if (!dir.isDirectory()) continue
    for (const f of readdirSync(path.join(root, dir.name))) {
      if (f.endsWith('.md')) raw.push(readFileSync(path.join(root, dir.name, f), 'utf-8'))
    }
  }
  const bank = parseAllQuestions(raw).filter(x => !x.off_syllabus)

  it('annotates every question when it is parsed', () => {
    expect(bank.every(x => Array.isArray(x.credited))).toBe(true)
    const tagged = bank.filter(x => x.wiki_link.length > 0)
    expect(tagged.filter(x => x.credited!.length === 0).map(x => x.id)).toEqual([])
  })

  it('leaves no tagged concept that no answer can move', () => {
    const stranded: string[] = []
    const byExam = new Map<string, { tagged: Set<string>; credited: Set<string> }>()
    for (const x of bank) {
      const e = byExam.get(x.exam) ?? { tagged: new Set(), credited: new Set() }
      byExam.set(x.exam, e)
      for (const l of x.wiki_link) e.tagged.add(linkKey(l))
      for (const l of x.credited!) e.credited.add(linkKey(l))
    }
    for (const [exam, e] of byExam) for (const c of e.tagged) if (!e.credited.has(c)) stranded.push(`${exam}: ${c}`)
    expect(stranded).toEqual([])
  })

  it('credits fewer concepts than are tagged', () => {
    const tagged = bank.reduce((n, x) => n + x.wiki_link.length, 0)
    const credited = bank.reduce((n, x) => n + x.credited!.length, 0)
    expect(credited).toBeLessThan(tagged)
    // withCreditedLinks is what parseAllQuestions applies.
    expect(withCreditedLinks(bank)[0].credited).toEqual(bank[0].credited)
  })
})

describe('pointsForConcepts', () => {
  const q = { wiki_link: ['Concepts/Life+Annuity', 'Concepts/Continuous+Annuity'], credited: ['Concepts/Life+Annuity'] }
  it('gives the main concept a full point and a side tag half', () => {
    expect(pointsForConcepts(q, ['Continuous Annuity'])).toEqual([{ concept: 'Continuous Annuity', credit: 0.5 }])
    expect(pointsForConcepts(q, ['life annuity'])).toEqual([{ concept: 'life annuity', credit: 1 }])
  })
  it('gives a practised concept a full point', () => {
    expect(pointsForConcepts(q, ['Continuous Annuity'], practisedSet(['Continuous Annuity'])))
      .toEqual([{ concept: 'Continuous Annuity', credit: 1 }])
  })
  it('leaves out a concept the question is not tagged with', () => {
    expect(pointsForConcepts(q, ['Bayes Theorem'])).toEqual([])
  })
  it('words a credit', () => {
    expect(creditShort(1)).toBe('+1 pt')
    expect(creditShort(0.5)).toBe('+½ pt')
    expect(creditWords(0.5)).toBe('half a point')
  })
})
