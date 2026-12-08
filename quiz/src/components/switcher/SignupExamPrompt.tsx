// The exam date at sign-up (roadmap G11, part 1; lib/signupExamPrompt.ts): a
// new account with no exams is asked for its exam and date once, in the exam
// switcher's Add an exam flow, which ends on Today. Mounted once, at the app root.

import { useEffect, useRef } from 'react'
import { useLocation } from 'react-router-dom'
import { useExamProgress } from '@/contexts/examProgress'
import { useAuth } from '@/hooks/useAuth'
import { trackExamPromptShown } from '@/lib/analytics'
import { EXAM_PROMPT_KEY, EXAM_PROMPT_METADATA, parseAskedHere, shouldAskExam, withAsked } from '@/lib/signupExamPrompt'
import { supabase } from '@/lib/supabase'
import { useExamSwitcher } from '@/stores/examSwitcher'

function readAsked(): string[] {
  try { return parseAskedHere(localStorage.getItem(EXAM_PROMPT_KEY)) } catch { return [] }
}

export function SignupExamPrompt() {
  const { user } = useAuth()
  const { examRows, loadingExams } = useExamProgress()
  const { pathname } = useLocation()
  const switcherOpen = useExamSwitcher(s => s.screen !== null)
  const openAdd = useExamSwitcher(s => s.openAdd)
  const userId = user?.id ?? null

  // The exams count only once they have loaded for this account: right after
  // sign-in there is a render with the account and the browser's old list.
  const loadedFor = useRef<{ id: string | null; seenLoading: boolean }>({ id: null, seenLoading: false })
  if (loadedFor.current.id !== userId) loadedFor.current = { id: userId, seenLoading: false }
  if (loadingExams) loadedFor.current.seenLoading = true
  const examsLoaded = !loadingExams && loadedFor.current.seenLoading

  useEffect(() => {
    if (!userId || switcherOpen) return
    const ask = shouldAskExam({
      userId,
      createdAt: user?.created_at,
      metadata: user?.user_metadata,
      examsLoaded,
      examCount: examRows.length,
      askedHere: readAsked(),
      pathname,
      now: new Date(),
    })
    if (!ask) return
    try { localStorage.setItem(EXAM_PROMPT_KEY, JSON.stringify(withAsked(readAsked(), userId))) } catch { /* private window */ }
    supabase.auth.updateUser({ data: { [EXAM_PROMPT_METADATA]: new Date().toISOString() } }).catch(() => { /* best-effort */ })
    trackExamPromptShown()
    openAdd()
  }, [userId, user, examsLoaded, examRows.length, pathname, switcherOpen, openAdd])

  return null
}
