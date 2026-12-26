import type { Part, Question, SelfGrade } from './parser'

// ── Written parts ───────────────────────────────────────────────────────────
//
// A written part is one the bank holds no answer key for (`answer === ''`):
// a CAS essay or calculation part, marked by the reader against the
// examiners' sample answer. Only the reader can grade it, so it is the one
// kind of part a quiz has to ask them about.

/** The parts of a question only the reader can mark. */
export function writtenParts(question: Question): Part[] {
  if (question.type !== 'multi-part') return []
  return (question.parts ?? []).filter(p => p.answer === '')
}

/**
 * The written parts not yet given a self-grade. `grades` is keyed by part
 * label, the way `QuestionCard` takes them.
 */
export function ungradedWrittenParts(
  question: Question,
  grades: Record<string, SelfGrade | undefined>,
): Part[] {
  // With no answer yet, there is nothing to grade against.
  if (question.no_solution) return []
  return writtenParts(question).filter(p => grades[p.label] === undefined)
}

/**
 * What a question with no answer yet says in its solution's place: its file's
 * own sentence, under the words the app uses for it everywhere.
 */
export function noAnswerText(question: Pick<Question, 'parts'>): string {
  const said = question.parts?.find(p => p.explanation.trim())?.explanation.trim() ?? ''
  return said.startsWith('No answer yet') ? said : `No answer yet. ${said}`.trim()
}

/**
 * What a paper's popup says of its questions with no answer yet, or null when
 * every one has an answer: such a question can be sat, and isn't scored.
 */
export function noAnswerNote(questions: readonly Pick<Question, 'no_solution' | 'parts'>[]): string | null {
  const without = questions.filter(q => q.no_solution)
  if (without.length === 0) return null
  if (without.length === questions.length) return `${noAnswerText(without[0])} Your answers won't be scored.`
  return without.length === 1
    ? "1 question has no answer yet and won't be scored."
    : `${without.length} questions have no answer yet and won't be scored.`
}

/**
 * A multi-part answer as the reader's response to each part, by label. The
 * quiz stores it as a JSON object; anything else is no responses.
 */
export function partResponses(chosen: string | null | undefined): Record<string, string> {
  if (!chosen) return {}
  try {
    const parsed: unknown = JSON.parse(chosen)
    if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) return {}
    return Object.fromEntries(
      Object.entries(parsed as Record<string, unknown>).filter((e): e is [string, string] => typeof e[1] === 'string'),
    )
  } catch {
    return {}
  }
}

/**
 * How far a question's written parts have been graded, for the self-grade
 * screen's question bar: `done` when every part has a grade, `partial` when
 * some do, `none` when none do. A question with no written parts is `done` —
 * there is nothing left on it to grade.
 */
export interface GradingProgress {
  state: 'done' | 'partial' | 'none'
  graded: number
  total: number
}

export function gradingProgress(
  question: Question,
  grades: Record<string, SelfGrade | undefined>,
): GradingProgress {
  const total = writtenParts(question).length
  const graded = total - ungradedWrittenParts(question, grades).length
  const state = graded === total ? 'done' : graded > 0 ? 'partial' : 'none'
  return { state, graded, total }
}

// ── Sample answers ──────────────────────────────────────────────────────────
//
// An examiner's report often prints more than one full-credit answer to a
// written part, and the converter keeps them in the part's one
// `### Explanation` block — `Alternatively:` on a line between them (by far
// the most common), `Or:`, a lead-in such as `Alternatively, with phasing:`,
// or a `Sample Answer #1` heading above each. Read as one block they run
// together: the second sample's first bullet looks like the first sample's
// fifth. This splits them apart so each can be drawn as a card of its own. It
// only moves the boundaries — no sample's text is changed beyond the separator
// that is dropped (and the capital a lead-in's first word is given).
//
// A bare `or` / `OR` is deliberately *not* a separator. The papers use it
// inside one answer as often as between two — "Filling an unmet need: … or …"
// under one heading of five (cas6c-2014f-q10) — and splitting there would
// cut a single answer into fragments that each read as a whole one. Kept
// together, such an answer reads as it was printed.
//
// For the same reason an `Alternatively` *inside* one section of a sectioned
// answer splits nothing: "**i. Return on Equity** … Alternatively, on average
// equity: … **ii. Return on Revenue** …" (cas6c-2016f-q22) offers a second
// way to work part i, not a second answer to the question. It is recognised
// by its headings — a sample that opens sections the first sample never had
// is the rest of the first sample. Two whole answers repeat their headings
// ("**Advantages**" in both), or have none.

export interface SampleAnswers {
  /**
   * Text above the first numbered sample heading ("Sample answers include:")
   * — a lead-in to the samples rather than one of them. Null when there is
   * none, and always null when the samples are separated by `Alternatively:`,
   * where the text before the first separator *is* the first sample.
   */
  intro: string | null
  /** The samples, in order. One entry when the text holds no separator. */
  samples: string[]
}

// A line opening with "Alternatively" opens the next sample: bare
// ("Alternatively:"), as a lead-in ("Alternatively, with phasing:",
// "Alternatively (the report's sample answer):"), or with the sample begun on
// the same line ("Alternatively: the insurer may …"). Whatever follows the
// word stays, as the first line of the sample it starts.
const ALTERNATIVELY = /^\s*(\*\*|__)?alternatively\b\1?\s*[:,]?\s*\1?\s*:?\s*(?<lead>.*)$/i
// "Or:" alone, or a lead-in that ends in a colon — "Or, assuming the primary
// insurer is the buyer:". A bare "or" is not one (see above).
const OR = /^\s*(\*\*|__)?or(?:\s*:\s*\1?\s*$|,\s+(?<lead>\S.*:(?:\*\*|__)?)\s*$)/i
// "Sample Answer #1", "Sample Answer 2", "Sample Response 3", "**Sample 1:**",
// "### Sample Answer 1", "Accepted Answer 2". A title after the number —
// "Accepted Answer 2 — Closed / Reported Claim Counts" — names what that
// answer does, so it is kept as the sample's first line.
const NUMBERED_SAMPLE =
  /^\s*(?:#{1,6}\s+)?(?:\*\*|__)?\s*(?:Sample|Accepted|Acceptable)\s+(?:(?:Answer|Response)\s*)?#?\s*\d+\s*(?:[:.]\s*)?(?:\*\*|__)?\s*(?:[—–:-]\s*(?<title>\S.*?))?\s*:?\s*$/i

// "**Sample answer**" opening an answer: the card it is drawn in says so already.
const OPENING_LABEL = /^\s*(?:#{1,6}\s+)?(?:\*\*|__)?\s*Sample answer\s*[:.]?\s*(?:\*\*|__)?\s*:?[ \t]*\n/i

const FENCE = /^\s*(?:```|~~~)/
// A line that heads a section: "**Advantages**", "**i. Return on Equity:**",
// "### Disadvantages".
const SECTION_HEADING = /^\s*(?:\*\*([^*]+)\*\*|#{1,6}\s+(.+?))\s*:?\s*$/

function sectionHeadings(sample: string): string[] {
  const headings: string[] = []
  for (const line of sample.split('\n')) {
    const m = SECTION_HEADING.exec(line)
    if (m) headings.push((m[1] ?? m[2]).trim().replace(/[:.]+$/, '').toLowerCase())
  }
  return headings
}

// Whether the later samples are really the rest of the first one: it is cut
// into sections, and a later "sample" opens a section it never had.
function splitsOneAnswer(samples: string[]): boolean {
  const first = new Set(sectionHeadings(samples[0]))
  if (first.size === 0) return false
  return samples.slice(1).some(sample => sectionHeadings(sample).some(h => !first.has(h)))
}

// A lead-in's first word, now that it opens the sample: "with phasing:" →
// "With phasing:", "**against the surcharge:**" → "**Against the surcharge:**".
function capitalised(text: string): string {
  return text.replace(/^([*_("“]*)([a-z])/, (_, markup: string, letter: string) => markup + letter.toUpperCase())
}

// A title cut out of a bold heading — "**Sample 1: Claim Closure Rate**" —
// keeps the closing marks and loses the opening ones. Drop them: a title is
// drawn plain, as one after "Accepted Answer 2 — " is.
function withoutLooseMarks(title: string | undefined): string | undefined {
  const mark = title?.match(/(\*\*|__)$/)?.[1]
  return title && mark && title.split(mark).length === 2 ? title.slice(0, -mark.length).trim() : title
}

export function splitSampleAnswers(markdown: string): SampleAnswers {
  const whole = markdown.trim().replace(OPENING_LABEL, '').trim()
  const lines = whole.split('\n')

  interface Chunk { lines: string[]; numbered: boolean }
  const chunks: Chunk[] = [{ lines: [], numbered: false }]
  let inCode = false
  let inMath = false

  for (let line of lines) {
    // A separator only counts between blocks — never inside a fenced code
    // block or a `$$ … $$` display, where "or" can be a line of the working.
    if (!inCode && !inMath) {
      const numbered = NUMBERED_SAMPLE.exec(line)
      if (numbered) {
        const title = withoutLooseMarks(numbered.groups?.title?.trim())
        chunks.push({ lines: title ? [title] : [], numbered: true })
        continue
      }
      const separator = ALTERNATIVELY.exec(line) ?? OR.exec(line)
      if (separator) {
        chunks.push({ lines: [], numbered: false })
        const lead = (separator.groups?.lead ?? '').trim()
        if (!lead) continue
        line = capitalised(lead)
      }
    }
    if (FENCE.test(line)) inCode = !inCode
    else if (!inCode && (line.match(/\$\$/g) ?? []).length % 2 === 1) inMath = !inMath
    chunks[chunks.length - 1].lines.push(line)
  }

  if (!whole) return { intro: null, samples: [] }
  if (chunks.length === 1) return { intro: null, samples: [whole] }

  const text = (c: Chunk) => c.lines.join('\n').trim()
  // What precedes the first separator: a lead-in when the samples are
  // headed ("Sample Answer 1"), the first sample when they are not.
  const [first, ...rest] = chunks
  const headed = rest[0].numbered
  const intro = headed ? text(first) || null : null
  const samples = (headed ? rest : chunks).map(text).filter(Boolean)

  // A lone sample needs no lead-in of its own: put the two back together.
  if (samples.length <= 1 || splitsOneAnswer(samples)) return { intro: null, samples: [whole] }
  return { intro, samples }
}
