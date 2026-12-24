import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { fetchWikiFile } from '@/lib/github'
import { installWikiBundle } from '@/lib/wikiBundle'
import { parseExamPage } from '@/lib/examPage'
import { examProgressKeyFromFile, examQuizTopic } from '@/lib/examMenu'
import { checkBank, classObjectives, pickCheck, planExamClass, type ClassObjective, type ClassPlan, type PathItem } from '@/lib/classes'
import { isCurrentClip, podcastSlug, type PodcastClip } from '@/lib/podcast'
import { entryRefToRepoPath, examDisplayName } from '@/lib/wikiRoutes'
import { loadQuestions } from '@/lib/parsedQuestions'
import type { Question } from '@/lib/parser'
import { todayISO } from '@/lib/studyPlan'
import { loadPodcastSources } from '@/hooks/usePodcastEpisode'

// Everything an exam's class needs before it can start (docs/classes.md §4):
// its exam page (the objectives and their concepts), the recordings' index, the question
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
  /** The exam's objectives with the concepts a class can teach. */
  objectives: ClassObjective[]
  /** Concepts of the exam with no recording yet: listed, not taught. */
  unread: string[]
  /** The class's plan for the path the room has chosen; null until the data is in. */
  planFor: ((path: readonly PathItem[]) => ClassPlan) | null
  clips: Record<string, PodcastClip>
  examKey: string
  examLabel: string
  /** The bank's label for the quiz builder (`Exam 5`); undefined for an exam with none. */
  bankLabel: string | undefined
  /** The checks' questions, by id. */
  questions: Map<string, Question>
  /** Concept pages' markdown, by name, as they arrive. */
  pages: Record<string, string>
  /** Fetch the pages of these concepts (the ones the class has taught or is about to). */
  wantPages: (concepts: readonly string[]) => void
}

/** Everything an exam's one class needs (docs/classes.md §4). */
export function useClassData(examFileName: string, enabled: boolean): ClassData {
  const examKey = examProgressKeyFromFile(examFileName)
  const examLabel = examDisplayName(examFileName)
  const bankLabel = examQuizTopic(examFileName)
  const [page, setPage] = useState<string | null | 'error'>(null)
  const [sources, setSources] = useState<Awaited<ReturnType<typeof loadPodcastSources>> | 'error' | undefined>(undefined)
  const [bank, setBank] = useState<Question[] | null>(null)
  const [pages, setPages] = useState<Record<string, string>>({})
  const asked = useRef(new Set<string>())

  useEffect(() => {
    if (!enabled) return
    let live = true
    // The vault ships in the wiki bundle; a class opened cold (Today, a shared
    // link, a reload) is outside Learn, which installs it, so it installs it here.
    wikiReady().then(() => fetchWikiFile(`${examFileName}.md`)).then(md => { if (live) setPage(md) }).catch(() => { if (live) setPage('error') })
    loadPodcastSources().then(s => { if (live) setSources(s ?? 'error') }).catch(() => { if (live) setSources('error') })
    ;(bankLabel ? loadQuestions({ exam: bankLabel }) : Promise.resolve([])).then(q => { if (live) setBank(q) }).catch(() => { if (live) setBank([]) })
    return () => { live = false }
  }, [examFileName, bankLabel, enabled])

  const built = useMemo(() => {
    if (typeof page !== 'string' || !sources || sources === 'error' || !bank) return null
    const isCurrent = (key: string, hash: string) => isCurrentClip(key, hash, sources.scripts)
    const { objectives, unread } = classObjectives(parseExamPage(page).objectives, sources.clips, isCurrent)
    const pool = bankLabel ? checkBank(bank, bankLabel) : []
    // Everyone taking the class today is asked the same question after each
    // concept, so a room's answers can be counted together.
    const seed = `${examKey}|${todayISO()}`
    const questions = new Map<string, Question>()
    const checks: Record<string, string | null> = {}
    for (const c of objectives.flatMap(o => o.concepts)) {
      const q = pickCheck(c, pool, seed)
      checks[c] = q?.id ?? null
      if (q) questions.set(q.id, q)
    }
    const formulas: Record<string, boolean> = {}
    for (const c of objectives.flatMap(o => o.concepts)) if (sources.formulas.has(podcastSlug(c))) formulas[c] = true
    const cache = new Map<string, ClassPlan>()
    const planFor = (path: readonly PathItem[]) => {
      const key = JSON.stringify(path)
      let plan = cache.get(key)
      if (!plan) {
        plan = planExamClass({ objectives, path, clips: sources.clips, isCurrent, checks, formulas })
        if (cache.size > 200) cache.clear()
        cache.set(key, plan)
      }
      return plan
    }
    return { objectives, unread, questions, clips: sources.clips, planFor }
  }, [page, sources, bank, bankLabel, examKey])

  // The board reads each concept's page as the class reaches it: its brief and its worked example.
  const wantPages = useCallback((concepts: readonly string[]) => {
    for (const name of concepts) {
      if (asked.current.has(name)) continue
      asked.current.add(name)
      wikiReady().then(() => fetchWikiFile(entryRefToRepoPath({ kind: 'concept', name })))
        .then(md => setPages(prev => ({ ...prev, [name]: md })))
        .catch(() => { /* the board shows the concept's name alone */ })
    }
  }, [])

  const status: ClassDataStatus =
    page === 'error' || sources === 'error' ? 'error'
    : built && built.objectives.length === 0 ? 'missing'
    : built ? 'ready' : 'loading'

  return {
    status,
    objectives: built?.objectives ?? [],
    unread: built?.unread ?? [],
    planFor: built?.planFor ?? null,
    clips: built?.clips ?? {},
    examKey,
    examLabel,
    bankLabel,
    questions: built?.questions ?? new Map(),
    pages,
    wantPages,
  }
}
