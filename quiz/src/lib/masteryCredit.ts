// Which answers move a concept's level, and on which concepts
// (docs/concept-learning-progression.md, "What an answer counts for").
//
// A question is tagged with every concept it touches — two to six of them, as
// often as not — but it mainly tests one: the concept its `topic` names, else
// its first link (4,339 of the bank's 4,426 questions list their topic first).
// An answer moves that concept, and with it any tagged concept that fewer than
// MIN_MAIN_QUESTIONS questions in the same bank mainly test: more than half of
// the tagged concepts are never a question's main one, and crediting only main
// concepts would leave them at New for good, or unable to reach Level 3 with so
// few questions to answer. The other tagged concepts are left alone.
//
// And an answer moves a level only on a question that is fresh for the
// concept (`isFreshFor`): never answered, or last answered long enough ago for
// the concept's level — a day at New, 3 days at Level 1, 7 at Level 2, 14 at
// Level 3. Each is shorter than the time that level takes to fade, so one
// question answered at growing gaps can carry a concept to Level 3, while the
// same quiz taken again every day earns nothing: that is remembered, not
// worked out.
//
// A question with lettered parts has a main concept per part as well
// (lib/partCredit.ts): each part's main concept is mainly tested by the
// question too, and is moved by that part's own answer (`creditedAnswers`).
//
// Nothing here is written into a question file — that would put every fact
// check out of date (docs/verification.md, P4). The credited links are worked
// out when the bank is parsed (`withCreditedLinks`) and carried on the
// question as `credited`.

import type { MasteryState } from './mastery'
import { keyedAnswerIsRight, questionCredit, type Question, type SelfGrade } from './parser'

/**
 * Days since a question was last answered before an answer on it counts again,
 * by the concept's level. New and Forgotten need only another day. Each is
 * shorter than the level's decay window in lib/mastery.ts (7, 14 and 30 days).
 */
export const FRESH_AFTER_DAYS: Readonly<Record<MasteryState, number>> = {
  new: 0,
  forgotten: 0,
  level1: 3,
  level2: 7,
  level3: 14,
}

/** The longest window: how far back an answer can still make a question not fresh. */
export const FRESH_LOOKBACK_DAYS = 14

/** A concept mainly tested by fewer questions than this is credited by every question tagged with it. */
export const MIN_MAIN_QUESTIONS = 5

const MS_PER_DAY = 24 * 60 * 60 * 1000

interface CreditSource {
  exam: string
  topic: string
  wiki_link: readonly string[]
  off_syllabus?: boolean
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
 * mainly test each concept. A question kept off the syllabus is never served,
 * so it counts for nothing.
 */
export function mainConceptsByExam(questions: readonly CreditSource[]): Map<string, Map<string, number>> {
  const byExam = new Map<string, Map<string, number>>()
  for (const q of questions) {
    if (q.off_syllabus) continue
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
 * The links an answer on `q` credits: its main concept, and every other tagged
 * concept that fewer than MIN_MAIN_QUESTIONS questions in its bank mainly test.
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
 * The links an answer on `q` credits. A question made outside the parsed bank
 * (a Tutor part, a session saved before this rule) carries no `credited`, and
 * credits what it is tagged with: the Tutor already tags a part with only the
 * part's own concepts.
 */
export function creditedLinks(q: Pick<CreditSource, 'wiki_link' | 'credited'>): readonly string[] {
  return q.credited ?? q.wiki_link
}

/**
 * What an answer on `q` says about each concept it moves: right or wrong, per
 * credited link, in `creditedLinks` order. A concept a lettered part mainly
 * tests is right when every graded part that mainly tests it got full credit
 * (an override of Full, or the keyed answer), and wrong when one of them
 * didn't; a written part not yet graded says nothing. Any other concept, or
 * one whose parts are all ungraded, takes the whole question's result: full
 * credit or not.
 */
export function creditedAnswers(
  q: Question,
  chosen: string,
  manualGrades: Record<string, SelfGrade> = {},
): { link: string; isCorrect: boolean }[] {
  const whole = questionCredit(q, chosen, manualGrades) >= 1
  const links = creditedLinks(q)
  const byPart = q.partMains
  if (!byPart || q.type !== 'multi-part') return links.map(link => ({ link, isCorrect: whole }))
  let chosenParts: Record<string, string> = {}
  try {
    chosenParts = JSON.parse(chosen) as Record<string, string>
  } catch { /* nothing chosen reads as no part right */ }
  const results = new Map<string, boolean[]>()
  for (const part of q.parts ?? []) {
    const main = byPart[part.label]
    if (!main) continue
    const override = manualGrades[`${q.id}__${part.label}`]
    const right = override !== undefined
      ? override === 'correct'
      : part.answer === ''
        ? null
        : keyedAnswerIsRight(part.type, part.answer, chosenParts[part.label] ?? '')
    if (right === null) continue
    const key = linkKey(main)
    results.set(key, [...(results.get(key) ?? []), right])
  }
  return links.map(link => {
    const own = results.get(linkKey(link))
    return { link, isCorrect: own && own.length > 0 ? own.every(Boolean) : whole }
  })
}

/** The reader's own calendar day, as the mastery ladder counts days (lib/streak's localDayKey). */
function localDay(d: Date): string {
  return `${d.getFullYear()}-${d.getMonth() + 1}-${d.getDate()}`
}

/**
 * Whether an answer at `at`, on a question last answered at `lastAnsweredAt`,
 * moves a concept at `state`: the question was never answered, or last answered
 * on an earlier day and at least FRESH_AFTER_DAYS[state] days ago.
 */
export function isFreshFor(state: MasteryState, lastAnsweredAt: string | null | undefined, at: Date): boolean {
  if (!lastAnsweredAt) return true
  const then = new Date(lastAnsweredAt)
  if (Number.isNaN(then.getTime())) return true
  if (localDay(then) === localDay(at)) return false
  return at.getTime() - then.getTime() >= FRESH_AFTER_DAYS[state] * MS_PER_DAY
}

/** Whether an answer is old enough that it is fresh at every level: what the records keep. */
function pastLookback(lastAnsweredAt: string, at: Date): boolean {
  const then = new Date(lastAnsweredAt).getTime()
  return Number.isNaN(then) || at.getTime() - then >= FRESH_LOOKBACK_DAYS * MS_PER_DAY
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
