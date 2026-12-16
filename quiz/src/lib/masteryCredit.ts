// Which answers move a concept's level, and on which concepts
// (docs/concept-learning-progression.md, "What an answer counts for").
//
// A question is tagged with every concept it touches — two to six of them, as
// often as not — but it mainly tests one: the concept its `topic` names, else
// its first link (4,339 of the bank's 4,426 questions list their topic first).
// An answer moves that concept, and with it any tagged concept that is the
// main concept of no question in the same bank: more than half of the tagged
// concepts are never a question's main one, and crediting only main concepts
// would leave them at New for good. The other tagged concepts are left alone.
//
// And an answer moves a level only on a question the reader hasn't answered in
// the last FRESH_AFTER_DAYS days: a question answered again soon after is
// remembered, not worked out (`isFreshAnswer`).
//
// Nothing here is written into a question file — that would put every fact
// check out of date (docs/verification.md, P4). The credited links are worked
// out when the bank is parsed (`withCreditedLinks`) and carried on the
// question as `credited`.

/** Days since a question was last answered before an answer on it counts again. */
export const FRESH_AFTER_DAYS = 21

const MS_PER_DAY = 24 * 60 * 60 * 1000

interface CreditSource {
  exam: string
  topic: string
  wiki_link: readonly string[]
  off_syllabus?: boolean
  credited?: readonly string[]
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
 * Each bank's main concepts, by exam label: the concepts some question served
 * from it mainly tests. A question kept off the syllabus is never served, so it
 * makes nothing a main concept.
 */
export function mainConceptsByExam(questions: readonly CreditSource[]): Map<string, Set<string>> {
  const byExam = new Map<string, Set<string>>()
  for (const q of questions) {
    if (q.off_syllabus) continue
    const main = mainConceptLink(q)
    if (!main) continue
    let set = byExam.get(q.exam)
    if (!set) byExam.set(q.exam, (set = new Set()))
    set.add(linkKey(main))
  }
  return byExam
}

/**
 * The links an answer on `q` credits: its main concept, and every other tagged
 * concept that no question in its bank mainly tests. In the question's own
 * order, each concept once.
 */
export function creditedLinksFor(q: CreditSource, mainByExam: ReadonlyMap<string, ReadonlySet<string>>): string[] {
  const main = mainConceptLink(q)
  if (!main) return []
  const mains = mainByExam.get(q.exam)
  const seen = new Set<string>()
  const out: string[] = []
  for (const link of q.wiki_link) {
    const key = linkKey(link)
    if (!key || seen.has(key)) continue
    if (link === main || key === linkKey(main) || !mains?.has(key)) {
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
 * Whether an answer at `at` counts toward a level: the question was never
 * answered before, or last answered FRESH_AFTER_DAYS days ago or more.
 */
export function isFreshAnswer(lastAnsweredAt: string | null | undefined, at: Date): boolean {
  if (!lastAnsweredAt) return true
  const then = new Date(lastAnsweredAt).getTime()
  if (Number.isNaN(then)) return true
  return at.getTime() - then >= FRESH_AFTER_DAYS * MS_PER_DAY
}

// ── When each question was last answered, as this browser saw it ───────────
//
// A visitor has no answer history in the database, so the browser keeps when
// each question was last answered (and an account keeps the same, for when the
// database can't be read). Only answers inside the window matter, so older
// ones are dropped as the record is written.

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

/** The entries still inside the window at `at`. */
export function pruneSeen(entries: Record<string, string>, at: Date): Record<string, string> {
  const out: Record<string, string> = {}
  for (const [id, when] of Object.entries(entries)) {
    if (typeof when === 'string' && !isFreshAnswer(when, at)) out[id] = when
  }
  return out
}

/** The later of two answer times, either of which may be missing. */
export function laterAnswer(a: string | undefined, b: string | undefined): string | undefined {
  if (!a) return b
  if (!b) return a
  return a > b ? a : b
}
