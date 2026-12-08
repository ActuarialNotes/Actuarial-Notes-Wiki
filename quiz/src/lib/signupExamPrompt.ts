// The exam date at sign-up (roadmap G11, part 1). A new account with no exams
// is asked for its exam and its date once, in the exam switcher's Add an exam
// flow (components/switcher/AddExamFlow.tsx), which ends on Today with the
// days left and today's session. Readers who sign up from a question or concept
// page otherwise never meet the date question, and the readers who practise
// most on their first day are the ones whose sitting is near.
//
// Asked once per account: the answer, or a Close, is kept on the account
// (`user_metadata.exam_prompted_at`) and in the browser, so another device or a
// reload doesn't ask again. Only an account created in the last
// NEW_ACCOUNT_DAYS is asked: an older account with no exams chose not to add one.

import { isSessionRoute } from './places'

/** Where the account records that it was asked. */
export const EXAM_PROMPT_METADATA = 'exam_prompted_at'

/** The browser's copy, keyed by account, for before the metadata write lands. */
export const EXAM_PROMPT_KEY = 'quiz.examPrompted'

/** How new an account must be to be asked. A confirmation link can be opened days later. */
export const NEW_ACCOUNT_DAYS = 14

const DAY_MS = 86_400_000

export interface ExamPromptInput {
  /** The account's id; null signed out. */
  userId: string | null
  /** When the account was created (ISO), from Supabase's user. */
  createdAt: string | null | undefined
  /** The account's user_metadata. */
  metadata: Record<string, unknown> | null | undefined
  /** Whether the account's exams have loaded (and the browser's joined them). */
  examsLoaded: boolean
  /** How many exams the account has, passed ones included. */
  examCount: number
  /** The account ids this browser has already asked. */
  askedHere: readonly string[]
  /** The page showing. */
  pathname: string
  now: Date
}

/** Pages a popup must not cover: a session, a game's board, the sign-in screens. */
export function blocksPrompt(pathname: string): boolean {
  return isSessionRoute(pathname)
    || pathname.startsWith('/auth')
    || pathname.startsWith('/battle')
    || pathname.startsWith('/craft')
}

/** Whether to open Add an exam for this account now. */
export function shouldAskExam(input: ExamPromptInput): boolean {
  const { userId, createdAt, metadata, examsLoaded, examCount, askedHere, pathname, now } = input
  if (!userId || !examsLoaded || examCount > 0) return false
  if (metadata?.[EXAM_PROMPT_METADATA]) return false
  if (askedHere.includes(userId)) return false
  if (blocksPrompt(pathname)) return false
  const created = createdAt ? Date.parse(createdAt) : NaN
  if (!Number.isFinite(created)) return false
  return now.getTime() - created <= NEW_ACCOUNT_DAYS * DAY_MS
}

/** The browser's list of accounts asked, read leniently. */
export function parseAskedHere(raw: string | null): string[] {
  if (!raw) return []
  try {
    const value: unknown = JSON.parse(raw)
    return Array.isArray(value) ? value.filter((v): v is string => typeof v === 'string') : []
  } catch {
    return []
  }
}

/** The list with one more account, no repeats. */
export function withAsked(asked: readonly string[], userId: string): string[] {
  return asked.includes(userId) ? [...asked] : [...asked, userId]
}
