import { useRef, useState, type ClipboardEvent, type DragEvent, type ReactNode } from 'react'
import { ClipboardPaste, FileUp, Upload } from 'lucide-react'
import { cn } from '@/lib/utils'
import { secondaryButton } from './WorkflowPanels'

/** What a table is read from: a chosen or dropped file, or pasted cells under a name of their own. */
export type DataFile = Pick<File, 'name' | 'text'>

const ACCEPT = '.csv,.tsv,.txt,text/csv,text/plain'
/** What pasted cells are called where a file would give its name. */
export const PASTED_NAME = 'Pasted table'

const LEAD_BUTTON = 'inline-flex min-h-[52px] items-center justify-center gap-2 rounded-full bg-foreground px-6 text-[17px] font-bold text-ground hover:bg-foreground/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-ground'

const pasted = (text: string): DataFile => ({ name: PASTED_NAME, text: async () => text })

/**
 * **The one way data comes in** (docs/workflows.md, "Your data, as a CSV"): a
 * file dropped on it, a file chosen, or cells copied from a spreadsheet and
 * pasted, by the button or by the keyboard while it has focus. It reads
 * nothing itself: whoever draws it is handed the file, or the pasted text as one.
 *
 * With `children` it is drawn round a table already there (a CSV step), which
 * a dropped file replaces, with the two buttons under it.
 */
export function DataDrop({ onFile, onNotice, choose = 'Choose a file', inputTestId, lead = false, className, children }: {
  onFile: (file: DataFile) => void
  onNotice: (text: string) => void
  /** The file button's words: "Replace the file" round a table that is there. */
  choose?: string
  inputTestId?: string
  /** The first thing on its page: larger, with the file as the one filled button. */
  lead?: boolean
  className?: string
  children?: ReactNode
}) {
  const fileRef = useRef<HTMLInputElement>(null)
  const [over, setOver] = useState(false)
  const drag = (e: DragEvent) => {
    if (![...e.dataTransfer.types].includes('Files')) return
    e.preventDefault()
    setOver(true)
  }
  const drop = (e: DragEvent) => {
    setOver(false)
    const file = e.dataTransfer.files?.[0]
    if (!file) return
    e.preventDefault()
    onFile(file)
  }
  const paste = (e: ClipboardEvent) => {
    const text = e.clipboardData.getData('text/plain')
    if (!text.trim()) return
    e.preventDefault()
    onFile(pasted(text))
  }
  const readClipboard = async () => {
    try {
      const text = await navigator.clipboard.readText()
      if (!text.trim()) return onNotice('The clipboard is empty. Copy the cells in your spreadsheet first.')
      onFile(pasted(text))
    } catch {
      onNotice('Your browser won’t let the page read the clipboard. Click the box and paste with your keyboard.')
    }
  }
  const buttons = (
    <div className={cn('flex flex-wrap gap-2', !children && 'justify-center', lead && 'w-full max-w-xs flex-col')}>
      <button type="button" onClick={() => fileRef.current?.click()} className={lead ? LEAD_BUTTON : secondaryButton} data-testid="data-drop-choose">
        <FileUp className={lead ? 'h-5 w-5' : 'h-4 w-4'} aria-hidden />
        {choose}
      </button>
      <button type="button" onClick={() => void readClipboard()} className={cn(secondaryButton, lead && 'min-h-[52px] justify-center text-[17px]')} data-testid="data-drop-paste">
        <ClipboardPaste className="h-4 w-4" aria-hidden />
        Paste
      </button>
    </div>
  )
  return (
    <div
      onDragOver={drag}
      onDragEnter={drag}
      onDragLeave={e => { if (!e.currentTarget.contains(e.relatedTarget as Node | null)) setOver(false) }}
      onDrop={drop}
      onPaste={paste}
      // Focusable, so cells copied in a spreadsheet can be pasted with the keyboard.
      tabIndex={children ? undefined : 0}
      role={children ? undefined : 'group'}
      aria-label={children ? undefined : 'Upload a CSV'}
      className={cn(
        'rounded-[18px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring',
        children ? 'space-y-3' : 'flex flex-col items-center gap-3 border-[1.5px] border-dashed border-foreground/60 px-4 py-6 text-center',
        lead && 'py-9',
        over && (children ? 'ring-2 ring-foreground ring-offset-4 ring-offset-ground' : 'border-solid border-foreground bg-muted/60'),
        className,
      )}
      data-testid="data-drop"
      data-over={over || undefined}
    >
      {children ?? (
        <>
          <Upload className="h-7 w-7" aria-hidden />
          {/* Nothing can be dropped with a finger. */}
          <p className="hidden text-[17px] font-semibold [@media(pointer:fine)]:block">Drop a CSV here</p>
          <p className="hidden text-[15px] [@media(pointer:fine)]:block">Or paste cells copied from a spreadsheet.</p>
          <p className="max-w-[16rem] text-[17px] font-semibold [@media(pointer:fine)]:hidden">Choose a CSV, or paste cells copied from a spreadsheet.</p>
        </>
      )}
      {buttons}
      <input
        ref={fileRef}
        type="file"
        accept={ACCEPT}
        className="hidden"
        onChange={e => {
          const file = e.target.files?.[0]
          e.target.value = ''
          if (file) onFile(file)
        }}
        data-testid={inputTestId}
      />
    </div>
  )
}
