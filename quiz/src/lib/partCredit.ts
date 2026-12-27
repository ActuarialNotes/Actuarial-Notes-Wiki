// The concept each lettered part of a question mainly tests
// (docs/concept-learning-progression.md, "What an answer counts for").
//
// A CAS paper's question is a table of given information and a few lettered
// parts, and the parts often test different concepts: (a) develops the losses,
// (b) works out the expense provision. One main concept for the whole question
// left (b)'s concept with half a point, by the whole question's marks. So each part
// gets a main concept of its own, read off its own words when the bank is
// parsed, and an answer gives each concept points by the parts that test it
// (`conceptAnswers` in lib/masteryCredit.ts).
//
// A part's main concept is one of the question's own tags, read off the
// part's instruction alone (a sample answer names everything in passing): the
// question's main concept when the instruction names it; else the most
// specific tag it names — the one the fewest questions in the bank are tagged
// with, "Pure Premium Method" over "Loss Ratio" — provided that is no more
// general than the question's own main concept (tagged on no more questions);
// else the question's main concept. The last rule is what keeps "for accident
// year 2014" from making Accident Year what a part tests. Nothing is written into a question file, which
// would put every fact check out of date (docs/verification.md, P4).

import type { Question } from './parser'
import { linkKey, mainConceptLink, withCreditedLinks } from './masteryCredit'

/** The forms a name is written in: itself, and its singular or plural. */
function forms(key: string): string[] {
  if (/ies$/.test(key)) return [key, key.replace(/ies$/, 'y')]
  if (/[^aeiou]y$/.test(key)) return [key, key.replace(/y$/, 'ies')]
  if (/[^s]s$/.test(key)) return [key, key.slice(0, -1)]
  return [key, `${key}s`]
}

const escape = (text: string) => text.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
const patterns = new Map<string, RegExp | null>()

/**
 * Where a tag is written as words of their own: any case, a space or a hyphen
 * between its words, a plural ending allowed. A hyphen joins words into one,
 * so "frequency-severity technique" names neither Frequency nor Severity.
 */
function pattern(key: string): RegExp | null {
  let re = patterns.get(key)
  if (re === undefined) {
    const words = forms(key.replace(/-/g, ' ').trim())
      .map(form => form.split(/\s+/).map(escape).join('[\\s-]+'))
    re = key.length < 3 ? null : new RegExp(`(?<![\\p{L}\\p{N}-])(?:${words.join('|')})(?![\\p{L}\\p{N}-])`, 'iu')
    patterns.set(key, re)
  }
  return re
}

/**
 * Each lettered part's main concept, as one of the question's links, by part
 * label. Undefined for a question with no lettered parts. `tagCount` is how
 * many questions in the bank are tagged with each concept (`linkKey`).
 */
export function partMainLinks(
  q: Pick<Question, 'type' | 'topic' | 'wiki_link' | 'parts'>,
  tagCount: ReadonlyMap<string, number>,
): Record<string, string> | undefined {
  const parts = q.parts ?? []
  if (q.type !== 'multi-part' || parts.length === 0) return undefined
  // An unlettered question parses as one part with an empty stem: it is the question.
  if (parts.length === 1 && parts[0].stem === '') return undefined
  const main = mainConceptLink(q)
  if (!main) return undefined
  const mainKey = linkKey(main)
  const tags = [...new Map(q.wiki_link.map(link => [linkKey(link), link] as const)).entries()]
    .filter(([key]) => key !== '')

  const pick = (text: string): string | null => {
    const named = tags.filter(([key]) => pattern(key)?.test(text) ?? false)
    if (named.length === 0) return null
    if (named.some(([key]) => key === mainKey)) return main
    // Most specific first; a tie goes to the tag listed first.
    let best = named[0]
    for (const t of named) if ((tagCount.get(t[0]) ?? 0) < (tagCount.get(best[0]) ?? 0)) best = t
    return (tagCount.get(best[0]) ?? 0) <= (tagCount.get(mainKey) ?? 0) ? best[1] : null
  }

  const out: Record<string, string> = {}
  for (const part of parts) out[part.label] = pick(part.stem) ?? main
  return out
}

/** The bank with each question's part main concepts worked out. Returns new objects. */
export function withPartMains<T extends Pick<Question, 'exam' | 'type' | 'topic' | 'wiki_link' | 'parts' | 'partMains'>>(
  questions: readonly T[],
): T[] {
  const counts = new Map<string, Map<string, number>>()
  for (const q of questions) {
    let byKey = counts.get(q.exam)
    if (!byKey) counts.set(q.exam, (byKey = new Map()))
    for (const key of new Set(q.wiki_link.map(linkKey))) byKey.set(key, (byKey.get(key) ?? 0) + 1)
  }
  return questions.map(q => {
    const partMains = partMainLinks(q, counts.get(q.exam) ?? new Map())
    return partMains ? { ...q, partMains } : q
  })
}

/**
 * A bank with everything an answer's credit is read from: each part's main
 * concept, then each question's credited links. Every way the bank is parsed
 * goes through this, so a question is worth the same wherever it was loaded.
 */
export function withCredit(questions: readonly Question[]): Question[] {
  return withCreditedLinks(withPartMains(questions))
}
