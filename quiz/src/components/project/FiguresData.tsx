// A figures project's data: the files as rows, each opening its dictionary, as
// a Community Project lists its sources. The Data view draws them under the
// rule that holds for all of them; the brief's Data card draws the same rows,
// and its email carries them as attachments.

import { useId, useState } from 'react'
import { Download, FileSpreadsheet, Paperclip } from 'lucide-react'
import { Chevron, CARD_LINK_FOCUS as FOCUS } from '@/components/apply/ApplyParts'
import { SectionLabel } from '@/components/team/TeamParts'
import { Button } from '@/components/ui/button'
import { OUTLINE_CARD, OUTLINE_ROW_RULE } from '@/components/ui/OutlineCard'
import { Popup, PopupFoot, PopupTitle } from '@/components/ui/Popup'
import type { ProjectCase } from '@/data/pcpaProjects'
import { usePcpaWorkspace } from '@/hooks/usePcpaWorkspace'
import { cn } from '@/lib/utils'
import { DictionaryTable } from './BriefPapers'
import { downloadWorkspaceFile } from './projectFiles'
import { PROJECT_PAGE, RuleNote } from './ProjectParts'

type DataFile = ProjectCase['dictionary'][number]

export function DataFiles({ projectCase, onOpenFile, className }: {
  projectCase: ProjectCase
  /** Opens a file in Code. Absent while the brief is only being read: there are no files yet. */
  onOpenFile?: (path: string) => void
  className?: string
}) {
  const [open, setOpen] = useState<DataFile | null>(null)
  return (
    <>
      <ul className={className}>
        {projectCase.dictionary.map(d => (
          <li key={d.file} className={OUTLINE_ROW_RULE}>
            <button
              type="button"
              onClick={() => setOpen(d)}
              className={cn('flex min-h-14 w-full items-center gap-3 py-2.5 text-left', FOCUS)}
              data-testid="project-file"
            >
              <span className="grid h-10 w-10 shrink-0 place-items-center rounded-[11px] border-[1.5px] border-foreground" aria-hidden>
                <FileSpreadsheet className="h-5 w-5" strokeWidth={1.75} />
              </span>
              <span className="flex min-w-0 flex-1 flex-col gap-0.5">
                <span className="truncate font-mono text-[14px] font-semibold">{d.file}</span>
                <span className="text-[13px] leading-snug">{d.description}</span>
              </span>
              <Chevron />
            </button>
          </li>
        ))}
      </ul>
      {open && (
        <FilePopup
          file={open}
          onOpenFile={onOpenFile && (path => { setOpen(null); onOpenFile(path) })}
          onClose={() => setOpen(null)}
        />
      )}
    </>
  )
}

/** The files as the brief's email carries them: a tile each, opening the same popup. */
export function Attachments({ projectCase, onOpenFile }: { projectCase: ProjectCase; onOpenFile?: (path: string) => void }) {
  const [open, setOpen] = useState<DataFile | null>(null)
  const { dictionary } = projectCase
  return (
    <>
      <p className="mb-3 flex items-center gap-1.5 text-sm font-semibold">
        <Paperclip className="h-4 w-4" aria-hidden />
        {dictionary.length === 1 ? '1 attachment' : `${dictionary.length} attachments`}
      </p>
      <ul className="grid gap-2 sm:grid-cols-2">
        {dictionary.map(d => (
          <li key={d.file} className="min-w-0">
            <button
              type="button"
              onClick={() => setOpen(d)}
              className={cn('flex min-h-14 w-full items-center gap-2.5 rounded-[14px] border border-border px-3 py-2 text-left hover:border-foreground', FOCUS)}
              data-testid="brief-attachment"
            >
              <span aria-hidden className="flex h-7 shrink-0 items-center rounded-[5px] bg-foreground px-1.5 text-[10px] font-extrabold text-ground">CSV</span>
              <span className="flex min-w-0 flex-1 flex-col leading-snug">
                <span className="break-all font-mono text-[13px] font-semibold">{d.file}</span>
                <span className="text-[12px]">{d.rows} rows</span>
              </span>
            </button>
          </li>
        ))}
      </ul>
      {open && (
        <FilePopup
          file={open}
          onOpenFile={onOpenFile && (path => { setOpen(null); onOpenFile(path) })}
          onClose={() => setOpen(null)}
        />
      )}
    </>
  )
}

/** One file, opened: what it holds, its columns, and the way into Code. */
function FilePopup({ file, onOpenFile, onClose }: { file: DataFile; onOpenFile?: (path: string) => void; onClose: () => void }) {
  const titleId = useId()
  const path = `data/${file.file}`
  const stored = usePcpaWorkspace(s => (onOpenFile ? s.files[path] : undefined))
  return (
    <Popup onClose={onClose} labelledBy={titleId} className="sm:max-w-lg">
      <div className="flex flex-col gap-4" data-testid="project-file-sheet">
        <div className="flex flex-col gap-1.5">
          <PopupTitle id={titleId}><span className="break-all font-mono text-[19px]">{file.file}</span></PopupTitle>
          <p className="text-[15px] leading-snug">{file.description}</p>
          <p className="text-[13px]">{file.rows} rows · {file.entries.length} columns</p>
        </div>
        <div className={cn(OUTLINE_CARD, 'overflow-x-auto')}>
          <DictionaryTable entries={file.entries} />
        </div>
      </div>
      {onOpenFile && (
        <PopupFoot>
          <Button size="main" className="w-full" onClick={() => onOpenFile(path)}>Open in Code</Button>
          {stored && (
            <Button variant="edge" className="w-full gap-2" onClick={() => downloadWorkspaceFile(stored)}>
              <Download className="h-4 w-4" aria-hidden /> Download
            </Button>
          )}
        </PopupFoot>
      )}
    </Popup>
  )
}

export function FiguresDataView({ projectCase, onOpenFile }: { projectCase: ProjectCase; onOpenFile: (path: string) => void }) {
  return (
    <div className={PROJECT_PAGE} data-testid="project-data">
      <RuleNote title="Invented data.">
        The company and its data are made up. In Code, you’ll find the files in{' '}
        <span className="font-mono text-[14px]">data/</span>. You can’t edit them. A missing value is left blank.
      </RuleNote>
      <section className="flex flex-col gap-2">
        <SectionLabel>{projectCase.dictionary.length === 1 ? '1 file' : `${projectCase.dictionary.length} files`}</SectionLabel>
        <DataFiles projectCase={projectCase} onOpenFile={onOpenFile} className={cn(OUTLINE_CARD, 'px-4')} />
      </section>
    </div>
  )
}
