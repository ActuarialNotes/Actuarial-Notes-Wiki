import { useMemo, useState } from 'react'
import { Button } from '@/components/ui/button'
import { ProjectDialog } from '@/components/project/shared'
import { usePcpaWorkspace, fileText } from '@/hooks/usePcpaWorkspace'
import { fileKind, isTextKind } from '@/lib/pcpaAttempt'
import { playSound } from '@/lib/soundEngine'
import { localDay, type TeamDataSource } from '@/lib/teamProjects'
import {
  OWN_WORK,
  SOURCES_LOG,
  appendSourcesLog,
  importChoices,
  importKind,
  neverImported,
  planImport,
  type ImportResult,
} from '@/lib/teamWorkspace'
import { cn } from '@/lib/utils'

/**
 * Bringing files into a team's workspace (lib/teamWorkspace.ts). Scripts and
 * notes go straight in. Data is filed under the public source it came from,
 * or as the team's own work, and logged in public/SOURCES.md. The project's
 * shared and City sources are named here only to say they stay out.
 */
export function TeamImportDialog({ files, sources, who, onClose }: {
  files: File[]
  sources: TeamDataSource[]
  who: string
  onClose: () => void
}) {
  const write = usePcpaWorkspace(s => s.write)
  const workspace = usePcpaWorkspace(s => s.files)
  const choices = importChoices(sources)
  const kept = neverImported(sources)
  const hasData = files.some(f => importKind(f.name) === 'data')
  const [source, setSource] = useState<string | null>(null)
  const [busy, setBusy] = useState(false)

  const plan: ImportResult[] = useMemo(
    () => planImport(
      files.map(f => ({ name: f.name, size: f.size, isText: isTextKind(fileKind(f.name)) })),
      hasData ? source : OWN_WORK,
      sources,
      path => path in workspace,
    ),
    [files, source, sources, workspace, hasData],
  )
  const ready = plan.filter(r => r.ok)
  const refused = plan.filter(r => !r.ok && !(hasData && !source && r.reason.startsWith('Choose')))

  async function bringIn() {
    setBusy(true)
    const done: { path: string }[] = []
    for (const [i, result] of plan.entries()) {
      if (!result.ok) continue
      write(result.path, new Uint8Array(await files[i].arrayBuffer()))
      if (result.kind === 'data') done.push({ path: result.path })
    }
    if (done.length > 0) {
      const choice = choices.find(c => c.id === source)!
      const current = workspace[SOURCES_LOG] ? fileText(workspace[SOURCES_LOG]) : null
      write(SOURCES_LOG, appendSourcesLog(current, done, choice, who, localDay(Date.now())))
    }
    playSound('fileIn')
    onClose()
  }

  return (
    <ProjectDialog
      title={files.length === 1 ? `Import ${files[0].name}` : `Import ${files.length} files`}
      onClose={onClose}
      wide
      footer={
        <>
          <Button variant="ghost" onClick={onClose}>Cancel</Button>
          <Button onClick={() => void bringIn()} disabled={busy || ready.length === 0 || (hasData && !source)} data-testid="team-import-confirm">
            Import {ready.length > 0 ? ready.length : ''}
          </Button>
        </>
      }
    >
      {hasData && (
        <fieldset className="flex flex-col gap-2" data-testid="team-import-sources">
          <legend className="mb-2 text-[15px] font-semibold">Where does the data come from?</legend>
          {choices.map(c => (
            <label
              key={c.id}
              className={cn(
                'flex cursor-pointer items-center gap-3 rounded-xl border px-3 py-2.5 text-[15px]',
                source === c.id ? 'border-foreground' : 'border-border',
              )}
            >
              <input type="radio" name="team-import-source" value={c.id} checked={source === c.id} onChange={() => setSource(c.id)} />
              <span>{c.label}</span>
            </label>
          ))}
          {kept.length > 0 && (
            <p className="text-sm text-muted-foreground" data-testid="team-import-kept">
              Not here: {kept.map(s => s.name).join(', ')}. Shared and City data stays on your own machine.
            </p>
          )}
        </fieldset>
      )}

      <ul className="flex flex-col gap-1 text-[15px]">
        {plan.map((r, i) => (
          <li key={`${r.name}-${i}`} className="flex flex-wrap justify-between gap-x-3" data-testid="team-import-row">
            <span className="font-medium">{r.name}</span>
            <span className={r.ok ? 'text-muted-foreground' : 'text-answer-incorrect'}>
              {r.ok ? r.path : hasData && !source && r.reason.startsWith('Choose') ? 'Choose a source' : r.reason}
            </span>
          </li>
        ))}
      </ul>
      {refused.length > 0 && ready.length > 0 && (
        <p className="text-sm text-muted-foreground">The others are imported.</p>
      )}
    </ProjectDialog>
  )
}
