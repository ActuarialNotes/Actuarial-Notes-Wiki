import { useEffect, useState } from 'react'
import { ChevronDown, ExternalLink, Loader2, Pencil } from 'lucide-react'
import { FactCheckSection } from '@/components/FactCheckSection'
import { cn } from '@/lib/utils'
import { FACT_CHECK_DIFF } from '@/lib/factCheckTone'
import { formatCheckedDate } from '@/lib/verification'
import {
  fetchCommitPatch,
  fetchFileCommits,
  fetchWikiFile,
  githubHistoryUrl,
} from '@/lib/github'
import {
  editsSinceCheck,
  frontmatterLines,
  readablePatch,
  sinceAfter,
  type PageEdit,
  type PatchLine,
} from '@/lib/pageEdits'
import { Fold } from '@/components/ui/Fold'

/**
 * **Edited since the check**: the answer to "why does this need a re-check?",
 * first in a stale page's Fact Check record. Each edit made after the check, by
 * date and what it was, opening to the lines it changed. See `lib/pageEdits.ts`.
 */

const ROW_FOCUS = 'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring'

type EditsState =
  | { kind: 'loading' }
  | { kind: 'loaded'; edits: PageEdit[] }
  | { kind: 'failed' }

export function FactCheckEdits({ contentPath, lastChecked }: { contentPath: string; lastChecked: string }) {
  const [state, setState] = useState<EditsState>({ kind: 'loading' })

  useEffect(() => {
    let cancelled = false
    setState({ kind: 'loading' })
    fetchFileCommits(contentPath, sinceAfter(lastChecked))
      .then((commits) => {
        if (!cancelled) setState({ kind: 'loaded', edits: editsSinceCheck(commits, lastChecked) })
      })
      .catch(() => { if (!cancelled) setState({ kind: 'failed' }) })
    return () => { cancelled = true }
  }, [contentPath, lastChecked])

  const edits = state.kind === 'loaded' ? state.edits : []
  const latest = edits[0] ? formatCheckedDate(edits[0].date) : null
  const history = githubHistoryUrl(contentPath)

  return (
    <FactCheckSection
      title="Edited since the check"
      count={edits.length}
      detail={latest ? `Latest ${latest}` : null}
      tone="amber"
      icon={<Pencil className="h-4 w-4" aria-hidden />}
      defaultOpen
    >
      {state.kind === 'loading' && (
        <p className="flex items-center gap-2 px-3 py-3 text-sm">
          <Loader2 className="h-4 w-4 animate-spin" aria-hidden />
          Loading the edits
        </p>
      )}
      {state.kind === 'failed' && (
        <p className="px-3 py-3 text-sm">
          Couldn’t load the edits.{' '}
          <a href={history} target="_blank" rel="noreferrer" className="underline underline-offset-2">
            The page’s history
          </a>{' '}
          has them.
        </p>
      )}
      {state.kind === 'loaded' && edits.length === 0 && (
        <p className="px-3 py-3 text-sm">
          Edited on the day of the check.{' '}
          <a href={history} target="_blank" rel="noreferrer" className="underline underline-offset-2">
            The page’s history
          </a>{' '}
          has every change.
        </p>
      )}
      {edits.length > 0 && (
        <ul className="divide-y divide-border">
          {edits.map((edit) => (
            <EditRow key={edit.sha} edit={edit} contentPath={contentPath} />
          ))}
        </ul>
      )}
    </FactCheckSection>
  )
}

type PatchState =
  | { kind: 'idle' }
  | { kind: 'loading' }
  | { kind: 'loaded'; lines: PatchLine[] }
  | { kind: 'failed' }

function EditRow({ edit, contentPath }: { edit: PageEdit; contentPath: string }) {
  const [open, setOpen] = useState(false)
  const [patch, setPatch] = useState<PatchState>({ kind: 'idle' })

  useEffect(() => {
    if (!open || patch.kind !== 'idle') return
    setPatch({ kind: 'loading' })
    Promise.all([fetchCommitPatch(edit.sha, contentPath), fetchWikiFile(contentPath).catch(() => '')])
      .then(([diff, page]) => setPatch({ kind: 'loaded', lines: readablePatch(diff, frontmatterLines(page)) }))
      .catch(() => setPatch({ kind: 'failed' }))
  }, [open, patch.kind, edit.sha, contentPath])

  const date = formatCheckedDate(edit.date) ?? edit.date

  return (
    <li>
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        data-sound="click"
        className={cn('flex w-full items-start gap-2.5 px-3 py-3 text-left transition-colors hover:bg-foreground/10', ROW_FOCUS)}
      >
        <span className="min-w-0 flex-1">
          <span className={cn('block break-words text-sm', open && 'font-medium')}>{edit.summary}</span>
          <span className="block text-[13px] tabular-nums">{date}</span>
        </span>
        <ChevronDown className={cn('mt-0.5 h-4 w-4 shrink-0 transition-transform', open && 'rotate-180')} aria-hidden />
      </button>

      <Fold open={open}>
        <div className="space-y-3 px-3 pb-4">
          {patch.kind === 'loading' && (
            <p className="flex items-center gap-2 text-sm">
              <Loader2 className="h-4 w-4 animate-spin" aria-hidden />
              Loading what changed
            </p>
          )}
          {patch.kind === 'failed' && <p className="text-sm">Couldn’t load what changed.</p>}
          {patch.kind === 'loaded' && patch.lines.length === 0 && (
            <p className="text-sm">No change to the page’s text.</p>
          )}
          {patch.kind === 'loaded' && patch.lines.length > 0 && <PatchView lines={patch.lines} />}
          {edit.url && (
            <a
              href={edit.url}
              target="_blank"
              rel="noreferrer"
              className={cn('inline-flex items-center gap-1 rounded-md text-[13px] underline-offset-2 hover:underline', ROW_FOCUS)}
            >
              <ExternalLink className="h-3 w-3" aria-hidden />
              On GitHub
            </a>
          )}
        </div>
      </Fold>
    </li>
  )
}

/** The changed lines, in the finding diff's colours (`FACT_CHECK_DIFF`). */
function PatchView({ lines }: { lines: PatchLine[] }) {
  return (
    <div className="max-h-[50vh] overflow-y-auto rounded-lg border border-border font-mono text-[12px] leading-5">
      {lines.map((line, i) => {
        if (line.kind === 'gap') {
          return <div key={i} className="border-y border-border px-3 py-0.5 text-center" aria-label="Unchanged lines">⋯</div>
        }
        const side = line.kind === 'add' ? 'added' : line.kind === 'remove' ? 'removed' : null
        const tone = side ? FACT_CHECK_DIFF[side] : null
        return (
          <div key={i} className={cn('flex gap-2 px-2 py-px', tone?.surface)}>
            <span className={cn('w-3 shrink-0 select-none text-center font-bold', tone?.mark)} aria-hidden>
              {line.kind === 'add' ? '+' : line.kind === 'remove' ? '−' : ''}
            </span>
            <span className="min-w-0 flex-1 whitespace-pre-wrap break-words">
              {side && <span className="sr-only">{side === 'added' ? 'Added: ' : 'Removed: '}</span>}
              {line.text || ' '}
            </span>
          </div>
        )
      })}
    </div>
  )
}
