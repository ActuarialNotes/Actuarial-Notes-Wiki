// The question bank, parsed once. Every surface that lists or counts questions
// shares these lists rather than fetching the files and parsing them itself.
//
// **Ask for what you need.** `loadQuestions({ exam })`, `{ ids }` or
// `{ concept }` downloads only the banks those are in; `loadParsedQuestions()`
// is every exam's, several megabytes, for the surfaces that look across them
// all (the one search). A scope gives whole banks: filter what it returns.
//
// The lists are shared: read them, never change them.

import { fetchQuestionFilesFromGithub } from '@/lib/github'
import type { Question } from '@/lib/parser'
import { withCredit } from '@/lib/partCredit'
import { fetchAllBankFiles, fetchBankFiles, fetchBorrowedFiles, loadQuestionIndex } from '@/lib/questionBanks'
import { banksFor, conceptPractice, type ConceptPractice, type QuestionScope } from '@/lib/questionIndex'
import { sharedCopies } from '@/lib/sharedQuestions'

/** A bank's own questions, and its copies of the ones it borrows. */
interface Bank {
  own: Question[]
  copies: Question[]
}

// The parser comes with the first bank: it carries the YAML reader, which
// nothing before the first question needs.
const loadParser = () => import('@/lib/questionParser')
const loadShared = () => import('../../../scripts/shared_questions.json').then(m => m.default.exams)

const banks = new Map<number, Promise<Bank>>()
let all: Promise<Question[]> | null = null
/** `all`, once it has arrived. */
let everything: Question[] | null = null

function loadBank(i: number): Promise<Bank> {
  let bank = banks.get(i)
  if (!bank) {
    bank = Promise.all([loadQuestionIndex(), fetchBankFiles(i), fetchBorrowedFiles(i), loadShared(), loadParser()])
      .then(async ([index, files, borrowed, shared, { parseFiles }]) => {
        const { label } = index.banks[i]
        const own = await parseFiles(files)
        const entries = (shared as Record<string, (typeof shared)[keyof typeof shared]>)[label]
        const copies = entries ? sharedCopies(await parseFiles(borrowed), { [label]: entries }) : []
        // An exam's own bank decides what each of its questions gives a full
        // point to, so a bank is worked out whole, with its copies.
        const credited = withCredit([...own, ...copies])
        return { own: credited.slice(0, own.length), copies: credited.slice(own.length) }
      })
    // A failed load is tried again by the next surface that asks.
    bank.catch(() => banks.delete(i))
    banks.set(i, bank)
  }
  return bank
}

/** Every exam's questions. */
export function loadParsedQuestions(): Promise<Question[]> {
  all ??= Promise.all([
    fetchAllBankFiles().then(files => files.flat(), err => {
      console.warn('loadParsedQuestions: the bundled banks failed to load, fetching from GitHub:', err)
      return fetchQuestionFilesFromGithub()
    }),
    loadParser(),
    loadShared(),
  ])
    .then(async ([files, { parseAllQuestionsInSlices }, shared]) => (everything = await parseAllQuestionsInSlices(files, shared)))
    .catch(err => {
      all = null
      throw err
    })
  return all
}

/** The questions of the banks a scope needs. An exam with no bank gives none. */
export async function loadQuestions(scope: QuestionScope): Promise<Question[]> {
  // Already here: no bank needs downloading.
  if (everything) return everything
  let needed: number[]
  try {
    needed = banksFor(await loadQuestionIndex(), scope)
  } catch {
    return loadParsedQuestions()
  }
  const loaded = await Promise.all(needed.map(loadBank))
  return [...loaded.flatMap(b => b.own), ...loaded.flatMap(b => b.copies)]
}

/**
 * The exam a concept's Practice starts on and its count (`conceptPractice`),
 * without downloading a question. On a question's own page, `questionId` puts
 * that question's exam first.
 */
export async function loadConceptPractice(
  concept: string,
  exams: readonly string[],
  questionId?: string | null,
): Promise<ConceptPractice> {
  const index = await loadQuestionIndex()
  const own = questionId ? banksFor(index, { ids: [questionId] }).map(i => index.banks[i]!.label) : []
  return conceptPractice(index, concept, [...own, ...exams])
}
