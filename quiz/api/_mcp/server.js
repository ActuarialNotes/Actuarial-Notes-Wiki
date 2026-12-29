// Actuarial Notes as an MCP server — the tools, resources and prompts Claude
// and ChatGPT see when a reader adds the connector (docs/ai-connector.md).
//
//   tools      search / fetch        ChatGPT's connector contract (deep research
//                                     and company knowledge call exactly these)
//              list_exams / get_exam the syllabi: objectives, weights, readings
//              get_concept           a concept page, with where it is examined
//              get_practice_questions / check_answer
//                                     a practice loop that never shows the answer
//                                     before the student has given theirs
//              list_tools / describe_tool / run_tool
//                                     the Actuarial Tools calculators — the same
//                                     engine the app's Tools page runs
//                                     (docs/actuarial-tools.md §7)
//              search_assumptions / get_assumption
//                                     the Assumptions Bank: figures published
//                                     documents state (docs/assumptions-bank.md)
//   resources  the exam catalogue and each syllabus, plus templates for any
//              concept, source, guide or question
//   prompts    the skills: a study session, explaining a concept, a practice
//              quiz, a study plan
//
// Everything is read-only and drawn from the knowledge-base export, so every
// answer can carry the page it came from and that page's fact-check verdict.
// The protocol itself — both MCP eras — is protocol.js.

import { ErrorCode, McpError, ResourceNotFoundError } from './protocol.js'
import { normalizeTerm } from './knowledgeBase.js'
import { withConnectorSource } from './usage.js'
import { ASSUMPTION_KINDS, assumptionSet, assumptionsFor, jurisdictionCode, searchAssumptions } from './assumptions.js'
import {
  AREAS as TOOL_AREAS,
  TOOLS as CALCULATORS,
  ToolInputError as CalculatorInputError,
  MAX_BATCH_RUNS,
  assumptionRef,
  describeTool,
  filedRef,
  filingPagesNeeded,
  filingsInstalled,
  installAssumptionBank,
  installFilingPage,
  installFilings,
  runBatch,
  runPath,
  runTool,
  toolById,
  toolSearchText,
  toolSlug,
  toolSummary,
  unitFits,
} from '../_tools/engine.js'


export const SERVER_VERSION = '1.0.0'

/** Mirrors PUBLIC_SITE_URL in src/lib/aiConnector.ts (pinned by mcpServer.test.ts). */
export const DEFAULT_SITE_URL = 'https://quiz.actuarialnotes.com'

/** How long a client may treat a list or a read as fresh: the export only changes on deploy. */
const CACHE_TTL_MS = 60 * 60 * 1000

/** A fetched document is cut here; the rest is a link away. */
const MAX_TEXT = 40000

export const INSTRUCTIONS = `Actuarial Notes is a set of study notes for the SOA and CAS actuarial exams (list_exams gives every exam it covers and how far along each one is): each exam's syllabus with learning-objective weights and assigned readings, concept pages (definition, formulas in LaTeX, worked examples), source and regulation pages, exam-strategy guides, and a bank of past and sample exam questions with worked solutions.

- Ground answers about exam material in the notes: search (or get_concept / get_exam) before answering, and cite the page URL you relied on.
- Report what the notes say. Objectives, weights and readings come from get_exam; if something is not there, say so rather than filling it in.
- Every result carries a fact-check status. Nearly every practice question has been checked against its source; most concept and source pages have not, and read "Not fact checked". When an exact figure, formula or rule on an unchecked page matters, say so and point to the official reading. A "Known issue" or "Disputed" page has an unresolved problem: say so before relying on it.
- To quiz someone, get_practice_questions returns questions without their answers. Ask one at a time, wait for the student's answer, then call check_answer to mark it and show the official solution. Never reveal or hint at an answer first.
- An exam marked "in development" has a syllabus outline, few written concept pages and little or no question bank.
- For any actuarial calculation the calculators cover (development factors, chain ladder, Bornhuetter-Ferguson, Benktander, Cape Cod, on-level factors, trend fits (with intervals, exclusions, level shifts and breaks), frequency × severity and two-step trends, trend factors, expense provisions, indicated rates, deductibles and limited expected values, distribution probabilities, credibility, interest, annuities, loans, bonds, duration and immunization, and the MCT ratio), use list_tools / describe_tool / run_tool rather than doing the arithmetic yourself. For published figures — US and Canadian life tables, CPI and wage indexes, US Treasury yield curves, and what each Canadian P&C insurer filed with OSFI in its financial statements, in its capital test and by class of insurance and province — the Data Sources tools (area "data") read the publisher's own table and name its edition and licence; never quote such a figure from memory. For a rate-filing or capital assumption a regulator or statistical agency states (an expense or profit benchmark, a ULAE factor, a minimum or target capital ratio), use search_assumptions; pass the figure to a calculator as {"assumption": "<id>"} so the run records its source, and if the row is not entered, say so and give where the document prints it. Each tool does one thing; chain them by passing one result into the next. A result's judgments are choices the user owns: say which were left at their default and ask before treating a default as a selection. Quote its warnings, and give the user its app_url to open the same run.
- This is study material, not professional actuarial advice.`

const STATUS_WORDS = {
  ready: 'ready — every syllabus concept has a written page and at least one practice question',
  beta: 'beta — questions and pages are still being added and checked',
  development: 'in development — syllabus outline only, no practice questions yet',
}

const isObject = value => value !== null && typeof value === 'object' && !Array.isArray(value)

// ── Input checking ───────────────────────────────────────────────────────────

/** A bad argument: answered as a tool error the model can read and correct. */
class ToolInputError extends Error {}

function text(args, name, { required = false, max = 500 } = {}) {
  const value = args[name]
  if (value == null || value === '') {
    if (required) throw new ToolInputError(`"${name}" is required.`)
    return undefined
  }
  if (typeof value !== 'string') throw new ToolInputError(`"${name}" must be a string.`)
  const trimmed = value.trim()
  if (required && !trimmed) throw new ToolInputError(`"${name}" is required.`)
  if (trimmed.length > max) throw new ToolInputError(`"${name}" is longer than ${max} characters.`)
  return trimmed || undefined
}

function integer(args, name, { min, max, fallback }) {
  const value = args[name]
  if (value == null || value === '') return fallback
  const n = typeof value === 'string' ? Number(value) : value
  if (!Number.isInteger(n) || n < min || n > max) throw new ToolInputError(`"${name}" must be a whole number from ${min} to ${max}.`)
  return n
}

function choice(args, name, values) {
  const value = text(args, name, { max: 40 })
  if (value === undefined) return undefined
  const lower = value.toLowerCase()
  if (!values.includes(lower)) throw new ToolInputError(`"${name}" must be one of: ${values.join(', ')}.`)
  return lower
}

function stringList(args, name, max = 200) {
  const value = args[name]
  if (value == null) return []
  const list = Array.isArray(value) ? value : typeof value === 'string' ? value.split(',') : null
  if (!list) throw new ToolInputError(`"${name}" must be a list of question ids.`)
  return list.map(v => String(v).trim()).filter(Boolean).slice(0, max)
}

function examArg(ix, args, name = 'exam', { required = false } = {}) {
  const value = text(args, name, { required, max: 120 })
  if (value === undefined) return undefined
  const exam = ix.exam(value)
  if (!exam) throw new ToolInputError(`No exam called "${value}". Exams: ${ix.exams.map(e => e.key).join(', ')}.`)
  return exam
}

// ── Formatting ───────────────────────────────────────────────────────────────

const result = body => ({ content: [{ type: 'text', text: body }] })
const errorResult = body => ({ content: [{ type: 'text', text: body }], isError: true })

function factCheckLines(fc) {
  const lines = [`Fact check: ${fc.label} — ${fc.detail}`]
  // A source is only "checked against" once a check has happened.
  for (const s of fc.status === 'unverified' ? [] : fc.sources ?? []) {
    lines.push(`- Checked against ${s.label}${s.locator ? ` (${s.locator})` : ''}${s.url ? ` — ${s.url}` : ''}`)
  }
  return lines
}

function clip(body, url) {
  if (body.length <= MAX_TEXT) return body
  return `${body.slice(0, MAX_TEXT)}\n\n… (${body.length - MAX_TEXT} more characters — read the rest at ${url})`
}

function difficultySpread(questions) {
  const n = { easy: 0, medium: 0, hard: 0 }
  for (const q of questions) n[q.difficulty] = (n[q.difficulty] ?? 0) + 1
  return `easy ${n.easy} · medium ${n.medium} · hard ${n.hard}`
}

function examCatalogue(ix) {
  const rows = ix.exams.map(e => {
    const concepts = new Set(e.objectives.flatMap(o => o.concepts)).size
    return `| ${e.key} | ${e.name} — ${e.subject} | ${e.body} | ${STATUS_WORDS[e.status].split(' — ')[0]} | ${e.objectives.length} | ${concepts} | ${e.questionCount} |`
  })
  return [
    '# Exams covered by Actuarial Notes',
    '',
    '| Key | Exam | Body | Material | Objectives | Concepts | Practice questions |',
    '|---|---|---|---|---|---|---|',
    ...rows,
    '',
    `Material: ${Object.values(STATUS_WORDS).map(w => w.replace(' — ', ' = ')).join('; ')}.`,
    'Pass a key to get_exam for the syllabus, or to get_practice_questions for questions.',
  ].join('\n')
}

function examSyllabus(ix, exam) {
  const doc = ix.doc(exam.docId)
  const pool = ix.practicePool({ exam: exam.key })
  const lines = [
    `# ${exam.name} — ${exam.subject} (${exam.body})`,
    `Key: ${exam.key} · Material: ${STATUS_WORDS[exam.status]} · Syllabus page: ${exam.url}`,
    ...(doc ? factCheckLines(doc.factCheck) : []),
    '',
    exam.summary,
    '',
    '## Learning objectives',
  ]
  exam.objectives.forEach((o, i) => {
    const byObjective = pool.filter(q => objectiveMatches(q.objective, o.title))
    lines.push(
      '',
      `### ${i + 1}. ${o.title}${o.weight ? ` — ${o.weight} of the exam` : ''}`,
      `Concepts: ${o.concepts.join(', ') || '—'}`,
    )
    if (byObjective.length) lines.push(`Practice questions: ${byObjective.length} (${difficultySpread(byObjective)})`)
  })
  if (exam.readings.length) {
    lines.push('', '## Readings')
    for (const r of exam.readings) {
      lines.push(`- ${r.title}${r.detail ? ` — ${r.detail}` : ''}${r.docId ? ` (id: ${r.docId})` : ''}`)
    }
  }
  if (exam.guides.length) {
    lines.push('', '## Exam guides — format, scoring and how to study (read with fetch)')
    for (const g of exam.guides) lines.push(`- ${g.title} (id: ${g.id})`)
  }
  lines.push('', '## Practice question bank')
  lines.push(pool.length
    ? `${pool.length} questions (${difficultySpread(pool)}). Draw a set with get_practice_questions {"exam": "${exam.key}"}.`
    : 'No practice questions yet for this exam.')
  return lines.join('\n')
}

function objectiveMatches(questionObjective, title) {
  const strip = s => String(s ?? '').trim().replace(/^[A-Z]\.\s+/, '').replace(/\s+/g, ' ').toLowerCase()
  const a = strip(questionObjective)
  const b = strip(title)
  return a !== '' && (a === b || b.includes(a) || a.includes(b))
}

function conceptSummary(ix, doc) {
  const examLines = []
  for (const exam of ix.exams) {
    const objectives = exam.objectives.filter(o => o.concepts.some(c => c.toLowerCase() === doc.title.toLowerCase()))
    if (!objectives.length) continue
    examLines.push(`- ${exam.name} (${exam.key}) → ${objectives.map(o => `${o.title}${o.weight ? ` (${o.weight})` : ''}`).join('; ')}`)
  }
  const counts = [...ix.conceptQuestionCounts(doc.title)].map(([exam, n]) => `${n} on Exam ${exam}`)
  const aliases = doc.aliases.filter(a => normalizeTerm(a) !== normalizeTerm(doc.title)).slice(0, 6)
  const lines = [
    `# ${doc.title}`,
    `Concept page: ${doc.url} (id: ${doc.id})`,
    ...(aliases.length ? [`Also written: ${aliases.join(', ')}`] : []),
    ...(examLines.length ? ['On the syllabus of:', ...examLines] : ['Not on any exam syllabus in the notes (a supporting concept).']),
    counts.length
      ? `Practice questions: ${counts.join(', ')} — get_practice_questions {"concept": "${doc.title}"}`
      : 'Practice questions: none tagged with this concept.',
    ...factCheckLines(doc.factCheck),
    '',
    '---',
    '',
    doc.text
      ? clip(doc.text, doc.url)
      : '_This page has no content yet — the concept is named on the syllabus but not written up. Answer from the syllabus reading and say that the notes have no page for it._',
  ]
  if (doc.links.length) lines.push('', '---', `Linked pages: ${doc.links.join(', ')}`)
  return lines.join('\n')
}

function docFull(ix, doc) {
  if (doc.kind === 'exam') {
    const exam = ix.exams.find(e => e.docId === doc.id)
    if (exam) return examSyllabus(ix, exam)
  }
  if (doc.kind === 'concept') return conceptSummary(ix, doc)
  const meta = Object.entries(doc.meta ?? {})
    .filter(([k]) => !['aliases', 'tags', 'impacted_agents', 'order', 'section', 'exam', 'id'].includes(k))
    .map(([k, v]) => `${k}: ${Array.isArray(v) ? v.join(', ') : v}`)
  return [
    `# ${doc.title}`,
    `${doc.kind === 'guide' ? 'Guide' : 'Source'}: ${doc.url} (id: ${doc.id})`,
    ...(doc.exams.length ? [`Exams: ${doc.exams.join(', ')}`] : []),
    ...(meta.length ? [meta.join(' · ')] : []),
    ...factCheckLines(doc.factCheck),
    ...assumptionsFor(ix.kb, doc.id).map(s => `Figures read off it: ${s.title} — get_assumption {"assumption": "${s.id}"}`),
    '',
    '---',
    '',
    doc.text ? clip(doc.text, doc.url) : '_This page has no content yet._',
  ].join('\n')
}

function examName(ix, key) {
  return ix.exam(key)?.name ?? `Exam ${key}`
}

function questionHeading(ix, q) {
  return [
    examName(ix, q.exam),
    q.objective,
    q.topic,
    q.difficulty,
    // A sample set that prints no point value is filed with 0, never an invented one.
    q.points > 0 ? `${q.points} point${q.points === 1 ? '' : 's'}` : 'no point value printed',
    ...(q.sitting ? [`${q.originallyExam ?? examName(ix, q.exam)} ${q.sitting} paper`] : []),
  ].filter(Boolean).join(' · ')
}

function optionLines(options) {
  return options.map(o => `- ${o.key}) ${o.text}`)
}

// A multiple-selection question or part says so under its options, so an
// assistant asks for every letter rather than one.
const SELECT_ALL = '(Select every option that applies.)'
// A stem that already says so ("Select every option that applies.") isn't told twice.
const SAYS_SELECT_ALL = /\b(every|all) (options? )?that appl(y|ies)\b/i
const selectAllNote = (stem) => (SAYS_SELECT_ALL.test(stem ?? '') ? [] : ['', SELECT_ALL])
// A fill-in question's blanks are {{1}}, {{2}}, … where they sit in the text.
const blanksNote = (key) => {
  const n = String(key ?? '').split('|').length
  return ['', `(Fill in the ${n} blanks, {{1}} to {{${n}}}. Give the answers in order, separated by |.)`]
}

// A matching's items are numbered under its stem, and its options are the matches.
const itemLines = (items) => items.map((item, i) => `${i + 1}. ${item}`)
const matchingNote = (items) => ['', `(Match each of the ${items.length} items to one lettered option. Give the answers as each item's number and letter, such as 1C 2A.)`]

/** The question as a student sees it: no answer, no solution. */
function questionPrompt(ix, q) {
  const lines = [questionHeading(ix, q), '', q.stem]
  if (q.items?.length) lines.push('', 'Items:', ...itemLines(q.items), '', 'Options:')
  if (q.options.length) lines.push('', ...optionLines(q.options))
  if (q.type === 'matching' && q.items?.length) lines.push(...matchingNote(q.items))
  if (q.type === 'multiple-select') lines.push(...selectAllNote(q.stem))
  if (q.type === 'fill-in') lines.push(...blanksNote(q.answer))
  for (const part of q.parts ?? []) {
    // A question with no lettered parts is parsed as one implicit part with no
    // stem of its own: its points are already in the heading.
    const implicit = q.parts.length === 1 && !part.stem
    if (!implicit) lines.push('', `**(${part.label})** ${part.points ? `[${part.points} point${part.points === 1 ? '' : 's'}] ` : ''}${part.stem}`.trim())
    if (part.items?.length) lines.push('', 'Items:', ...itemLines(part.items), '', 'Options:')
    if (part.options.length) lines.push('', ...optionLines(part.options))
    if (part.type === 'matching' && part.items?.length) lines.push(...matchingNote(part.items))
    if (part.type === 'multiple-select') lines.push(...selectAllNote(`${q.stem}\n${part.stem}`))
    if (part.type === 'fill-in') lines.push(...blanksNote(part.answer))
  }
  if (q.factCheck.status !== 'unverified' || q.factCheck.openFindings > 0) lines.push('', `Fact check: ${q.factCheck.label} — ${q.factCheck.detail}`)
  return lines.join('\n')
}

function solutionLines(q) {
  const lines = []
  if (q.parts?.length) {
    for (const part of q.parts) {
      const label = q.parts.length === 1 ? '' : ` (${part.label})`
      if (part.answer) lines.push('', `### Answer${label}: ${keyText(part)}`)
      if (part.explanation) lines.push('', `### ${part.answer || q.noSolution ? 'Solution' : 'Model answer'}${label}`, part.explanation)
      if (part.examinerReport) lines.push('', `### Examiner's report${label}`, part.examinerReport)
    }
  } else {
    lines.push('', `### Answer: ${keyText(q)}`)
    if (q.explanation) lines.push('', '### Solution', q.explanation)
    if (q.examinerReport) lines.push('', "### Examiner's report", q.examinerReport)
  }
  return lines
}

/** A question's or part's key, written out for the solution. */
function keyText(q) {
  if (q.type === 'fill-in') return blanksText(q.answer)
  if (q.type === 'matching') return matchesText(q.answer, q.options)
  return answerText(q.answer, q.options)
}

/** A matching key, "1C 2A", as each item's match: "1 → C) Gamma; 2 → A) Poisson". */
function matchesText(key, options) {
  return Object.entries(readMatchKey(key))
    .map(([n, letter]) => {
      const option = options?.find(o => o.key === letter)
      return `${n} → ${option ? `${option.key}) ${option.text}` : letter}`
    })
    .join('; ')
}

/** Mirrors `readMatches` in src/lib/parser.ts: "1C 2A", "1-C, 2-A", "1: C". */
function readMatchKey(s) {
  const out = {}
  for (const m of String(s ?? '').matchAll(/(\d+)\s*[-:=.)]?\s*([A-Za-z])(?![A-Za-z])/g)) out[Number(m[1])] = m[2].toUpperCase()
  return out
}

/**
 * The letter a student matched to each of `count` items, item 1 first: pairs
 * ("1C 2A", "1-C, 2: A", "item 1 is C"), an object ({ "1": "C" }), an array
 * or JSON array of letters, or exactly `count` letters ("C, A, C"). Null when
 * nothing can be read or a letter names no option; an item left out is null.
 */
export function matchEntries(raw, count, options) {
  const keys = new Set(options.map(o => o.key))
  let letters = null
  let value = raw
  if (typeof raw === 'string') {
    try { value = JSON.parse(raw) } catch { value = raw }
  }
  if (Array.isArray(value)) letters = value.map(v => String(v ?? '').trim().toUpperCase())
  else if (value && typeof value === 'object') {
    letters = Array.from({ length: count }, (_, i) => String(value[i + 1] ?? value[String(i + 1)] ?? '').trim().toUpperCase())
  } else {
    const s = String(raw ?? '')
    const pairs = [...s.matchAll(/(\d+)\s*(?:[-:=.)→]|is|=>)?\s*\(?([A-Za-z])\)?(?![A-Za-z])/gi)]
    if (pairs.length > 0) {
      letters = Array.from({ length: count }, () => '')
      for (const [, n, letter] of pairs) if (Number(n) >= 1 && Number(n) <= count) letters[Number(n) - 1] = letter.toUpperCase()
    } else {
      const bare = s.toUpperCase().match(/\b[A-Z]\b/g) ?? (/^[A-Z]+$/i.test(s.trim()) ? [...s.trim().toUpperCase()] : [])
      if (bare.length === count) letters = bare
    }
  }
  if (!letters || letters.every(l => l === '')) return null
  const filled = Array.from({ length: count }, (_, i) => letters[i] || null)
  return filled.some(l => l !== null && !keys.has(l)) ? null : filled
}

/** check_answer's marking of a matching: every item or nothing, as the CAS marks it. */
export function markMatches(q, raw) {
  const count = q.items?.length ?? 0
  const entries = matchEntries(raw, count, q.options)
  if (!entries) return { entries: null, correct: false, marks: [] }
  const key = readMatchKey(q.answer)
  const marks = entries.map((letter, i) => letter === key[i + 1])
  return { entries, correct: marks.length > 0 && marks.every(Boolean), marks }
}

function matchLines(q, marked) {
  const key = readMatchKey(q.answer)
  return marked.entries.map((letter, i) => `- ${i + 1}: ${marked.marks[i] ? 'right' : 'wrong'} — student matched ${letter ?? 'nothing'}, key ${key[i + 1]}`)
}

/** A fill-in key, "3.6|1,250", as each blank's answer: "{{1}} 3.6; {{2}} 1,250". */
function blanksText(key) {
  return String(key ?? '').split('|').map((k, i) => `{{${i + 1}}} ${k.trim()}`).join('; ')
}

function answerText(answer, options) {
  const option = options?.find(o => o.key === answer)
  if (option) return `${option.key}) ${option.text}`
  // A multiple selection's key is several letters: each option on its own.
  const many = /^[A-E]{2,}$/.test(String(answer ?? '')) && options?.length
    ? [...answer].map(k => options.find(o => o.key === k)).filter(Boolean)
    : []
  return many.length === answer.length ? many.map(o => `${o.key}) ${o.text}`).join('; ') : answer
}

function questionFull(ix, q) {
  return [
    `# Practice question ${q.id}`,
    `Open in the app: ${q.url}`,
    '',
    questionPrompt(ix, q),
    ...solutionLines(q),
    '',
    `Concepts: ${q.concepts.join(', ') || '—'}`,
    `Fact check: ${q.factCheck.label} — ${q.factCheck.detail}`,
  ].join('\n')
}

// ── Marking ──────────────────────────────────────────────────────────────────

/** Mirrors `normalizeAnswerText` in src/lib/parser.ts: "$3,400" and "3400" are one answer, and so are "3.6%" and "3.6". */
export function normalizeAnswerText(value) {
  const trimmed = String(value ?? '').trim()
  const stripped = trimmed.replace(/[$€£,]/g, '').replace(/\s*%$/, '')
  const num = Number(stripped)
  if (stripped !== '' && !isNaN(num)) return String(Math.round(num * 10000) / 10000)
  return trimmed.toLowerCase()
}

/** The option a student means — "C", "(c)", "C) 20", "answer: C", or the option's own text — or null. */
export function optionLetter(raw, options) {
  const s = String(raw ?? '').trim()
  const keys = new Set(options.map(o => o.key))
  const bare = /^\(?\s*([A-Ea-e])\s*\)?\s*[.:]?\s*$/.exec(s) ?? /^\(?([A-Ea-e])[).:\]]\s*\S/.exec(s)
    ?? /^(?:the\s+)?(?:answer|option|choice)\s*(?:is\s*)?:?\s*\(?([A-Ea-e])\b/i.exec(s)
  if (bare && keys.has(bare[1].toUpperCase())) return bare[1].toUpperCase()
  const wanted = normalizeAnswerText(s)
  const byText = options.find(o => normalizeAnswerText(o.text.replace(/\$/g, '')) === wanted || normalizeAnswerText(o.text) === wanted)
  return byText ? byText.key : null
}

/**
 * check_answer's marking of a multiple-choice answer: the option the answer
 * means, and whether it is the key. The raid marks with this too
 * (api/raid.js), so a hit on the boss is judged exactly as the connector judges.
 */
export function markChoice(q, raw) {
  const letter = optionLetter(raw, q.options)
  return { letter, correct: letter !== null && letter === q.answer }
}

/**
 * The options a student means for a multiple-selection question — "A, C and E",
 * "ACE", "a c e" — as the key is stored (letters in order, each once), or null
 * when no option letter can be read or one names no option. Mirrors
 * `selectionKey` in src/lib/parser.ts.
 */
export function selectionLetters(raw, options) {
  const s = String(raw ?? '').trim().toUpperCase()
  const keys = new Set(options.map(o => o.key))
  const tokens = /^[A-Z]+$/.test(s) ? [...s] : s.match(/\b[A-Z]\b/g) ?? []
  if (tokens.length === 0 || tokens.some(k => !keys.has(k))) return null
  return [...new Set(tokens)].sort().join('')
}

/** check_answer's marking of a multiple selection: all or nothing, as the CAS marks it. */
export function markSelection(q, raw) {
  const letters = selectionLetters(raw, q.options)
  return { letters, correct: letters !== null && letters === q.answer }
}

/**
 * What a student typed in each of `count` blanks: an array, a JSON array, or
 * a string with the entries separated by |, ; or new lines, or numbered
 * ("1) 3.6 2) 1250"). Never split on commas: "1,250" is one number. Null when
 * the count doesn't come out right.
 */
export function blankEntries(raw, count) {
  let entries = null
  if (Array.isArray(raw)) entries = raw.map(v => String(v ?? ''))
  else {
    const s = String(raw ?? '').trim()
    if (s.startsWith('[')) {
      try {
        const v = JSON.parse(s)
        if (Array.isArray(v)) entries = v.map(x => String(x ?? ''))
      } catch { /* not JSON: read it as text */ }
    }
    if (!entries) {
      const numbered = [...s.matchAll(/(?:^|\s)(?:\{\{(\d+)\}\}:?|\(?(\d+)[).:])\s+(.+?)(?=\s+(?:\{\{\d+\}\}|\(?\d+[).:])\s|$)/g)]
        .map(m => [m[0], m[1] ?? m[2], m[3]])
      const split = s.split(/\s*[|;\n]\s*/).filter(x => x !== '')
      if (split.length === count) entries = split
      else if (numbered.length === count && numbered.every((m, i) => Number(m[1]) === i + 1)) entries = numbered.map(m => m[2])
      else if (count === 1 && s) entries = [s]
    }
  }
  if (!entries || entries.length !== count) return null
  return entries.map(e => e.trim().replace(/[;|]$/, '').trim())
}

/** check_answer's marking of a fill-in: each blank as a free entry, the whole all or nothing. */
export function markBlanks(key, raw) {
  const keys = String(key ?? '').split('|').map(k => k.trim())
  const entries = blankEntries(raw, keys.length)
  if (!entries) return { entries: null, verdicts: [], correct: false }
  const verdicts = keys.map((k, i) => markFreeEntry(entries[i], k))
  return { entries, verdicts, correct: verdicts.every(v => v === 'correct') }
}

function blankLines(key, marked) {
  const keys = String(key ?? '').split('|').map(k => k.trim())
  return keys.map((k, i) => `- {{${i + 1}}}: ${VERDICT[marked.verdicts[i]]} — student entered ${marked.entries[i]}, key ${k}`)
}

function numeric(value) {
  const n = Number(String(value ?? '').trim().replace(/[$€£,\s]/g, ''))
  return Number.isFinite(n) ? n : null
}

/** 'correct' | 'close' | 'incorrect' for an entered number or phrase against the key. */
function markFreeEntry(given, key) {
  if (normalizeAnswerText(given) === normalizeAnswerText(key)) return 'correct'
  const a = numeric(given)
  const b = numeric(key)
  if (a !== null && b !== null && b !== 0 && Math.abs(a - b) / Math.abs(b) <= 0.01) return 'close'
  return 'incorrect'
}

const VERDICT = { correct: '✅ Correct', close: '≈ Close — check rounding against the key', incorrect: '❌ Incorrect' }

// ── Tools ────────────────────────────────────────────────────────────────────

const READ_ONLY = { readOnlyHint: true, destructiveHint: false, idempotentHint: true, openWorldHint: false }

function invoking(busy, done) {
  // ChatGPT shows these while a tool runs; other clients ignore them.
  return { 'openai/toolInvocation/invoking': busy, 'openai/toolInvocation/invoked': done }
}

const DOC_TYPES = ['concept', 'exam', 'resource', 'guide', 'question']
const EXAM_ARG = {
  type: 'string',
  description: 'Exam key or name, e.g. "P", "FAM", "MAS-I", "5" (also accepts "Exam P", "Probability", "MAS 1"…). list_exams gives every key.',
}

export const TOOLS = [
  {
    name: 'search',
    title: 'Search Actuarial Notes',
    description:
      'Search the Actuarial Notes knowledge base for the SOA/CAS actuarial exams — concept pages (definitions, formulas, worked examples), exam syllabi, textbook and regulation pages, exam-strategy guides and practice questions. Returns ranked results as JSON: {"results": [{id, title, url, text, type, exams, fact_check}]}, where text is a short snippet. Read a result in full with fetch. Search before answering any question you mean to ground in the notes.',
    inputSchema: {
      type: 'object',
      properties: {
        query: { type: 'string', description: 'What to look for: a concept, formula, method, reading or question, e.g. "chain ladder method", "Bühlmann credibility", "present value of an annuity-immediate".' },
        type: { type: 'string', enum: DOC_TYPES, description: 'Only return this kind of document.' },
        exam: { ...EXAM_ARG, description: `Only return material for this exam. ${EXAM_ARG.description}` },
        limit: { type: 'integer', minimum: 1, maximum: 20, default: 8, description: 'How many results (default 8).' },
      },
      required: ['query'],
    },
    annotations: { title: 'Search Actuarial Notes', ...READ_ONLY },
    _meta: invoking('Searching Actuarial Notes…', 'Searched Actuarial Notes'),
    run(args, ix) {
      const query = text(args, 'query', { required: true })
      const type = choice(args, 'type', DOC_TYPES)
      const exam = examArg(ix, args)
      const limit = integer(args, 'limit', { min: 1, max: 20, fallback: 8 })
      const hits = ix.search(query, { type, exam: exam?.key, limit })
      const results = hits.map(({ type: kind, item, snippet }) => kind === 'question'
        ? {
            id: `question/${item.id}`,
            title: `${examName(ix, item.exam)} practice question ${item.id} — ${item.topic} (${item.difficulty})`,
            url: item.url,
            text: snippet,
            type: 'question',
            exams: [item.exam],
            fact_check: item.factCheck.label,
          }
        : {
            id: item.id,
            title: item.title,
            url: item.url,
            text: snippet || item.summary,
            type: kind,
            exams: item.exams,
            fact_check: item.factCheck.label,
          })
      return result(JSON.stringify({ results }))
    },
  },
  {
    name: 'fetch',
    title: 'Read an Actuarial Notes document',
    description:
      'Read one Actuarial Notes document in full by the id a search result gave you — e.g. "concept/Bayes Theorem", "exam/FM", "resource/Basic Ratemaking (Werner - 2016)", "question/p-004". Returns JSON {id, title, text, url, metadata} with the document as markdown (formulas in LaTeX). A practice question is returned with its answer and solution, so to quiz someone use get_practice_questions and check_answer instead.',
    inputSchema: {
      type: 'object',
      properties: { id: { type: 'string', description: 'The document id from a search result (a concept name or exam key also works).' } },
      required: ['id'],
    },
    annotations: { title: 'Read an Actuarial Notes document', ...READ_ONLY },
    _meta: invoking('Reading Actuarial Notes…', 'Read from Actuarial Notes'),
    run(args, ix) {
      const id = text(args, 'id', { required: true })
      const hit = ix.resolve(id)
      if (!hit) return errorResult(`No document with id "${id}". Use search to find one.`)
      if (hit.withheld) {
        return errorResult(`Question ${hit.withheld.id} is withheld: ${hit.withheld.reason} It is kept out of every quiz until it is fixed.`)
      }
      if (hit.question) {
        const q = hit.question
        return result(JSON.stringify({
          id: `question/${q.id}`,
          title: `${examName(ix, q.exam)} practice question ${q.id}`,
          text: questionFull(ix, q),
          url: q.url,
          metadata: { type: 'question', exam: q.exam, topic: q.topic, objective: q.objective, difficulty: q.difficulty, sitting: q.sitting, concepts: q.concepts, fact_check: q.factCheck.label },
        }))
      }
      const doc = hit.doc
      return result(JSON.stringify({
        id: doc.id,
        title: doc.title,
        text: docFull(ix, doc),
        url: doc.url,
        metadata: { type: doc.kind, exams: doc.exams, fact_check: doc.factCheck.label, last_checked: doc.factCheck.checked, source_file: doc.path },
      }))
    },
  },
  {
    name: 'list_exams',
    title: 'List exams',
    description:
      'List the SOA and CAS actuarial exams Actuarial Notes covers, with each exam\'s key, subject, how far along its material is (ready, beta or in development), and how many practice questions it has.',
    inputSchema: { type: 'object', properties: {}, additionalProperties: false },
    annotations: { title: 'List exams', ...READ_ONLY },
    _meta: invoking('Listing exams…', 'Listed exams'),
    run(_args, ix) {
      return result(examCatalogue(ix))
    },
  },
  {
    name: 'get_exam',
    title: 'Get an exam syllabus',
    description:
      "An exam's syllabus from Actuarial Notes: its learning objectives with their share of the exam and the concepts under each, the assigned readings with chapters, the exam-day guides (format, scoring, calculators, strategy), and the practice-question bank by objective and difficulty. Use it to orient a study session, answer \"what's on the exam\", or build a study plan.",
    inputSchema: { type: 'object', properties: { exam: EXAM_ARG }, required: ['exam'] },
    annotations: { title: 'Get an exam syllabus', ...READ_ONLY },
    _meta: invoking('Reading the syllabus…', 'Read the syllabus'),
    run(args, ix) {
      return result(examSyllabus(ix, examArg(ix, args, 'exam', { required: true })))
    },
  },
  {
    name: 'get_concept',
    title: 'Read a concept page',
    description:
      'Read a concept page from Actuarial Notes by name — the definition, formulas (LaTeX) and worked examples — together with the exams and learning objectives it is tested under, the pages it links to, how many practice questions cover it, and its fact-check status. Accepts common variants and abbreviations ("MLE", "Buhlmann credibility", "IBNR", "annuities").',
    inputSchema: {
      type: 'object',
      properties: { name: { type: 'string', description: 'The concept, e.g. "Bayes Theorem", "Chain Ladder Method", "Macaulay Duration".' } },
      required: ['name'],
    },
    annotations: { title: 'Read a concept page', ...READ_ONLY },
    _meta: invoking('Reading the concept page…', 'Read the concept page'),
    run(args, ix) {
      const name = text(args, 'name', { required: true })
      const doc = ix.concept(name)
      if (doc) return result(conceptSummary(ix, doc))
      const near = ix.suggestConcepts(name)
      return errorResult(`No concept page called "${name}".${near.length ? ` Closest pages: ${near.join('; ')}.` : ''} Try get_concept with one of those, or search.`)
    },
  },
  {
    name: 'get_practice_questions',
    title: 'Draw practice questions',
    description:
      'Draw practice questions from the Actuarial Notes question bank — past SOA/CAS exam and sample questions with official worked solutions. The answers are NOT included: present one question at a time exactly as written, let the student answer, then call check_answer. Filter by exam and optionally by concept, learning objective, topic, difficulty or past sitting. Pass the ids already asked in `exclude` to draw fresh ones.',
    inputSchema: {
      type: 'object',
      properties: {
        exam: { ...EXAM_ARG, description: `The exam to draw from (required unless a concept is given). ${EXAM_ARG.description}` },
        concept: { type: 'string', description: 'Only questions on this concept, e.g. "Conditional Probability".' },
        objective: { type: 'string', description: 'Only questions under this learning objective, as get_exam lists it, e.g. "Univariate Random Variables".' },
        topic: { type: 'string', description: 'Only questions whose topic contains this, e.g. "Deductible".' },
        difficulty: { type: 'string', enum: ['easy', 'medium', 'hard'] },
        sitting: { type: 'string', description: 'Only questions from one past paper, e.g. "Fall 2019" or "2014" (CAS papers carry a sitting).' },
        count: { type: 'integer', minimum: 1, maximum: 10, default: 3, description: 'How many questions (default 3).' },
        exclude: { type: 'array', items: { type: 'string' }, description: 'Question ids not to draw again.' },
        seed: { type: 'integer', description: 'Set to repeat the same draw.' },
      },
    },
    annotations: { title: 'Draw practice questions', readOnlyHint: true, destructiveHint: false, idempotentHint: false, openWorldHint: false },
    _meta: invoking('Drawing practice questions…', 'Drew practice questions'),
    run(args, ix) {
      const exam = examArg(ix, args)
      const conceptName = text(args, 'concept', { max: 200 })
      const objective = text(args, 'objective', { max: 200 })
      const topic = text(args, 'topic', { max: 200 })
      const difficulty = choice(args, 'difficulty', ['easy', 'medium', 'hard'])
      const sitting = text(args, 'sitting', { max: 40 })
      const count = integer(args, 'count', { min: 1, max: 10, fallback: 3 })
      const seed = integer(args, 'seed', { min: -(2 ** 31), max: 2 ** 31 - 1, fallback: undefined })
      const exclude = new Set(stringList(args, 'exclude').map(id => id.replace(/^question\//i, '').toLowerCase()))
      if (!exam && !conceptName) throw new ToolInputError('Give an exam (e.g. "P") or a concept to draw questions for.')
      let concept
      if (conceptName) {
        concept = ix.concept(conceptName)
        if (!concept) {
          const near = ix.suggestConcepts(conceptName)
          return errorResult(`No concept page called "${conceptName}".${near.length ? ` Closest pages: ${near.join('; ')}.` : ''}`)
        }
      }
      const pool = ix.practicePool({ exam: exam?.key, concept: concept?.title, objective, topic, difficulty, sitting })
        .filter(q => !exclude.has(q.id.toLowerCase()))
      const scope = [exam?.name, concept?.title, objective, topic, difficulty, sitting].filter(Boolean).join(' · ')
      if (pool.length === 0) {
        const hint = exam && exam.questionCount === 0
          ? `${exam.name} has no practice questions yet.`
          : 'Nothing matches — loosen a filter (get_exam lists the objectives and their question counts).'
        return errorResult(`No practice questions for ${scope || 'that selection'}. ${hint}`)
      }
      const drawn = sample(pool, count, seed)
      const ids = drawn.map(q => q.id)
      const lines = [
        `# Practice set — ${scope} · ${drawn.length} question${drawn.length === 1 ? '' : 's'}`,
        'Answers are hidden. Ask one question at a time, exactly as written, and wait for the student\'s answer. Then call check_answer with the question id and their answer. Don\'t reveal or hint at an answer first.',
        `Take this set in the Actuarial Notes app (progress is tracked there): ${withConnectorSource(`${ix.kb.site}/quiz?ids=${ids.map(encodeURIComponent).join(',')}`, 'get_practice_questions')}`,
        `(${pool.length} questions matched; to draw more without repeats, pass these ids in exclude.)`,
      ]
      drawn.forEach((q, i) => lines.push('', '---', '', `## Question ${i + 1} · id: ${q.id}`, questionPrompt(ix, q)))
      return result(lines.join('\n'))
    },
  },
  {
    name: 'check_answer',
    title: 'Check an answer',
    description:
      "Mark a student's answer to a practice question and reveal the official answer and worked solution (and the examiner's report for CAS written questions). Call it only after the student has answered. Multiple-choice letters and numeric answers are marked automatically; a written answer comes back with the model solution for you to grade against. Omit the answer to just reveal the solution.",
    inputSchema: {
      type: 'object',
      properties: {
        question_id: { type: 'string', description: 'The question id, e.g. "p-004" or "cas5-2013f-q1".' },
        answer: { type: 'string', description: "The student's answer: an option letter (\"C\"), every letter they select for a select-all question (\"A, C\"), each blank's entry in order separated by | for a fill-in (\"3.6 | 1,250\"), each item's number and letter for a matching (\"1C 2A 3C\"), a number, or their written response." },
        parts: {
          type: 'object',
          additionalProperties: { type: 'string' },
          description: 'For a multi-part question, the student\'s answer to each part, keyed by part letter, e.g. {"a": "1.25", "b": "C"}.',
        },
      },
      required: ['question_id'],
    },
    annotations: { title: 'Check an answer', ...READ_ONLY },
    _meta: invoking('Checking the answer…', 'Checked the answer'),
    run(args, ix) {
      const id = text(args, 'question_id', { required: true, max: 120 })
      const answer = text(args, 'answer', { max: 5000 })
      const parts = isObject(args.parts) ? args.parts : null
      const withheld = ix.withheldQuestion(id)
      if (withheld) return errorResult(`Question ${withheld.id} is withheld: ${withheld.reason}`)
      const q = ix.question(id)
      if (!q) return errorResult(`No practice question with id "${id}".`)
      const marked = markQuestion(ix, q, answer, parts)
      return marked.unreadable ? errorResult(marked.text) : result(marked.text)
    },
  },
]

// ── Calculators (docs/actuarial-tools.md §7) ─────────────────────────────────

const AREA_IDS = TOOL_AREAS.map(a => a.id)

/** The MCP tools that run the calculators, which may read OSFI's filings. */
const CALCULATOR_TOOLS = new Set(['list_tools', 'describe_tool', 'run_tool'])

function calculator(args) {
  const id = text(args, 'tool', { required: true, max: 120 })
  const spec = toolById(id)
  if (!spec) throw new ToolInputError(`No calculator called "${id}". Call list_tools for the ids.`)
  return spec
}

/** A method's concept pages, with their URLs and fact checks where the notes have them. */
function methodRefs(ix, method) {
  return {
    concepts: method.concepts.map(name => {
      const doc = ix?.concept(name)
      return doc ? { name: doc.title, url: doc.url, fact_check: doc.factCheck.label } : { name }
    }),
    readings: method.readings,
  }
}

TOOLS.push(
  {
    name: 'list_tools',
    title: 'List actuarial calculators',
    description:
      'List the Actuarial Tools calculators: each does one thing and answers one question (e.g. "What\'s the Bornhuetter-Ferguson ultimate?"). Returns JSON {"tools": [{id, name, area, answers, version}]}. Call describe_tool for a tool\'s inputs, then run_tool. Use these instead of doing actuarial arithmetic yourself.',
    inputSchema: {
      type: 'object',
      properties: {
        area: { type: 'string', enum: AREA_IDS, description: 'Only tools in this practice area.' },
        query: { type: 'string', description: 'Words to match against a tool\'s name, the short names it goes by ("BF", "LDF"), the question it answers and its method\'s concepts, e.g. "ultimate", "credibility", "annuity".' },
      },
    },
    annotations: { title: 'List actuarial calculators', ...READ_ONLY },
    standalone: true,
    _meta: invoking('Listing calculators…', 'Listed calculators'),
    run(args) {
      const area = choice(args, 'area', AREA_IDS)
      const query = text(args, 'query')
      const words = query ? normalizeTerm(query).split(' ').filter(Boolean) : []
      const tools = CALCULATORS
        .filter(t => !area || t.area === area)
        .filter(t => words.every(w => normalizeTerm([t.id, ...toolSearchText(t)].join(' ')).includes(w)))
        .map(toolSummary)
      return result(JSON.stringify({ tools }))
    },
  },
  {
    name: 'describe_tool',
    title: 'Describe a calculator',
    description:
      'Everything needed to call one calculator: its input JSON Schema (rates are decimals, 0.05 for 5%), the judgments it takes (left out, the default is used and the result says so), its notation, the concept pages and readings that define its method, and which tools its result can feed next.',
    inputSchema: {
      type: 'object',
      properties: { tool: { type: 'string', description: 'The tool id from list_tools, e.g. "reserving.chain_ladder".' } },
      required: ['tool'],
    },
    annotations: { title: 'Describe a calculator', ...READ_ONLY },
    standalone: true,
    _meta: invoking('Reading the calculator…', 'Read the calculator'),
    run(args, ix) {
      const spec = calculator(args)
      return result(JSON.stringify({ ...describeTool(spec), method: methodRefs(ix, spec.method) }))
    },
  },
  {
    name: 'run_tool',
    title: 'Run a calculator',
    description:
      'Run one calculator on the user\'s data. Returns JSON: summary, tiles (the headline results), table, values (typed, to pass into the next tool), judgments (each with default: true/false — surface the defaulted ones to the user), warnings, trace (each step\'s formula and result), method (concept pages with their fact check), input_hash and app_url, which opens the same run in the app for the user to check. Deterministic: the same input gives the same result. '
      + 'To run the same calculator over several inputs at once — eight coverages\' trend fits, one trend factor per accident year — pass "runs": [{label, input}] (up to ' + MAX_BATCH_RUNS + '); "input" is then shared by every run, each run\'s own input laid over it. A batch returns a comparison table (one row per run) and each run\'s summary, values, warnings, defaulted judgments and app_url, without its trace or table; run one alone for those. A run whose input can\'t be read carries an error instead, and the others still run.',
    inputSchema: {
      type: 'object',
      properties: {
        tool: { type: 'string', description: 'The tool id from list_tools.' },
        input: { type: 'object', description: 'The input, keyed by the field names describe_tool gives. Omitted fields take their defaults. A field with x-assumption-kinds also takes {"assumption": "<id>"} from search_assumptions. With "runs", the input every run shares.' },
        runs: {
          type: 'array',
          minItems: 1,
          maxItems: MAX_BATCH_RUNS,
          description: 'Several runs of the same calculator, each {label, input}: its input is laid over the shared "input".',
          items: {
            type: 'object',
            properties: {
              label: { type: 'string', description: 'What this run is, e.g. "Collision frequency" or "AY 2021".' },
              input: { type: 'object', description: 'This run\'s own fields.' },
            },
          },
        },
      },
      required: ['tool'],
    },
    annotations: { title: 'Run a calculator', ...READ_ONLY },
    standalone: true,
    _meta: invoking('Calculating…', 'Calculated'),
    run(args, ix, { site }) {
      const spec = calculator(args)
      if (args.input !== undefined && !isObject(args.input)) throw new ToolInputError('"input" must be an object keyed by field name.')
      if (args.runs !== undefined) return result(JSON.stringify(batch(spec, args, site)))
      let run
      try {
        run = runTool(spec, args.input ?? {})
      } catch (err) {
        if (err instanceof CalculatorInputError) throw new ToolInputError(`${err.message} Call describe_tool for "${spec.id}" to see its fields.`)
        throw err
      }
      const { input, inputHash, ...rest } = run
      return result(JSON.stringify({
        ...rest,
        input,
        input_hash: inputHash,
        method: methodRefs(ix, spec.method),
        tested_against: toolSummary(spec).tested_against,
        app_url: withConnectorSource(`${site}${runPath(toolSlug(spec), linkInput(input, args.input), spec.area)}`, 'run_tool'),
      }))
    },
  },
)

/**
 * A run's input for its link: the numbers it used, with each value given by
 * reference (a bank figure, a filed cell) put back as that reference, so the
 * app opens the run with its sources rather than bare numbers.
 */
function linkInput(input, given) {
  const out = { ...input }
  for (const [key, value] of Object.entries(isObject(given) ? given : {})) {
    if (key in out && (assumptionRef(value) || filedRef(value))) out[key] = value
  }
  return out
}

/** run_tool over several inputs: the comparison first, then each run, short. */
function batch(spec, args, site) {
  if (!Array.isArray(args.runs) || args.runs.some(r => !isObject(r))) throw new ToolInputError('"runs" must be an array of {label, input} objects.')
  let out
  try {
    out = runBatch(spec, args.input ?? {}, args.runs)
  } catch (err) {
    if (err instanceof CalculatorInputError) throw new ToolInputError(`${err.message} Call describe_tool for "${spec.id}" to see its fields.`)
    throw err
  }
  return {
    tool: out.tool,
    version: out.version,
    comparison: out.comparison,
    runs: out.runs.map(({ label, result: run, error }, i) => (run
      ? {
          label,
          summary: run.summary,
          values: run.values,
          warnings: run.warnings,
          defaulted_judgments: run.judgments.filter(j => j.default).map(j => j.field),
          input_hash: run.inputHash,
          app_url: withConnectorSource(`${site}${runPath(toolSlug(spec), linkInput(run.input, { ...args.input, ...args.runs[i].input }), spec.area)}`, 'run_tool'),
        }
      : { label, error })),
    tested_against: toolSummary(spec).tested_against,
  }
}

// ── The Assumptions Bank (docs/assumptions-bank.md §4.6) ─────────────────────

/** The calculator fields that take a row's figure, each given as `{ "assumption": "<id>" }`. */
function takenBy(row) {
  if (row.value == null) return []
  return CALCULATORS.flatMap(t => t.fields
    .filter(f => f.kind === 'number' && f.bank?.includes(row.kind) && unitFits(row.unit, f.unit))
    .map(f => ({ tool: t.id, field: f.key })))
}

/** A row as an assistant reads it: a blank says it is one, and where the figure is printed. */
function assumptionRow(row) {
  const takes = takenBy(row)
  return {
    id: row.id,
    label: row.label,
    kind: row.kind,
    ...(row.basis ? { basis: row.basis } : {}),
    ...(row.kind === 'fact' ? {} : { value: row.value }),
    printed: row.printed || null,
    ...(row.meaning ? { meaning: row.meaning } : {}),
    locator: row.locator,
    ...(row.printed ? {} : { not_entered: 'The document has this, but it has not been read into the bank. Read it off the document at the locator; do not supply a figure from memory.' }),
    ...(takes.length ? { use_in: takes } : {}),
  }
}

function asOfArg(args) {
  const value = text(args, 'as_of', { max: 10 })
  if (value === undefined) return new Date().toISOString().slice(0, 10)
  const date = new Date(`${value}T00:00:00Z`)
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value) || Number.isNaN(date.getTime()) || date.toISOString().slice(0, 10) !== value) {
    throw new ToolInputError('"as_of" must be a date written YYYY-MM-DD.')
  }
  return value
}

TOOLS.push(
  {
    name: 'search_assumptions',
    title: 'Search published assumptions',
    description:
      'Search the Assumptions Bank: figures and facts that regulators and statistical agencies state in published documents, for ratemaking, reserving and capital work (e.g. the AIRB\'s expense and profit benchmarks, GISA\'s ULAE factors, OSFI\'s minimum and target MCT ratios). Returns JSON {"as_of", "match", "total", "assumptions": [{id, label, kind, value, printed, locator, publisher, edition, effective, document, url, fact_check, use_in}]}. value is the decimal a calculator takes (0.06 for 6.0%), printed is what the document shows, and use_in names the calculator fields that take it: pass {"assumption": "<id>"} there in run_tool. A row with not_entered has no figure yet. match "closest" means nothing matched every word. Never quote such a figure from memory.',
    inputSchema: {
      type: 'object',
      properties: {
        query: { type: 'string', description: 'What to look for, e.g. "Alberta profit provision", "ULAE factor 2023", "supervisory target". Leave it out to list everything the filters keep.' },
        kind: { type: 'string', enum: ASSUMPTION_KINDS, description: 'Only this kind of figure. A calculator field\'s x-assumption-kinds (describe_tool) names the kinds it takes.' },
        publisher: { type: 'string', description: 'Only this publisher, by name or short name, e.g. "OSFI", "AIRB", "GISA".' },
        jurisdiction: { type: 'string', description: 'Only figures that apply in this place, its country\'s included, e.g. "CA-AB", "Ontario", "CA".' },
        as_of: { type: 'string', description: 'Only editions in force on this date, YYYY-MM-DD (default today).' },
        limit: { type: 'integer', minimum: 1, maximum: 50, default: 20, description: 'How many rows (default 20).' },
      },
    },
    annotations: { title: 'Search published assumptions', ...READ_ONLY },
    _meta: invoking('Searching published assumptions…', 'Searched published assumptions'),
    run(args, ix) {
      const query = text(args, 'query')
      const kind = choice(args, 'kind', ASSUMPTION_KINDS)
      const publisher = text(args, 'publisher', { max: 120 })
      const place = text(args, 'jurisdiction', { max: 60 })
      const jurisdiction = place && jurisdictionCode(place)
      if (place && !jurisdiction) throw new ToolInputError(`"jurisdiction" must be a country or province, such as "CA", "CA-AB" or "Alberta".`)
      const asOf = asOfArg(args)
      const limit = integer(args, 'limit', { min: 1, max: 50, fallback: 20 })
      const { match, hits } = searchAssumptions(ix.kb.assumptions, { query, kind, publisher, jurisdiction, asOf })
      return result(JSON.stringify({
        as_of: asOf,
        match,
        total: hits.length,
        assumptions: hits.slice(0, limit).map(({ set, row }) => ({
          ...assumptionRow(row),
          set: set.id,
          title: set.title,
          publisher: set.publisher,
          edition: set.edition,
          effective: set.effective,
          jurisdiction: set.jurisdiction,
          ...(set.line ? { line: set.line } : {}),
          document: set.document,
          url: withConnectorSource(set.url, 'search_assumptions'),
          fact_check: set.factCheck.label,
        })),
      }))
    },
  },
  {
    name: 'get_assumption',
    title: 'Read a published assumption',
    description:
      'Read one set of the Assumptions Bank in full, or one row of it, by the id search_assumptions gives: what the figures are, every row with where the document prints it, the edition and the date it applies from, any newer or older edition, the publisher\'s document, and its fact check.',
    inputSchema: {
      type: 'object',
      properties: { assumption: { type: 'string', description: 'A set\'s id, or a row\'s ("<set>#<row>").' } },
      required: ['assumption'],
    },
    annotations: { title: 'Read a published assumption', ...READ_ONLY },
    _meta: invoking('Reading the assumption…', 'Read the assumption'),
    run(args, ix) {
      const id = text(args, 'assumption', { required: true, max: 300 })
      const found = assumptionSet(ix.kb, id)
      if (found?.withheld) return errorResult(`"${found.withheld.id}" is withheld: ${found.withheld.reason} It is kept out of every calculator until it is fixed.`)
      if (!found) return errorResult(`No assumption with id "${id}". Use search_assumptions to find one.`)
      const { set, rows } = found
      const older = ix.kb.assumptions.filter(s => s.supersededBy === set.id).map(s => s.id)
      return result(JSON.stringify({
        id: set.id,
        title: set.title,
        summary: set.summary,
        publisher: set.publisher,
        edition: set.edition,
        effective: set.effective,
        ...(set.supersededBy ? { superseded_by: set.supersededBy } : {}),
        ...(older.length ? { supersedes: older } : {}),
        jurisdiction: set.jurisdiction,
        ...(set.line ? { line: set.line } : {}),
        ...(set.licence ? { licence: set.licence } : {}),
        rows: rows.map(assumptionRow),
        document: set.document,
        document_read: set.read,
        source_page: set.docId,
        url: withConnectorSource(set.url, 'get_assumption'),
        fact_check: factCheckLines(set.factCheck).join('\n'),
      }))
    },
  },
)

const TOOLS_BY_NAME = new Map(TOOLS.map(t => [t.name, t]))

/** A deterministic shuffle when seeded (mulberry32), otherwise a random one. */
function sample(pool, count, seed) {
  let state = seed === undefined ? Math.floor(Math.random() * 2 ** 32) : seed >>> 0
  const random = () => {
    state = (state + 0x6d2b79f5) >>> 0
    let t = state
    t = Math.imul(t ^ (t >>> 15), t | 1)
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61)
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
  const copy = pool.slice()
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(random() * (i + 1))
    ;[copy[i], copy[j]] = [copy[j], copy[i]]
  }
  return copy.slice(0, count)
}

function markQuestion(ix, q, answer, parts) {
  const lines = [`# ${q.id} — ${questionHeading(ix, q)}`]
  // Per-part answers only mean something for a question that has parts.
  const answered = q.parts?.length ? answer !== undefined || parts !== null : answer !== undefined
  if (!answered) {
    lines.push('', 'No answer given — here is the solution.')
  } else if (q.parts?.length) {
    const given = parts ?? (q.parts.length === 1 && answer !== undefined ? { [q.parts[0].label]: answer } : null)
    if (!given && answer !== undefined) lines.push('', `Student's answer: ${answer}`)
    for (const part of q.parts) {
      const response = given?.[part.label] ?? given?.[part.label.toUpperCase()]
      const label = q.parts.length === 1 ? 'Answer' : `Part (${part.label})`
      if (response === undefined) continue
      if (!part.answer) {
        lines.push('', `${label}: written answer — grade it against the model answer and examiner's report below.`, `Student wrote: ${response}`)
      } else if (part.type === 'fill-in') {
        const marked = markBlanks(part.answer, response)
        if (!marked.entries) lines.push('', `${label}: couldn't read one entry per blank from "${response}" — give them in order, separated by |`)
        else lines.push('', `${label}: ${VERDICT[marked.correct ? 'correct' : 'incorrect']} (every blank or nothing)`, ...blankLines(part.answer, marked))
      } else if (part.type === 'matching') {
        const marked = markMatches(part, response)
        if (!marked.entries) lines.push('', `${label}: couldn't read a letter for each item from "${response}" — give them as item and letter, such as 1C 2A`)
        else lines.push('', `${label}: ${VERDICT[marked.correct ? 'correct' : 'incorrect']} (every item or nothing)`, ...matchLines(part, marked))
      } else if (part.type === 'multiple-select') {
        const letters = selectionLetters(response, part.options)
        lines.push('', `${label}: ${letters === null ? `couldn't read the option letters from "${response}"` : VERDICT[letters === part.answer ? 'correct' : 'incorrect']} — student chose ${letters ?? response}, key ${part.answer} (every right option and no other)`)
      } else if (part.type === 'multiple-choice') {
        const letter = optionLetter(response, part.options)
        lines.push('', `${label}: ${letter === null ? `couldn't read an option letter from "${response}"` : VERDICT[letter === part.answer ? 'correct' : 'incorrect']} — student said ${letter ?? response}, key ${answerText(part.answer, part.options)}`)
      } else {
        lines.push('', `${label}: ${VERDICT[markFreeEntry(response, part.answer)]} — student said ${response}, key ${part.answer}`)
      }
    }
  } else {
    if (q.type === 'multiple-choice') {
      const { letter, correct } = markChoice(q, answer)
      if (letter === null) {
        return {
          unreadable: true,
          text: `Couldn't read an option letter from "${answer}". Ask the student which option (${q.options.map(o => o.key).join(', ')}) they choose, then call check_answer again. The answer has not been revealed.`,
        }
      }
      lines.push('', `${VERDICT[correct ? 'correct' : 'incorrect']} — the student chose ${answerText(letter, q.options)}.`)
    } else if (q.type === 'fill-in') {
      const marked = markBlanks(q.answer, answer)
      if (!marked.entries) {
        const n = String(q.answer).split('|').length
        return {
          unreadable: true,
          text: `Couldn't read ${n} entries, one a blank, from "${answer}". Ask the student for each blank's answer, {{1}} to {{${n}}}, and send them in order separated by |. The answer has not been revealed.`,
        }
      }
      lines.push('', `${VERDICT[marked.correct ? 'correct' : 'incorrect']} — marked all or nothing: every blank must be right.`, ...blankLines(q.answer, marked))
    } else if (q.type === 'matching') {
      const marked = markMatches(q, answer)
      if (!marked.entries) {
        return {
          unreadable: true,
          text: `Couldn't read a letter for each item from "${answer}". Ask the student which option (${q.options.map(o => o.key).join(', ')}) they match to each item, 1 to ${q.items?.length ?? 0}, and send them as item and letter, such as 1C 2A. The answer has not been revealed.`,
        }
      }
      lines.push('', `${VERDICT[marked.correct ? 'correct' : 'incorrect']} — marked all or nothing: every item must be matched right.`, ...matchLines(q, marked))
    } else if (q.type === 'multiple-select') {
      const { letters, correct } = markSelection(q, answer)
      if (letters === null) {
        return {
          unreadable: true,
          text: `Couldn't read the option letters from "${answer}". Ask the student which options (${q.options.map(o => o.key).join(', ')}) they select, then call check_answer again. The answer has not been revealed.`,
        }
      }
      lines.push('', `${VERDICT[correct ? 'correct' : 'incorrect']} — the student selected ${answerText(letters, q.options)}. Marked all or nothing: every right option and no other.`)
    } else {
      lines.push('', `${VERDICT[markFreeEntry(answer, q.answer)]} — the student answered ${answer}.`)
    }
  }
  lines.push(...solutionLines(q))
  lines.push(
    '',
    `Concepts to review: ${q.concepts.join(', ') || '—'} (read them with get_concept)`,
    `Open in the app: ${q.url}`,
    `Fact check: ${q.factCheck.label} — ${q.factCheck.detail}`,
  )
  return { text: lines.join('\n') }
}

// ── Resources ────────────────────────────────────────────────────────────────

const SCHEME = 'actuarialnotes://'

const RESOURCE_TEMPLATES = [
  { uriTemplate: `${SCHEME}exam/{exam}`, name: 'exam', title: 'Exam syllabus', description: 'An exam\'s syllabus: objectives and weights, concepts, readings, guides and question bank.', mimeType: 'text/markdown' },
  { uriTemplate: `${SCHEME}concept/{name}`, name: 'concept', title: 'Concept page', description: 'A concept page: definition, formulas and worked examples, with where it is examined.', mimeType: 'text/markdown' },
  { uriTemplate: `${SCHEME}resource/{name}`, name: 'resource', title: 'Source page', description: 'A textbook, study note, standard or regulation page.', mimeType: 'text/markdown' },
  { uriTemplate: `${SCHEME}question/{id}`, name: 'question', title: 'Practice question', description: 'A practice question with its answer and worked solution.', mimeType: 'text/markdown' },
]

function readResource(ix, uri) {
  if (typeof uri !== 'string' || !uri.startsWith(SCHEME)) throw new ResourceNotFoundError(uri)
  const rest = uri.slice(SCHEME.length)
  if (rest === 'exams') return examCatalogue(ix)
  const slash = rest.indexOf('/')
  if (slash < 0) throw new ResourceNotFoundError(uri)
  const kind = rest.slice(0, slash)
  let name = rest.slice(slash + 1)
  try {
    name = decodeURIComponent(name)
  } catch {
    throw new ResourceNotFoundError(uri)
  }
  if (kind === 'exam') {
    const exam = ix.exam(name)
    if (exam) return examSyllabus(ix, exam)
  } else if (kind === 'concept') {
    const doc = ix.concept(name)
    if (doc) return conceptSummary(ix, doc)
  } else if (kind === 'question') {
    const q = ix.question(name)
    if (q) return questionFull(ix, q)
  } else if (kind === 'resource' || kind === 'guide') {
    const doc = ix.doc(`${kind}/${name}`) ?? ix.resolve(`${kind}/${name}`)?.doc
    if (doc && doc.kind === kind) return docFull(ix, doc)
  }
  throw new ResourceNotFoundError(uri)
}

// ── Prompts (the skills) ─────────────────────────────────────────────────────

const PROMPTS = [
  {
    name: 'study_session',
    title: 'Study session',
    description: 'A focused, grounded study session on one exam: pick where to start, teach a concept at a time from the notes, and check understanding with real exam questions.',
    arguments: [
      { name: 'exam', description: 'The exam, e.g. "P", "FM", "MAS-I", "5".', required: true },
      { name: 'focus', description: 'Optional: a learning objective or concept to concentrate on.', required: false },
    ],
  },
  {
    name: 'explain_concept',
    title: 'Explain a concept',
    description: 'Explain one concept from its Actuarial Notes page: intuition, definition and formula, a worked example, and the traps exam questions set.',
    arguments: [
      { name: 'concept', description: 'The concept, e.g. "Bornhuetter-Ferguson Method".', required: true },
      { name: 'exam', description: 'Optional: the exam you are studying for.', required: false },
    ],
  },
  {
    name: 'practice_quiz',
    title: 'Practice quiz',
    description: 'A quiz from the exam question bank, one question at a time, marked against the official solutions — with a score and what to review at the end.',
    arguments: [
      { name: 'exam', description: 'The exam, e.g. "P".', required: true },
      { name: 'focus', description: 'Optional: a concept or learning objective to draw from.', required: false },
      { name: 'count', description: 'Optional: how many questions (default 5, at most 10).', required: false },
    ],
  },
  {
    name: 'study_plan',
    title: 'Study plan',
    description: 'A week-by-week study plan for an exam, weighted by the syllabus, with the readings scheduled and practice and review built in.',
    arguments: [
      { name: 'exam', description: 'The exam, e.g. "FM".', required: true },
      { name: 'weeks', description: 'Optional: weeks until the exam (default 10).', required: false },
      { name: 'hours_per_week', description: 'Optional: study hours available each week.', required: false },
    ],
  },
]

const PROMPTS_BY_NAME = new Map(PROMPTS.map(p => [p.name, p]))

const userText = body => ({ role: 'user', content: { type: 'text', text: body } })
const embedded = (uri, body) => ({ role: 'user', content: { type: 'resource', resource: { uri, mimeType: 'text/markdown', text: body } } })

function promptArg(args, name, { required = false } = {}) {
  const value = isObject(args) ? args[name] : undefined
  const trimmed = typeof value === 'string' ? value.trim() : value == null ? '' : String(value).trim()
  if (required && !trimmed) throw new McpError(ErrorCode.INVALID_PARAMS, `Missing required argument: ${name}`)
  return trimmed || undefined
}

function promptExam(ix, args) {
  const value = promptArg(args, 'exam', { required: true })
  const exam = ix.exam(value)
  if (!exam) throw new McpError(ErrorCode.INVALID_PARAMS, `No exam called "${value}". Exams: ${ix.exams.map(e => e.key).join(', ')}.`)
  return exam
}

function getPrompt(ix, name, args) {
  if (name === 'study_session') {
    const exam = promptExam(ix, args)
    const focus = promptArg(args, 'focus')
    return {
      description: `Study session — ${exam.name}${focus ? `: ${focus}` : ''}`,
      messages: [
        embedded(`${SCHEME}exam/${encodeURIComponent(exam.key)}`, examSyllabus(ix, exam)),
        userText(`Run a focused study session with me for ${exam.name} (${exam.subject}) using the Actuarial Notes connector. The syllabus is attached.

1. ${focus ? `Concentrate on ${focus}.` : 'Suggest where to start — a high-weight learning objective — and tell me why in one sentence.'}
2. Teach one concept at a time. Read it with get_concept, then explain it: the intuition, the definition and key formula, and a short worked example. Cite the page URL.
3. After each concept, check my understanding with one question from get_practice_questions (concept filter). Wait for my answer, mark it with check_answer, and walk me through the official solution — the step I missed first.
4. Keep track of what I get wrong. When I say stop, give me a three-line summary and what to study next.

Stay grounded in the notes. If a page is marked as not fact checked or has a known issue and the detail matters, say so and point me to the official reading.`),
      ],
    }
  }
  if (name === 'explain_concept') {
    const conceptName = promptArg(args, 'concept', { required: true })
    const examValue = promptArg(args, 'exam')
    const exam = examValue ? ix.exam(examValue) : null
    const doc = ix.concept(conceptName)
    const target = doc?.title ?? conceptName
    const ask = `Explain ${target} to me${exam ? ` as it is tested on ${exam.name}` : ''}, from its Actuarial Notes page${doc ? ' (attached)' : ' — find it with get_concept or search'}:

1. The intuition, in two or three plain sentences.
2. The precise definition and the key formula(s), in LaTeX, with every symbol named.
3. A worked example, step by step — use the page's example if it has one.
4. The traps: what exam questions typically test about it, and the mistakes candidates make.
5. The related concepts I should understand first, from the page's links.

Cite the page URL and mention its fact-check status. Then offer me a practice question on it (get_practice_questions with concept "${target}").`
    return {
      description: `Explain ${target}`,
      messages: doc ? [embedded(`${SCHEME}concept/${encodeURIComponent(doc.title)}`, conceptSummary(ix, doc)), userText(ask)] : [userText(ask)],
    }
  }
  if (name === 'practice_quiz') {
    const exam = promptExam(ix, args)
    const focus = promptArg(args, 'focus')
    const requested = Number(promptArg(args, 'count') ?? 5)
    const count = Number.isInteger(requested) ? Math.min(Math.max(requested, 1), 10) : 5
    const focusConcept = focus ? ix.concept(focus) : null
    const filter = { exam: exam.key, count, ...(focusConcept ? { concept: focusConcept.title } : focus ? { objective: focus } : {}) }
    return {
      description: `Practice quiz — ${exam.name}${focus ? `: ${focus}` : ''}`,
      messages: [
        userText(`Quiz me on ${exam.name}${focus ? ` — ${focus}` : ''}. Call get_practice_questions with ${JSON.stringify(filter)}.

- Ask the questions one at a time, exactly as written, with their answer options. Don't reveal or hint at the answer.
- After each of my answers, call check_answer with the question id and my answer. Tell me if I was right, then walk through the official solution briefly — the step I missed first.
- At the end, give my score, the concepts behind the questions I missed, and the app link to retake the set.`),
      ],
    }
  }
  if (name === 'study_plan') {
    const exam = promptExam(ix, args)
    const weeksRaw = Number(promptArg(args, 'weeks') ?? 10)
    const weeks = Number.isFinite(weeksRaw) && weeksRaw > 0 ? Math.min(Math.round(weeksRaw), 52) : 10
    const hours = promptArg(args, 'hours_per_week')
    return {
      description: `Study plan — ${exam.name}, ${weeks} weeks`,
      messages: [
        embedded(`${SCHEME}exam/${encodeURIComponent(exam.key)}`, examSyllabus(ix, exam)),
        userText(`Build me a ${weeks}-week study plan for ${exam.name}${hours ? ` with about ${hours} hours a week` : ''}, from the attached syllabus.

- Give each learning objective time in proportion to its weight on the exam.
- Put each concept after the ones it depends on.
- Schedule the assigned readings, with their chapters, alongside the objectives they cover.
- Keep the last quarter of the plan for mixed practice (get_practice_questions, including past sittings) and review of weak areas.
- Present it week by week as a table: objectives, concepts, readings, practice target.

Use only what the syllabus says; don't invent readings or weights. Mention that the Actuarial Notes app can turn this into a daily plan with spaced review.`),
      ],
    }
  }
  throw new McpError(ErrorCode.INVALID_PARAMS, `Unknown prompt: ${name}`)
}

// ── The server ───────────────────────────────────────────────────────────────

/**
 * @param {{ loadIndex: () => Promise<ReturnType<import('./knowledgeBase.js').indexKnowledgeBase>>, loadFilings?: (page?: string) => Promise<unknown>, siteUrl?: string }} options
 */
export function createActuarialNotesServer({ loadIndex, loadFilings, siteUrl = DEFAULT_SITE_URL }) {
  const site = siteUrl.replace(/\/+$/, '')
  // OSFI's filings, installed into the engine before a calculator runs. A
  // failed load leaves them out: the tools that read them then say so.
  const ensureFilings = async args => {
    if (!loadFilings) return
    try {
      if (!filingsInstalled()) installFilings(await loadFilings())
      // A page other than the summary is loaded when a run names it, or a cell on it.
      const inputs = [args?.input, ...(Array.isArray(args?.runs) ? args.runs.map(r => ({ ...args?.input, ...r?.input })) : [])]
      for (const key of new Set(inputs.flatMap(input => filingPagesNeeded(input)))) installFilingPage(await loadFilings(key))
    } catch {
      // Insurer Return answers that the filings aren't loaded.
    }
  }
  const index = async () => {
    try {
      return await loadIndex()
    } catch (err) {
      throw new McpError(ErrorCode.INTERNAL_ERROR, 'The Actuarial Notes knowledge base could not be loaded right now. Try again in a moment.', {
        reason: err instanceof Error ? err.message : String(err),
      })
    }
  }

  return {
    info: {
      name: 'actuarial-notes',
      title: 'Actuarial Notes',
      version: SERVER_VERSION,
      description: 'Study notes, syllabi and practice questions for the SOA and CAS actuarial exams.',
      websiteUrl: site,
      icons: [{ src: `${site}/actuarialnotes-logo-black-512.png`, mimeType: 'image/png', sizes: ['512x512'] }],
    },
    instructions: INSTRUCTIONS,
    capabilities: {
      tools: { listChanged: false },
      resources: { subscribe: false, listChanged: false },
      prompts: { listChanged: false },
      completions: {},
    },
    cacheTtlMs: CACHE_TTL_MS,
    methods: {
      'tools/list': params => {
        rejectCursor(params)
        return { tools: TOOLS.map(({ run: _run, standalone: _standalone, ...definition }) => definition) }
      },
      'tools/call': async params => {
        const tool = TOOLS_BY_NAME.get(params.name)
        if (!tool) throw new McpError(ErrorCode.INVALID_PARAMS, `Unknown tool: ${params.name}`)
        // A calculator needs the notes only to link its method pages, so it
        // still answers — unlinked — when the knowledge base can't be loaded.
        const ix = tool.standalone ? await index().catch(() => null) : await index()
        if (CALCULATOR_TOOLS.has(params.name)) {
          await ensureFilings(isObject(params.arguments) ? params.arguments : {})
          // The bank comes with the knowledge base, so a run given a figure by
          // reference reads it from the same export the search did. Nothing
          // is awaited between here and the run.
          installAssumptionBank(ix?.kb.bankFigures ?? [])
        }
        try {
          return await tool.run(isObject(params.arguments) ? params.arguments : {}, ix, { site })
        } catch (err) {
          if (err instanceof ToolInputError) return errorResult(err.message)
          throw err
        }
      },
      'resources/list': async params => {
        rejectCursor(params)
        const ix = await index()
        return {
          resources: [
            { uri: `${SCHEME}exams`, name: 'exams', title: 'Exam catalogue', description: 'Every exam Actuarial Notes covers, and how complete its material is.', mimeType: 'text/markdown' },
            ...ix.exams.map(e => ({
              uri: `${SCHEME}exam/${encodeURIComponent(e.key)}`,
              name: `exam-${e.key.toLowerCase()}`,
              title: `${e.name} syllabus — ${e.subject}`,
              description: `${e.body} · ${STATUS_WORDS[e.status]}`,
              mimeType: 'text/markdown',
            })),
          ],
        }
      },
      'resources/templates/list': params => {
        rejectCursor(params)
        return { resourceTemplates: RESOURCE_TEMPLATES }
      },
      'resources/read': async params => {
        const ix = await index()
        return { contents: [{ uri: params.uri, mimeType: 'text/markdown', text: readResource(ix, params.uri) }] }
      },
      'prompts/list': params => {
        rejectCursor(params)
        return { prompts: PROMPTS }
      },
      'prompts/get': async params => {
        if (!PROMPTS_BY_NAME.has(params.name)) throw new McpError(ErrorCode.INVALID_PARAMS, `Unknown prompt: ${params.name}`)
        return getPrompt(await index(), params.name, params.arguments)
      },
      'completion/complete': async params => {
        const ref = isObject(params.ref) ? params.ref : {}
        const argument = isObject(params.argument) ? params.argument : {}
        const kind = completionKind(ref, String(argument.name ?? ''))
        const ix = await index()
        return { completion: kind ? ix.complete(kind, String(argument.value ?? '')) : { values: [], total: 0, hasMore: false } }
      },
    },
  }
}

/** Every list fits on one page, so no cursor is ever handed out — and one that arrives is not ours. */
function rejectCursor(params) {
  if (params?.cursor !== undefined && params.cursor !== null) throw new McpError(ErrorCode.INVALID_PARAMS, 'Invalid cursor')
}

function completionKind(ref, argument) {
  if (ref.type === 'ref/prompt') {
    if (argument === 'exam') return 'exam'
    if (argument === 'concept' || argument === 'focus') return 'concept'
    return null
  }
  if (ref.type === 'ref/resource') {
    const template = String(ref.uri ?? '')
    if (template.startsWith(`${SCHEME}exam/`)) return 'exam'
    if (template.startsWith(`${SCHEME}concept/`)) return 'concept'
    if (template.startsWith(`${SCHEME}question/`)) return 'question'
    if (template.startsWith(`${SCHEME}resource/`)) return 'resource'
  }
  return null
}
