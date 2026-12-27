// Builds `virtual:unaskable-concepts` (lib/bankConcepts.ts), in the vite config.
// Relative imports: the vite config runs it.
import type { Question } from './parser'
import { hasCriticalFinding } from './verification'
import { bankLabelFor } from './examIds'
import type { WikiExamSyllabus } from './wikiParser'
import type { UnaskableConcepts } from './bankConcepts'

/** The concept a question's `wiki_link` entry names, lower-cased (`linkedConcept` in quizBuilder.ts). */
function linkedName(link: string): string {
  return link.replace(/\+/g, ' ').replace(/\.md$/i, '').split('/').filter(Boolean).pop()?.toLowerCase() ?? ''
}

/** The questions a quiz serves: on the syllabus, with an answer and no open critical finding. */
export function isServed(q: Question): boolean {
  return !q.off_syllabus && !q.no_solution && !hasCriticalFinding(q.verification)
}

/**
 * Each syllabus's concepts that no served question in its own bank is tagged
 * with. A syllabus with no bank (or an empty one) is left out: with nothing to
 * ask, the plan keeps every concept, to be read.
 */
export function buildUnaskableConcepts(syllabi: WikiExamSyllabus[], questions: Question[]): UnaskableConcepts {
  const tagsByBank = new Map<string, Set<string>>()
  for (const q of questions) {
    if (!isServed(q)) continue
    let tags = tagsByBank.get(q.exam)
    if (!tags) tagsByBank.set(q.exam, tags = new Set())
    for (const link of q.wiki_link) tags.add(linkedName(link))
  }
  const out: UnaskableConcepts = {}
  for (const s of syllabi) {
    const label = bankLabelFor(s)
    const tags = label ? tagsByBank.get(label) : undefined
    if (!tags || tags.size === 0) continue
    const missing = new Set<string>()
    for (const t of s.topics) for (const c of t.concepts) {
      const name = c.name.toLowerCase()
      if (!tags.has(name)) missing.add(name)
    }
    if (missing.size > 0) out[s.examId] = [...missing].sort()
  }
  return out
}
