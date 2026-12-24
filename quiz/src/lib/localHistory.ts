// A visitor's answers and level changes, kept in this browser: what
// question_responses and concept_level_events hold for an account. Learning
// Progress reads it while signed out, so its graph and the level beside it
// (lib/localMasteryStore.ts) tell the same story.

import type { LevelEventRow } from './levelEvents'

const KEY = 'actuarial_local_history_v1'

/** Oldest entries fall off first, to stay clear of the storage quota. */
const LIMIT = 2000

export interface LocalAnswer {
  question_id: string
  /** exam_progress key of the question's exam; null when it has none. */
  exam_id: string | null
  is_correct: boolean
  answered_at: string
}

export type LocalLevelRow = Omit<LevelEventRow, 'user_id'>

export interface LocalHistory {
  answers: LocalAnswer[]
  levels: LocalLevelRow[]
}

export function readLocalHistory(): LocalHistory {
  try {
    const parsed = JSON.parse(localStorage.getItem(KEY) ?? '{}') as Partial<LocalHistory> | null
    return {
      answers: Array.isArray(parsed?.answers) ? parsed.answers : [],
      levels: Array.isArray(parsed?.levels) ? parsed.levels : [],
    }
  } catch {
    return { answers: [], levels: [] }
  }
}

function save(history: LocalHistory): void {
  try {
    localStorage.setItem(KEY, JSON.stringify(history))
  } catch { /* full or blocked storage: the levels are still kept */ }
}

export function appendLocalHistory(answers: readonly LocalAnswer[], levels: readonly LocalLevelRow[]): void {
  if (answers.length === 0 && levels.length === 0) return
  const kept = readLocalHistory()
  save({
    answers: [...kept.answers, ...answers].slice(-LIMIT),
    levels: [...kept.levels, ...levels].slice(-LIMIT),
  })
}

/** Forgets everything, or one exam's part of it (Settings, "reset progress"). */
export function clearLocalHistory(examId?: string): void {
  if (!examId) {
    try { localStorage.removeItem(KEY) } catch { /* ignore */ }
    return
  }
  const kept = readLocalHistory()
  save({
    answers: kept.answers.filter(a => a.exam_id !== examId),
    levels: kept.levels.filter(l => l.exam_id !== examId),
  })
}
