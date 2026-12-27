// What an answer is worth to each concept it is tagged with
// (docs/concept-learning-progression.md, "What an answer counts for").
//
// A level is a number of points (lib/mastery.ts). A question is tagged with
// every concept it touches — two to six of them, as often as not — but it
// mainly tests one: the concept its `topic` names, else its first link (4,339
// of the bank's 4,426 questions list their topic first). A right answer gives a
// full point to that concept, to any tagged concept that fewer than
// MIN_MAIN_QUESTIONS questions in the same bank mainly test (more than half of
// the tagged concepts are never a question's main one, and would otherwise
// climb on half points alone), and to the concept the reader chose to practise
// (`practisedConcepts`). Every other tagged concept gets half a point. An
// answer that earned part of its question's marks gives that share of the
// points, to the nearest half (`pointsEarned`). A miss is an answer that earned
// no points, and counts only where a right answer would have given a full point.
//
// When a question was last answered doesn't matter (2026-12-19): one level a
// day and the points pace the ladder. The browser still keeps when each
// question was last answered, for Today's draw to reach for older questions
// first (lib/sessionDraw.ts).
//
// A question with lettered parts has a main concept per part as well
// (lib/partCredit.ts): each part's main concept is mainly tested by the
// question too, and earns its points by that part's own marks
// (`conceptAnswers`).
//
// Nothing here is written into a question file — that would put every fact
// check out of date (docs/verification.md, P4). The full-credit links are
// worked out when the bank is parsed (`withCreditedLinks`) and carried on the
// question as `credited`.

import { gradedParts, questionCredit, shareEarned, type GradedPart, type Question, type SelfGrade } from './parser'

/** How long the browser keeps when a question was last answered. */
export const FRESH_LOOKBACK_DAYS = 14

/** A right answer's worth to the concept it mainly tests, and to the practised concept. */
export const FULL_CREDIT = 1
/** A right answer's worth to any other concept the question is tagged with. */
export const HALF_CREDIT = 0.5

/** A concept mainly tested by fewer questions than this gets a full point from every question tagged with it. */
export const MIN_MAIN_QUESTIONS = 5

const MS_PER_DAY = 24 * 60 * 60 * 1000

interface CreditSource {
  exam: string
  topic: string
  wiki_link: readonly string[]
  off_syllabus?: boolean
  no_solution?: boolean
  credited?: readonly string[]
  partMains?: Readonly<Record<string, string>>
}

/** A link's concept name, lower-cased: `Concepts/Bayes+Theorem` → `bayes theorem`. */
export function linkKey(link: string): string {
  const clean = link.replace(/\+/g, ' ').replace(/\.md$/i, '').replace(/^\[\[|\]\]$/g, '')
  return (clean.split('|')[0].split('/').filter(Boolean).pop() ?? '').trim().toLowerCase()
}

/** The link to the concept a question mainly tests: the one its topic names, else the first. */
export function mainConceptLink(q: Pick<CreditSource, 'topic' | 'wiki_link'>): string | null {
  if (q.wiki_link.length === 0) return null
  const topic = q.topic.trim().toLowerCase()
  return q.wiki_link.find(link => linkKey(link) === topic) ?? q.wiki_link[0]
}

/**
 * The links a question mainly tests: its main concept, then each lettered
 * part's main concept (lib/partCredit.ts), each concept once.
 */
export function mainConceptLinks(q: Pick<CreditSource, 'topic' | 'wiki_link' | 'partMains'>): string[] {
  const main = mainConceptLink(q)
  if (!main) return []
  const out = new Map<string, string>([[linkKey(main), main]])
  for (const link of Object.values(q.partMains ?? {})) if (!out.has(linkKey(link))) out.set(linkKey(link), link)
  return [...out.values()]
}

/**
 * Each bank's main concepts, by exam label: how many questions served from it
 * mainly test each concept. A question kept off the syllabus, or with no answer
 * yet, is never served, so it counts for nothing.
 */
export function mainConceptsByExam(questions: readonly CreditSource[]): Map<string, Map<string, number>> {
  const byExam = new Map<string, Map<string, number>>()
  for (const q of questions) {
    if (q.off_syllabus || q.no_solution) continue
    const mains = mainConceptLinks(q)
    if (mains.length === 0) continue
    let counts = byExam.get(q.exam)
    if (!counts) byExam.set(q.exam, (counts = new Map()))
    for (const link of mains) {
      const key = linkKey(link)
      counts.set(key, (counts.get(key) ?? 0) + 1)
    }
  }
  return byExam
}

/**
 * The links a right answer on `q` gives a full point: its main concept, each
 * lettered part's, and every other tagged concept that fewer than MIN_MAIN_QUESTIONS questions in
 * its bank mainly test.
 * In the question's own order, each concept once.
 */
export function creditedLinksFor(q: CreditSource, mainByExam: ReadonlyMap<string, ReadonlyMap<string, number>>): string[] {
  const own = new Set(mainConceptLinks(q).map(linkKey))
  if (own.size === 0) return []
  const mains = mainByExam.get(q.exam)
  const seen = new Set<string>()
  const out: string[] = []
  for (const link of q.wiki_link) {
    const key = linkKey(link)
    if (!key || seen.has(key)) continue
    if (own.has(key) || (mains?.get(key) ?? 0) < MIN_MAIN_QUESTIONS) {
      seen.add(key)
      out.push(link)
    }
  }
  return out
}

/** The bank with each question's credited links worked out. Returns new objects. */
export function withCreditedLinks<T extends CreditSource>(questions: readonly T[]): T[] {
  const mainByExam = mainConceptsByExam(questions)
  return questions.map(q => ({ ...q, credited: creditedLinksFor(q, mainByExam) }))
}

/**
 * The links a right answer on `q` gives a full point. A question made outside the parsed bank
 * (a Tutor part, a session saved before this rule) carries no `credited`, and
 * credits what it is tagged with: the Tutor already tags a part with only the
 * part's own concepts.
 */
export function creditedLinks(q: Pick<CreditSource, 'wiki_link' | 'credited'>): readonly string[] {
  return q.credited ?? q.wiki_link
}

/** Whether an answer is old enough that it is fresh at every level: what the records keep. */
function pastLookback(lastAnsweredAt: string, at: Date): boolean {
  const then = new Date(lastAnsweredAt).getTime()
  return Number.isNaN(then) || at.getTime() - then >= FRESH_LOOKBACK_DAYS * MS_PER_DAY
}

/** The query parameter naming the concept a quiz practises: `/quiz?…&practise=Bayes+Theorem`. */
export const PRACTISE_PARAM = 'practise'

/**
 * The concepts a quiz was started to practise, lower-cased, from its address:
 * every `practise=`, and a quiz on one concept (`concept=`). Each gets a full
 * point from every question it is tagged on.
 */
export function practisedConcepts(search: string): Set<string> {
  const out = new Set<string>()
  try {
    const params = new URLSearchParams(search)
    for (const name of [...params.getAll(PRACTISE_PARAM), ...params.getAll('concept')]) {
      const key = linkKey(name)
      if (key) out.add(key)
    }
  } catch {
    // An address that doesn't parse practises nothing in particular.
  }
  return out
}

/** `&practise=…` for each of `concepts`, to append to a quiz's address. */
export function practiseQuery(concepts: Iterable<string>): string {
  return [...concepts].map(c => `&${PRACTISE_PARAM}=${encodeURIComponent(c)}`).join('')
}

/**
 * What a right answer on `q` is worth to each concept it is tagged with, in
 * the question's order, each concept once: FULL_CREDIT for the credited links
 * (`creditedLinks`) and the practised concepts, HALF_CREDIT for the rest.
 */
export function conceptCredits(
  q: Pick<CreditSource, 'wiki_link' | 'credited'>,
  practised: ReadonlySet<string> = new Set(),
): { link: string; credit: number }[] {
  const full = new Set(creditedLinks(q).map(linkKey))
  const seen = new Set<string>()
  const out: { link: string; credit: number }[] = []
  for (const link of q.wiki_link) {
    const key = linkKey(link)
    if (!key || seen.has(key)) continue
    seen.add(key)
    out.push({ link, credit: full.has(key) || practised.has(key) ? FULL_CREDIT : HALF_CREDIT })
  }
  // A question made outside the bank can credit a link it isn't tagged with.
  for (const link of creditedLinks(q)) {
    const key = linkKey(link)
    if (key && !seen.has(key)) { seen.add(key); out.push({ link, credit: FULL_CREDIT }) }
  }
  return out
}

/**
 * What an answer gives a concept worth `credit`, when it earned `score` (0 to
 * 1, `questionCredit`) of its question's marks: the same share of the credit,
 * to the nearest half point. 7 of 8 marks give the main concept a whole point,
 * 4 of 8 give it half, and 1 of 8 gives nothing.
 */
export function pointsEarned(credit: number, score: number): number {
  const share = credit * Math.max(0, Math.min(1, score))
  // The epsilon keeps a sum of part weights that lands a hair under a half (0.7499…) on it.
  return Math.min(credit, Math.floor(share * 2 + 0.5 + 1e-9) / 2)
}

/**
 * What an answer on `q` gives each concept it is tagged with: what a right
 * answer is worth to it (`conceptCredits`), and the share of the marks it
 * earned there. A concept some lettered part mainly tests is marked on those
 * parts alone, by their points; a written part not yet graded says nothing.
 * Any other concept, or one whose parts are all ungraded, takes the whole
 * question's share.
 */
export function conceptAnswers(
  q: Question,
  chosen: string,
  manualGrades: Record<string, SelfGrade> = {},
  practised: ReadonlySet<string> = new Set(),
): { link: string; credit: number; score: number }[] {
  const whole = questionCredit(q, chosen, manualGrades)
  const own = new Map<string, GradedPart[]>()
  if (q.partMains) {
    for (const part of gradedParts(q, chosen, manualGrades)) {
      const key = linkKey(q.partMains[part.label] ?? '')
      if (key) own.set(key, [...(own.get(key) ?? []), part])
    }
  }
  return conceptCredits(q, practised).map(({ link, credit }) => {
    const parts = own.get(linkKey(link))
    return { link, credit, score: parts ? shareEarned(parts) : whole }
  })
}

// ── When each question was last answered, as this browser saw it ───────────
//
// A visitor has no answer history in the database, so the browser keeps when
// each question was last answered (and an account keeps the same, for when the
// database can't be read). Only answers inside the longest window matter, so
// older ones are dropped as the record is written.

const SEEN_KEY = 'actuarial_question_answered_v1'

type SeenRecord = Record<string, Record<string, string>>

function readSeen(): SeenRecord {
  try {
    const raw = localStorage.getItem(SEEN_KEY)
    const parsed: unknown = raw ? JSON.parse(raw) : {}
    return parsed && typeof parsed === 'object' ? (parsed as SeenRecord) : {}
  } catch {
    return {}
  }
}

/** When each question was last answered in this browser by `owner` (a user id, or '' for a visitor). */
export function localAnsweredAt(owner: string): Map<string, string> {
  const mine = readSeen()[owner] ?? {}
  return new Map(Object.entries(mine).filter(([, at]) => typeof at === 'string'))
}

/** Note that `ids` were answered at `at`, and forget answers outside the window. */
export function noteLocalAnswered(owner: string, ids: readonly string[], at: Date): void {
  try {
    const all = readSeen()
    const kept = pruneSeen(all[owner] ?? {}, at)
    const iso = at.toISOString()
    for (const id of ids) kept[id] = iso
    all[owner] = kept
    localStorage.setItem(SEEN_KEY, JSON.stringify(all))
  } catch {
    // Private window or full storage: the answers still count, just as fresh.
  }
}

/** The entries still inside the longest window at `at`. */
export function pruneSeen(entries: Record<string, string>, at: Date): Record<string, string> {
  const out: Record<string, string> = {}
  for (const [id, when] of Object.entries(entries)) {
    if (typeof when === 'string' && !pastLookback(when, at)) out[id] = when
  }
  return out
}

/** The later of two answer times, either of which may be missing. */
export function laterAnswer(a: string | undefined, b: string | undefined): string | undefined {
  if (!a) return b
  if (!b) return a
  return a > b ? a : b
}

/**
 * What a right answer on `q` gives each of `concepts` (concept names, any
 * case), for a list of questions shown for those concepts: a concept's
 * practice, a search filtered to it, its Learning Progress. A concept the
 * question isn't tagged with is left out, since an answer gives it nothing.
 */
export function pointsForConcepts(
  q: Pick<CreditSource, 'wiki_link' | 'credited' | 'no_solution'>,
  concepts: Iterable<string>,
  practised: ReadonlySet<string> = new Set(),
): { concept: string; credit: number }[] {
  if (q.no_solution) return []
  const byKey = new Map(conceptCredits(q, practised).map(c => [linkKey(c.link), c.credit]))
  const out: { concept: string; credit: number }[] = []
  const seen = new Set<string>()
  for (const concept of concepts) {
    const key = linkKey(concept)
    if (!key || seen.has(key)) continue
    seen.add(key)
    const credit = byKey.get(key)
    if (credit !== undefined) out.push({ concept, credit })
  }
  return out
}

/** The concepts a quiz started from a list filtered on `concepts` practises, as `practisedConcepts` reads them. */
export function practisedSet(concepts: Iterable<string>): Set<string> {
  return new Set([...concepts].map(linkKey).filter(Boolean))
}

/** "+1 pt" for a full point, "+½ pt" for half. */
export function creditShort(credit: number): string {
  return credit >= FULL_CREDIT ? '+1 pt' : '+½ pt'
}

/** "1 point" or "half a point", for a screen reader and a title. */
export function creditWords(credit: number): string {
  return credit >= FULL_CREDIT ? '1 point' : 'half a point'
}
