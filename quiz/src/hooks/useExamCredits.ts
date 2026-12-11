import { useCallback, useContext, useEffect, useSyncExternalStore } from 'react'
import { AuthContext } from '@/contexts/auth'
import { ExamProgressContext } from '@/contexts/examProgress'
import type { Designation } from '@/data/examCredits'
import {
  EMPTY_RECORD,
  isEmptyRecord,
  mergeCreditRecords,
  parseCreditRecord,
  sameRecord,
  withClaims,
  withDesignation,
  withoutClaim,
  type CreditAnswers,
  type CreditRecord,
} from '@/lib/examCreditClaims'

/** Where the record is kept: the browser, and the account (`user_metadata.exam_credits`). */
const KEY = 'actuarial_exam_credits'
export const EXAM_CREDITS_METADATA = 'exam_credits'

const listeners = new Set<() => void>()
let current: CreditRecord | null = null

function stored(): CreditRecord {
  try {
    const raw = localStorage.getItem(KEY)
    return raw ? parseCreditRecord(JSON.parse(raw)) : EMPTY_RECORD
  } catch {
    return EMPTY_RECORD
  }
}

function read(): CreditRecord {
  if (!current) current = stored()
  return current
}

function keep(record: CreditRecord) {
  current = record
  try {
    localStorage.setItem(KEY, JSON.stringify(record))
  } catch {
    // Kept for this visit only.
  }
  listeners.forEach(l => l())
}

function saveToAccount(record: CreditRecord) {
  import('@/lib/supabase')
    .then(({ supabase }) => supabase.auth.updateUser({ data: { [EXAM_CREDITS_METADATA]: record } }))
    .catch(() => { /* best-effort: the browser still has it */ })
}

function subscribe(listener: () => void) {
  listeners.add(listener)
  return () => listeners.delete(listener)
}

const today = () => new Date().toISOString().slice(0, 10)

export interface ExamCredits {
  record: CreditRecord
  /** Hold these requirements by credit: recorded here, and saved as completed. */
  claim: (ids: readonly string[], rule: string) => Promise<boolean>
  /** Take a credit back: the requirement goes back to not started. */
  unclaim: (id: string) => Promise<boolean>
  setDesignation: (designation: Designation, held: boolean) => void
  /**
   * The checker's one save: its answers and designations, the requirements
   * ticked as passed, and the credits recorded (each by its rule), all at once.
   * Every requirement passed or credited is saved as completed.
   */
  save: (change: CreditSave) => Promise<boolean>
}

export interface CreditSave {
  answers: CreditAnswers
  designations: Designation[]
  passed: string[]
  claims: { ids: string[]; rule: string }[]
}

/**
 * The reader's credits (`lib/examCreditClaims.ts`). Like the copy country, the
 * record is the browser's and, signed in, the account's: the two are joined
 * when the reader signs in, so credit recorded before signing in is kept.
 */
export function useExamCredits(): ExamCredits {
  const auth = useContext(AuthContext)
  const progress = useContext(ExamProgressContext)
  const user = auth?.user ?? null
  const record = useSyncExternalStore(subscribe, read, read)
  const accountRaw = (user?.user_metadata as Record<string, unknown> | undefined)?.[EXAM_CREDITS_METADATA]

  useEffect(() => {
    if (!user) return
    const account = parseCreditRecord(accountRaw)
    const merged = mergeCreditRecords(account, stored())
    if (!sameRecord(merged, read())) keep(merged)
    if (!sameRecord(merged, account) && !isEmptyRecord(merged)) saveToAccount(merged)
  }, [user, accountRaw])

  const commit = useCallback((next: CreditRecord) => {
    if (sameRecord(next, read())) return
    keep(next)
    if (user) saveToAccount(next)
  }, [user])

  const targetDate = useCallback(
    (id: string) => progress?.examRows.find(r => r.exam_id === id)?.target_date ?? null,
    [progress],
  )

  const claim = useCallback(async (ids: readonly string[], rule: string) => {
    const next = withClaims(read(), ids, rule, today())
    const added = next.credits.filter(c => !read().credits.some(o => o.id === c.id)).map(c => c.id)
    if (added.length === 0) return true
    if (progress) {
      const ok = await progress.saveExamRows(added.map(id => ({ exam_id: id, status: 'completed', target_date: targetDate(id) })))
      if (!ok) return false
    }
    commit(next)
    return true
  }, [commit, progress, targetDate])

  const unclaim = useCallback(async (id: string) => {
    if (progress && progress.progress[id] === 'completed') {
      const ok = await progress.saveExamRows([{ exam_id: id, status: 'not_started', target_date: targetDate(id) }])
      if (!ok) return false
    }
    commit(withoutClaim(read(), id))
    return true
  }, [commit, progress, targetDate])

  const setDesignation = useCallback((designation: Designation, held: boolean) => {
    commit(withDesignation(read(), designation, held))
  }, [commit])

  const save = useCallback(async (change: CreditSave) => {
    const before = read()
    let next: CreditRecord = { ...before, ...change.answers, designations: change.designations }
    for (const c of change.claims) next = withClaims(next, c.ids, c.rule, today())
    const credited = next.credits.filter(c => !before.credits.some(o => o.id === c.id)).map(c => c.id)
    const done = [...new Set([...change.passed, ...credited])].filter(id => progress?.progress[id] !== 'completed')
    if (progress && done.length > 0) {
      const ok = await progress.saveExamRows(done.map(id => ({ exam_id: id, status: 'completed', target_date: targetDate(id) })))
      if (!ok) return false
    }
    commit(parseCreditRecord(next))
    return true
  }, [commit, progress, targetDate])

  return { record, claim, unclaim, setDesignation, save }
}
