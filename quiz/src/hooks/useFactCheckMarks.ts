import { useEffect, useMemo, useState } from 'react'
import { articleSource } from '@/lib/articleSource'
import { factCheckMarks, type FactCheckMarks } from '@/lib/factCheckMarks'
import { fetchFileCommits, fetchVaultFileAt, fetchWikiFile } from '@/lib/github'
import { sinceAfter } from '@/lib/pageEdits'
import { openFindings, verificationLogPath, type LogEntry, type Verification } from '@/lib/verification'
import { parseVerification, parseVerificationLog } from '@/lib/verificationParse'

/**
 * Fact Check on the page: the marks for one page, loaded only while the switch
 * is on (`stores/factCheckMarks.ts`). Two things are fetched, each only when the
 * record says it matters: the page's log, for the open findings; and, for a page
 * edited since its check, the page as it was checked — its text at the parent of
 * the first commit since the check day, the commit list from the same API call
 * the Fact Check panel's *Edited since the check* makes.
 *
 * `prepare` is whatever the host does to the markdown before handing it to
 * `WikiArticle` (a resource page lifts its syllabus callout out), applied to
 * both versions so the marks' offsets land on the text the article parses.
 */
export type FactCheckMarksState =
  | { kind: 'off' }
  | { kind: 'loading' }
  | { kind: 'ready'; marks: FactCheckMarks; verification: Verification | null; editsLoaded: boolean }

export function useFactCheckMarks(
  on: boolean,
  content: string | null,
  contentPath: string,
  prepare?: (markdown: string) => string,
): FactCheckMarksState {
  const verification = useMemo(() => (content ? parseVerification(content) : null), [content])
  const [findings, setFindings] = useState<LogEntry[] | null>(null)
  const [checked, setChecked] = useState<{ text: string | null } | null>(null)

  const needsLog = on && !!verification && verification.openFindings > 0
  const needsEdits = on && verification?.status === 'stale' && !!verification.lastChecked

  useEffect(() => {
    setFindings(null)
    if (!needsLog || !verification) return
    let cancelled = false
    fetchWikiFile(verification.log || verificationLogPath(contentPath))
      .then(raw => { if (!cancelled) setFindings(openFindings(parseVerificationLog(raw))) })
      .catch(() => { if (!cancelled) setFindings([]) })
    return () => { cancelled = true }
  }, [needsLog, verification, contentPath])

  useEffect(() => {
    setChecked(null)
    if (!needsEdits || !verification?.lastChecked) return
    let cancelled = false
    const lastChecked = verification.lastChecked
    fetchFileCommits(contentPath, sinceAfter(lastChecked))
      .then(async commits => {
        // Newest first: the last one is the first edit after the check, and its
        // first parent is the page as it was checked.
        const first = commits[commits.length - 1] as (typeof commits)[number] & { parents?: { sha?: string }[] }
        const parent = first?.parents?.[0]?.sha
        if (!parent) return { text: null }
        return { text: await fetchVaultFileAt(parent, contentPath) }
      })
      .then(result => { if (!cancelled) setChecked(result) })
      .catch(() => { if (!cancelled) setChecked({ text: null }) })
    return () => { cancelled = true }
  }, [needsEdits, verification, contentPath])

  return useMemo<FactCheckMarksState>(() => {
    if (!on || content === null) return { kind: 'off' }
    if (needsLog && findings === null) return { kind: 'loading' }
    if (needsEdits && checked === null) return { kind: 'loading' }
    const source = (md: string) => articleSource(prepare ? prepare(md) : md)
    const marks = factCheckMarks({
      verification,
      current: source(content),
      checked: checked?.text != null ? source(checked.text) : null,
      findings: findings ?? [],
    })
    return { kind: 'ready', marks, verification, editsLoaded: !needsEdits || checked?.text != null }
  }, [on, content, needsLog, needsEdits, findings, checked, verification, prepare])
}
