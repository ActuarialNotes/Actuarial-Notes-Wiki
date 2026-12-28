// Questions as data, and the rules over them: marking, credit, filtering.
// Reading a question file into one is `questionParser.ts`, kept apart because
// it carries the YAML reader, which the first paint has no use for.
import { hasCriticalFinding, type Verification } from './verification'

export type Difficulty = 'easy' | 'medium' | 'hard'
export type QuestionType = 'multiple-choice' | 'multiple-select' | 'fill-in' | 'matching' | 'free-entry' | 'multi-part'
/**
 * What one part of a multi-part question is. A part with options is multiple
 * choice when its key is one letter and multiple selection when it is two or
 * more (`questionParser.ts`); a part with none is free entry, or written when
 * its key is empty, or fill in the blank when its stem holds `{{1}}` blanks.
 * A part whose key pairs numbers with letters ("1C 2A") is matching: its
 * numbered list is the items, its options the matches.
 */
export type PartType = 'multiple-choice' | 'multiple-select' | 'fill-in' | 'matching' | 'free-entry'
export type QuizMode = 'quiz' | 'mock-exam'

export interface AnswerOption {
  key: string   // "A", "B", "C", "D"
  text: string
}

export interface Part {
  label: string              // "a", "b", "c", "d", "e"
  points: number
  stem: string
  type: PartType
  options: AnswerOption[]    // empty for free-entry; a matching part's matches
  /** A matching part's items, item 1 first. */
  items?: string[]
  answer: string             // correct answer value
  explanation: string
  examiner_report?: string
}

export interface Question {
  id: string
  exam: string
  topic: string
  learning_objective: string  // syllabus learning-objective name, e.g. "Univariate Random Variables"
  difficulty: Difficulty
  type: QuestionType
  wiki_link: string[]  // normalized to array; single-string frontmatter becomes [string]
  /**
   * The links an answer on it moves the level of: its main concept and any
   * tagged concept no question in its bank mainly tests (lib/masteryCredit.ts).
   * Worked out when the bank is parsed; absent on a question made elsewhere.
   */
  credited?: string[]
  /**
   * The link each lettered part mainly tests, by part label (lib/partCredit.ts).
   * Worked out when the bank is parsed; absent on a question with no lettered parts.
   */
  partMains?: Record<string, string>
  answer: string       // '' for multi-part (answers live in parts[])
  explanation: string  // '' for multi-part
  points: number
  stem: string         // question body text; shared preamble for multi-part
  options: AnswerOption[]  // [] for free-entry and multi-part; a matching question's matches
  /** A matching question's items (`## Items`), item 1 first. */
  items?: string[]
  parts?: Part[]           // populated for multi-part questions
  examiner_report?: string // examiner's notes for single-part question types
  author?: string
  year?: number
  session?: string  // e.g. "Spring" or "Fall" for CAS/SOA sittings
  /**
   * The exam this question was originally sat under, when the syllabus has
   * since moved the material to the exam named in `exam`. Set on the 2018
   * MAS-I sittings whose content CAS later moved to MAS-II.
   */
  originally_exam?: string
  /**
   * Set on a copy served to a second exam (lib/sharedQuestions.ts): the exam
   * whose bank the question is in. A list across exams leaves copies out.
   */
  shared_from?: string
  /**
   * Set on a question from a part of an old syllabus that no current exam
   * covers — the insurance-company valuation questions on the 2012–2019
   * Exam 7 papers. Kept for the record, not for study: `filterQuestions`
   * leaves it out of quiz draws unless a reader asks for its sitting, for it by
   * id, or searches for it.
   */
  off_syllabus?: boolean
  /**
   * Set on a question its publisher released without a solution, and which has
   * none here yet (the CIA's 2024 papers). It is on its paper, in a search and
   * on its own page, marked *No answer yet*; with nothing to grade against,
   * `filterQuestions` leaves it out of quiz draws, and an answer to it counts
   * neither for nor against the reader.
   */
  no_solution?: boolean
  /**
   * Set on a comprehension question (`kind: comprehension`): a short check that
   * the reader understood a concept's page, written by the vault. It is in quiz
   * draws like any question; a Practice Exam leaves it out, since no paper sets
   * one (`drawPracticeExam`).
   */
  comprehension?: boolean
  /**
   * The question's VERIFY record — what has been checked about it, against what
   * source, and when. Undefined only for a file with no `verification:` block,
   * which CI does not allow into the bank.
   */
  verification?: Verification
}

export interface QuestionFilter {
  exam?: string
  topic?: string
  topics?: string[]  // multi-select topic filter
  learningObjective?: string
  learningObjectives?: string[]  // multi-select learning-objective filter
  difficulty?: Difficulty
  /** Keep only these levels — the quiz builder's difficulty multi-select. Empty or absent filters nothing. */
  difficulties?: Difficulty[]
  mode?: QuizMode
  count?: number        // max questions to return
  /**
   * A lean toward a difficulty (0 Easy … 1 Hard) — what links made under the
   * quiz builder's old slider carry. Not a filter — `filterQuestions` ignores
   * it — but a lean on which `count` questions are drawn. See lib/quizDifficulty.ts.
   */
  difficultyTarget?: number
  author?: string       // partial match, case-insensitive
  year?: number
  session?: string      // filter by sitting session, e.g. "Spring" or "Fall"
  search?: string       // free-text search on stem and id
  ids?: string[]        // when set, only return questions whose id is in this list
  concept?: string      // filter by wiki_link concept name (single)
  concepts?: string[]   // filter by wiki_link concept names (multi-select)
  /**
   * Today's plan (`plan=1`, the daily email's quiz): with `concepts`, draw the
   * fewest questions that cover them rather than every question on them —
   * the app's own Today's Plan quiz, for a link that carries the concepts.
   */
  cover?: boolean
  /**
   * Include questions the fact-check record flags as critically wrong. Off by
   * default — see `hasCriticalFinding`. Review surfaces turn it on so the
   * flagged questions can actually be fixed.
   */
  includeFlagged?: boolean
  /**
   * Include questions no current syllabus covers (`off_syllabus`), and those
   * with no answer yet (`no_solution`), even with no sitting, id or search to
   * ask for them — for surfaces that list the bank
   * rather than draw a quiz from it.
   */
  includeOffSyllabus?: boolean
  /**
   * Leave out questions no current syllabus covers even where a sitting asks
   * for them: a past paper sat on what is still examined (`syllabus=current`).
   */
  syllabusOnly?: boolean
}

export type SelfGrade = 'correct' | 'partial' | 'incorrect'

// Normalize a free-entry answer for comparison: strip whitespace, common
// currency/formatting characters ($, €, £, commas) and a trailing percent sign,
// then if parseable as a number round to 4 decimal places so "3400", "$3,400",
// and "3,400" all compare equal, "3.670" and "3.67" compare equal, and "3.6%"
// and "3.6" compare equal. The % is a unit the question already prints beside
// the blank (the CAS's New Item Types FAQ: "________% … type in a value like
// '3.6'"), so it never changes the number; "0.036" is still not "3.6%"
// (docs/question-formats.md, D45).
export function normalizeAnswerText(s: string): string {
  const trimmed = s.trim()
  const stripped = trimmed.replace(/[$€£,]/g, '').replace(/\s*%$/, '')
  const num = Number(stripped)
  if (stripped !== '' && !isNaN(num)) {
    return String(Math.round(num * 10000) / 10000)
  }
  return trimmed.toLowerCase()
}

/**
 * A multiple-selection answer as one canonical string: the option letters
 * ticked, upper case, each once, in order — "ACE". The key in a question file
 * and what a reader ticked are both stored this way, so marking is one
 * comparison (docs/question-formats.md §3.1).
 */
export function selectionKey(s: string | null | undefined): string {
  // "ACE" is three letters; "A, C and E" is the letters standing alone.
  const t = (s ?? '').trim().toUpperCase()
  const letters = /^[A-Z]*$/.test(t) ? [...t] : t.match(/\b[A-Z]\b/g) ?? []
  return [...new Set(letters)].sort().join('')
}

/** `current` with `key` ticked if it wasn't and unticked if it was. */
export function toggleSelection(current: string | null | undefined, key: string): string {
  const letters = new Set(selectionKey(current))
  const k = key.toUpperCase()
  if (letters.has(k)) letters.delete(k)
  else letters.add(k)
  return selectionKey([...letters].join(''))
}

// ── Fill in the blank (docs/question-formats.md §3.2) ───────────────────────
// A blank is `{{n}}` in the stem; the key is each blank's answer in order,
// separated by `|` ("3.6|1,250"); what the reader typed is a JSON array of
// strings, one a blank, like a multi-part answer's JSON object.

/** Each blank's key, in blank order. */
export function blankKeys(answer: string): string[] {
  return answer.split('|').map(k => k.trim())
}

/** What was typed in each blank; [] for anything that isn't an array. */
export function readBlanks(chosen: string | null | undefined): string[] {
  try {
    const value: unknown = JSON.parse(chosen ?? '')
    return Array.isArray(value) ? value.map(v => (typeof v === 'string' ? v : v == null ? '' : String(v))) : []
  } catch {
    return []
  }
}

export function writeBlanks(values: readonly string[]): string {
  return JSON.stringify(values)
}

/** The blanks' entries with one changed, for `count` blanks. */
export function withBlank(chosen: string | null | undefined, count: number, index: number, value: string): string {
  const values = readBlanks(chosen)
  const next = Array.from({ length: count }, (_, i) => values[i] ?? '')
  next[index] = value
  return writeBlanks(next)
}

/** Whether every blank has something typed in it. */
export function blanksFilled(chosen: string | null | undefined, count: number): boolean {
  const values = readBlanks(chosen)
  return count > 0 && Array.from({ length: count }, (_, i) => (values[i] ?? '').trim() !== '').every(Boolean)
}

/** Whether any blank has something typed in it. */
export function anyBlankFilled(chosen: string | null | undefined): boolean {
  return readBlanks(chosen).some(v => v.trim() !== '')
}

/** Each blank, right or not, by the free-entry rule (`normalizeAnswerText`). */
export function blanksMarked(key: string, chosen: string | null | undefined): boolean[] {
  const values = readBlanks(chosen)
  return blankKeys(key).map((k, i) => {
    const typed = values[i] ?? ''
    return typed.trim() !== '' && normalizeAnswerText(typed) === normalizeAnswerText(k)
  })
}

// ── Matching (docs/question-formats.md §3.3) ────────────────────────────────
// Each numbered item is matched to one lettered match. The key and what the
// reader chose are one string, each item's number and its letter in item
// order, space-separated ("1C 2A 3C"); an item left unmatched is left out.

/** Each item's letter, by item number. Reads "1C 2A", "1-C, 2-A", "1: C". */
export function readMatches(s: string | null | undefined): Record<number, string> {
  const out: Record<number, string> = {}
  for (const m of (s ?? '').matchAll(/(\d+)\s*[-:=.)]?\s*([A-Za-z])(?![A-Za-z])/g)) {
    out[Number(m[1])] = m[2].toUpperCase()
  }
  return out
}

/** A matching answer as one canonical string: "1C 2A 3C", in item order. */
export function matchKey(s: string | null | undefined): string {
  return writeMatches(readMatches(s))
}

export function writeMatches(matches: Record<number, string>): string {
  return Object.entries(matches)
    .filter(([, letter]) => letter)
    .map(([n, letter]) => [Number(n), letter] as const)
    .sort((a, b) => a[0] - b[0])
    .map(([n, letter]) => `${n}${letter}`)
    .join(' ')
}

/**
 * The matches with item `item` set to `letter`, or cleared when it already was. With `singleUse`
 * a letter is one token, as in Pearson VUE's Enhanced Matching: setting it on one item takes it
 * off any other.
 */
export function withMatch(chosen: string | null | undefined, item: number, letter: string, singleUse = false): string {
  const matches = readMatches(chosen)
  const l = letter.toUpperCase()
  if (matches[item] === l) delete matches[item]
  else {
    if (singleUse) for (const n of Object.keys(matches)) if (matches[Number(n)] === l) delete matches[Number(n)]
    matches[item] = l
  }
  return writeMatches(matches)
}

/** Whether a key uses each letter at most once, so every letter is a single-use token. */
export function matchesOneToOne(key: string | null | undefined): boolean {
  const letters = Object.values(readMatches(key))
  return new Set(letters).size === letters.length
}

/** Whether every one of `count` items has a match. */
export function matchesFilled(chosen: string | null | undefined, count: number): boolean {
  const matches = readMatches(chosen)
  return count > 0 && Array.from({ length: count }, (_, i) => !!matches[i + 1]).every(Boolean)
}

/** Each item of the key, item 1 first, right or not. */
export function matchesMarked(key: string, chosen: string | null | undefined): boolean[] {
  const keyed = readMatches(key)
  const mine = readMatches(chosen)
  return Object.keys(keyed).map(Number).sort((a, b) => a - b).map(n => mine[n] === keyed[n])
}

/**
 * Whether a keyed answer is right: one letter for multiple choice, the whole
 * set for multiple selection (the CAS marks it "all or nothing": every right
 * option ticked and no other — D43), the normalized text for free entry.
 */
export function keyedAnswerIsRight(type: PartType, key: string, chosen: string): boolean {
  if (type === 'multiple-choice') return chosen === key
  if (type === 'multiple-select') return chosen !== '' && selectionKey(chosen) === selectionKey(key)
  // Every blank or nothing, the CAS's rule for its auto-graded items (D43).
  if (type === 'fill-in') {
    const marks = blanksMarked(key, chosen)
    return marks.length > 0 && marks.every(Boolean)
  }
  // Every item or nothing, likewise.
  if (type === 'matching') {
    const marks = matchesMarked(key, chosen)
    return marks.length > 0 && marks.every(Boolean)
  }
  return normalizeAnswerText(chosen) === normalizeAnswerText(key)
}

// Single grading function that works for all question types.
export function isAnswerCorrect(question: Question, chosen: string): boolean {
  if (question.type === 'multiple-choice' || question.type === 'multiple-select' || question.type === 'fill-in' || question.type === 'matching') {
    return keyedAnswerIsRight(question.type, question.answer, chosen)
  }
  if (question.type === 'free-entry') {
    return normalizeAnswerText(chosen) === normalizeAnswerText(question.answer)
  }
  if (question.type === 'multi-part') {
    try {
      const chosenParts = JSON.parse(chosen) as Record<string, string>
      const parts = question.parts ?? []
      if (parts.length === 0) return false
      // Written parts (answer === '') have no key: only the reader's self-grade
      // can mark them (questionCredit), so with no grades they are left out — and
      // a question that is nothing but written parts is not correct by default.
      const gradedParts = parts.filter(p => p.answer !== '')
      if (gradedParts.length === 0) return false
      return gradedParts.every(part => {
        return keyedAnswerIsRight(part.type, part.answer, chosenParts[part.label] ?? '')
      })
    } catch {
      return false
    }
  }
  return false
}

export type QuestionOutcome = 'correct' | 'partial' | 'incorrect'

/** One graded part of a multi-part question: its weight, and the share of it earned (0 to 1). */
export interface GradedPart {
  label: string
  weight: number
  score: number
}

/**
 * The parts of a multi-part answer that have been graded. A written part
 * (answer === '') is left out until the reader has self-graded it.
 */
export function gradedParts(
  question: Question,
  chosen: string,
  manualGrades: Record<string, SelfGrade> = {},
): GradedPart[] {
  try {
    const parts = question.parts ?? []
    const chosenParts = JSON.parse(chosen) as Record<string, string>
    // Each part is weighted by the points the paper gives it, so a 2-point
    // part counts eight times a 0.25-point one. A question whose parts don't
    // all carry points weighs them equally rather than zeroing the bare ones.
    const weighted = parts.every(p => p.points > 0)
    const out: GradedPart[] = []
    for (const part of parts) {
      const weight = weighted ? part.points : 1
      const override = manualGrades[`${question.id}__${part.label}`]
      if (override !== undefined) {
        out.push({ label: part.label, weight, score: override === 'correct' ? 1 : override === 'partial' ? 0.5 : 0 })
      } else if (part.answer !== '') {
        out.push({ label: part.label, weight, score: keyedAnswerIsRight(part.type, part.answer, chosenParts[part.label] ?? '') ? 1 : 0 })
      }
    }
    return out
  } catch {
    return []
  }
}

/** The share of `parts`' weight earned, 0 to 1; 0 for no parts. */
export function shareEarned(parts: readonly GradedPart[]): number {
  let earned = 0
  let total = 0
  for (const { weight, score } of parts) {
    total += weight
    earned += weight * score
  }
  return total > 0 ? earned / total : 0
}

// Fraction of credit [0,1] earned on a question — multi-part parts weighted by
// their points — honouring manual grade
// overrides and — crucially — awarding *partial* credit for multi-part
// questions where only some graded parts are right (or a part was manually
// graded 'partial'). `isAnswerCorrect` collapses these to a single boolean;
// this is the graded-per-part view used by the results summary.
export function questionCredit(
  question: Question,
  chosen: string | null | undefined,
  manualGrades: Record<string, SelfGrade> = {},
): number {
  if (chosen == null) return 0
  if (question.type === 'multiple-choice' || question.type === 'multiple-select' || question.type === 'fill-in' || question.type === 'matching') {
    return isAnswerCorrect(question, chosen) ? 1 : 0
  }
  if (question.type === 'free-entry') {
    const override = manualGrades[question.id]
    if (override !== undefined) return override === 'correct' ? 1 : override === 'partial' ? 0.5 : 0
    return isAnswerCorrect(question, chosen) ? 1 : 0
  }
  if (question.type === 'multi-part') {
    // Nothing graded (all written parts, none self-graded) earns nothing.
    return shareEarned(gradedParts(question, chosen, manualGrades))
  }
  return 0
}

// Three-state outcome derived from questionCredit: full credit → 'correct',
// no credit → 'incorrect', anything in between → 'partial' (shown yellow).
export function questionOutcome(
  question: Question,
  chosen: string | null | undefined,
  manualGrades: Record<string, SelfGrade> = {},
): QuestionOutcome {
  const credit = questionCredit(question, chosen, manualGrades)
  if (credit >= 1) return 'correct'
  if (credit <= 0) return 'incorrect'
  return 'partial'
}

// Whether every graded part of a multi-part question has a non-empty answer
// (essay parts with answer === '' need no user input and are skipped).
export function isMultiPartAnswerComplete(question: Question, chosen: string): boolean {
  const parts = question.parts ?? []
  if (parts.length === 0) return true
  try {
    const chosenParts = JSON.parse(chosen) as Record<string, string>
    return parts.every(p => p.answer === ''
      || (p.type === 'fill-in'
        ? blanksFilled(chosenParts[p.label], blankKeys(p.answer).length)
        : p.type === 'matching'
        ? matchesFilled(chosenParts[p.label], p.items?.length ?? 0)
        : (chosenParts[p.label] ?? '').trim() !== ''))
  } catch {
    return false
  }
}

const STOP_WORDS = new Set([
  'the', 'and', 'that', 'this', 'with', 'for', 'are', 'was', 'were', 'been',
  'have', 'has', 'had', 'will', 'would', 'could', 'should', 'may', 'might',
  'shall', 'can', 'does', 'did', 'not', 'but', 'from', 'they', 'their',
  'there', 'when', 'where', 'which', 'who', 'what', 'how', 'its', 'also',
  'more', 'than', 'some', 'such', 'each', 'into', 'about', 'over', 'does',
  'only', 'very', 'even', 'most', 'both', 'your', 'our', 'any', 'all',
])

export function estimateEssayScore(
  userAnswer: string,
  sampleAnswer: string,
): { matched: number; total: number; pct: number } {
  if (!userAnswer.trim() || !sampleAnswer.trim()) return { matched: 0, total: 0, pct: 0 }

  const tokenize = (text: string) =>
    new Set(
      text
        .toLowerCase()
        .replace(/[^a-z0-9\s]/g, ' ')
        .split(/\s+/)
        .filter(w => w.length > 3 && !STOP_WORDS.has(w)),
    )

  const sampleWords = tokenize(sampleAnswer)
  if (sampleWords.size === 0) return { matched: 0, total: 0, pct: 0 }

  const userWords = tokenize(userAnswer)
  let matched = 0
  for (const w of sampleWords) {
    if (userWords.has(w)) matched++
  }

  return { matched, total: sampleWords.size, pct: Math.round((matched / sampleWords.size) * 100) }
}

/**
 * True when `q` sits on `exam` only because the syllabus moved — it was written
 * for, and sat on, the paper of a different exam (`originally_exam`).
 *
 * Such a question keeps the `year`/`session` of the paper it really came from,
 * so those dates name a sitting of the *other* exam. Anything that reasons
 * about "this exam's sitting" has to skip it, or the transplanted date invents
 * a sitting that never happened — the CAS moved Time Series and Statistical
 * Learning from MAS-I to MAS-II, and the re-tagged MAS-I Spring 2018 questions
 * would otherwise conjure an "Exam MAS-II Spring 2018" paper, six months before
 * MAS-II was first sat.
 */
export function isFromAnotherExamsPaper(q: Question, exam: string): boolean {
  const from = q.originally_exam?.trim()
  return !!from && from.toLowerCase() !== exam.trim().toLowerCase()
}

/**
 * How a question's `learning_objective` is matched to a syllabus section. The
 * CAS content outlines letter their domains (`A. Ratemaking`) and the exam page
 * keeps the letter; a question names the domain by its words. So the letter is
 * dropped, with case and spacing, before comparing — `A. Ratemaking`,
 * `ratemaking` and `Ratemaking` are one objective. Mirrors `objective_key` in
 * scripts/syllabus_lib.py, which is what scripts/syllabus_lint.py holds every
 * bank to.
 */
export function objectiveKey(title: string): string {
  return title.trim().replace(/^[A-Z]\.\s+/, '').replace(/\s+/g, ' ').toLowerCase()
}

export function filterQuestions(questions: Question[], filters: QuestionFilter): Question[] {
  return questions.filter(q => {
    // Before anything else, and ahead of the `ids` short-circuit: a question the
    // record says is critically wrong should not reach a student by any route,
    // including a direct id lookup, unless the caller has explicitly asked for
    // flagged questions.
    if (!filters.includeFlagged && hasCriticalFinding(q.verification)) return false
    if (filters.ids?.length) return filters.ids.includes(q.id)
    // Across exams, a question shared with a second one would come up twice.
    if (q.shared_from && !filters.exam) return false
    // A question kept only for the record: it belongs to its paper, so a
    // sitting filter still finds it, and so does a search — but a quiz drawn
    // from an exam, a topic or a concept never serves it.
    if (q.off_syllabus && filters.syllabusOnly) return false
    // A question with no answer yet is served the same way.
    if ((q.off_syllabus || q.no_solution) && !filters.includeOffSyllabus && !filters.year && !filters.session && !filters.search) return false
    if (filters.exam && q.exam.toLowerCase() !== filters.exam.toLowerCase()) return false
    if (filters.topic && q.topic.toLowerCase() !== filters.topic.toLowerCase()) return false
    if (filters.topics?.length) {
      if (!filters.topics.some(s => q.topic.toLowerCase() === s.toLowerCase())) return false
    }
    if (filters.learningObjective && objectiveKey(q.learning_objective) !== objectiveKey(filters.learningObjective)) return false
    if (filters.learningObjectives?.length) {
      const key = objectiveKey(q.learning_objective)
      if (!filters.learningObjectives.some(s => key === objectiveKey(s))) return false
    }
    if (filters.difficulty && q.difficulty !== filters.difficulty) return false
    if (filters.difficulties?.length && !filters.difficulties.includes(q.difficulty)) return false
    if (filters.author) {
      if (!q.author?.toLowerCase().includes(filters.author.toLowerCase())) return false
    }
    if (filters.year && q.year !== filters.year) return false
    if (filters.session && q.session?.toLowerCase() !== filters.session.toLowerCase()) return false
    // Filtering to a sitting of a named exam: a question carried over from
    // another exam's paper is not part of it, whatever date it still carries.
    if ((filters.year || filters.session) && filters.exam && isFromAnotherExamsPaper(q, filters.exam)) return false
    if (filters.search) {
      const needle = filters.search.toLowerCase()
      if (!q.stem.toLowerCase().includes(needle) && !q.id.toLowerCase().includes(needle)) return false
    }
    if (filters.concept) {
      const needle = filters.concept.toLowerCase()
      const matches = q.wiki_link.some(link => {
        const clean = link.replace(/\+/g, ' ').replace(/\.md$/i, '')
        const lastSegment = clean.split('/').filter(Boolean).pop() ?? ''
        return lastSegment.toLowerCase() === needle
      })
      if (!matches) return false
    }
    if (filters.concepts?.length) {
      const needles = new Set(filters.concepts.map(c => c.toLowerCase()))
      const matches = q.wiki_link.some(link => {
        const clean = link.replace(/\+/g, ' ').replace(/\.md$/i, '')
        const lastSegment = clean.split('/').filter(Boolean).pop() ?? ''
        return needles.has(lastSegment.toLowerCase())
      })
      if (!matches) return false
    }
    return true
  })
}
