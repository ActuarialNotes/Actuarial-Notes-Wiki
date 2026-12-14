import { Sheet } from 'lucide-react'
import { cn } from '@/lib/utils'
import { PICK } from '@/components/ui/ink'
import { PRO_LOCKED_EDGE } from '@/components/ui/OutlineCard'
import { useQuizStore } from '@/stores/quizStore'
import { useQuestionSheetStore } from '@/stores/questionSheetStore'

/**
 * **Use spreadsheet**, at a part that asks for numbers (`partWantsSheet` in
 * lib/questionSheet.ts) — "Construct a triangle", "Calculate the reserve" —
 * so the reader is shown where the spreadsheet is meant to be used, at the
 * point they need it.
 *
 * `locked` for a reader without Pro: the button is still there, and pressing
 * it opens the Pro popup over the question (`SpreadsheetProPopup`).
 */
export function SpreadsheetPartButton({ locked = false }: { locked?: boolean }) {
  const sheetOpen = useQuizStore(s => s.sheetOpen)
  const setSheetOpen = useQuizStore(s => s.setSheetOpen)
  const setProPrompt = useQuestionSheetStore(s => s.setProPrompt)
  const open = !locked && sheetOpen
  return (
    <button
      type="button"
      onClick={() => (locked ? setProPrompt(true) : setSheetOpen(!open))}
      aria-pressed={locked ? undefined : open}
      // Opening the pane: a ledger's cover laid open (docs/sound-ideas.md).
      data-sound={!locked && !open ? 'ledgerOpen' : undefined}
      aria-haspopup={locked ? 'dialog' : undefined}
      data-testid={locked ? 'part-spreadsheet-pro' : undefined}
      title={open ? 'Close the spreadsheet' : 'Open in spreadsheet'}
      className={cn(
        'inline-flex h-8 shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full border px-3 text-sm font-semibold transition-colors',
        'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring',
        open ? cn(PICK, 'border-transparent') : 'border-foreground/40 text-foreground hover:bg-muted',
        locked && PRO_LOCKED_EDGE,
      )}
    >
      <Sheet className="h-4 w-4" aria-hidden="true" />
      Use spreadsheet
    </button>
  )
}
