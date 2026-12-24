// The question files, bundled one chunk per exam (`virtual:question-banks`), so
// a reader downloads the exams they open and not all sixty. Raw markdown only:
// `lib/parsedQuestions.ts` is where a surface gets questions.
//
// A chunk that won't load (a deploy replaced it mid-visit) is forgotten, so the
// next call tries again, and this call reads the files from GitHub instead.

import { fetchQuestionFilesFromGithub } from '@/lib/github'
import type { QuestionIndex } from '@/lib/questionIndex'

interface BankLoader {
  own: () => Promise<{ default: string[] }>
  /** The other exams' questions this one borrows, or null when it borrows none. */
  borrowed: (() => Promise<{ default: string[] }>) | null
}

let manifest: Promise<{ index: QuestionIndex; loaders: BankLoader[] }> | null = null
function loadManifest() {
  manifest ??= import('virtual:question-banks').catch(err => {
    manifest = null
    throw err
  })
  return manifest
}

export async function loadQuestionIndex(): Promise<QuestionIndex> {
  return (await loadManifest()).index
}

/** One bank's own files, as they are in the vault. */
export async function fetchBankFiles(bank: number): Promise<string[]> {
  const { index, loaders } = await loadManifest()
  try {
    return (await loaders[bank].own()).default
  } catch (err) {
    const { dir } = index.banks[bank]
    console.warn(`fetchBankFiles: ${dir} failed to load, fetching from GitHub:`, err)
    return fetchQuestionFilesFromGithub(`questions/${dir}/`)
  }
}

/** The files a bank borrows from other exams. */
export async function fetchBorrowedFiles(bank: number): Promise<string[]> {
  const load = (await loadManifest()).loaders[bank].borrowed
  return load ? (await load()).default : []
}

/** Every question file, by bank. */
export async function fetchAllBankFiles(): Promise<string[][]> {
  const { loaders } = await loadManifest()
  return Promise.all(loaders.map(l => l.own().then(m => m.default)))
}
