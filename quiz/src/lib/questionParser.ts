// Reading a question file (YAML frontmatter + markdown body) into a
// `Question`. Apart from `parser.ts`, which holds what is done with a question
// once read, because the frontmatter reader (front-matter → js-yaml) is a sizable
// library: only the code that parses the bank (`lib/parsedQuestions.ts`, which
// loads this module with the bank itself) and build-time code carry it.

import { sharedCopies, type SharedList } from './sharedQuestions'
import fm from 'front-matter'
import { verificationFromAttributes } from './verification'
import { blankKeys, matchKey, readMatches, selectionKey, type AnswerOption, type Difficulty, type Part, type PartType, type Question, type QuestionType } from './parser'
import { blankCount, blankNumbers } from './fillBlanks'
import { withCredit } from './partCredit'
import { inSlices } from './slices'

interface QuestionFrontmatter {
  id?: unknown
  exam?: unknown
  topic?: unknown
  learning_objective?: unknown
  difficulty?: unknown
  type?: unknown
  wiki_link?: unknown
  answer?: unknown
  explanation?: unknown  // kept for backward compat
  points?: unknown
  author?: unknown
  year?: unknown
  session?: unknown
  originally_exam?: unknown
  off_syllabus?: unknown
  no_solution?: unknown
  verification?: unknown
}

const OPTION_REGEX = /^- ([A-E])\)\s+(.+)/

// A key naming two or more options — "ACE", "A, C, E" — is a multiple
// selection: inside a multi-part question that is how a part says it is one.
const SELECTION_KEY_RE = /^[A-E](?:\s*,?\s*[A-E])+$/i

// A key pairing item numbers with letters — "1C 2A 3C", "1-C, 2-A" — is a
// matching: inside a multi-part question that is how a part says it is one.
const MATCH_KEY_RE = /^\d+\s*[-:=.)]?\s*[A-E](?:\s*[,;]?\s*\d+\s*[-:=.)]?\s*[A-E])*$/i

// An item of a matching: a numbered line, "1. The time until the fourth claim."
const ITEM_RE = /^(\d+)\.\s+(.+)/

/**
 * A matching's items, from the numbered lines given, or null unless they are
 * numbered 1 to n in order. Each item is one line, like an option.
 */
function readItems(lines: string[]): string[] | null {
  const items: string[] = []
  for (const line of lines) {
    const m = line.match(ITEM_RE)
    if (!m) continue
    if (Number(m[1]) !== items.length + 1) return null
    items.push(m[2].trim())
  }
  return items.length > 0 ? items : null
}

/**
 * Whether a matching's key matches each of its items, 1 to n, to one of the
 * options, and names no other item.
 */
function matchingValid(items: string[], options: AnswerOption[], answer: string): boolean {
  const key = readMatches(answer)
  const numbers = Object.keys(key).map(Number)
  if (numbers.length !== items.length || options.length === 0) return false
  return items.every((_, i) => options.some(o => o.key === key[i + 1]))
}

/**
 * A matching part's prompt split from its items: the numbered lines at the
 * end of the prompt are the items, what comes before them the prompt.
 */
function splitItems(stem: string): { stem: string; items: string[] } | null {
  const lines = stem.split('\n')
  let start = lines.length
  while (start > 0 && (ITEM_RE.test(lines[start - 1]) || lines[start - 1].trim() === '')) start--
  const items = readItems(lines.slice(start))
  return items ? { stem: lines.slice(0, start).join('\n').trim(), items } : null
}

/** What a part with these options, this key and this stem is. */
function partType(options: AnswerOption[], answer: string, stem = ''): PartType {
  // A part whose stem holds `{{1}}` blanks is fill in the blank.
  if (options.length === 0 && blankNumbers(stem).length > 0) return 'fill-in'
  if (options.length === 0) return 'free-entry'
  if (MATCH_KEY_RE.test(answer.trim())) return 'matching'
  return SELECTION_KEY_RE.test(answer.trim()) ? 'multiple-select' : 'multiple-choice'
}

/** The key as stored: a multiple selection's letters in canonical order. */
function partKey(type: PartType, answer: string): string {
  if (type === 'multiple-select') return selectionKey(answer)
  return type === 'matching' ? matchKey(answer) : answer
}

/** Whether every letter of the key is one of the options. */
function keyInOptions(type: PartType, answer: string, options: AnswerOption[]): boolean {
  // A matching is checked against its items as well (`matchingValid`).
  if (type === 'free-entry' || type === 'fill-in' || type === 'matching' || !answer) return true
  const letters = type === 'multiple-select' ? [...selectionKey(answer)] : [answer]
  return letters.every(k => options.some(o => o.key === k))
}

// Parse the content within a single Part block into its sub-sections.
function parsePartSections(content: string): {
  stem: string
  answer: string
  explanation: string
  examiner_report?: string
  options: AnswerOption[]
} {
  const sectionBlocks = content.split(/^### /m)
  const rawStem = sectionBlocks[0].trim()

  let answer = ''
  let explanation = ''
  let examiner_report: string | undefined

  for (let i = 1; i < sectionBlocks.length; i++) {
    const block = sectionBlocks[i]
    const newlineIdx = block.indexOf('\n')
    const heading = (newlineIdx >= 0 ? block.slice(0, newlineIdx) : block).trim().toLowerCase()
    const body = (newlineIdx >= 0 ? block.slice(newlineIdx + 1) : '').trim()

    if (heading === 'answer') {
      answer = body.split('\n')[0].trim()
    } else if (heading === 'explanation') {
      explanation = body
    } else if (heading === 'examiner report') {
      examiner_report = body
    }
  }

  // Detect option lines within the stem (supports mixed MC/free-entry multi-part)
  const stemLines = rawStem.split('\n')
  const optionStartIdx = stemLines.findIndex(l => OPTION_REGEX.test(l))
  let stem = rawStem
  let options: AnswerOption[] = []

  if (optionStartIdx >= 0) {
    stem = stemLines.slice(0, optionStartIdx).join('\n').trim()
    options = stemLines
      .slice(optionStartIdx)
      .filter(l => OPTION_REGEX.test(l))
      .map(l => {
        const match = l.match(OPTION_REGEX)!
        return { key: match[1], text: match[2].trim() }
      })
  }

  return { stem, answer, explanation, examiner_report, options }
}

// Parse the body of a multi-part question into an array of Parts.
// Format:
//   ## Part a (0.25 points)
//   [stem text]
//   ### Answer
//   4.5
//   ### Explanation
//   [text]
//   ### Examiner Report
//   [text]
function parseMultiPartBody(body: string): Part[] | null {
  const PART_HEADING_RE = /^## Part ([A-Za-z])(?:\s*\(([0-9.]+)\s*points?\))?[^\n]*/gm
  const matches = [...body.matchAll(PART_HEADING_RE)]
  if (matches.length === 0) return null

  const parts: Part[] = []
  for (let i = 0; i < matches.length; i++) {
    const match = matches[i]
    const label = match[1].toLowerCase()
    const points = match[2] ? parseFloat(match[2]) : 0

    const startIdx = match.index! + match[0].length
    const endIdx = i + 1 < matches.length ? matches[i + 1].index! : body.length
    const partContent = body.slice(startIdx, endIdx).trim()

    const sections = parsePartSections(partContent)
    const { answer: rawAnswer, explanation, examiner_report, options } = sections
    const type = partType(options, rawAnswer, sections.stem)
    const answer = partKey(type, rawAnswer)
    let stem = sections.stem
    let items: string[] | undefined
    if (type === 'matching') {
      // Skip a matching part whose items and key don't agree.
      const split = splitItems(stem)
      if (!split || !matchingValid(split.items, options, answer)) continue
      stem = split.stem
      items = split.items
    }

    // Skip malformed parts whose answer key names a letter that isn't an option,
    // or whose blanks don't match their key one for one.
    if (!keyInOptions(type, answer, options)) continue
    if (type === 'fill-in' && blankCount(stem, blankKeys(answer).length) === 0) continue

    parts.push({ label, points, stem, type, options, ...(items ? { items } : {}), answer, explanation, examiner_report })
  }

  return parts.length > 0 ? parts : null
}

export function parseQuestion(raw: string): Question | null {
  try {
    const parsed = fm<QuestionFrontmatter>(raw)
    const data = parsed.attributes
    const content = parsed.body
    const type = data.type as QuestionType

    if (!data.id || !data.exam || !data.topic || !data.difficulty || !data.type) {
      return null
    }
    // multi-part stores answers in parts[], not in frontmatter
    if (type !== 'multi-part' && !data.answer) {
      return null
    }

    const rawLink = data.wiki_link
    const wikiLinks: string[] = Array.isArray(rawLink)
      ? (rawLink as unknown[]).map(String).filter(s => s.length > 0)
      : rawLink ? [String(rawLink)].filter(s => s.length > 0) : []

    const base = {
      id: String(data.id),
      exam: String(data.exam),
      topic: String(data.topic),
      learning_objective: data.learning_objective ? String(data.learning_objective) : '',
      difficulty: data.difficulty as Difficulty,
      type,
      wiki_link: wikiLinks,
      points: Number(data.points ?? 1),
      author: data.author ? String(data.author) : undefined,
      year: data.year ? Number(data.year) : undefined,
      session: data.session ? String(data.session) : undefined,
      originally_exam: data.originally_exam ? String(data.originally_exam) : undefined,
      off_syllabus: String(data.off_syllabus).toLowerCase() === 'true' ? true : undefined,
      no_solution: String(data.no_solution).toLowerCase() === 'true' ? true : undefined,
      verification: verificationFromAttributes(data) ?? undefined,
    }

    // ── multi-part ──────────────────────────────────────────────────────────
    if (type === 'multi-part') {
      const firstPartIdx = content.search(/^## Part /m)
      const parts = parseMultiPartBody(content)
      if (parts) {
        const stem = firstPartIdx >= 0
          ? content.slice(0, firstPartIdx).trim()
          : content.trim()
        return { ...base, stem, options: [], answer: '', explanation: '', parts }
      }

      // No explicit "## Part" headings — treat the whole body as a single
      // implicit part. Covers single-part CAS written/calculation questions
      // authored with ### Answer/### Explanation/### Examiner Report sections
      // but no part split, so they parse instead of being silently dropped.
      const sec = parsePartSections(content)
      if (!sec.answer && !sec.explanation) return null
      const singleType = partType(sec.options, sec.answer)
      // A matching needs its items under part headings; read as nothing here.
      if (singleType === 'matching') return null
      const singlePart: Part = {
        label: 'a',
        points: base.points,
        stem: '',
        type: singleType,
        options: sec.options,
        answer: partKey(singleType, sec.answer),
        explanation: sec.explanation,
        examiner_report: sec.examiner_report,
      }
      return { ...base, stem: sec.stem, options: [], answer: '', explanation: '', parts: [singlePart] }
    }

    // ── free-entry and multiple-choice ──────────────────────────────────────
    // Split off "## Explanation" section
    const bodyParts = content.split(/^## Explanation\s*$/m)
    const bodyBeforeExplanation = bodyParts[0]
    const rawExplanation = bodyParts.length > 1 ? bodyParts[1].trim() : null

    // Split off "## Examiner Report" from whichever section it appears in
    let explanation: string
    let examiner_report: string | undefined

    if (rawExplanation !== null) {
      const expParts = rawExplanation.split(/^## Examiner Report\s*$/m)
      explanation = expParts[0].trim()
      examiner_report = expParts.length > 1 ? expParts[1].trim() : undefined
    } else {
      // Backward compat: explanation in YAML frontmatter
      explanation = String(data.explanation ?? '')
    }

    // Also check body-before-explanation for an Examiner Report block
    if (!examiner_report) {
      const bodyExParts = bodyBeforeExplanation.split(/^## Examiner Report\s*$/m)
      if (bodyExParts.length > 1) {
        examiner_report = bodyExParts[1].split(/^## /m)[0].trim() || undefined
      }
    }

    // ── fill in the blank: `{{n}}` blanks, keys separated by `|` ───────────
    if (type === 'fill-in') {
      const stemContent = bodyBeforeExplanation.split(/^## Examiner Report\s*$/m)[0].trim()
      const answer = String(data.answer)
      if (blankCount(stemContent, blankKeys(answer).length) === 0) return null
      return { ...base, stem: stemContent, options: [], answer, explanation, examiner_report }
    }

    // ── matching: `## Items` numbered, `## Matches` lettered ──────────────
    if (type === 'matching') {
      const body = bodyBeforeExplanation.split(/^## Examiner Report\s*$/m)[0]
      const itemsAt = body.search(/^## Items\s*$/m)
      const matchesAt = body.search(/^## Matches\s*$/m)
      if (itemsAt < 0 || matchesAt < itemsAt) return null
      const items = readItems(body.slice(itemsAt, matchesAt).split('\n'))
      const options: AnswerOption[] = body.slice(matchesAt).split('\n')
        .filter(l => OPTION_REGEX.test(l))
        .map(l => {
          const match = l.match(OPTION_REGEX)!
          return { key: match[1], text: match[2].trim() }
        })
      const answer = matchKey(String(data.answer))
      if (!items || !matchingValid(items, options, answer)) return null
      return { ...base, stem: body.slice(0, itemsAt).trim(), options, items, answer, explanation, examiner_report }
    }

    // ── free-entry ──────────────────────────────────────────────────────────
    if (type === 'free-entry') {
      const stemContent = bodyBeforeExplanation
        .split(/^## Examiner Report\s*$/m)[0]
        .trim()

      return {
        ...base,
        stem: stemContent,
        options: [],
        answer: String(data.answer),
        explanation,
        examiner_report,
      }
    }

    // ── multiple-choice and multiple-select ─────────────────────────────────
    const lines = bodyBeforeExplanation.trim().split('\n')
    const optionStartIdx = lines.findIndex(l => OPTION_REGEX.test(l))

    const stem = optionStartIdx > 0
      ? lines.slice(0, optionStartIdx).join('\n').trim()
      : bodyBeforeExplanation.trim()

    const options: AnswerOption[] = optionStartIdx >= 0
      ? lines
          .slice(optionStartIdx)
          .filter(l => OPTION_REGEX.test(l))
          .map(l => {
            const match = l.match(OPTION_REGEX)!
            return { key: match[1], text: match[2].trim() }
          })
      : []

    // A multiple selection's key is its letters in canonical order ("ACE"),
    // and every one must be an option.
    const answerKey = type === 'multiple-select' ? selectionKey(String(data.answer)) : String(data.answer)
    if (options.length === 0 || answerKey === '' || !keyInOptions(type === 'multiple-select' ? 'multiple-select' : 'multiple-choice', answerKey, options)) {
      return null
    }

    return {
      ...base,
      stem,
      options,
      answer: answerKey,
      explanation,
      examiner_report,
    }
  } catch {
    return null
  }
}

/** Takes question files one at a time and keeps the first question of each id. */
function collector(): { result: Question[]; add: (raw: string) => void } {
  const seen = new Set<string>()
  const result: Question[] = []
  return {
    result,
    add: raw => {
      const q = parseQuestion(raw)
      if (!q || seen.has(q.id)) return
      seen.add(q.id)
      result.push(q)
    },
  }
}

/**
 * Question files parsed, one question an id. No copies and no `credited` yet.
 * In slices: a bank is a hundred milliseconds or more of parsing on a phone,
 * and it arrives while the reader is using the page.
 */
export async function parseFiles(rawFiles: readonly string[]): Promise<Question[]> {
  const { result, add } = collector()
  await inSlices(rawFiles, add)
  return result
}

const finish = (parsed: Question[], shared?: SharedList) =>
  withCredit(shared ? [...parsed, ...sharedCopies(parsed, shared)] : parsed)

/** The bank, in one go: for tests and scripts. With `shared`, the copies served to a second exam are added at the end (lib/sharedQuestions.ts). */
export function parseAllQuestions(rawFiles: readonly string[], shared?: SharedList): Question[] {
  const { result, add } = collector()
  rawFiles.forEach(add)
  return finish(result, shared)
}

/** The bank as the app reads it: `parseAllQuestions`, in slices. */
export async function parseAllQuestionsInSlices(rawFiles: readonly string[], shared?: SharedList): Promise<Question[]> {
  return finish(await parseFiles(rawFiles), shared)
}
