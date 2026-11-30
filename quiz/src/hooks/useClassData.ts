import { useEffect, useMemo, useState } from 'react'
import { fetchWikiFile } from '@/lib/github'
import { installWikiBundle } from '@/lib/wikiBundle'
import { parseExamPage } from '@/lib/examPage'
import { examProgressKeyFromFile, examQuizTopic } from '@/lib/examMenu'
import { checkBank, classParts, classesForExam, pickCheck, planClass, type ClassPlan, type ClassRef } from '@/lib/classes'
import { isCurrentClip, type PodcastClip } from '@/lib/podcast'
import { entryRefToRepoPath, examDisplayName } from '@/lib/wikiRoutes'
import { loadParsedQuestions } from '@/lib/parsedQuestions'
import type { Question } from '@/lib/parser'
import { todayISO } from '@/lib/studyPlan'
import { loadPodcastSources } from '@/hooks/usePodcastEpisode'

// Everything a class needs before it can start (docs/classes.md §4): its exam
// page (the objective and its concepts), the recordings' index, the question
// bank its checks come from, and the concept pages its board reads from.

let bundle: Promise<void> | null = null

/** The wiki bundle, installed once (lib/wikiBundle.ts). */
function wikiReady(): Promise<void> {
  bundle ??= import('virtual:wiki-content').then(m => installWikiBundle(m.default))
  return bundle
}

export type ClassDataStatus = 'loading' | 'ready' | 'missing' | 'error'

export interface ClassData {
  status: ClassDataStatus
  cls: ClassRef | null
  /** How many parts the objective is cut into. */
  parts: number
  plan: ClassPlan | null
  clips: Record<string, PodcastClip>
  examKey: string
  examLabel: string
  /** The bank's label for the quiz builder (`Exam 5`); undefined for an exam with none. */
  bankLabel: string | undefined
  /** The checks' questions, by id. */
  questions: Map<string, Question>
  /** Concept pages' markdown, by name, as they arrive. */
  pages: Record<string, string>
}

export function useClassData(examFileName: string, classId: string, part: number, enabled: boolean): ClassData {
  const examKey = examProgressKeyFromFile(examFileName)
  const examLabel = examDisplayName(examFileName)
  const bankLabel = examQuizTopic(examFileName)
  const [page, setPage] = useState<string | null | 'error'>(null)
  const [sources, setSources] = useState<Awaited<ReturnType<typeof loadPodcastSources>> | 'error' | undefined>(undefined)
  const [bank, setBank] = useState<Question[] | null>(null)
  const [pages, setPages] = useState<Record<string, string>>({})

  useEffect(() => {
    if (!enabled) return
    let live = true
    // The vault ships in the wiki bundle; a class opened cold (a shared link,
    // a reload) is outside Learn, which installs it, so it installs it here.
    wikiReady().then(() => fetchWikiFile(`${examFileName}.md`)).then(md => { if (live) setPage(md) }).catch(() => { if (live) setPage('error') })
    loadPodcastSources().then(s => { if (live) setSources(s ?? 'error') }).catch(() => { if (live) setSources('error') })
    loadParsedQuestions().then(q => { if (live) setBank(q) }).catch(() => { if (live) setBank([]) })
    return () => { live = false }
  }, [examFileName, enabled])

  const cls = useMemo(() => {
    if (typeof page !== 'string') return null
    return classesForExam(parseExamPage(page).objectives).find(c => c.id === classId) ?? null
  }, [page, classId])

  const built = useMemo(() => {
    if (!cls || !sources || sources === 'error' || !bank) return null
    const isCurrent = (key: string, hash: string) => isCurrentClip(key, hash, sources.scripts)
    const { parts } = classParts(cls.concepts, sources.clips, isCurrent)
    const concepts = parts[part - 1] ?? []
    const pool = bankLabel ? checkBank(bank, bankLabel) : []
    // Everyone taking this class today is asked the same questions, so a
    // room's answers can be counted together.
    const seed = `${examKey}|${classId}|${part}|${todayISO()}`
    const questions = new Map<string, Question>()
    const checks: Record<string, string | null> = {}
    for (const c of concepts) {
      const q = pickCheck(c, pool, seed)
      checks[c] = q?.id ?? null
      if (q) questions.set(q.id, q)
    }
    const plan = planClass({ concepts, clips: sources.clips, isCurrent, checks })
    return { parts: parts.length, plan, questions, clips: sources.clips }
  }, [cls, sources, bank, part, bankLabel, examKey, classId])

  // The board reads each concept's page: its brief and its worked example.
  const conceptKey = built?.plan.concepts.join('|') ?? ''
  useEffect(() => {
    if (!conceptKey) return
    let live = true
    for (const name of conceptKey.split('|')) {
      wikiReady().then(() => fetchWikiFile(entryRefToRepoPath({ kind: 'concept', name })))
        .then(md => { if (live) setPages(prev => ({ ...prev, [name]: md })) })
        .catch(() => { /* the board shows the concept's name alone */ })
    }
    return () => { live = false }
  }, [conceptKey])

  const status: ClassDataStatus =
    page === 'error' || sources === 'error' ? 'error'
    : typeof page === 'string' && !cls ? 'missing'
    : built && built.plan.steps.length === 0 ? 'missing'
    : built ? 'ready' : 'loading'

  return {
    status,
    cls,
    parts: built?.parts ?? 0,
    plan: built?.plan ?? null,
    clips: built?.clips ?? {},
    examKey,
    examLabel,
    bankLabel,
    questions: built?.questions ?? new Map(),
    pages,
  }
}
