// What a Community post leads to in Actuarial Notes (docs/community.md,
// "From a post to the material"): the study guide and questions of each exam
// the post names, and the syllabus concepts it names in so many words.
//
// Read off the post's own words by plain rules, like its topic tags
// (lib/community/topics.ts): an exam is one of the post's exam topics, and a
// concept is a syllabus concept whose name of two words or more is written
// out in the title or the excerpt, in any of its words' forms ("loss reserves"
// for Loss Reserving). One-word names ("Exposure", "Credibility")
// are left out: in a post they are as often plain English as the concept.
// Pure and tested.

import { EXAM_TOPIC } from './screen'
import { topicById, type TopicId } from './topics'
import { bankLabelFor } from '../examIds'
import { wikiExamIdToProgressKey, type WikiExamSyllabus } from '../wikiParser'

export interface ExamLink {
  topic: TopicId
  /** "Exam P", as the topic names it. */
  label: string
  /** The study guide's page (`fileName`), for `wikiRoute`. */
  page: string
  /** The question bank's label, when Practice offers a quiz on it. */
  bank: string | null
}

export interface StudyLinks {
  exams: ExamLink[]
  concepts: string[]
}

/** How many concepts a post leads to at most: the row is a pointer, not an index. */
export const MAX_CONCEPTS = 3

const TOPIC_KEY: ReadonlyMap<TopicId, string> = new Map(Object.entries(EXAM_TOPIC).map(([key, topic]) => [topic, key]))

/**
 * The exams a post's topics name, each with the syllabus to open. Exam 6's
 * variants share one topic: the reader's own variant wins, else the first
 * with a question bank.
 */
export function examLinks(
  topics: readonly TopicId[],
  syllabi: readonly WikiExamSyllabus[],
  readerExamIds: readonly string[],
  offered: (bank: string) => boolean,
): ExamLink[] {
  const out: ExamLink[] = []
  for (const topic of topics) {
    const key = TOPIC_KEY.get(topic)
    if (!key) continue
    const candidates = syllabi.filter(s => s.fileName && wikiExamIdToProgressKey(s.examId) === key)
    const chosen =
      candidates.find(s => readerExamIds.includes(s.examId)) ??
      candidates.find(s => {
        const bank = bankLabelFor(s)
        return !!bank && offered(bank)
      }) ??
      candidates[0]
    if (!chosen?.fileName) continue
    const bank = bankLabelFor(chosen) ?? null
    out.push({ topic, label: topicById(topic)?.label ?? chosen.examLabel, page: chosen.fileName, bank: bank && offered(bank) ? bank : null })
  }
  return out
}

/** Every syllabus concept a post could name: two words or more, each name once. */
export function conceptNames(syllabi: readonly WikiExamSyllabus[]): string[] {
  const names = new Set<string>()
  for (const s of syllabi) {
    for (const t of s.topics) {
      for (const c of t.concepts) {
        const name = c.name.trim()
        if (/\s/.test(name) && name.length >= 8 && !/[()[\]]/.test(name)) names.add(name)
      }
    }
  }
  return [...names]
}

const escape = (s: string) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')

/**
 * One word of a name as a pattern. A word of five letters or more matches its
 * other forms ("Reserving", "reserves", "reserved"): its stem, less a final
 * -ing, -es, -ed, -s or -e, then any of those endings. A shorter word
 * ("Loss", "Tax") must be written as it is, plural aside.
 */
function wordPattern(word: string): string {
  if (word.length < 5 || !/^[a-z]+$/i.test(word)) return `${escape(word)}(?:s|es)?`
  const stem = word.replace(/(?:ing|es|ed|s|e)$/i, '')
  return stem.length >= 4 ? `${escape(stem)}(?:e|es|s|ed|d|ing|ings)?` : `${escape(word)}(?:s|es)?`
}

/** A name as a pattern: whole words, any case, hyphen or space alike, each word in any of its forms. */
function namePattern(name: string): RegExp {
  const words = name.split(/[\s-]+/).filter(Boolean).map(wordPattern)
  return new RegExp(`(?<![\\w-])${words.join('[\\s-]+')}(?![\\w-])`, 'i')
}

/**
 * The concepts some text names, in the order it names them, at most `max`.
 * The longest name wins where two overlap ("Loss Development Factor" over
 * "Loss Development").
 */
export function conceptsIn(text: string, names: readonly string[], max = MAX_CONCEPTS): string[] {
  if (!text) return []
  const hits: { name: string; start: number; end: number }[] = []
  for (const name of [...names].sort((a, b) => b.length - a.length)) {
    const m = namePattern(name).exec(text)
    if (!m) continue
    const start = m.index
    const end = start + m[0].length
    if (hits.some(h => start < h.end && end > h.start)) continue
    hits.push({ name, start, end })
  }
  return hits.sort((a, b) => a.start - b.start).slice(0, max).map(h => h.name)
}

export function studyLinks(
  post: { title: string; excerpt: string | null; topics: readonly TopicId[] },
  syllabi: readonly WikiExamSyllabus[],
  names: readonly string[],
  readerExamIds: readonly string[],
  offered: (bank: string) => boolean,
): StudyLinks {
  return {
    exams: examLinks(post.topics, syllabi, readerExamIds, offered),
    concepts: conceptsIn(`${post.title}\n${post.excerpt ?? ''}`, names),
  }
}
