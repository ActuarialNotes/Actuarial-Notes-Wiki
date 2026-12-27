import { useEffect, useMemo, useRef, useState, type ReactNode } from 'react'
import {
  Calculator,
  ChevronDown,
  Database,
  ChevronRight,
  Download,
  File,
  FileCode,
  FileImage,
  FileSpreadsheet,
  FileText,
  Folder,
  Lock,
  MoreHorizontal,
  Pencil,
  Plus,
  Sheet,
  Table2,
  Trash2,
  Upload,
  Workflow,
} from 'lucide-react'
import { fileKind, type FileKind } from '@/lib/pcpaAttempt'
import type { WorkspaceFile } from '@/hooks/usePcpaWorkspace'
import { PopMenu, type MenuItem } from './shared'
import { INK_MENU, INK_MENU_ICON, PICK, inkMenuItem } from '@/components/ui/ink'
import { cn } from '@/lib/utils'

const KIND_ICON: Record<FileKind, typeof File> = {
  r: FileCode,
  python: FileCode,
  csv: Table2,
  sheet: FileSpreadsheet,
  image: FileImage,
  markdown: FileText,
  text: FileText,
  binary: File,
}

/** Folders in the order a project is worked: the data, the code, what it produced. */
const FOLDER_ORDER = ['data', 'code', 'output', 'sheets']

export type NewFileKind = 'r' | 'python' | 'sheet' | 'markdown'

interface FileTreeProps {
  files: WorkspaceFile[]
  activePath: string | null
  onOpen: (path: string) => void
  onNew: (kind: NewFileKind) => void
  onUpload: (files: FileList) => void
  onRename: (path: string) => void
  onDelete: (path: string) => void
  onDownload: (path: string) => void
  onOpenInSheet: (path: string) => void
  /** Adds one of Apply's calculators, Data Sources or workflows beside the files. */
  onAddApp?: (kind: 'tool' | 'data' | 'workflow') => void
  appKinds?: { tools: boolean; workflows: boolean }
  /** The apps already added, drawn under the folders. */
  apps?: ReactNode
}

export function FileTree({ files, activePath, onOpen, onNew, onUpload, onRename, onDelete, onDownload, onOpenInSheet, onAddApp, appKinds, apps }: FileTreeProps) {
  const [collapsed, setCollapsed] = useState<Record<string, boolean>>({})
  const upload = useRef<HTMLInputElement>(null)

  const groups = useMemo(() => {
    const byFolder = new Map<string, WorkspaceFile[]>()
    for (const f of files) {
      const folder = f.path.includes('/') ? f.path.slice(0, f.path.indexOf('/')) : ''
      byFolder.set(folder, [...(byFolder.get(folder) ?? []), f])
    }
    for (const list of byFolder.values()) list.sort((a, b) => a.path.localeCompare(b.path))
    const folders = [...new Set([...FOLDER_ORDER, ...byFolder.keys()])].filter(f => f !== '' && (byFolder.has(f) || FOLDER_ORDER.includes(f)))
    return { folders, byFolder, root: byFolder.get('') ?? [] }
  }, [files])

  const addItems: MenuItem[] = [
    { label: 'Upload files or data', icon: <Upload className="h-4 w-4" />, onSelect: () => upload.current?.click() },
    { label: 'R script', icon: <FileCode className="h-4 w-4" />, onSelect: () => onNew('r') },
    { label: 'Python script', icon: <FileCode className="h-4 w-4" />, onSelect: () => onNew('python') },
    { label: 'Spreadsheet', icon: <Sheet className="h-4 w-4" />, onSelect: () => onNew('sheet') },
    { label: 'Markdown note', icon: <FileText className="h-4 w-4" />, onSelect: () => onNew('markdown') },
    ...(onAddApp && appKinds?.tools ? [
      { label: 'Calculator', icon: <Calculator className="h-4 w-4" />, onSelect: () => onAddApp('tool') },
      { label: 'Data Source', icon: <Database className="h-4 w-4" />, onSelect: () => onAddApp('data') },
    ] : []),
    ...(onAddApp && appKinds?.workflows ? [
      { label: 'Workflow', icon: <Workflow className="h-4 w-4" />, onSelect: () => onAddApp('workflow') },
    ] : []),
  ]

  function row(f: WorkspaceFile, depth: number) {
    const kind = fileKind(f.path)
    const Icon = KIND_ICON[kind]
    const name = f.path.split('/').pop()
    const items: MenuItem[] = [
      ...(kind === 'csv' ? [{ label: 'Open in spreadsheet', icon: <FileSpreadsheet className="h-4 w-4" />, onSelect: () => onOpenInSheet(f.path) }] : []),
      { label: 'Download', icon: <Download className="h-4 w-4" />, onSelect: () => onDownload(f.path) },
      ...(!f.readOnly ? [
        { label: 'Rename', icon: <Pencil className="h-4 w-4" />, onSelect: () => onRename(f.path) },
        { label: 'Delete', icon: <Trash2 className="h-4 w-4" />, onSelect: () => onDelete(f.path), destructive: true },
      ] : []),
    ]
    return (
      <div
        key={f.path}
        className={cn(
          'group flex items-center rounded-[10px] pr-1 text-[15px]',
          // The open file: its name in bold beside a bar in the text colour.
          activePath === f.path ? 'font-semibold shadow-[inset_2px_0_0_hsl(var(--foreground))]' : 'hover:bg-foreground/5',
        )}
      >
        <button
          type="button"
          onClick={() => onOpen(f.path)}
          className="flex min-w-0 flex-1 items-center gap-2 py-1.5 text-left"
          style={{ paddingLeft: 8 + depth * 14 }}
          title={f.path}
        >
          <Icon className="h-4 w-4 shrink-0" aria-hidden />
          <span className="truncate">{name}</span>
          {f.readOnly && <Lock className="h-3 w-3 shrink-0 opacity-70" aria-label="read-only" />}
        </button>
        <div className="opacity-100 lg:opacity-0 lg:group-hover:opacity-100 lg:focus-within:opacity-100">
          <PopMenu label={`Actions for ${name}`} trigger={<MoreHorizontal className="h-4 w-4" />} items={items} align="right" />
        </div>
      </div>
    )
  }

  return (
    <div className="relative flex h-full min-h-0 flex-col">
      <div className="flex shrink-0 items-center border-b border-border px-2 py-2.5">
        <span className="flex-1 px-1 text-[15px] font-bold">Files</span>
      </div>
      <input
        ref={upload}
        type="file"
        multiple
        className="hidden"
        onChange={e => {
          if (e.target.files?.length) onUpload(e.target.files)
          e.target.value = ''
        }}
      />
      <nav className="min-h-0 flex-1 space-y-0.5 overflow-y-auto p-1.5 pb-24" aria-label="Project files">
        {groups.folders.map(folder => {
          const list = groups.byFolder.get(folder) ?? []
          const closed = collapsed[folder]
          return (
            <div key={folder}>
              <button
                type="button"
                onClick={() => setCollapsed(c => ({ ...c, [folder]: !closed }))}
                className="flex w-full items-center gap-1.5 rounded-[10px] px-1.5 py-1.5 text-left text-[15px] font-semibold hover:bg-foreground/5"
                aria-expanded={!closed}
              >
                {closed ? <ChevronRight className="h-3.5 w-3.5" /> : <ChevronDown className="h-3.5 w-3.5" />}
                <Folder className="h-4 w-4" aria-hidden />
                {folder}
                {folder === 'data' && <Lock className="h-3 w-3" aria-label="read-only" />}
              </button>
              {!closed && (list.length ? list.map(f => row(f, 1)) : (
                <p className="py-1 pl-9 text-[13px]">Empty</p>
              ))}
            </div>
          )
        })}
        {groups.root.map(f => row(f, 0))}
        {apps}
      </nav>
      <AddButton items={addItems} />
    </div>
  )
}

/**
 * The pane's one filled button: a large + in its bottom corner that opens
 * everything a file can come from — an upload, or a new script, spreadsheet or
 * note. On a phone it stands to the left of the Tutor (`--tutor-clear`).
 */
function AddButton({ items }: { items: MenuItem[] }) {
  const [open, setOpen] = useState(false)
  const ref = useRef<HTMLDivElement>(null)
  useEffect(() => {
    if (!open) return
    const onDown = (e: PointerEvent) => { if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false) }
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') setOpen(false) }
    document.addEventListener('pointerdown', onDown)
    window.addEventListener('keydown', onKey)
    return () => {
      document.removeEventListener('pointerdown', onDown)
      window.removeEventListener('keydown', onKey)
    }
  }, [open])
  return (
    <div ref={ref} className="file-add absolute bottom-4 z-30">
      {open && (
        <div role="menu" className={cn(INK_MENU, 'absolute bottom-full right-0 mb-2 min-w-[14rem]')}>
          {items.map(item => (
            <button
              key={item.label}
              type="button"
              role="menuitem"
              onClick={() => { setOpen(false); item.onSelect() }}
              className={inkMenuItem()}
            >
              {item.icon && <span className={INK_MENU_ICON}>{item.icon}</span>}
              <span className="whitespace-nowrap">{item.label}</span>
            </button>
          ))}
        </div>
      )}
      <button
        type="button"
        aria-label="Add a file"
        title="Add a file"
        aria-haspopup="menu"
        aria-expanded={open}
        onClick={() => setOpen(o => !o)}
        className={cn(PICK, 'flex h-14 w-14 items-center justify-center rounded-full shadow-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2')}
      >
        <Plus className={cn('h-7 w-7 transition-transform', open && 'rotate-45')} strokeWidth={2.25} aria-hidden />
      </button>
    </div>
  )
}
